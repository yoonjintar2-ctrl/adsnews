#!/usr/bin/env python3
"""실제 광고 이미지·장면 컷, 온라인 반응(유튜브 댓글 후보), 점심 메뉴 사진을 받아 온다.

원고(data.json · jipiltae.json · gemini.json)에는 링크·검색어만 적고, 이 스크립트가 GitHub Action 안에서
공개 자료를 받아 저장소에 넣는다. 12/29 개편: '공식 채널 우선' 선별, 기사 사진 고르기, 출처 이름, 캐시 복원, 댓글 후보.

■ real 칸 (원고가 적는 것)
    from    유튜브 영상 주소 | "ytsearch:<검색어>" | 기사 주소
    must    영상 제목(또는 채널)에 꼭 들어가야 하는 낱말 1~2개
    brand   광고주 이름(캠페인은 그 캠페인의 brand 를 자동으로 씀), aka: 영어 이름·서브 브랜드 등 채널 이름에 쓰일 별칭
    alt     그 광고를 다룬 기사 주소(영상을 못 찾으면 이 기사의 사진을 쓴다)
    pick    (검수 뒤) 후보 중 이 영상으로 바꿔라 — 유튜브 영상 ID
    bad     (검수 뒤) 쓰지 말 것 — 이유. 이 칸이 있으면 손대지 않고, 지면은 삽화로 돌아간다
■ 이 스크립트가 채우는 것
    img, video(장면 컷 반복 영상), link, credit, vid, title, channel, official, src(yt|article), w, h, cands(검색 후보 5개), done, tries, err
  영상 파일은 받지 않는다. 유튜브가 공개하는 대표 썸네일과 25·50·75% 지점 장면 썸네일만 써서 천천히 넘어가는 반복 영상을 만든다.
■ 검색 후보 고르기: 광고주 공식 채널(이름 일치·인증 배지) > 광고 전문 채널 > 그 밖. 뉴스·가십·리액션·재업로드는 쓰지 않고 기사 사진으로 넘어간다.
■ live.json["reactsPool"]: 오늘의 캠페인·사설 영상의 인기 댓글 후보(편집자가 이 중에서 골라 data.json reacts 에 옮긴다)
■ lunch 칸: 위키백과 대표 사진 → 위키미디어 공용 검색 순으로 자유 라이선스 사진을 고른다(한 번 쓴 사진은 다시 쓰지 않는다).
"""
import hashlib, html, io, json, math, os, re, shutil, subprocess, sys, tempfile, time, urllib.parse, urllib.request
from datetime import datetime, timezone, timedelta

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import yt

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36"
REAL_DIR = os.path.join(ROOT, "img", "real")
LUNCH_DIR = os.path.join(ROOT, "img", "lunch")
KST = timezone(timedelta(hours=9))
T0 = time.time()
BUDGET = 420          # 한 번 실행에 쓰는 시간(초). 넘으면 남은 칸은 다음 실행(5분 뒤)에서.


def left():
    return BUDGET - (time.time() - T0)


def get(url, timeout=15, binary=False, limit=12_000_000):
    ua = "adsnews-bot/1.0 (https://news.jintar.co.kr)" if re.search(r"wiki[mp]edia\.org", url) else UA
    req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.6"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read(limit)
    if binary:
        return data
    for enc in ("utf-8", "cp949", "euc-kr"):
        try:
            return data.decode(enc)
        except UnicodeDecodeError:
            pass
    return data.decode("utf-8", "ignore")


def yt_id(u):
    m = re.search(r"(?:youtube(?:-nocookie)?\.com/(?:watch\?(?:[^\"'\s]*&)?v=|shorts/|embed/|live/|v/)|youtu\.be/)([A-Za-z0-9_-]{11})", u or "")
    return m.group(1) if m else None


def have(*tools):
    return all(shutil.which(t) for t in tools)


def rel(p):
    return os.path.relpath(p, ROOT).replace(os.sep, "/") if p else None


# ───────── 그림 다루기 ─────────
def open_img(b):
    from PIL import Image
    im = Image.open(io.BytesIO(b))
    im.load()
    return im.convert("RGB")


def trim_bars(im):
    """유튜브 4:3 썸네일의 위아래(또는 좌우) 검은 띠를 잘라 낸다."""
    from PIL import ImageStat
    g = im.convert("L")
    w, h = g.size

    def dark(box):
        st = ImageStat.Stat(g.crop(box))
        return st.mean[0] < 14 and st.stddev[0] < 7
    top = bot = lft = rgt = 0
    step = max(2, h // 90)
    while top < h * 0.3 and dark((0, top, w, top + step)):
        top += step
    while bot < h * 0.3 and dark((0, h - bot - step, w, h - bot)):
        bot += step
    stepx = max(2, w // 120)
    while lft < w * 0.35 and dark((lft, 0, lft + stepx, h)):
        lft += stepx
    while rgt < w * 0.35 and dark((w - rgt - stepx, 0, w - rgt, h)):
        rgt += stepx
    if top + bot < h * 0.04:
        top = bot = 0
    if lft + rgt < w * 0.04:
        lft = rgt = 0
    if top or bot or lft or rgt:
        im = im.crop((lft, top, w - rgt, h - bot))
    return im


def dull(im):
    """거의 검거나 한 가지 색뿐인 장면(화면 전환 중)인가."""
    from PIL import ImageStat
    st = ImageStat.Stat(im.convert("L").resize((64, 36)))
    return st.mean[0] < 20 or st.stddev[0] < 11


def ahash(im):
    g = im.convert("L").resize((9, 8))
    px = list(g.getdata())
    bits = 0
    for r in range(8):
        for c in range(8):
            bits = (bits << 1) | (1 if px[r * 9 + c] > px[r * 9 + c + 1] else 0)
    return bits


def similar(a, b, tol=7):
    return bin(ahash(a) ^ ahash(b)).count("1") <= tol


def save_jpg(im, out, maxw=1280):
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)))
    im.save(out, "JPEG", quality=85, optimize=True, progressive=True)
    return im.size


