"""Find videos that are rising *today* (KST) on Korean YouTube.

Runs from the GitHub Action about every 30 minutes. It searches YouTube
(upload date: last 24 hours, sorted by views) for a set of broad Korean
queries and keeps the Korean, non-kids results in live.json["disc"]:

  disc = {date, at, items: {id: {t, ch, fmt, pub, kind, since0}}}

kind is "ad" (brand / campaign film) or "gen". since0 is true when the video
was published after 00:00 KST today, so its whole view count is today's.
fetch_views.py then reads live view counts for these ids as well, and the
page ranks everything by views gained today.
"""
import json, os, re, sys, time, urllib.request
from datetime import datetime, timezone, timedelta

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import yt

KST = timezone(timedelta(hours=9))
HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36",
       "Accept-Language": "ko-KR,ko;q=0.9", "Content-Type": "application/json"}
CTX = {"client": {"clientName": "WEB", "clientVersion": "2.20250925.01.00", "hl": "ko", "gl": "KR"}}
TODAY_BY_VIEWS = "CAMSAggC"   # upload date: last 24h, sort: view count
GEN_Q = ["ㅋㅋ", "뉴스", "자막뉴스", "예능", "하이라이트", "브이로그", "먹방", "MV", "드라마", "리뷰", "챌린지",
         "축구", "야구", "아시안게임", "게임", "쇼츠", "요리", "여행", "리액션", "숏폼"]
AD_Q = ["TVCF", "CF", "광고 영상", "캠페인 영상", "브랜드 필름"]
# Major Korean advertisers: their own channels' uploads count as 광고 영상.
# name -> extra lowercase tokens that appear in their channel names
BRANDS = {"삼성전자": ["samsung"], "LG전자": ["lg global", "lg전자", "lge"], "현대자동차": ["hyundai"], "기아": ["kia"],
          "제네시스": ["genesis"], "BMW": ["bmw"], "메르세데스-벤츠": ["mercedes", "벤츠"], "SK텔레콤": ["sk telecom", "skt"],
          "KT": ["kt "], "LG유플러스": ["lg u+", "lgu+", "유플러스"], "쿠팡": ["coupang"], "배달의민족": ["배민", "baemin"],
          "토스": ["toss"], "카카오뱅크": ["kakaobank"], "네이버": ["naver"], "농심": ["nongshim"], "오뚜기": ["ottogi"],
          "하이트진로": ["진로", "jinro", "hite"], "롯데칠성": ["lotte chilsung"], "CJ제일제당": ["cj cheiljedang", "비비고"],
          "아모레퍼시픽": ["amorepacific"], "올리브영": ["oliveyoung", "olive young"], "무신사": ["musinsa"], "코웨이": ["coway"],
          "삼성생명": [], "한화생명": ["hanwha life"], "교보생명": [], "삼성화재": [], "DB손해보험": ["db손보"], "현대해상": [],
          "KB국민은행": ["kb국민", "kbstar"], "신한은행": ["shinhan"], "하나은행": ["hana bank"], "우리은행": [],
          "맥도날드": ["mcdonald"], "버거킹": ["burger king"], "스타벅스": ["starbucks"], "나이키": ["nike"],
          "컬리": ["kurly"], "당근": ["daangn", "karrot"], "야놀자": ["yanolja"], "여기어때": [], "한국타이어": ["hankook tire"],
          "넥슨": ["nexon"], "엔씨소프트": ["ncsoft"], "넷마블": ["netmarble"], "대한항공": ["korean air"], "동원": ["dongwon"],
          "빙그레": ["binggrae"], "오리온": ["orion"], "롯데웰푸드": [], "SK매직": [], "청호나이스": [], "바디프랜드": ["bodyfriend"]}
THIS_MONTH = "EgIIBA%3D%3D"
SHORTS = "EgIQCQ=="          # type: Shorts (relevance order; the page ranks by today's live gain)
SHORTS_Q = ["ㅋㅋ", "#shorts 한국", "쇼츠 웃긴", "챌린지", "먹방 쇼츠", "예능 쇼츠", "축구 쇼츠", "아이돌 쇼츠"]
_OE = {}


