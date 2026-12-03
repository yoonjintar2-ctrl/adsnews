#!/usr/bin/env python3
"""실제 광고 이미지·영상 컷과 점심 메뉴 사진을 받아 온다 (발행인 12/03).

원고에는 링크만 적고, 이 스크립트가 GitHub Action에서 파일을 받아 저장소에 넣는다.
- `real` 칸: {"from": 광고 영상(유튜브) 또는 기사 주소, "credit": "출처 이름", "caption": "(선택)"}
    data.json  brief.real · campaigns[].real · trendNotes.items[].real
    jipiltae.json / gemini.json  editorial.real · trend.real
  → 유튜브면 중요 장면 몇 개를 이어 붙인 짧은 반복 영상(mp4, 소리 없음)과 포스터(jpg)
    (yt-dlp가 막히면 유튜브가 공개하는 장면 썸네일 3~4장으로 이어 붙인다)
  → 기사면 대표 이미지(og:image). 기사 안에 유튜브가 박혀 있으면 영상 컷을 먼저.
  → 결과: real.img (jpg), real.video (mp4, 있으면), real.done = from
- `lunch` 칸: {"food": "김치찌개", "q": "kimchi jjigae", ...}
  → 위키미디어 공용(자유 라이선스) 사진을 골라 img/lunch/<날짜>.jpg 로 저장하고 작가·라이선스를 credit 에 적는다.
    한 번 쓴 사진은 다시 쓰지 않는다(img/lunch/used.json).
"""
import hashlib, html, io, json, os, re, shutil, subprocess, sys, tempfile, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
REAL_DIR = os.path.join(ROOT, "img", "real")
LUNCH_DIR = os.path.join(ROOT, "img", "lunch")


def get(url, timeout=25, binary=False):
    ua = "adsnews-bot/1.0 (https://news.jintar.co.kr)" if "wikimedia.org" in url else UA
    req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.6"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read(25_000_000)
    if binary:
        return data
    for enc in ("utf-8", "cp949", "euc-kr"):
        try:
            return data.decode(enc)
        except UnicodeDecodeError:
            pass
    return data.decode("utf-8", "ignore")


def yt_id(u):
    m = re.search(r"(?:youtube\.com/(?:watch\?(?:.*&)?v=|shorts/|embed/|live/)|youtu\.be/)([A-Za-z0-9_-]{11})", u or "")
    return m.group(1) if m else None


def have(*tools):
    return all(shutil.which(t) for t in tools)


def save_jpg(data, out, maxw=1200):
    from PIL import Image
    im = Image.open(io.BytesIO(data)).convert("RGB")
    if im.width < 200 or im.height < 120:
        raise ValueError("too small")
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)))
    im.save(out, "JPEG", quality=84, optimize=True, progressive=True)


def ff(*args):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args], check=True, timeout=240)


def clip_from_video(src, out_mp4, out_jpg):
    """영상에서 중요 장면 3곳(25·50·75%)을 1.8초씩 잘라 이어 붙인다."""
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src],
                               capture_output=True, text=True, timeout=60).stdout.strip() or 0)
    if dur <= 0:
        raise ValueError("no duration")
    seg = 1.8
    if dur < 8:
        starts = [0]; seg = min(dur, 6)
    else:
        starts = [max(0, dur * p - seg / 2) for p in (0.25, 0.5, 0.75)]
    tmp = tempfile.mkdtemp()
    parts = []
    for i, s in enumerate(starts):
        p = os.path.join(tmp, f"p{i}.mp4")
        ff("-ss", f"{s:.2f}", "-t", f"{seg:.2f}", "-i", src, "-an", "-vf", "scale=720:-2,fps=24,format=yuv420p",
           "-c:v", "libx264", "-crf", "30", "-preset", "veryfast", p)
        parts.append(p)
    lst = os.path.join(tmp, "l.txt")
    open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    ff("-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", out_mp4)
    ff("-ss", f"{(starts[len(starts) // 2] + seg / 2):.2f}", "-i", src, "-frames:v", "1", "-vf", "scale=1200:-2", "-q:v", "4", out_jpg)
    shutil.rmtree(tmp, ignore_errors=True)