def ff(*args, timeout=240):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args], check=True, timeout=timeout)


def slides(frames, out_mp4, per=3.4, fade=0.9):
    """장면 사진들을 천천히 다가가며(켄 번스) 부드럽게 넘어가는 소리 없는 반복 영상으로."""
    if len(frames) < 2 or not have("ffmpeg"):
        return False
    W, H = (960, 540) if min(f.width for f in frames) >= 900 else (720, 406)
    fps = 24
    D = int(per * fps)
    tmp = tempfile.mkdtemp()
    try:
        ins, flt = [], ""
        for i, f in enumerate(frames):
            # 화면 비율에 맞춰 가운데를 채워 자른다
            r = max(W / f.width, H / f.height)
            g = f.resize((max(W, round(f.width * r)), max(H, round(f.height * r))))
            x, y = (g.width - W) // 2, (g.height - H) // 2
            g = g.crop((x, y, x + W, y + H))
            p = os.path.join(tmp, "%d.jpg" % i)
            g.save(p, "JPEG", quality=92)
            ins += ["-i", p]
            z = "1+0.07*on/%d" % D if i % 2 == 0 else "1.07-0.07*on/%d" % D
            flt += ("[%d:v]scale=%d:%d,zoompan=z='%s':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=%d:s=%dx%d:fps=%d,"
                    "setsar=1,format=yuv420p[v%d];" % (i, W * 2, H * 2, z, D, W, H, fps, i))
        prev, off = "v0", per - fade
        for i in range(1, len(frames)):
            flt += "[%s][v%d]xfade=transition=fade:duration=%.2f:offset=%.2f[x%d];" % (prev, i, fade, off, i)
            prev, off = "x%d" % i, off + per - fade
        for crf in ("29", "34"):
            ff(*ins, "-filter_complex", flt.rstrip(";"), "-map", "[%s]" % prev, "-an", "-c:v", "libx264", "-crf", crf,
               "-preset", "veryfast", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out_mp4)
            if os.path.getsize(out_mp4) < 1_500_000:
                break
        return os.path.getsize(out_mp4) > 5000
    except Exception as e:
        print("  슬라이드 영상 실패", str(e)[:160])
        if os.path.exists(out_mp4):
            os.remove(out_mp4)
        return False
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


# ───────── 유튜브: 후보 고르기 ─────────
GENERIC = {"광고", "캠페인", "영상", "브랜드", "필름", "새", "신규", "공개", "cf", "tvcf", "tv", "ad", "campaign", "film", "official",
           "2025", "2026", "2027", "편", "본편", "티저"}
AD_MARK = re.compile(r"tvcf|\bcf\b|광고|캠페인|campaign|브랜드\s?필름|brand\s?film|\bfilm\b|필름|\d+\s?(초|s|sec)\b|본편|론칭|launch|official", re.I)
NEG_STRONG = re.compile(r"리액션|reaction|직캠|fancam|모음|해석|분석|리뷰|후기|논란|충격|근황|소름|총정리|요약|루머|열애|결별|\?!|!!|속보|단독|"
                        r"뉴스|news|ost|가사|lyrics|1시간|playlist|플레이리스트|cover|커버|따라\s?하기|패러디|parody|반응", re.I)
NEG_MILD = re.compile(r"비하인드|behind|메이킹|making|인터뷰|interview|라이브|live|촬영\s?현장|스케치|sketch|ep\.?\s?\d|\d+\s?[부화]\b|예고", re.I)
NEWS_CH = re.compile(r"뉴스|news|일보|신문|경제\s?tv|방송|ytn|jtbc|kbs|mbc|sbs|mbn|채널a|tv조선|연합|한경|매경|머니투데이|이데일리|cbs|ebs|obs|tbs|"
                     r"리뷰|review|이슈|issue|연예|가십|썰|secrets|tv$", re.I)
TRADE_CH = re.compile(r"tvcf|광고정보센터|adic|매드타임스|mad\s?times|ap신문|브랜드브리프|제일기획|cheil|이노션|innocean|hsad|대홍기획|daehong|"
                      r"오리콤|oricom|tbwa|sm\s?c&c|돌고래유괴단|이제석|펜타클|차이커뮤니케이션|스튜디오좋|디마이너스원|아이디엇|ideot", re.I)


def qtokens(q):
    return [t for t in (yt.norm(x) for x in re.split(r"\s+", q or "")) if len(t) >= 2 and t not in GENERIC]


def names_for(ctx):
    names = yt.brand_names(ctx.get("brand"), ctx.get("aka"))
    try:
        from discover import BRANDS
        for b, alias in BRANDS.items():
            nb = yt.norm(b)
            if nb in names or any(yt.norm(a) in names for a in alias if len(yt.norm(a)) >= 3):
                names |= {nb} | {yt.norm(a) for a in alias if len(yt.norm(a)) >= 2}
    except Exception:
        pass
    return names