def channel_of(vid):
    if vid in _OE:
        return _OE[vid]
    try:
        req = urllib.request.Request(f"https://www.youtube.com/oembed?url=https://www.youtube.com/shorts/{vid}&format=json", headers=HDR)
        with urllib.request.urlopen(req, timeout=8) as r:
            _OE[vid] = json.loads(r.read()).get("author_name", "")
    except Exception:
        _OE[vid] = ""
    return _OE[vid]


# 이름이 흔한 말이라 남의 채널 이름에도 자주 쓰이는 브랜드('시골집은 여기어때'·'정치야놀자'): 이름에 공식·코리아 같은 꼬리말만 붙은 채널만 인정
PHRASE = {"여기어때", "야놀자", "당근", "토스", "컬리", "동원", "기아", "오리온"}


def brand_of(ch, verified=False, strict=True):
    """이 채널이 어느 광고주의 공식 채널인가. 이름만 겹치는 채널(촌집 여기어때·경제야놀자·kt 롤스터)은 None."""
    for b, alias in BRANDS.items():
        names = {yt.norm(x) for x in [b] + alias if len(yt.norm(x)) >= 2}
        if yt.is_official(ch, names, verified and b not in PHRASE, strict=strict or b in PHRASE):
            return b
    return None


KIDS = re.compile(r"키즈|동요|유아|아기|어린이|핑크퐁|코코비|베베핀|뽀로로|타요|kids|nursery|baby", re.I)
ADW = re.compile(r"TVCF|TV\s?CF|\d+\s?(초|s|sec)\s?(광고|CF|ver)?\b|광고\s?영상|캠페인\s?(영상|필름)|브랜드\s?필름|Brand ?Film|본편|(main|full)\s?(film|ver)|풀\s?버전", re.I)
# 광고주 채널에 올라오지만 광고 영상은 아닌 것
NOT_FILM = re.compile(r"리뷰|review|예고편|직캠|하이라이트|녹음|비하인드|메이킹|behind|making|인터뷰|\bep\.?\s?\d|\d+\s?[부화회]\b|관전|라이브|\blive\b|뉴스|전시장|"
                      r"\bvs\b|승리|경기|브이로그|vlog|먹방|웨비나|세미나|강연|박사|교수|발표회|현장|스케치|sketch|사용법|설명서|튜토리얼|가격|옵션|쇼츠\s?모음|cf\s?촬영|촬영\s?현장", re.I)


# 광고주 채널이 아닌 곳의 영상은 광고 표시가 분명할 때만, 그리고 옛 광고 모음·광고 소개 채널은 뺀다
ADW_STRONG = re.compile(r"TVCF|TV\s?CF|광고\s?영상|캠페인\s?(영상|필름)|브랜드\s?필름|Brand ?Film|\d+초\s?광고", re.I)
ARCHIVE = re.compile(r"archive|아카이브|광고로\s?보는|광고홍보|추억|옛날|레전드\s?광고|모음|cf\s?외|\b(19[5-9]\d|200\d|201\d|202[0-4])\b|[5-9]0년대", re.I)


def is_ad(title, ch, brand, dur=None):
    if brand:
        return ad_film(title, dur, True)
    return bool(ADW_STRONG.search(title)) and ad_film(title, dur) and not ARCHIVE.search(title + " " + ch) and not yt.NOT_BRAND_CH.search(ch)


def ad_film(title, dur=None, brand=False):
    """광고 영상인가. 광고 표시(TVCF·30초·본편…)가 있거나, 광고주 공식 채널의 3분 이하 영상이면서 콘텐츠물이 아닌 것."""
    if NOT_AD.search(title):
        return False
    if ADW.search(title):
        return not re.search(r"cf\s?촬영|비하인드|메이킹|예고편", title, re.I)
    return bool(brand) and not NOT_FILM.search(title) and (dur is None or dur <= 180)


NOT_AD = re.compile(r"광고\s?X|광고\s?아님|광고 들어온|공익광고|리뷰|리액션|반응", re.I)
HANGUL = re.compile(r"[가-힣]")


def post(body):
    req = urllib.request.Request("https://www.youtube.com/youtubei/v1/search?prettyPrint=false",
                                 data=json.dumps(dict(body, context=CTX)).encode(), headers=HDR)
    with urllib.request.urlopen(req, timeout=8) as r:
        return json.loads(r.read())


