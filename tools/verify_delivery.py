#!/usr/bin/env python3
"""Offline delivery validation; no network, no customer data."""
from pathlib import Path
from PIL import Image, ImageStat
import sys, json
def check(path, expected):
    with Image.open(path) as im:
        fmt, size = im.format, im.size
        im.verify()
    with Image.open(path) as im:
        rgb = im.convert("RGB")
        extrema = rgb.getextrema()
    return {"file":str(path),"format":fmt,"size":size,"bytes":Path(path).stat().st_size,
            "pass":fmt=="JPEG" and size==expected and any(hi-lo>20 for lo,hi in extrema)}
if __name__=="__main__":
    if len(sys.argv)!=3: raise SystemExit("Usage: python verify_delivery.py art0.jpg art1.jpg")
    results=[check(sys.argv[1],(1536,2048)),check(sys.argv[2],(2048,1536))]
    print(json.dumps(results,indent=2))
    raise SystemExit(0 if all(r["pass"] for r in results) else 1)
