#!/usr/bin/env python3
"""Build the cinema catalog from the frozen Order 02 baseline plus new V4.2 records."""
import json
import re
from pathlib import Path
from collections import Counter
ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "research/cinema/unified/ORDER02-MASTER-190-v4.2.json"
EXTRAS = ROOT / "research/cinema/catalog-additions"
OUT = ROOT / "data/cine-unified.json"
ID = re.compile(r"^(CIN|DISC)-[A-Z0-9-]{1,100}$")

def validate(r):
    if not isinstance(r, dict) or not ID.fullmatch(str(r.get("id",""))):
        raise ValueError("Invalid scene ID")
    for k in ("production","origin","country","status"):
        if not isinstance(r.get(k),str) or not r[k].strip():
            raise ValueError(f"{r['id']}: missing {k}")
    if type(r.get("day")) is not int or not 1 <= r["day"] <= 13:
        raise ValueError(f"{r['id']}: invalid day")
    doc = r.get("sourceDocument",{}).get("path")
    if not isinstance(doc,str) or not doc.startswith("research/cinema/") or not (ROOT/doc).resolve().is_relative_to(ROOT/"research/cinema") or not (ROOT/doc).is_file():
        raise ValueError(f"{r['id']}: invalid source document")
    if not isinstance(r.get("media"),dict) or not isinstance(r.get("components"),dict):
        raise ValueError(f"{r['id']}: invalid media/components")

def build():
    baseline=json.loads(BASE.read_text(encoding="utf-8"))
    if baseline.get("version")!="4.2" or len(baseline["records"])!=190:
        raise ValueError("Order 02 baseline must contain exactly 190 records")
    records=baseline["records"]
    seen=set()
    for r in records:
        validate(r)
        if r["id"] in seen: raise ValueError("Duplicate baseline ID: "+r["id"])
        seen.add(r["id"])
        if r["id"]=="DISC-MV-020":
            r["country"]="United Kingdom"
    for path in sorted(EXTRAS.glob("*.json")):
        r=json.loads(path.read_text(encoding="utf-8"))
        validate(r)
        if path.stem!=r["id"]: raise ValueError("Filename/ID mismatch: "+str(path))
        if r["id"] in seen: raise ValueError("Duplicate ID: "+r["id"])
        if r.get("certification")!="pending": raise ValueError("New scene requires pending certification: "+r["id"])
        seen.add(r["id"]); records.append(r)
    data={"version":"4.2","schemaVersion":1,"baselineCount":190,"recordCount":len(records),"countryCounts":dict(sorted(Counter(r["country"] for r in records).items())),"records":records}
    OUT.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(f"Cinema catalog: {len(records)} unique records")
if __name__=="__main__": build()