def walk(o, key, out):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == key:
                out.append(v)
            else:
                walk(v, key, out)
    elif isinstance(o, list):
        for v in o:
            walk(v, key, out)
    return out


def txt(o):
    if not o:
        return ""
    return o.get("simpleText") or "".join(r.get("text", "") for r in o.get("runs", []))


def hours_ago(s):
    m = re.search(r"(\d+)\s*(분|시간|일)", s or "")
    if not m:
        return None
    n = int(m.group(1))
    return {"분": n / 60, "시간": n, "일": n * 24}[m.group(2)]


def upload_date(pub, now):
    """Approximate upload date (YYYY-MM-DD) from '3일 전', '2주 전', '1개월 전'."""
    m = re.search(r"(\d+)\s*(분|시간|일|주|개월)", pub or "")
    if not m:
        return None
    n = int(m.group(1))
    h = {"분": n / 60, "시간": n, "일": n * 24, "주": n * 24 * 7, "개월": n * 24 * 30}[m.group(2)]
    return (now - timedelta(hours=h)).strftime("%Y-%m-%d")


def verified(v):
    return "VERIFIED" in json.dumps(v.get("ownerBadges") or [])


def recheck(M, items, cur):
    """예전 기준으로 담긴 것 정리: 제목으로 먼저 거르고, 채널 이름(cn)이 없는 것은 조회수 많은 순으로 확인해 공식 채널이 아니면 뺀다."""
    n0 = len(M)
    for pool in (M, items):
        for k in list(pool):
            x = pool[k]
            if pool is items and x.get("kind") != "ad":
                continue
            b = x["ch"] if x.get("ch") in BRANDS else None
            if not is_ad(x.get("t") or "", x.get("cn") or x.get("ch") or "", b) or (b in PHRASE and x.get("cn") and brand_of(x["cn"]) != b):
                del pool[k]
    todo = sorted({k: 1 for p in (M, items) for k, x in p.items()
                   if not x.get("cn") and x.get("ch") in BRANDS and (p is M or x.get("kind") == "ad")}, key=lambda k: -cur.get(k, 0))
    from concurrent.futures import ThreadPoolExecutor
    batch = todo[:400]
    with ThreadPoolExecutor(max_workers=8) as ex:
        info = list(ex.map(yt.oembed, batch))
    seen = len(batch)
    if batch and not any(info):
        print("disc recheck: 채널 확인 응답 없음, 다음에 다시"); return
    for k, o in zip(batch, info):
        for pool in (M, items):
            x = pool.get(k)
            if not x:
                continue
            if o is None:                       # 비공개·삭제됐거나 응답이 없음: 다음에 다시
                x["miss"] = int(x.get("miss") or 0) + 1
                if x["miss"] >= 3:
                    del pool[k]
            elif brand_of(o["ch"], strict=False) != x["ch"]:
                del pool[k]
            else:
                x["cn"] = o["ch"][:40]; x.pop("miss", None)
    print("disc recheck: adMonth", n0, "->", len(M), "| 채널 확인", seen, "/", len(todo))


