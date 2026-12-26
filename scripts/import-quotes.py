#!/usr/bin/env python3
"""Merge the reviewed quote sheet (exported as CSV) into src/data/quotes.json.

Usage:
  gdrive readonly export <SHEET_ID> /tmp/quotes.csv --format csv
  python3 scripts/import-quotes.py /tmp/quotes.csv

For each Kin, the "你的修改" columns win when filled; otherwise the draft is kept.
"""
import csv
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "data" / "quotes.json"


def main(path: str) -> None:
    rows = list(csv.reader(open(path, encoding="utf-8-sig")))
    header, body = rows[0], rows[1:]
    col = {name: i for i, name in enumerate(header)}
    kin_i = col["Kin"]
    zh_i, en_i = 5, 6  # draft columns
    zh_edit_i, en_edit_i = 7, 8  # owner's edits

    quotes = {}
    for r in body:
        if not r or not r[kin_i].strip():
            continue
        kin = int(r[kin_i])
        zh = (r[zh_edit_i] if len(r) > zh_edit_i else "").strip() or r[zh_i].strip()
        en = (r[en_edit_i] if len(r) > en_edit_i else "").strip() or r[en_i].strip()
        quotes[kin] = {"zh": zh, "en": en}

    missing = [k for k in range(1, 261) if k not in quotes or not quotes[k]["zh"] or not quotes[k]["en"]]
    if missing:
        sys.exit(f"Missing quotes for Kin: {missing}")
    OUT.write_text(json.dumps({str(k): quotes[k] for k in range(1, 261)}, ensure_ascii=False, indent=1), encoding="utf-8")
    edited = sum(1 for r in body if len(r) > 8 and (r[zh_edit_i].strip() or r[en_edit_i].strip()))
    print(f"Wrote {OUT} (260 quotes, {edited} edited by owner)")


if __name__ == "__main__":
    main(sys.argv[1])
