#!/usr/bin/env python3
"""Fetch live CISA KEV, The Hacker News, and Hacker News AI/Security feeds into secbot-feed.json."""

from __future__ import annotations

import datetime as dt
import html
import json
import pathlib
import re
import urllib.request
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_FILE = ROOT / "secbot-feed.json"
UA = "chinmaydhok-secbot-feed/1.0 (+https://chinmaydhok.com/security)"


def fetch_bytes(url: str, timeout: int = 15) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def clean_text(raw: str, limit: int = 148) -> str:
    txt = html.unescape(re.sub(r"<[^>]+>", " ", raw or ""))
    txt = re.sub(r"\s+", " ", txt).strip()
    if len(txt) <= limit:
        return txt
    return txt[: limit - 1].rsplit(" ", 1)[0] + "…"


def fetch_cisa_kev(limit: int = 3) -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    try:
        payload = json.loads(
            fetch_bytes("https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json").decode("utf-8")
        )
        vulns = sorted(
            payload.get("vulnerabilities", []),
            key=lambda v: v.get("dateAdded", ""),
            reverse=True,
        )
        for v in vulns[:limit]:
            cve = v.get("cveID", "CVE")
            vendor = v.get("vendorProject", "")
            product = v.get("product", "")
            added = v.get("dateAdded", "")
            items.append(
                {
                    "tag": f"LIVE · CISA KEV · {added}" if added else "LIVE · CISA KEV",
                    "title": clean_text(f"{cve} — {vendor} {product}", 84),
                    "detail": clean_text(v.get("shortDescription", "Actively exploited vulnerability cataloged by CISA."), 148),
                    "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
                    "cta": "Check CISA KEV",
                }
            )
    except Exception as exc:
        print(f"[warn] CISA KEV fetch failed: {exc}")
    return items


def fetch_thn_rss(limit: int = 3) -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    try:
        xml_bytes = fetch_bytes("https://feeds.feedburner.com/TheHackersNews")
        root = ET.fromstring(xml_bytes)
        for item in root.findall("./channel/item")[:limit]:
            title = clean_text(item.findtext("title") or "", 88)
            desc = clean_text(item.findtext("description") or "", 148)
            link = (item.findtext("link") or "https://thehackernews.com/").strip()
            if title and link.startswith("https://"):
                items.append(
                    {
                        "tag": "LIVE · THE HACKER NEWS",
                        "title": title,
                        "detail": desc or "Latest cybersecurity & vulnerability coverage from The Hacker News.",
                        "url": link,
                        "cta": "Read THN",
                    }
                )
    except Exception as exc:
        print(f"[warn] THN RSS fetch failed: {exc}")
    return items


def fetch_hn_ai_sec(limit: int = 4) -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    try:
        api_url = "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=15"
        payload = json.loads(fetch_bytes(api_url).decode("utf-8"))
        kw = re.compile(r"\b(ai|llm|gpt|gemini|claude|agent|security|cve|zero-day|cloud|linux|rust|python|open[- ]source)\b", re.I)
        hits = payload.get("hits", [])
        prioritized = [h for h in hits if kw.search(h.get("title") or "")] + [h for h in hits if not kw.search(h.get("title") or "")]
        for hit in prioritized:
            title = clean_text(hit.get("title") or "", 88)
            obj_id = hit.get("objectID", "")
            url = (hit.get("url") or f"https://news.ycombinator.com/item?id={obj_id}").strip()
            if not url.startswith("https://"):
                url = f"https://news.ycombinator.com/item?id={obj_id}"
            pts = hit.get("points", 0)
            comments = hit.get("num_comments", 0)
            if title:
                items.append(
                    {
                        "tag": "LIVE · HACKER NEWS",
                        "title": title,
                        "detail": f"Front-page engineering & AI discussion ({pts} pts · {comments} comments on HN).",
                        "url": url,
                        "cta": "Open Story",
                    }
                )
            if len(items) >= limit:
                break
    except Exception as exc:
        print(f"[warn] HN Algolia fetch failed: {exc}")
    return items


def main() -> None:
    threats: list[dict[str, str]] = []
    kev = fetch_cisa_kev(3)
    thn = fetch_thn_rss(3)
    # Interleave CISA KEV and THN for high variety, plus official CERT-In anchor
    for i in range(max(len(kev), len(thn))):
        if i < len(kev):
            threats.append(kev[i])
        if i < len(thn):
            threats.append(thn[i])
    threats.insert(
        1 if threats else 0,
        {
            "tag": "OFFICIAL · INDIA",
            "title": "CERT-In Advisories & Vulnerability Notes",
            "detail": "India's national cyber emergency response team publishes critical advisories, CVEs & 6-hour incident guidance.",
            "url": "https://www.cert-in.org.in/",
            "cta": "Open CERT-In",
        },
    )

    ai_items = fetch_hn_ai_sec(4)

    if len(threats) < 2 and not ai_items:
        print("[skip] Upstream feeds unavailable; keeping existing secbot-feed.json.")
        return

    out = {
        "updated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "threats": threats,
        "ai": ai_items,
    }
    OUT_FILE.write_text(json.dumps(out, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[ok] Wrote {OUT_FILE} ({len(threats)} threats, {len(ai_items)} AI/HN stories).")


if __name__ == "__main__":
    main()