FORM = re.compile(r"\b(full|short|main|teaser)\s*(ver|version|film)|\b\d{1,2}\s?(s|sec|초)\b|tvcf|풀\s?버전|가로형|세로형|본편", re.I)
LIVE = {}


def brand_form(c, names):
    """모회사·계열 채널에 올라온 광고 영상(예: '소노호텔앤리조트'의 '[이수지X비발디파크] … (Full ver.)').
    제목에 브랜드 이름과 광고 판형 표시가 함께 있고, 짧고, 최근이며, 실제로 널리 집행돼 조회수가 붙은 것만."""
    title, ch, d = c.get("title") or "", c.get("ch") or "", c.get("dur")
    tl = yt.norm(title)
    return bool(any(len(n) >= 3 and n in tl for n in names) and FORM.search(title) and d and d <= 120 and (c.get("views") or 0) >= 30000
                and c.get("days") is not None and c["days"] <= 60 and not NEG_STRONG.search(title) and not NEWS_CH.search(ch) and not yt.NOT_BRAND_CH.search(ch))


def pool_videos(names):
    """live.json 이 모아 둔 '광고주 공식 채널의 최근 31일 영상' 가운데 이 브랜드 것(검색에 안 걸리는 본편을 찾는다)."""
    cur = (LIVE.get("views") or {}).get("cur") or {}
    now, out = datetime.now(KST).date(), []
    for vid, x in list((LIVE.get("adMonth") or {}).items()):
        if not x.get("cn") or yt.norm(x.get("ch")) not in names:
            continue
        try:
            days = (now - datetime.strptime(x.get("ud", ""), "%Y-%m-%d").date()).days
        except ValueError:
            days = None
        out.append({"id": vid, "title": x.get("t") or "", "ch": x["cn"], "verified": True, "dur": None, "views": cur.get(vid) or 0,
                    "ago": "%s일 전" % days if days is not None else "", "days": days, "live": False})
    return out


def score(c, names, qtok):
    title, ch = c.get("title") or "", c.get("ch") or ""
    tl = yt.norm(title)
    off = yt.is_official(ch, names, c.get("verified"))
    trade = bool(TRADE_CH.search(ch)) and not off
    s = 45 if off else (22 if trade else (6 if c.get("verified") else 0))
    if qtok:
        s += round(28 * sum(1 for t in qtok if t in tl) / len(qtok))
    d = c.get("dur")
    s += -8 if d is None else -25 if d < 5 else 14 if d <= 200 else 4 if d <= 420 else -12 if d <= 900 else -35
    if AD_MARK.search(title):
        s += 8
    if NEG_STRONG.search(title):
        s -= 40
    elif NEG_MILD.search(title):
        s -= 15
    if not off and not trade and NEWS_CH.search(ch):
        s -= 35
    if c.get("live"):
        s -= 50
    days = c.get("days")
    if days is not None:
        s += 8 if days <= 45 else -25 if days > 365 else -10 if days > 120 else 0
    s += min(6, int(math.log10((c.get("views") or 0) + 1)))
    form = not off and brand_form(c, names)
    if form:
        s += 20
    ok = (off and s >= 35) or (trade and s >= 45) or (form and s >= 55) or \
         (s >= 72 and not NEG_STRONG.search(title) and not NEWS_CH.search(ch) and (d is None or d <= 420))
    return s, off, ok


def has_must(c, must, names=(), qtok=()):
    """영상 제목에 must 낱말이 다 있나. 광고주 쪽 최근 영상은 이름을 다르게 붙이는 일이 많아(기사 '위시 테일' ↔ 영상 'WISHING STAR')
    브랜드 이름 말고 다른 검색어(모델 이름 등)가 제목에 하나라도 있으면 통과시킨다."""
    hay = yt.norm((c.get("title") or "") + " " + (c.get("ch") or ""))
    if all(yt.norm(m) in hay for m in (must or []) if yt.norm(m)):
        return True
    if c.get("days") is None or c["days"] > 60 or not (yt.is_official(c.get("ch"), names, c.get("verified")) or brand_form(c, names)):
        return False
    tl = yt.norm(c.get("title"))
    return any(t in tl for t in qtok if not any(t in n or n in t for n in names))


def pick_video(q, must, ctx):
    """검색해서 가장 알맞은 광고 영상을 고른다. → (고른 후보 또는 None, 후보 요약 목록)"""
    names, qtok = names_for(ctx), qtokens(q)
    try:
        res = yt.search(q, limit=14)
    except Exception as e:
        print("  검색 실패", str(e)[:100])
        return None, None
    rows, ids = [], {c["id"] for c in res}
    res += [c for c in pool_videos(names) if c["id"] not in ids]
    for c in res:
        if not has_must(c, must, names, qtok):
            continue
        s, off, ok = score(c, names, qtok)
        rows.append(dict(c, s=s, off=off, ok=ok))
    rows.sort(key=lambda r: (-r["s"], -(r.get("views") or 0)))
    cands = [{"id": r["id"], "t": r["title"][:70], "ch": r["ch"][:40], "dur": r.get("dur"), "v": r.get("views"), "ago": r.get("ago"),
              "s": r["s"], "off": r["off"]} for r in rows[:5]]
    best = next((r for r in rows if r["ok"]), None)
    for r in rows[:5]:
        print("   %s %3d %s | %s | %s" % ("✔" if r is best else " ", r["s"], "공식" if r["off"] else "    ", r["ch"][:20], r["title"][:50]))
    return best, cands


