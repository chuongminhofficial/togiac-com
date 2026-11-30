#!/usr/bin/env python3
"""
Tố Giác Số (togiac.com) — Python 3 Standard Library Open API Client Example
Một sản phẩm của Chương Minh Studio

Chạy thử:
    TOGIAC_API_KEY="tg_live_..." python3 examples/check_account.py 190368889999
"""

import json
import os
import sys
import urllib.parse
import urllib.request


def check_identifier(value: str) -> dict:
    api_base = os.environ.get("TOGIAC_API_BASE", "https://api.l.lc/togiac").rstrip("/")
    api_key = os.environ.get("TOGIAC_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError(
            "Thiếu biến môi trường TOGIAC_API_KEY (tạo miễn phí tại https://togiac.com/developers)"
        )

    query = urllib.parse.urlencode({"value": value.strip()})
    req = urllib.request.Request(
        f"{api_base}/api/v1/open/check?{query}",
        headers={
            "X-API-Key": api_key,
            "Accept": "application/json",
            "User-Agent": "ToGiacSo-Python-Example/1.0",
        },
        method="GET",
    )
    with urllib.request.urlopen(req, timeout=3.0) as resp:
        return json.loads(resp.read().decode("utf-8"))


if __name__ == "__main__":
    sample = sys.argv[1] if len(sys.argv) > 1 else "190368889999"
    result = check_identifier(sample)
    print(json.dumps(result, ensure_ascii=False, indent=2))
