#!/usr/bin/env python3
"""Convert YouTube VTT captions into readable transcript text files."""

from __future__ import annotations

import argparse
import html
import re
from pathlib import Path


TIMESTAMP_RE = re.compile(r"^\d\d:\d\d:\d\d\.\d\d\d\s+-->\s+\d\d:\d\d:\d\d\.\d\d\d")
INLINE_TS_RE = re.compile(r"<\d\d:\d\d:\d\d\.\d\d\d>")
TAG_RE = re.compile(r"<[^>]+>")


def clean_line(line: str) -> str | None:
    line = line.strip()
    if not line:
        return None
    if line in {"WEBVTT", "Kind: captions"} or line.startswith("Language:"):
        return None
    if TIMESTAMP_RE.match(line):
        return None
    line = INLINE_TS_RE.sub("", line)
    line = TAG_RE.sub("", line)
    line = html.unescape(line)
    line = re.sub(r"\s+", " ", line).strip()
    if not line or line == "[música]":
        return None
    return line


def convert_file(source: Path, output_dir: Path) -> Path:
    lines: list[str] = []
    previous = ""
    for raw_line in source.read_text(encoding="utf-8", errors="replace").splitlines():
        line = clean_line(raw_line)
        if line and line != previous:
            lines.append(line)
            previous = line

    text = "\n".join(lines).strip() + "\n"
    output_dir.mkdir(parents=True, exist_ok=True)
    target = output_dir / f"{source.stem}.txt"
    target.write_text(text, encoding="utf-8")
    return target


def main() -> int:
    parser = argparse.ArgumentParser(description="Clean VTT captions into TXT transcripts.")
    parser.add_argument("input", type=Path, help="VTT file or directory containing VTT files")
    parser.add_argument("--output-dir", type=Path, default=Path("transcripciones_txt"))
    parser.add_argument("--pattern", default="*.es-orig.vtt")
    args = parser.parse_args()

    sources = [args.input] if args.input.is_file() else sorted(args.input.rglob(args.pattern))
    if not sources:
        raise SystemExit(f"No VTT files found for pattern {args.pattern!r} in {args.input}")

    for source in sources:
        target = convert_file(source, args.output_dir)
        print(f"{source} -> {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