def youtube_assets(vid, official):
    """공개 썸네일로 대표컷과 장면들을 모은다. → (대표컷, [장면…]) 없으면 (None, [])"""
    def load(*names):
        for n in names:
            b = yt.thumb(vid, n)
            if not b:
                continue
            try:
                im = trim_bars(open_img(b))
            except Exception:
                continue
            if im.width >= 320 and im.height >= 170:
                return im
        return None
    cover = load("maxresdefault", "sddefault", "hqdefault")
    shots = []
    for k in (1, 2, 3):
        f = load("maxres%d" % k, "sd%d" % k, "hq%d" % k)
        if f is not None and not dull(f) and not any(similar(f, g) for g in shots):
            shots.append(f)
    # 공식 채널이 만든 대표 썸네일은 키비주얼이라 그대로 쓰고, 그 밖의 채널은 글자를 덧씌운 썸네일일 수 있어 영상 속 장면을 대표컷으로 쓴다
    if cover is None or (not official and shots):
        poster = shots[len(shots) // 2] if shots else cover
    else:
        poster = cover
    if poster is None:
        return None, []
    seq = [poster] + [f for f in shots if f is not poster and not similar(f, poster)]
    if official and cover is not None and poster is not cover and not any(similar(cover, g) for g in seq):
        seq.append(cover)
    return poster, seq


# ───────── 기사: 사진 고르기 ─────────
SRCN = {"daily.hankooki.com": "데일리한국", "sports.hankooki.com": "스포츠한국", "biz.chosun.com": "조선비즈", "news.nate.com": "네이트뉴스",
        "nate.com": "네이트뉴스", "openads.co.kr": "오픈애즈", "i-boss.co.kr": "아이보스", "newspim.com": "뉴스핌", "madtimes.co.kr": "매드타임스",
        "fnnews.com": "파이낸셜뉴스", "ditoday.com": "디지털 인사이트", "news1.kr": "뉴스1", "zdnet.co.kr": "지디넷코리아", "wikitree.co.kr": "위키트리",
        "etoday.co.kr": "이투데이", "asiae.co.kr": "아시아경제", "hankyung.com": "한국경제", "ajunews.com": "아주경제", "sentv.co.kr": "서울경제TV",
        "g-enews.com": "글로벌이코노믹", "ddaily.co.kr": "디지털데일리", "hankooki.com": "한국일보", "etnews.com": "전자신문", "nasmedia.co.kr": "나스미디어",
        "asiatoday.co.kr": "아시아투데이", "lawissue.co.kr": "로이슈", "the-pr.co.kr": "더피알", "newsis.com": "뉴시스", "econovill.com": "이코노믹리뷰",
        "khan.co.kr": "경향신문", "starnewskorea.com": "스타뉴스", "newdaily.co.kr": "뉴데일리", "venturesquare.net": "벤처스퀘어",
        "brandbrief.co.kr": "브랜드브리프", "donga.com": "동아일보", "consumernews.co.kr": "소비자가만드는신문", "thebigdata.co.kr": "빅데이터뉴스",
        "heraldcorp.com": "헤럴드경제", "seoul.co.kr": "서울신문", "megaeconomy.co.kr": "메가경제", "viva100.com": "브릿지경제", "insight.co.kr": "인사이트",
        "newstap.co.kr": "뉴스탭", "mtn.co.kr": "머니투데이방송", "segye.com": "세계일보", "ftoday.co.kr": "파이낸셜투데이", "apnews.kr": "AP신문",
        "mt.co.kr": "머니투데이", "hansbiz.co.kr": "한스경제", "tenasia.co.kr": "텐아시아", "press9.kr": "프레스나인", "dailian.co.kr": "데일리안",
        "mydaily.co.kr": "마이데일리", "medipana.com": "메디파나뉴스", "sedaily.com": "서울경제", "newswire.co.kr": "뉴스와이어", "fntimes.com": "한국금융신문",
        "nextdaily.co.kr": "넥스트데일리", "korea.kr": "정책브리핑", "nocutnews.co.kr": "노컷뉴스", "betanews.net": "베타뉴스", "tf.co.kr": "더팩트",
        "digitaltoday.co.kr": "디지털투데이", "mobiinside.co.kr": "모비인사이드", "edaily.co.kr": "이데일리", "joynews24.com": "조이뉴스24",
        "wowtv.co.kr": "한국경제TV", "thelec.kr": "디일렉", "businesspost.co.kr": "비즈니스포스트", "isplus.com": "일간스포츠", "inews24.com": "아이뉴스24",
        "newsen.com": "뉴스엔", "munhwa.com": "문화일보", "economytalk.kr": "이코노미톡뉴스", "yna.co.kr": "연합뉴스", "mk.co.kr": "매일경제",
        "chosun.com": "조선일보", "joongang.co.kr": "중앙일보", "hani.co.kr": "한겨레", "bloter.net": "블로터", "adic.co.kr": "광고정보센터",
        "kmib.co.kr": "국민일보", "newsworks.co.kr": "뉴스웍스", "dt.co.kr": "디지털타임스", "sisajournal.com": "시사저널", "ohmynews.com": "오마이뉴스",
        "youtube.com": "YouTube", "youtu.be": "YouTube"}


def site_name(url, og_site=""):
    host = urllib.parse.urlparse(url).netloc.lower()
    host = re.sub(r"^www\.", "", host)
    h = host
    while h:
        if h in SRCN:
            return SRCN[h]
        if "." not in h:
            break
        h = h.split(".", 1)[1]
    s = re.split(r"\s+[-|:–]\s+", html.unescape(og_site or "").strip())[0].strip()
    if 2 <= len(s) <= 22:
        return s
    core = re.sub(r"^(m|news|biz|view|n|mobile)\.", "", host)
    return re.sub(r"\.(co\.kr|or\.kr|go\.kr|com|net|kr|org)$", "", core)


def meta(h, key):
    m = re.search(r'<meta[^>]+(?:property|name)=["\']%s["\'][^>]*?content=["\']([^"\']+)' % re.escape(key), h, re.I) or \
        re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]*?(?:property|name)=["\']%s["\']' % re.escape(key), h, re.I)
    return html.unescape(m.group(1)).strip() if m else ""


