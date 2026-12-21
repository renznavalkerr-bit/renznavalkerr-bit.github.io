#!/usr/bin/env python3
"""Stamps the shared logo, nav and contact block (shell/*.html) into each page between <!-- shell:NAME --> markers.
Run after editing anything in shell/:  python3 make-shell.py     Check only (exit 1 if a page is out of date):  python3 make-shell.py --check"""
import re, sys, pathlib
root = pathlib.Path(__file__).parent
PAGES = ["index.html", "work.html", "case-studies.html", "kerr-marketing.html"]  # offclock.html has its own nav and footer on purpose
CURRENT = {"kerr-marketing.html": "index.html#tools"}  # KERR HQ lives under Tools in the nav

def stamp(page, html):
    def fill(m):
        part = (root / "shell" / f"{m[2]}.html").read_text().rstrip("\n")
        # the link to the page you are on gets aria-current
        here = CURRENT.get(page, page)
        part = part.replace(f'<a href="{here}">', f'<a href="{here}" aria-current="page">')
        return m[1] + "\n" + part + m[3]
    out, n = re.subn(r"(<!-- shell:(\w+) -->)\n.*?(\s*<!-- /shell:\2 -->)", fill, html, flags=re.S)
    if n != 3: sys.exit(f"{page}: expected 3 shell markers, found {n}")
    if out.count('<footer class="contact block" id="contact">') != 1: sys.exit(f"{page}: the contact block has lost its <footer id=contact> opening")
    return out

stale = []
for page in PAGES:
    p = root / page; html = p.read_text(); new = stamp(page, html)
    if new != html:
        stale.append(page)
        if "--check" not in sys.argv: p.write_text(new)
if "--check" in sys.argv and stale: sys.exit("out of date: " + ", ".join(stale) + " (run python3 make-shell.py)")
print("shell ok" if "--check" in sys.argv else f"stamped {len(stale)} page(s)")
