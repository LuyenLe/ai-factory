#!/usr/bin/env python3
"""Tải đúng vài clip trong bộ VideoUFO (Hugging Face, video YouTube ghi giấy phép CC BY)
mà không phải tải cả gói 4 GB.

  videoufo.py CLIPS.json OUT_DIR

CLIPS.json: {tên clip: [số gói tar, vị trí byte, số byte]}
"""
import json, sys, time, urllib.error, urllib.request
from pathlib import Path

URL = "https://huggingface.co/datasets/WenhaoWang/VideoUFO/resolve/main/VideoUFO_tar/VideoUFO_{}.tar"


def get(tar, pos, size):
    for _ in range(5):
        try:
            req = urllib.request.Request(URL.format(tar), headers={"Range": f"bytes={pos}-{pos + size - 1}"})
            return urllib.request.urlopen(req, timeout=60).read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(int(e.headers.get("retry-after") or 60))  # kho giới hạn lượt: chờ, không ép
    raise SystemExit("Kho đang giới hạn lượt tải, thử lại sau.")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    out = Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    for name, loc in json.loads(Path(sys.argv[1]).read_text()).items():
        f = out / f"{name}.mp4"
        if not f.exists():
            b = get(*loc)
            if b[4:8] != b"ftyp" or len(b) != loc[2]:
                sys.exit(f"{name}: dữ liệu không phải mp4 đầy đủ")
            f.write_bytes(b)
        print("có", f)