BODY_PAT = re.compile(r'<(?:div|article|section)[^>]+(?:id|class|itemprop)=["\'][^"\']*(article-view-content-div|articleBody|article_body|article-body|'
                      r'articeBody|news_body|newsct_article|article_view|articleView|view_con|article_txt|article_content|article-content|news_content|'
                      r'newsContent|content_view|view_content|post-content|entry-content|art_body|article__body|viewContent|news_view|article_cont|'
                      r'detail_body|view_txt|cont_view|read_body|news_cnt_detail|articleCont)[^"\']*["\']', re.I)
SKIP_IMG = re.compile(r"logo|icon|btn|button|banner|sprite|blank|spacer|profile|reporter|byline|emoticon|sns|share|kakao|facebook|twitter|"
                      r"googleplay|appstore|/ads?/|ad[_-]|pixel|1x1|loading|placeholder|\.gif(\?|$)|\.svg(\?|$)|data:image", re.I)


def article_info(url):
    h = get(url, limit=1_500_000)
    m = BODY_PAT.search(h)
    body = h[m.start():m.start() + 120_000] if m else ""
    imgs = []
    og = meta(h, "og:image") or meta(h, "twitter:image") or meta(h, "twitter:image:src")
    if og:
        imgs.append(og)
    for tag in re.findall(r"<img\b[^>]*>", body or "", re.I)[:40]:
        for a in ("data-src", "data-original", "data-lazy-src", "src"):
            mm = re.search(r'\b%s=["\']([^"\']+)' % a, tag, re.I)
            if mm and not SKIP_IMG.search(mm.group(1)):
                imgs.append(html.unescape(mm.group(1)))
                break
    seen, out = set(), []
    for u in imgs:
        u = urllib.parse.urljoin(url, u.strip())
        if u.startswith("http") and u not in seen:
            seen.add(u)
            out.append(u)
    # 기사 본문에 박힌 유튜브(본문을 못 찾으면 iframe 으로 박힌 것만)
    src = body or " ".join(re.findall(r"<iframe\b[^>]*>", h, re.I))
    vids = list(dict.fromkeys(re.findall(r"(?:youtube(?:-nocookie)?\.com/embed/|youtu\.be/|youtube\.com/watch\?v=)([A-Za-z0-9_-]{11})", src)))[:4]
    return {"imgs": out[:8], "vids": vids, "site": site_name(url, meta(h, "og:site_name")), "title": meta(h, "og:title")}


def best_image(urls):
    """기사 사진 후보 중 지면에 쓸 만한 한 장. 너무 작거나 길쭉한 것은 뺀다."""
    best, got = None, 0
    for i, u in enumerate(urls[:6]):
        if left() < 30:
            break
        try:
            im = open_img(get(u, timeout=10, binary=True, limit=10_000_000))
        except Exception:
            continue
        got += 1
        w, h = im.size
        ar = w / max(1, h)
        if w < 480 or h < 270 or ar < 0.55 or ar > 2.5:
            continue
        sc = min(w, 1600) * min(h, 1200) * (1.15 if 1.2 <= ar <= 1.95 else 1.0) * (1.0 - 0.03 * i)
        if best is None or sc > best[0] * 1.15:      # 비슷하면 앞쪽(대표) 사진
            best = (sc, im, u)
    return (best[1], best[2], got) if best else (None, None, got)


# ───────── real 칸 채우기 ─────────
def key_of(R):
    return hashlib.sha1((R["from"] + ("|pick:" + R["pick"] if R.get("pick") else "")).encode()).hexdigest()[:12]


OUT_KEYS = ("img", "video", "link", "credit", "vid", "title", "channel", "official", "src", "w", "h")


def restore(R, base):
    """원고가 다시 쓰이며 지워진 칸을 캐시(옆 파일)에서 되살린다."""
    side = base + ".json"
    if not (os.path.exists(side) and os.path.exists(base + ".jpg")):
        return False
    try:
        M = json.load(open(side, encoding="utf-8"))
    except Exception:
        return False
    ch = False
    for k in OUT_KEYS + ("cands",):
        if k in M and R.get(k) in (None, "") and M[k] not in (None, ""):
            R[k] = M[k]; ch = True
    if not R.get("video") and "video" in R:
        del R["video"]; ch = True
    if R.get("done") != R["from"]:
        R["done"] = R["from"]; ch = True
    return ch


