"""유튜브 공개 정보 읽기 — 검색 결과·영상 제목/채널·공개 썸네일·댓글.

로그인이나 키 없이, 유튜브 사이트가 스스로 쓰는 공개 응답만 읽는다(fetch_views.py·fill_desc.py 와 같은 방식).
영상 파일은 받지 않는다. 광고 장면은 유튜브가 공개하는 썸네일(대표컷 + 25·50·75% 지점 장면)만 쓴다.
"""
import io, json, os, re, urllib.error, urllib.parse, urllib.request

HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128 Safari/537.36",
       "Accept-Language": "ko-KR,ko;q=0.9", "Cookie": "CONSENT=YES+1; SOCS=CAI", "Content-Type": "application/json"}
CTX = {"client": {"clientName": "WEB", "clientVersion": "2.20250925.01.00", "hl": "ko", "gl": "KR"}}


def post(ep, body, timeout=10):
    req = urllib.request.Request("https://www.youtube.com/youtubei/v1/%s?prettyPrint=false" % ep,
                                 data=json.dumps(dict(body, context=CTX)).encode(), headers=HDR)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode("utf-8", "replace"))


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
    if isinstance(o, str):
        return o
    return o.get("simpleText") or o.get("content") or "".join(r.get("text", "") for r in o.get("runs", []))


def secs(s):
    """'1:02:03' → 3723, '0:30' → 30."""
    p = [int(x) for x in re.findall(r"\d+", s or "")]
    if not p or len(p) > 3:
        return None
    n = 0
    for x in p:
        n = n * 60 + x
    return n


def num(s):
    """'조회수 1,234회' → 1234, '123만' → 1230000, '1.2천' → 1200, '3.4K' → 3400."""
    s = str(s or "").replace(",", "")
    m = re.search(r"([\d.]+)\s*(억|만|천|[KkMmBb])?", s)
    if not m:
        return 0
    try:
        v = float(m.group(1))
    except ValueError:
        return 0
    mul = {"억": 1e8, "만": 1e4, "천": 1e3, "k": 1e3, "m": 1e6, "b": 1e9}.get((m.group(2) or "").lower(), 1)
    return int(v * mul)


def ago_days(s):
    """'3일 전' → 3, '2주 전' → 14, '5시간 전' → 0.2. 모르면 None."""
    m = re.search(r"(\d+)\s*(초|분|시간|일|주|개월|달|년|second|minute|hour|day|week|month|year)", s or "")
    if not m:
        return None
    n = int(m.group(1))
    return n * {"초": 0, "분": 1 / 1440, "시간": 1 / 24, "일": 1, "주": 7, "개월": 30, "달": 30, "년": 365,
                "second": 0, "minute": 1 / 1440, "hour": 1 / 24, "day": 1, "week": 7, "month": 30, "year": 365}[m.group(2)]


def search(q, limit=12, params=None):
    """검색 결과 영상 목록: [{id,title,ch,verified,dur,views,ago,days,live}]"""
    body = {"query": q}
    if params:
        body["params"] = params
    j = post("search", body)
    out = []
    for v in walk(j, "videoRenderer", []):
        vid = v.get("videoId")
        if not vid:
            continue
        badges = json.dumps(v.get("ownerBadges") or [])
        ago = txt(v.get("publishedTimeText"))
        out.append({"id": vid, "title": txt(v.get("title")), "ch": txt(v.get("ownerText")) or txt(v.get("longBylineText")),
                    "verified": "VERIFIED" in badges, "dur": secs(txt(v.get("lengthText"))),
                    "views": num(txt(v.get("viewCountText"))), "ago": ago, "days": ago_days(ago),
                    "live": ("스트리밍" in ago) or ("LIVE" in json.dumps(v.get("badges") or [])) or not v.get("lengthText")})
        if len(out) >= limit:
            break
    return out


def oembed(vid):
    """영상의 공개 제목·채널(퍼가기 정보). 비공개·삭제·퍼가기 금지면 None."""
    try:
        req = urllib.request.Request("https://www.youtube.com/oembed?format=json&url=" +
                                     urllib.parse.quote("https://www.youtube.com/watch?v=" + vid, safe=""), headers=HDR)
        with urllib.request.urlopen(req, timeout=8) as r:
            j = json.loads(r.read().decode("utf-8", "replace"))
        return {"title": j.get("title") or "", "ch": j.get("author_name") or ""}
    except Exception:
        return None