def youtube_media(vid, base):
    """yt-dlp로 받아 장면 컷 영상을 만들고, 막히면 공개 썸네일들로 짧은 슬라이드 영상을 만든다."""
    out_mp4, out_jpg = base + ".mp4", base + ".jpg"
    url = f"https://www.youtube.com/watch?v={vid}"
    if have("yt-dlp", "ffmpeg", "ffprobe"):
        tmp = tempfile.mkdtemp()
        try:
            last = None
            for client in ("default", "tv,web_safari", "ios", "mweb", "web_embedded"):
                cmd = ["yt-dlp", "-q", "--no-warnings", "--no-playlist", "-f", "bv*[height<=480][ext=mp4]/bv*[height<=480]/b[height<=480]/b",
                       "--download-sections", "*0-150", "-o", os.path.join(tmp, "v.%(ext)s"), url]
                if client != "default":
                    cmd[1:1] = ["--extractor-args", "youtube:player_client=" + client]
                r = subprocess.run(cmd, timeout=200, capture_output=True, text=True)
                if r.returncode == 0 and any(f.startswith("v.") for f in os.listdir(tmp)):
                    break
                last = (r.stderr or "")[-200:]
            else:
                raise RuntimeError("yt-dlp: " + (last or "?"))
            src = next(os.path.join(tmp, f) for f in os.listdir(tmp) if f.startswith("v."))
            clip_from_video(src, out_mp4, out_jpg)
            if os.path.getsize(out_mp4) > 5000:
                return out_jpg, out_mp4
            raise RuntimeError("empty clip")
        except Exception as e:
            print("  yt-dlp 실패 → 썸네일로", str(e)[:200])
            youtube_media.err = str(e)[:200]
            for f in (out_mp4,):
                if os.path.exists(f) and os.path.getsize(f) < 5000:
                    os.remove(f)
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    from PIL import Image
    def fetch(name):
        try:
            b = get(f"https://i.ytimg.com/vi/{vid}/{name}.jpg", binary=True)
            return b if Image.open(io.BytesIO(b)).width >= 320 else None
        except Exception:
            return None
    cover = fetch("maxresdefault") or fetch("hq720") or fetch("sddefault") or fetch("hqdefault")
    if not cover:
        raise ValueError("no thumbnails")
    save_jpg(cover, out_jpg)
    # 유튜브가 영상 25·50·75% 지점에서 뽑아 두는 장면 컷(중요 장면)
    shots = []
    for k in (1, 2, 3):
        f = fetch(f"maxres{k}") or fetch(f"sd{k}") or fetch(f"hq{k}")
        if f:
            shots.append(f)
    frames = [cover] + shots
    print("  장면 컷", len(shots), "장")
    if len(shots) >= 2 and have("ffmpeg"):
        tmp = tempfile.mkdtemp()
        try:
            ins = []
            for i, f in enumerate([frames[0]] + shots):
                p = os.path.join(tmp, f"{i}.jpg"); save_jpg(f, p, 960); ins += ["-loop", "1", "-t", "1.6", "-i", p]
            n = len(ins) // 6
            chain, last = "", "[0:v]scale=720:406:force_original_aspect_ratio=increase,crop=720:406,setsar=1,fps=24[v0];"
            for i in range(1, n):
                last += f"[{i}:v]scale=720:406:force_original_aspect_ratio=increase,crop=720:406,setsar=1,fps=24[v{i}];"
            prev, off = "v0", 1.6 - 0.4
            for i in range(1, n):
                chain += f"[{prev}][v{i}]xfade=transition=fade:duration=0.4:offset={off:.2f}[x{i}];"
                prev, off = f"x{i}", off + 1.6 - 0.4
            ff(*ins, "-filter_complex", (last + chain).rstrip(";"), "-map", f"[{prev}]", "-an", "-c:v", "libx264", "-crf", "30",
               "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out_mp4)
            if os.path.getsize(out_mp4) > 5000:
                return out_jpg, out_mp4
        except Exception as e:
            print("  슬라이드 영상 실패", str(e)[:120]); youtube_media.err = "slides: " + str(e)[:150]
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    if os.path.exists(out_mp4) and os.path.getsize(out_mp4) < 5000:
        os.remove(out_mp4)
    return out_jpg, None


def page_media(url, base):
    h = get(url)
    vid = yt_id(h) if re.search(r"youtube\.com/embed/|youtu\.be/", h) else None
    if vid:
        try:
            return youtube_media(vid, base)
        except Exception as e:
            print("  기사 속 유튜브 실패", str(e)[:100])
    m = re.search(r'<meta[^>]+(?:property|name)=["\'](?:og:image|twitter:image)(?::src)?["\'][^>]+content=["\']([^"\']+)', h) or \
        re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\'](?:og:image|twitter:image)', h)
    if not m:
        raise ValueError("no og:image")
    img = urllib.parse.urljoin(url, html.unescape(m.group(1)))
    save_jpg(get(img, binary=True), base + ".jpg")
    return base + ".jpg", None