def fill_real(R, ctx):
    if not isinstance(R, dict) or not R.get("from") or R.get("bad"):
        return False
    os.makedirs(REAL_DIR, exist_ok=True)
    base = os.path.join(REAL_DIR, key_of(R))
    if os.path.exists(base + ".json") and os.path.exists(base + ".jpg"):
        return restore(R, base)
    # 옆 파일(.json)이 없으면 아직 안 받았거나 12/29 이전 방식으로 받은 것 → 새 기준으로 (다시) 고른다
    if int(R.get("tries") or 0) >= 6 or left() < 60:
        return False
    print("real:", R["from"], "| 브랜드", ctx.get("brand") or "-")
    ctx = dict(ctx, aka=(ctx.get("aka") or []) + (R.get("aka") or []))
    if R.get("brand"):
        ctx["brand"] = R["brand"]
    names = names_for(ctx)
    src, vid, info, cands, official = R["from"], None, None, None, False
    st = {"net": False}          # 통신 문제로 못 한 것인지(다음에 다시), 찾아봤는데 알맞은 게 없는 것인지 구분

    def load_article(u):
        try:
            a = article_info(u)
        except Exception:
            st["net"] = True
            raise
        a["url"] = u
        return a
    try:
        if R.get("pick"):
            vid = R["pick"]
        elif src.startswith("ytsearch:"):
            best, cands = pick_video(src[9:].strip(), R.get("must"), ctx)
            if cands is None:
                st["net"] = True
            if best:
                vid, official, info = best["id"], best["off"], {"title": best["title"], "ch": best["ch"]}
        else:
            vid = yt_id(src)
        art = None
        if not vid:
            a_url = R.get("alt") if src.startswith("ytsearch:") else src
            if a_url and a_url.startswith("http"):
                try:
                    art = load_article(a_url)
                except Exception:
                    if not ctx.get("photo"):
                        raise
                    st["net"] = False      # 매체가 접속을 막음(403 등): 같은 기사의 포털 사진을 쓴다
                    art = {"imgs": [ctx["photo"]], "vids": [], "site": site_name(a_url), "title": "", "url": a_url}
                # 기사에 박힌 영상이 이 광고가 맞는지(제목·채널에 must·브랜드·검색어가 있는지) 확인하고 쓴다
                want = [yt.norm(m) for m in (R.get("must") or [])] + list(names) + qtokens(src[9:] if src.startswith("ytsearch:") else "")
                for v in art["vids"]:
                    oe = yt.oembed(v)
                    hay = yt.norm((oe or {}).get("title", "") + (oe or {}).get("ch", ""))
                    if oe and any(w and w in hay for w in want) and not NEG_STRONG.search(oe["title"]):
                        vid, info = v, oe
                        break
        poster, seq = (None, [])
        if vid:
            info = info or yt.oembed(vid) or {}
            official = official or yt.is_official(info.get("ch", ""), names) or bool(R.get("pick"))
            poster, seq = youtube_assets(vid, official)
            if poster is None:
                st["net"] = True          # 고른 영상의 썸네일을 못 받음: 통신 문제일 수 있다
        M = {"from": R["from"]}
        if poster is not None:
            M.update(src="yt", vid=vid, link="https://www.youtube.com/watch?v=" + vid, title=(info.get("title") or "")[:90],
                     channel=(info.get("ch") or "")[:50], official=bool(official),
                     credit="YouTube" + (" · " + info["ch"][:40] if info.get("ch") else ""))
        else:
            if art is None:
                a_url = R.get("alt") or (None if src.startswith("ytsearch:") or yt_id(src) else src)
                if not a_url:
                    raise ValueError("알맞은 영상이 없고 대신 쓸 기사(alt)도 없음")
                art = load_article(a_url)
            poster, _, got = best_image(art["imgs"])
            if poster is None:
                if art["imgs"] and not got:
                    st["net"] = True
                raise ValueError("기사에 쓸 만한 사진이 없음")
            seq = []
            M.update(src="article", link=art["url"], credit=art["site"], title=(art.get("title") or "")[:90])
        M["w"], M["h"] = save_jpg(poster, base + ".jpg")
        M["img"] = rel(base + ".jpg")
        if len(seq) >= 2 and slides(seq, base + ".mp4"):
            M["video"] = rel(base + ".mp4")
        elif os.path.exists(base + ".mp4"):
            os.remove(base + ".mp4")
        if cands:
            M["cands"] = cands
        json.dump(M, open(base + ".json", "w", encoding="utf-8"), ensure_ascii=False)
    except Exception as e:
        print("  실패%s:" % ("(통신, 다음에 다시)" if st["net"] else ""), str(e)[:150])
        if not st["net"]:
            for k in OUT_KEYS + ("done",):      # 찾아봤지만 새 기준에 맞는 것이 없다: 확인 못 한 예전 그림은 내린다(지면은 기사 사진·삽화로)
                R.pop(k, None)
        R["tries"] = int(R.get("tries") or 0) + 1
        R["err"] = ("통신: " if st["net"] else "") + str(e)[:110]
        if cands:
            R["cands"] = cands
        return True
    for k in OUT_KEYS + ("cands", "err", "tries"):
        R.pop(k, None)
    for k in OUT_KEYS + ("cands",):
        if M.get(k) not in (None, ""):
            R[k] = M[k]
    R["done"] = R["from"]
    print("  →", M.get("src"), M.get("credit"), "| 영상" if M.get("video") else "| 사진", "| 공식" if M.get("official") else "")
    return True


# ───────── 온라인 반응 후보(유튜브 인기 댓글) ─────────
def clean_comment(t):
    t = re.sub(r"\s+", " ", t or "").strip()
    if not t or len(t) < 6 or len(t) > 160 or re.search(r"https?://|www\.|@\w{3,}", t):
        return None
    if not re.search(r"[가-힣]", t):
        return None
    return t


