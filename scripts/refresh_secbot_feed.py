#!/usr/bin/env python3
"""Fetch live Threat Intel (CISA KEV, THN, BleepingComputer, SANS ISC, Krebs, CERT-In)
and AI/Engineering feeds (Google AI Blog, OpenAI News, Hacker News) into secbot-feed.json."""

from __future__ import annotations

import datetime as dt
import html
import json
import pathlib
import re
import urllib.request
try:
    import defusedxml.ElementTree as ET
except ImportError:
    import xml.etree.ElementTree as ET

MAX_FEED_BYTES = 5 * 1024 * 1024  # 5 MB safety cap
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_FILE = ROOT / "secbot-feed.json"
UA = "chinmaydhok-secbot-feed/2.0 (+https://chinmaydhok.com/security)"


def fetch_bytes(url: str, timeout: int = 15) -> bytes:
    if not url.startswith("https://"):
        raise ValueError(f"Refusing non-HTTPS feed URL: {url}")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        data = resp.read(MAX_FEED_BYTES + 1)
    if len(data) > MAX_FEED_BYTES:
        raise ValueError(f"Feed exceeded {MAX_FEED_BYTES} bytes: {url}")
    return data


def safe_parse_xml(raw: bytes) -> ET.Element:
    head = raw[:4096].upper()
    if b"<!DOCTYPE" in head or b"<!ENTITY" in head:
        raise ValueError("Rejected XML feed containing DOCTYPE/ENTITY declaration")
    return ET.fromstring(raw)


def clean_text(raw: str, limit: int = 148) -> str:
    txt = html.unescape(re.sub(r"<[^>]+>", " ", raw or ""))
    txt = re.sub(r"\s+", " ", txt).strip()
    if len(txt) <= limit:
        return txt
    return txt[: limit - 1].rsplit(" ", 1)[0] + "…"


def safe_https(url: str, fallback: str) -> str:
    u = (url or "").strip()
    return u if u.startswith("https://") else fallback


def fetch_rss_items(
    name: str,
    url: str,
    tag: str,
    cta: str,
    fallback_url: str,
    default_desc: str,
    limit: int = 2,
) -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    try:
        root = safe_parse_xml(fetch_bytes(url))
        # Support both RSS 2.0 (<channel><item>) and Atom (<entry>)
        nodes = root.findall("./channel/item")
        if nodes:
            for node in nodes[:limit]:
                title = clean_text(node.findtext("title") or "", 88)
                desc = clean_text(node.findtext("description") or "", 148)
                link = safe_https(node.findtext("link") or "", fallback_url)
                if title:
                    items.append(
                        {
                            "tag": tag,
                            "title": title,
                            "detail": desc or default_desc,
                            "url": link,
                            "cta": cta,
                        }
                    )
        else:
            ns = {"atom": "http://www.w3.org/2005/Atom"}
            for node in root.findall("./atom:entry", ns)[:limit]:
                title = clean_text(node.findtext("atom:title", default="", namespaces=ns), 88)
                summary = clean_text(
                    node.findtext("atom:summary", default="", namespaces=ns)
                    or node.findtext("atom:content", default="", namespaces=ns),
                    148,
                )
                link_el = node.find("atom:link[@href]", ns)
                link = safe_https(link_el.attrib.get("href", "") if link_el is not None else "", fallback_url)
                if title:
                    items.append(
                        {
                            "tag": tag,
                            "title": title,
                            "detail": summary or default_desc,
                            "url": link,
                            "cta": cta,
                        }
                    )
    except Exception as exc:
        print(f"[warn] {name} RSS fetch failed: {exc}")
    return items


def fetch_cisa_kev(limit: int = 2) -> list[dict[str, str]]:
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


def fetch_hn_ai_sec(limit: int = 3) -> list[dict[str, str]]:
    items: list[dict[str, str]] = []
    try:
        api_url = "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=20"
        payload = json.loads(fetch_bytes(api_url).decode("utf-8"))
        kw = re.compile(
            r"\b(ai|llm|gpt|gemini|claude|agent|security|cve|zero-day|cloud|linux|rust|python|open[- ]source|model)\b",
            re.I,
        )
        hits = payload.get("hits", [])
        prioritized = [h for h in hits if kw.search(h.get("title") or "")] + [
            h for h in hits if not kw.search(h.get("title") or "")
        ]
        for hit in prioritized:
            title = clean_text(hit.get("title") or "", 88)
            obj_id = hit.get("objectID", "")
            url = safe_https(hit.get("url") or "", f"https://news.ycombinator.com/item?id={obj_id}")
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


def interleave(groups: list[list[dict[str, str]]], max_items: int) -> list[dict[str, str]]:
    out: list[dict[str, str]] = []
    seen: set[str] = set()
    max_len = max((len(g) for g in groups), default=0)
    for idx in range(max_len):
        for group in groups:
            if idx < len(group):
                item = group[idx]
                key = item["title"].lower()
                if key not in seen:
                    seen.add(key)
                    out.append(item)
                    if len(out) >= max_items:
                        return out
    return out


def main() -> None:
    thn = fetch_rss_items(
        "The Hacker News",
        "https://feeds.feedburner.com/TheHackersNews",
        "LIVE · THE HACKER NEWS",
        "Read THN",
        "https://thehackernews.com/",
        "Latest cybersecurity & vulnerability coverage from The Hacker News.",
        limit=2,
    )
    bleeping = fetch_rss_items(
        "BleepingComputer",
        "https://www.bleepingcomputer.com/feed/",
        "LIVE · BLEEPINGCOMPUTER",
        "Read Report",
        "https://www.bleepingcomputer.com/",
        "Breaking ransomware, breach, and patch coverage from BleepingComputer.",
        limit=2,
    )
    sans = fetch_rss_items(
        "SANS ISC",
        "https://isc.sans.edu/rssfeed.xml",
        "LIVE · SANS ISC",
        "Open Diary",
        "https://isc.sans.edu/",
        "Daily SOC threat diary and analyst observations from SANS Internet Storm Center.",
        limit=2,
    )
    krebs = fetch_rss_items(
        "Krebs on Security",
        "https://krebsonsecurity.com/feed/",
        "LIVE · KREBS",
        "Read Investigation",
        "https://krebsonsecurity.com/",
        "In-depth security investigation from Krebs on Security.",
        limit=1,
    )
    kev = fetch_cisa_kev(limit=2)

    threats = interleave([thn, bleeping, kev, sans, krebs], max_items=9)
    threats.insert(
        2 if len(threats) >= 2 else len(threats),
        {
            "tag": "OFFICIAL · INDIA",
            "title": "CERT-In Advisories & Vulnerability Notes",
            "detail": "India's national cyber emergency response team publishes critical advisories, CVEs & 6-hour incident guidance.",
            "url": "https://www.cert-in.org.in/",
            "cta": "Open CERT-In",
        },
    )

    google_ai = fetch_rss_items(
        "Google AI Blog",
        "https://blog.google/technology/ai/rss/",
        "LIVE · GOOGLE AI",
        "Read Blog",
        "https://blog.google/technology/ai/",
        "Official Gemini, model, and AI research update from Google.",
        limit=2,
    )
    openai_news = fetch_rss_items(
        "OpenAI News",
        "https://openai.com/news/rss.xml",
        "LIVE · OPENAI",
        "Read Update",
        "https://openai.com/news/",
        "Latest model releases, safety notes, and API updates from OpenAI.",
        limit=2,
    )
    hn_ai = fetch_hn_ai_sec(limit=3)
    ai_items = interleave([google_ai, openai_news, hn_ai], max_items=7)

    if len(threats) < 3 and not ai_items:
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