def domain_credit(u):
    d = urllib.parse.urlparse(u).netloc.replace("www.", "").replace("m.", "", 1)
    return {"youtube.com": "YouTube", "youtu.be": "YouTube"}.get(d, d)


def yt_search(q, must):
    """광고 영상 주소를 모를 때: 유튜브 검색 1~5위 중 제목에 must 단어가 모두 든 첫 영상."""
    if not have("yt-dlp"):
        return None
    try:
        out = subprocess.run(["yt-dlp", "--flat-playlist", "--no-warnings", "--print", "%(id)s\t%(channel)s\t%(title)s", "ytsearch5:" + q],
                             capture_output=True, text=True, timeout=90).stdout
    except Exception:
        return None
    for line in out.splitlines():
        vid, ch, title = (line.split("\t") + ["", ""])[:3]
        if len(vid) == 11 and all(m.lower() in title.lower() for m in must):
            print("  검색 →", vid, ch, title[:60])
            yt_search.last = (ch or "").strip()
            return "https://www.youtube.com/watch?v=" + vid
    return None


def fill_real(R):
    if not isinstance(R, dict) or not R.get("from"):
        return False
    rel = lambda p: os.path.relpath(p, ROOT).replace(os.sep, "/") if p else None
    if R.get("done") == R["from"] and R.get("img") and os.path.exists(os.path.join(ROOT, R["img"])):
        return False
    if not have("yt-dlp", "ffmpeg") and (R["from"].startswith("ytsearch:") or yt_id(R["from"])):
        print("  yt-dlp/ffmpeg 없음 → 다음 실행에서", R["from"])
        return False
    os.makedirs(REAL_DIR, exist_ok=True)
    base = os.path.join(REAL_DIR, hashlib.sha1(R["from"].encode()).hexdigest()[:12])
    print("real:", R["from"])
    try:
        cached_video = os.path.exists(base + ".mp4") and os.path.getsize(base + ".mp4") > 5000
        src0 = R.get("link") or R["from"]
        if os.path.exists(base + ".jpg") and (cached_video or not yt_id(src0) or R.get("err")):
            jpg, mp4 = base + ".jpg", (base + ".mp4" if os.path.exists(base + ".mp4") and os.path.getsize(base + ".mp4") > 5000 else None)
        else:
            src = R["from"]
            if src.startswith("ytsearch:"):
                src = yt_search(src[9:], R.get("must") or []) or R.get("alt")
                if not src:
                    raise ValueError("no matching video and no alt")
            v = yt_id(src)
            jpg, mp4 = youtube_media(v, base) if v else page_media(src, base)
            if src != R["from"]:
                R["link"] = src
    except Exception as e:
        print("  실패:", str(e)[:150])
        R["tries"] = int(R.get("tries") or 0) + 1
        return True
    R["img"] = rel(jpg)
    if mp4:
        R["video"] = rel(mp4)
        R.pop("err", None)
    else:
        R.pop("video", None)
        if getattr(youtube_media, "err", ""):
            R["err"] = youtube_media.err
    youtube_media.err = ""
    if R.get("link") and "youtube.com" in R["link"] and getattr(yt_search, "last", ""):
        R["credit"] = "YouTube · " + yt_search.last
    R.setdefault("credit", domain_credit(R.get("link") or R["from"]))
    R["done"] = R["from"]
    return True


def strip_tags(t):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html.unescape(t or ""))).strip()


