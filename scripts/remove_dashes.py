#!/usr/bin/env python3
"""Remove dashes from human-readable text across the project.

This strips em/en dashes and other unicode dash characters (and the
escaped \\u2014/\\u2013 forms) from comments, prose strings, aria-labels,
CSS comments and markdown. It never touches plain ASCII hyphens, so code
syntax stays intact: kebab-case class names, CSS utilities, subtraction,
ids, and import paths are all safe.

Replacement rules:
  * a dash with whitespace around it  -> ", "
  * otherwise                         -> ","  (then collapses doubles)

Usage:
    python3 scripts/remove_dashes.py                 # src/ + README.md
    python3 scripts/remove_dashes.py src/data        # specific paths
    python3 scripts/remove_dashes.py --dry-run       # preview only
"""

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PATHS = [ROOT / "src", ROOT / "README.md"]
TEXT_EXTENSIONS = {".ts", ".tsx", ".css", ".md", ".mjs", ".js", ".html", ".json", ".py"}

DASH_CHARS = "\u2014\u2013\u2010\u2212"  # em, en, horizontal bar, minus sign

# Real dash characters (possibly surrounded by spaces).
REAL_DASH = re.compile(r"\s*[" + DASH_CHARS + r"]\s*")

# Escaped form inside source strings, e.g. '\\u2014' in a TS file.
ESCAPED_DASH = re.compile(r"\\u(2014|2013|2010|2212)")

# Collapse "a, , b" and ",," into single commas, tidy whitespace.
COLLAPSE = re.compile(r",\s*,+")


def clean(text: str) -> str:
    text = REAL_DASH.sub(", ", text)
    text = ESCAPED_DASH.sub(", ", text)
    text = COLLAPSE.sub(",", text)
    return text


def iter_text_files(paths: list[Path]):
    for path in paths:
        if path.is_file():
            if path.suffix in TEXT_EXTENSIONS:
                yield path
        elif path.is_dir():
            for p in sorted(path.rglob("*")):
                if p.suffix in TEXT_EXTENSIONS and "node_modules" not in p.parts and "dist" not in p.parts:
                    yield p


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("paths", nargs="*", help="files or directories to clean (default: src/ + README.md)")
    parser.add_argument("--dry-run", action="store_true", help="report what would change without writing")
    args = parser.parse_args()

    paths = [Path(p) for p in args.paths] if args.paths else DEFAULT_PATHS
    changed: list[Path] = []
    total = 0

    for file in iter_text_files(paths):
        try:
            original = file.read_text(encoding="utf-8")
        except (OSError, UnicodeDecodeError):
            continue
        cleaned = clean(original)
        if cleaned == original:
            continue
        removed = sum(original.count(c) for c in DASH_CHARS) + len(
            ESCAPED_DASH.findall(original)
        )
        changed.append(file)
        total += max(removed, 1)
        if not args.dry_run:
            file.write_text(cleaned, encoding="utf-8")

    if args.dry_run:
        for f in changed:
            print(f"would clean  {f.relative_to(ROOT)}")
    else:
        for f in changed:
            print(f"cleaned     {f.relative_to(ROOT)}")

    print(f"{len(changed)} file(s), {total} dash token(s) removed.")
    return 0 if changed else 0


if __name__ == "__main__":
    sys.exit(main())