def thumb(vid, name, timeout=10):
    """공개 썸네일 한 장(bytes). 없으면 None. name: maxresdefault·sddefault·hqdefault·maxres1~3·sd1~3·hq1~3"""
    try:
        req = urllib.request.Request("https://i.ytimg.com/vi/%s/%s.jpg" % (vid, name), headers={"User-Agent": HDR["User-Agent"]})
        with urllib.request.urlopen(req, timeout=timeout) as r:
            b = r.read(6_000_000)
        return b if len(b) > 2500 else None      # 2~3KB 이하는 '영상 없음' 회색 그림
    except Exception:
        return None


def parse_comments(j):
    out = []
    for e in walk(j, "commentEntityPayload", []):
        p = e.get("properties") or {}
        t = txt(p.get("content")).strip()
        if not t or (p.get("replyLevel") or 0) > 0:
            continue
        tb, a = e.get("toolbar") or {}, e.get("author") or {}
        out.append({"t": t, "likes": num(tb.get("likeCountNotliked") or tb.get("likeCountLiked")), "ago": p.get("publishedTime") or "",
                    "creator": bool(a.get("isCreator")), "replies": num(tb.get("replyCount"))})
    if not out:      # 예전 응답 형태
        for c in walk(j, "commentRenderer", []):
            t = txt(c.get("contentText")).strip()
            if t:
                out.append({"t": t, "likes": num(txt(c.get("voteCount"))), "ago": txt(c.get("publishedTimeText")),
                            "creator": bool(c.get("authorIsChannelOwner")), "replies": int(c.get("replyCount") or 0)})
    return out