def fill_lunch(L):
    if not isinstance(L, dict) or not L.get("food") or not L.get("date") or int(L.get("tries") or 0) >= 4:
        return False
    out = os.path.join(LUNCH_DIR, L["date"] + ".jpg")
    rel = os.path.relpath(out, ROOT).replace(os.sep, "/")
    if L.get("img") == rel and os.path.exists(out) and L.get("imgFor") == L["food"]:
        return False
    os.makedirs(LUNCH_DIR, exist_ok=True)
    used_p = os.path.join(LUNCH_DIR, "used.json")
    used = json.load(open(used_p)) if os.path.exists(used_p) else []
    prev = [u for u in used if u.get("date") == L["date"] and u.get("food") == L["food"] and u.get("credit")]
    if prev and os.path.exists(out):  # 원고가 다시 쓰여 칸이 지워졌으면 같은 사진을 다시 붙인다
        L.update(img=rel, imgFor=L["food"], credit=prev[-1]["credit"], creditUrl=prev[-1].get("url", ""))
        return True
    used_titles = {u.get("title") for u in used}
    terms = [t for t in [L.get("q"), L.get("qEn"), L.get("food"), (L.get("food") or "") + " food"] if t]
    for term in terms:
        api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=30"
               "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1200&gsrsearch=" + urllib.parse.quote("filetype:bitmap " + term))
        try:
            pages = (json.loads(get(api)).get("query") or {}).get("pages") or {}
        except Exception as e:
            print("  commons 실패", e); L["err"] = "commons: " + str(e)[:120]; continue
        cands = sorted(pages.values(), key=lambda p: p.get("index", 99))
        for p in cands:
            ii = (p.get("imageinfo") or [{}])[0]
            meta = ii.get("extmetadata") or {}
            lic = strip_tags((meta.get("LicenseShortName") or {}).get("value", ""))
            if p.get("title") in used_titles or ii.get("mime") not in ("image/jpeg", "image/png"):
                continue
            if (ii.get("width") or 0) < 800 or not re.search(r"CC|Public domain|PD|CC0", lic, re.I):
                continue
            try:
                save_jpg(get(ii.get("thumburl") or ii["url"], binary=True), out)
            except Exception as e:
                print("  사진 받기 실패", e); continue
            artist = strip_tags((meta.get("Artist") or {}).get("value", ""))[:60]
            L["img"] = rel; L["imgFor"] = L["food"]; L.pop("err", None); L.pop("tries", None)
            L["credit"] = " · ".join(x for x in (artist, lic, "Wikimedia Commons") if x)
            L["creditUrl"] = ii.get("descriptionurl") or ""
            used.append({"date": L["date"], "title": p.get("title"), "food": L["food"], "credit": L["credit"], "url": L["creditUrl"]})
            json.dump(used, open(used_p, "w"), ensure_ascii=False, indent=1)
            print("lunch:", L["food"], "→", p.get("title"))
            return True
    print("lunch: 알맞은 사진 없음", L.get("food"))
    L.setdefault("err", "no matching photo")
    L["tries"] = int(L.get("tries") or 0) + 1
    return True


def main():
    files = {k: os.path.join(ROOT, k) for k in ("data.json", "jipiltae.json", "gemini.json")}
    docs = {k: json.load(open(p, encoding="utf-8")) for k, p in files.items() if os.path.exists(p)}
    changed = set()
    D = docs.get("data.json") or {}
    targets = [("data.json", (D.get("brief") or {}).get("real"))]
    targets += [("data.json", c.get("real")) for c in D.get("campaigns") or []]
    targets += [("data.json", t.get("real")) for t in (D.get("trendNotes") or {}).get("items") or []]
    for k in ("jipiltae.json", "gemini.json"):
        X = docs.get(k) or {}
        targets += [(k, (X.get("editorial") or {}).get("real")), (k, (X.get("trend") or {}).get("real"))]
    for k, R in targets:
        if R and int(R.get("tries") or 0) < 4 and fill_real(R):
            changed.add(k)
    if fill_lunch(D.get("lunch")):
        changed.add("data.json")
    for k in changed:
        json.dump(docs[k], open(files[k], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("저장:", k)


if __name__ == "__main__":
    main()