def collect_reacts(D, live):
    """오늘의 캠페인(과 사설) 영상의 인기 댓글을 live.json['reactsPool'] 에 모아 둔다. 편집자가 여기서 골라 싣는다."""
    pool = live.get("reactsPool") or {}
    want = {}
    camps = D.get("campaigns") or []
    feat = next((c for c in camps if c.get("feature")), None)

    def add(label, R, extra=0):
        if not isinstance(R, dict) or R.get("bad"):
            return
        if R.get("vid"):
            want.setdefault(R["vid"], {"for": label, "title": R.get("title", ""), "channel": R.get("channel", "")})
            # 같은 채널이 올린 같은 캠페인의 다른 편(본편 댓글이 닫혀 있을 때 대신)
            for c in [c for c in R.get("cands") or [] if c.get("id") != R["vid"] and c.get("ch") == R.get("channel")
                      and (yt.ago_days(c.get("ago")) or 999) <= 45][:extra]:
                want.setdefault(c["id"], {"for": label, "title": c.get("t", ""), "channel": c.get("ch", "")})
    add("feature", (feat or {}).get("real"), 2)
    add("brief", (D.get("brief") or {}).get("real"), 1)
    i = camps.index(feat) if feat else -1
    for c in camps[i + 1:i + 5]:
        add("camp", c.get("real"))
    now = datetime.now(KST)
    out, changed = {}, False
    for vid, m in want.items():
        old = pool.get(vid)
        fresh = old and old.get("at") and (now - datetime.fromisoformat(old["at"])).total_seconds() < (3 * 3600 if old.get("items") or (old.get("status") in ("blocked", "off") and not (os.environ.get("YT_API_KEY") and old["status"] == "blocked")) else 1800)
        if fresh or left() < 40:
            if old:
                out[vid] = old
            continue
        items, status = yt.comments(vid, limit=60)
        rows = []
        for c in items:
            t = clean_comment(c.get("t"))
            if t and not c.get("creator"):
                rows.append({"t": t, "likes": c.get("likes") or 0, "ago": c.get("ago") or ""})
        rows.sort(key=lambda r: -r["likes"])
        out[vid] = dict(m, at=now.isoformat(timespec="minutes"), status=status, url="https://www.youtube.com/watch?v=" + vid, items=rows[:30])
        changed = True
        print("reacts:", vid, status, len(rows), "개")
    if set(out) != set(pool):
        changed = True
    if changed:
        live["reactsPool"] = out
    return changed


# ───────── 점심 사진 ─────────
def strip_tags(t):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html.unescape(t or ""))).strip()


def commons_info(titles):
    api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1280&titles="
           + urllib.parse.quote("|".join(titles)))
    pages = (json.loads(get(api)).get("query") or {}).get("pages") or {}
    return [p for p in pages.values() if p.get("imageinfo")]


def lunch_candidates(L):
    """(점수, 공용 파일 정보) 후보들: 위키백과 그 음식 문서의 대표 사진이 가장 믿을 만하다."""
    food, q, q2 = L.get("food") or "", L.get("q") or L.get("qEn") or "", L.get("q2") or ""
    out = []
    for lang, title in (("ko", food), ("en", q)):
        if not title:
            continue
        try:
            j = json.loads(get("https://%s.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=%s"
                               % (lang, urllib.parse.quote(title))))
            for p in ((j.get("query") or {}).get("pages") or {}).values():
                if p.get("pageimage"):
                    for info in commons_info(["File:" + p["pageimage"]]):
                        out.append((100 if lang == "ko" else 90, info))
        except Exception as e:
            print("  위키백과", lang, "실패", str(e)[:80])
    # 공용 검색: 정확한 이름(q·음식 이름) → 그래도 없으면 넓은 이름(q2, 예: 꼬막비빔밥 → bibimbap)
    for term, base_score in ((q, 40), (food, 40), (q2, 15)):
        if not term:
            continue
        toks = [t for t in re.split(r"[\s\-_]+", term.lower()) if len(t) >= 3] or [term.lower()]
        try:
            api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=30"
                   "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1280&gsrsearch=" + urllib.parse.quote("filetype:bitmap " + term))
            pages = (json.loads(get(api)).get("query") or {}).get("pages") or {}
        except Exception as e:
            print("  공용 검색 실패", str(e)[:80]); L["err"] = "commons: " + str(e)[:100]
            continue
        for p in sorted(pages.values(), key=lambda p: p.get("index", 99)):
            ii = (p.get("imageinfo") or [{}])[0]
            meta_ = ii.get("extmetadata") or {}
            name = (p.get("title") or "").lower().replace("-", " ").replace("_", " ")
            desc = strip_tags((meta_.get("ImageDescription") or {}).get("value", "") + " " + (meta_.get("Categories") or {}).get("value", "")).lower().replace("-", " ")
            hit_t = sum(1 for t in toks if t in name)
            hit_d = sum(1 for t in toks if t in desc)
            if hit_t + hit_d < min(2, len(toks)) and hit_t == 0:
                continue          # 제목·설명에 그 음식 이름이 없으면 다른 음식일 가능성이 크다(12/14 어묵탕 → 샐러드 사진)
            out.append((base_score + 12 * hit_t + 4 * hit_d - p.get("index", 30) * 0.3, p))
    return out