def api_comments(vid, key, limit):
    """유튜브 공식 Data API v3 commentThreads (1회 1유닛, 하루 무료 한도 10,000유닛)."""
    q = urllib.parse.urlencode({"part": "snippet", "videoId": vid, "order": "relevance", "maxResults": min(100, limit), "textFormat": "plainText", "key": key})
    try:
        with urllib.request.urlopen("https://www.googleapis.com/youtube/v3/commentThreads?" + q, timeout=12) as r:
            j = json.loads(r.read().decode("utf-8", "replace"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        m = re.search(r'"reason":\s*"(\w+)"', body)
        why = m.group(1) if m else str(e.code)
        return [], "off" if why == "commentsDisabled" else "err:api " + why
    except Exception as e:
        return [], "err:api " + type(e).__name__      # 주소에 키가 들어 있으니 오류 원문은 남기지 않는다
    out = []
    for it in j.get("items") or []:
        c = ((it.get("snippet") or {}).get("topLevelComment") or {}).get("snippet") or {}
        out.append({"t": c.get("textOriginal") or c.get("textDisplay") or "", "likes": int(c.get("likeCount") or 0), "ago": (c.get("publishedAt") or "")[:10],
                    "creator": ((c.get("authorChannelId") or {}).get("value") == c.get("channelId")) if c.get("channelId") else False,
                    "replies": int((it.get("snippet") or {}).get("totalReplyCount") or 0)})
    return out, "ok" if out else "empty"


def comments(vid, limit=40):
    """영상의 인기 댓글. → (목록, 상태) 상태: ok · off(댓글 닫힘) · no-token · empty · blocked · err:…
    저장소 비밀값 YT_API_KEY(유튜브 공식 Data API 키)가 있으면 공식 API로 읽는다. 없으면 공개 응답을 한 번 시도하고, 거부되면 그만둔다."""
    key = os.environ.get("YT_API_KEY")
    if key:
        return api_comments(vid, key, limit)
    try:
        j = post("next", {"videoId": vid})
    except Exception as e:
        return [], "blocked" if "403" in str(e) or "429" in str(e) else "err:" + str(e)[:80]
    toks = []
    for sec in walk(j, "itemSectionRenderer", []):
        if "comment" in str(sec.get("sectionIdentifier") or "") or "comment" in str(sec.get("targetId") or ""):
            if "댓글이 사용 중지" in json.dumps(sec, ensure_ascii=False):
                return [], "off"
            for c in walk(sec, "continuationCommand", []):
                if c.get("token"):
                    toks.append(c["token"])
    if not toks:
        for p in walk(j, "engagementPanelSectionListRenderer", []):
            if "comment" in str(p.get("panelIdentifier") or "") + str(p.get("targetId") or ""):
                for c in walk(p, "continuationCommand", []):
                    if c.get("token") and c["token"] not in toks:
                        toks.append(c["token"])
    if not toks:
        return [], "no-token"
    last = "empty"
    for t in toks[:3]:
        try:
            k = post("next", {"continuation": t})
        except Exception as e:
            last = "err:" + str(e)[:80]
            continue
        items = parse_comments(k)
        if items:
            return items[:limit], "ok"
        msg = " ".join(dict.fromkeys(txt(m.get("text")) for m in walk(k, "messageRenderer", []) if m.get("text")))[:80]
        if re.search(r"사용\s?중지|사용할 수 없|turned off|disabled", msg):
            return [], "off"
        # 왜 비었는지 남긴다: 안내 문구, 없으면 응답에 든 항목 이름
        last = "empty:" + (msg or ",".join(sorted({x for x in re.findall(r'"(\w*[Cc]omment\w*)"', json.dumps(k))})[:8]) or "%d bytes" % len(json.dumps(k)))
    return [], last


# ───────── 공식 채널 판별 ─────────
def norm(s):
    return re.sub(r"[^0-9a-z가-힣]", "", str(s or "").lower())


AFFIX = ["officialchannel", "공식채널", "official", "공식", "korea", "코리아", "대한민국", "한국", "global", "글로벌", "worldwide",
         "channel", "채널", "youtube", "유튜브", "group", "그룹", "주식회사", "company", "corp", "inc", "ltd", "newsroom", "뉴스룸",
         "brand", "브랜드", "tv", "티비", "kr", "co"]
# 브랜드 이름이 들어 있어도 광고주 공식 채널이 아닌 곳(구단·팬·언론·리뷰)
NOT_BRAND_CH = re.compile(r"e스포츠|esports|e-sports|이글스|위즈|트윈스|라이온즈|자이언츠|랜더스|타이거즈|베어스|히어로즈|다이노스|농구|배구|축구|야구|"
                          r"구단|\bfc\b|rolster|롤스터|소닉붐|블루팡스|썬더스|팬\s?채널|fan\b|직캠|fancam|뉴스|news|일보|신문|방송|리뷰|review|"
                          r"먹방|부동산|촌집|전원주택|경제|주식|재테크|증권가|브이로그|vlog|플레이리스트|playlist|쿠팡플레이|coupang\s?play", re.I)


def brand_names(brand, aka=None):
    """브랜드 이름과 별칭을 비교용 토막으로. '동서식품 카누' → {'동서식품카누','동서식품','카누'}"""
    names = set()
    for b in [brand] + list(aka or []):
        b = str(b or "").strip()
        if not b:
            continue
        n = norm(b)
        if len(n) >= 2:
            names.add(n)
        for part in re.split(r"[\s·/&,()x×]+", b):
            p = norm(part)
            if len(p) >= 2 and not re.fullmatch(r"(the|and|korea|코리아|그룹|group|주식회사)", p):
                names.add(p)
    return names


def _only_affix(rest):
    rest = rest or ""
    moved = True
    while rest and moved:
        moved = False
        for a in AFFIX:
            if rest.startswith(a):
                rest = rest[len(a):]; moved = True; break
            if rest.endswith(a):
                rest = rest[:-len(a)]; moved = True; break
    return rest == ""


def is_official(ch, names, verified=False, strict=False):
    """채널 이름이 이 브랜드의 공식 채널로 보이나.
    strict(넓게 훑는 수집용): 이름+흔한 꼬리말(공식·Korea·TV…)뿐이거나, 이름이 들어 있고 인증 배지가 있을 때만.
    느슨(특정 캠페인 검색용): 위에 더해, 4자 이상(영문 6자 이상) 이름이 들어 있으면 공식으로 본다."""
    if not ch or not names or NOT_BRAND_CH.search(ch):
        return False
    n = norm(ch)
    toks = [t for t in re.split(r"[^0-9a-z가-힣]+", ch.lower()) if t]
    hit = []
    for x in sorted(names, key=len, reverse=True):
        if not x:
            continue
        short = len(x) <= (2 if re.search(r"[가-힣]", x) else 3)
        if short:      # 짧은 이름(KT·토스·기아)은 낱말로 떨어져 있을 때만: '토스트'·'rocket' 같은 우연한 겹침을 막는다
            if n == x or any(t == x or (t.startswith(x) and _only_affix(t[len(x):])) or (t.endswith(x) and _only_affix(t[:-len(x)])) for t in toks):
                hit.append(x)
        elif x in n:
            hit.append(x)
    if not hit:
        return False
    rest = n
    for x in hit:
        rest = rest.replace(x, "")
    if _only_affix(rest):
        return True
    if verified:
        return True
    if strict:
        return False
    return any((len(x) >= 4 and re.search(r"[가-힣]", x)) or len(x) >= 6 for x in hit)