def main():
    live = json.load(open("live.json", encoding="utf-8"))
    now = datetime.now(KST)
    today = now.strftime("%Y-%m-%d")
    d = live.get("disc") or {}
    if d.get("date") != today:
        d = {"date": today, "items": {}, "prev": d.get("items", {})}
    elif d.get("at") and (now - datetime.fromisoformat(d["at"])).total_seconds() < 25 * 60:
        print("disc: recent, skip"); return
    since_midnight = now.hour + now.minute / 60
    t0 = time.time()
    # ad videos uploaded in the last 31 days (kept across days) for the 1-month ranking
    M = live.get("adMonth") or {}
    cutoff = (now - timedelta(days=31)).strftime("%Y-%m-%d")
    M = {k: v for k, v in M.items() if v.get("ud", "") >= cutoff}
    recheck(M, d["items"], (live.get("views") or {}).get("cur") or {})
    found = 0
    for q, kind in [(q, "gen") for q in GEN_Q] + [(q, "ad") for q in AD_Q]:
        if time.time() - t0 > 90:
            break
        try:
            j = post({"query": q, "params": TODAY_BY_VIEWS})
        except Exception as e:
            print("disc", q, "failed:", e); continue
        for v in walk(j, "videoRenderer", [])[:12]:
            vid, title, ch = v.get("videoId"), txt(v.get("title")), txt(v.get("ownerText"))
            pub = txt(v.get("publishedTimeText"))
            if not vid or "스트리밍" in pub or "예정" in pub:
                continue
            if not (HANGUL.search(title) or HANGUL.search(ch)) or KIDS.search(title + " " + ch):
                continue
            b = brand_of(ch, verified(v))
            if is_ad(title, ch, b, yt.secs(txt(v.get("lengthText")))):
                k = "ad"
            elif b:
                k = None      # 광고주 채널이지만 광고 영상은 아닌 콘텐츠
            elif kind == "gen":
                k = "gen"
            else:
                k = None
            if not k:
                continue
            h = hours_ago(pub)
            if k == "ad":
                M[vid] = {"t": title[:80], "ch": b or ch[:40], "cn": ch[:40], "ud": upload_date(pub, now) or now.strftime("%Y-%m-%d")}
            it = d["items"].get(vid) or {"t": title[:80], "ch": (b if k == "ad" and b else ch)[:40], "cn": ch[:40], "fmt": "영상", "kind": k,
                                         "since0": h is not None and h < since_midnight}
            d["items"][vid] = it
            found += 1
    # popular Korean Shorts (candidates; ranked on the page by views gained today)
    for q in SHORTS_Q:
        if time.time() - t0 > 120:
            break
        try:
            j = post({"query": q, "params": SHORTS})
        except Exception as e:
            print("disc shorts", q, "failed:", e); continue
        for lv in walk(j, "shortsLockupViewModel", [])[:10]:
            m = re.search(r'"videoId":"([A-Za-z0-9_-]{11})"', json.dumps(lv))
            acc = lv.get("accessibilityText") or ""
            if not m:
                continue
            vid = m.group(1)
            title = re.split(r",\s*조회수", acc)[0].strip()
            if vid in d["items"] or not HANGUL.search(title) or KIDS.search(title):
                continue
            ch = channel_of(vid)
            if KIDS.search(ch) or brand_of(ch, strict=False) or ADW_STRONG.search(title):
                continue
            d["items"][vid] = {"t": re.sub(r"#\S+", "", title).strip()[:80], "ch": ch[:40], "fmt": "쇼츠", "kind": "gen", "since0": False}
            found += 1
    # sweep major advertisers' own channels (uploads this week)
    for b in BRANDS:
        if time.time() - t0 > 170:
            print("disc: time budget reached"); break
        try:
            j = post({"query": b, "params": THIS_MONTH.replace("%3D", "=")})
        except Exception as e:
            print("disc brand", b, "failed:", e); continue
        for v in walk(j, "videoRenderer", [])[:10]:
            vid, title, ch = v.get("videoId"), txt(v.get("title")), txt(v.get("ownerText"))
            pub = txt(v.get("publishedTimeText"))
            if not vid or "스트리밍" in pub or brand_of(ch, verified(v)) != b:
                continue
            if not is_ad(title, ch, b, yt.secs(txt(v.get("lengthText")))):
                continue
            h = hours_ago(pub)
            ud = upload_date(pub, now)
            if ud:
                M[vid] = {"t": title[:80], "ch": b, "cn": ch[:40], "ud": ud}
            if h is not None and h <= 24 * 7 and vid not in d["items"]:
                d["items"][vid] = {"t": title[:80], "ch": b, "cn": ch[:40], "fmt": "영상", "kind": "ad",
                                   "since0": h < since_midnight}
                found += 1
    # keep the list bounded: newest first discovered are kept
    if len(d["items"]) > 220:
        d["items"] = dict(list(d["items"].items())[-220:])
    d["at"] = now.isoformat(timespec="minutes")
    live["disc"] = d
    live["adMonth"] = M
    json.dump(live, open("live.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("disc:", found, "hits,", len(d["items"]), "kept")


if __name__ == "__main__":
    main()
