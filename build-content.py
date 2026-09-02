#!/usr/bin/env python3
"""
Bakes content.md into content.data.js so the site also works when opened
straight off the disk, where browsers block fetch().

Run after editing content.md if you open index.html by double-clicking:

    python3 build-content.py

If you view the site through a local server you never need this - the page
reads content.md directly and picks up saves on refresh.
"""
import json, pathlib, sys

here = pathlib.Path(__file__).parent
md = (here / "content.md").read_text(encoding="utf-8")
out = ("/* generated from content.md by build-content.py - do not edit */\n"
       "window.CONTENT_MD = " + json.dumps(md, ensure_ascii=False) + ";\n")
(here / "content.data.js").write_text(out, encoding="utf-8")
print(f"content.data.js written ({len(md)} chars of markdown)")
