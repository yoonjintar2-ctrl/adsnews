#!/usr/bin/env python3
"""ver.json — 데이터 파일들의 갱신 시각만 담은 작은 파일(200바이트 안팎).

열어 둔 화면은 이 파일만 확인하다가 시각이 바뀐 파일만 다시 받는다(12/30: 1.2MB live.json 을 30초마다 통째로 받던 문제)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = {}
for k in ("live", "data", "jipiltae", "grok", "gemini"):
    try:
        out[k] = json.load(open(os.path.join(ROOT, k + ".json"), encoding="utf-8")).get("updatedAt")
    except Exception as e:
        print("ver", k, e)
json.dump(out, open(os.path.join(ROOT, "ver.json"), "w", encoding="utf-8"), ensure_ascii=False)