def fill_lunch(L):
    if not isinstance(L, dict) or not L.get("food") or not L.get("date") or int(L.get("tries") or 0) >= 4 or left() < 45:
        return False
    out = os.path.join(LUNCH_DIR, L["date"] + ".jpg")
    relp = rel(out)
    if L.get("img") == relp and os.path.exists(out) and L.get("imgFor") == L["food"]:
        return False
    os.makedirs(LUNCH_DIR, exist_ok=True)
    used_p = os.path.join(LUNCH_DIR, "used.json")
    used = json.load(open(used_p, encoding="utf-8")) if os.path.exists(used_p) else []
    prev = [u for u in used if u.get("date") == L["date"] and u.get("food") == L["food"] and u.get("credit")]
    if prev and os.path.exists(out):      # 원고가 다시 쓰여 칸이 지워졌으면 같은 사진을 다시 붙인다
        L.update(img=relp, imgFor=L["food"], credit=prev[-1]["credit"], creditUrl=prev[-1].get("url", ""))
        return True
    used_titles = {u.get("title") for u in used}
    best = None
    for sc, p in lunch_candidates(L):
        ii = (p.get("imageinfo") or [{}])[0]
        meta_ = ii.get("extmetadata") or {}
        lic = strip_tags((meta_.get("LicenseShortName") or {}).get("value", ""))
        w, h = ii.get("width") or 0, ii.get("height") or 0
        if p.get("title") in used_titles or ii.get("mime") not in ("image/jpeg", "image/png"):
            continue
        if w < 800 or h < 500 or not re.search(r"CC|Public domain|PD", lic, re.I) or re.search(r"\bNC\b|\bND\b", lic):
            continue
        ar = w / max(1, h)
        sc += (6 if 1.15 <= ar <= 1.9 else -10 if ar < 0.9 else 0) + (3 if w >= 1600 else 0)
        if best is None or sc > best[0]:
            best = (sc, p, ii, meta_, lic)
    if best:
        sc, p, ii, meta_, lic = best
        try:
            save_jpg(open_img(get(ii.get("thumburl") or ii["url"], binary=True, timeout=25)), out, maxw=1280)
        except Exception as e:
            print("  사진 받기 실패", e); best = None
    if not best:
        print("lunch: 알맞은 사진 없음", L.get("food"))
        L.setdefault("err", "no matching photo")
        L["tries"] = int(L.get("tries") or 0) + 1
        return True
    artist = strip_tags((meta_.get("Artist") or {}).get("value", ""))[:60]
    L["img"] = relp; L["imgFor"] = L["food"]; L.pop("err", None); L.pop("tries", None)
    L["credit"] = " · ".join(x for x in (artist, lic, "Wikimedia Commons") if x)
    L["creditUrl"] = ii.get("descriptionurl") or ""
    used.append({"date": L["date"], "title": p.get("title"), "food": L["food"], "credit": L["credit"], "url": L["creditUrl"]})
    json.dump(used, open(used_p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("lunch:", L["food"], "→", p.get("title"), "(점수 %.0f)" % sc)
    return True


def targets(docs):
    D = docs.get("data.json") or {}
    b = D.get("brief") or {}
    out = [("data.json", b.get("real"), {"brand": (b.get("real") or {}).get("brand")})]
    camps = D.get("campaigns") or []
    # 오늘의 캠페인 → 함께 볼 캠페인 → 나머지 순으로(시간이 모자라면 눈에 띄는 칸부터)
    for c in sorted(camps, key=lambda c: 0 if c.get("feature") else 1):
        out.append(("data.json", c.get("real"), {"brand": c.get("brand")}))
    for t in (D.get("trendNotes") or {}).get("items") or []:
        out.append(("data.json", t.get("real"), {"brand": (t.get("real") or {}).get("brand")}))
    for k in ("jipiltae.json", "gemini.json"):
        X = docs.get(k) or {}
        for part in ("editorial", "trend"):
            R = (X.get(part) or {}).get("real")
            out.append((k, R, {"brand": (R or {}).get("brand")}))
    photos = {x.get("url"): x["photo"] for x in camps + (D.get("live") or []) if str(x.get("photo") or "").startswith("http")}
    out = [(k, R, ctx) for k, R, ctx in out if isinstance(R, dict) and R.get("from")]
    for _, R, ctx in out:
        ctx["photo"] = photos.get(R.get("alt")) or photos.get(R["from"])
    return out


def main():
    files = {k: os.path.join(ROOT, k) for k in ("data.json", "jipiltae.json", "gemini.json")}
    docs = {k: json.load(open(p, encoding="utf-8")) for k, p in files.items() if os.path.exists(p)}
    changed = set()
    lp = os.path.join(ROOT, "live.json")
    try:
        LIVE.update(json.load(open(lp, encoding="utf-8")))
    except Exception as e:
        print("live.json 읽기 실패", str(e)[:80])
    for k, R, ctx in targets(docs):
        try:
            if fill_real(R, ctx):
                changed.add(k)
        except Exception as e:
            print("real 오류", str(e)[:150])
    D = docs.get("data.json") or {}
    try:
        if fill_lunch(D.get("lunch")):
            changed.add("data.json")
    except Exception as e:
        print("lunch 오류", str(e)[:150])
    for k in changed:
        json.dump(docs[k], open(files[k], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        print("저장:", k)
    try:
        live = json.load(open(lp, encoding="utf-8"))
        if collect_reacts(D, live):
            json.dump(live, open(lp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            print("저장: live.json (reactsPool)")
    except Exception as e:
        print("reacts 오류", str(e)[:150])


if __name__ == "__main__":
    main()
