#!/usr/bin/env python3
"""Monitor official recruitment portals and record newly detected notice links.

This is a change-detection agent, not an eligibility/notification verifier.
Every detected link is labelled as an unverified lead for human review.
"""
from __future__ import annotations
import hashlib
import json
import re
import time
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urldefrag, urlparse
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
SNAPSHOT_FILE = DATA / "source-snapshots.json"
OUTPUT_FILE = DATA / "source-monitor.json"
NOW = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
KEYWORDS = re.compile(r"recruit|vacanc|career|advertis|notification|notice|corrigend|examination|exam|application|result|admit.?card|selection", re.I)
SOURCES = [
    ("UPSC", "https://upsc.gov.in/whats-new"),
    ("SSC", "https://ssc.gov.in/for-candidates/examination-notices"),
    ("IBPS", "https://www.ibps.in/recruitment/"),
    ("RBI", "https://opportunities.rbi.org.in/Scripts/Vacancies.aspx"),
    ("SEBI", "https://www.sebi.gov.in/sebiweb/about/AboutAction.do?doVacancies=yes"),
    ("NABARD", "https://www.nabard.org/careers-notices1.aspx"),
    ("SBI", "https://sbi.bank.in/web/careers/current-openings"),
    ("PFRDA", "https://www.pfrda.org.in/web/pfrda/vacancies"),
    ("IRDAI", "https://irdai.gov.in/careers"),
    ("IFSCA", "https://ifsca.gov.in/Jobs"),
    ("SIDBI", "https://www.sidbi.in/en/careers"),
    ("NHB", "https://nhb.org.in/careers/"),
    ("ECGC", "https://www.ecgc.in/"),
    ("RRB", "https://www.rrbcdg.gov.in/"),
    ("NTA", "https://nta.ac.in/"),
    ("CTET", "https://ctet.nic.in/"),
    ("KVS", "https://kvsangathan.nic.in/"),
    ("NVS", "https://navodaya.gov.in/"),
    ("NESTS", "https://nests.tribal.gov.in/"),
    ("DRDO", "https://drdo.gov.in/"),
    ("DRDO RAC", "https://rac.gov.in/"),
    ("ISRO", "https://www.isro.gov.in/Careers.html"),
    ("BARC", "https://www.barc.gov.in/careers.html"),
    ("ASRB", "https://asrb.org.in/"),
    ("FCI", "https://fci.gov.in/"),
    ("India Post", "https://www.indiapost.gov.in/"),
    ("ESIC", "https://www.esic.gov.in/recruitments"),
    ("NHAI", "https://nhai.gov.in/"),
    ("ICMR", "https://www.icmr.gov.in/"),
    ("CSIR", "https://www.csir.res.in/"),
    ("NPCIL", "https://www.npcilcareers.co.in/"),
    ("ONGC", "https://ongcindia.com/"),
    ("IOCL", "https://iocl.com/latest-job-opening"),
    ("NTPC", "https://careers.ntpc.co.in/"),
    ("BHEL", "https://careers.bhel.in/"),
    ("SAIL", "https://sailcareers.com/"),
    ("Coal India", "https://www.coalindia.in/"),
    ("AAI", "https://www.aai.aero/en/careers"),
    ("FSSAI", "https://www.fssai.gov.in/"),
    ("JPSC", "https://www.jpsc.gov.in/"),
    ("JSSC", "https://jssc.nic.in/"),
    ("Jharkhand Government", "https://www.jharkhand.gov.in/"),
    ("Jharkhand High Court", "https://jharkhandhighcourt.nic.in/"),
]

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.items = []
        self.href = None
        self.parts = []
    def handle_starttag(self, tag, attrs):
        if tag.lower() == "a":
            self.href = dict(attrs).get("href")
            self.parts = []
    def handle_data(self, data):
        if self.href is not None:
            self.parts.append(data)
    def handle_endtag(self, tag):
        if tag.lower() == "a" and self.href is not None:
            self.items.append((self.href, " ".join(" ".join(self.parts).split())))
            self.href = None
            self.parts = []

def read_json(path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return default

def fetch_links(name, page_url):
    request = Request(page_url, headers={"User-Agent": "GovExamTracker-OfficialNoticeMonitor/1.0 (+https://github.com/Azhar-Imam-0/autoapply-ai)"})
    with urlopen(request, timeout=25) as response:
        content_type = response.headers.get("Content-Type", "")
        raw = response.read(4_000_000)
        charset = "utf-8"
        match = re.search(r"charset=([\w-]+)", content_type, re.I)
        if match:
            charset = match.group(1)
        html = raw.decode(charset, errors="replace")
    parser = Links()
    parser.feed(html)
    base_host = urlparse(page_url).netloc.lower().replace("www.", "")
    found = {}
    for href, title in parser.items:
        if not href or href.startswith(("javascript:", "mailto:", "tel:")):
            continue
        absolute, _ = urldefrag(urljoin(page_url, href.strip()))
        parsed = urlparse(absolute)
        if parsed.scheme not in ("http", "https"):
            continue
        host = parsed.netloc.lower().replace("www.", "")
        if host != base_host and not host.endswith("." + base_host):
            continue
        label = title or parsed.path.rsplit("/", 1)[-1] or name
        # Career landing pages contain navigation, brand, benefits and historic
        # documents. Keep only links with a meaningful recruitment-related label
        # or a clearly named notice file; discard generic UI labels and UUIDs.
        if len(label.strip()) < 5 or re.fullmatch(r"[0-9a-f-]{24,}", label.strip(), re.I):
            continue
        if re.fullmatch(r"(back|home|english|hindi|brand|benefits|employee onboarding|current openings|contact us|about us)", label.strip(), re.I):
            continue
        if re.search(r"/web/careers/(?:$|best-in-class-benefits|brand-sbi|employee-onboarding)", absolute, re.I):
            continue
        if KEYWORDS.search(label) or re.search(r"(?:advert|recruit|vacan|notification|notice|exam|career|corrigend|result|selection|interview)", parsed.path, re.I):
            found[absolute] = {"title": label[:240], "url": absolute}
    return sorted(found.values(), key=lambda item: (item["title"].lower(), item["url"]))[:500]

def main():
    DATA.mkdir(parents=True, exist_ok=True)
    previous = read_json(SNAPSHOT_FILE, {"sources": {}})
    previous_sources = previous.get("sources", {})
    next_sources = {}
    source_status = []
    alerts = read_json(OUTPUT_FILE, {"alerts": []}).get("alerts", [])
    seen_alerts = {item.get("id") for item in alerts}
    first_run = not bool(previous_sources)

    for name, url in SOURCES:
        key = name.lower()
        try:
            links = fetch_links(name, url)
            old_urls = set(previous_sources.get(key, {}).get("urls", []))
            new_links = [] if first_run or key not in previous_sources else [item for item in links if item["url"] not in old_urls]
            for item in new_links:
                digest = hashlib.sha256((key + "|" + item["url"]).encode()).hexdigest()[:16]
                if digest in seen_alerts:
                    continue
                alerts.append({
                    "id": digest,
                    "source": name,
                    "title": item["title"],
                    "url": item["url"],
                    "detectedAt": NOW,
                    "reviewStatus": "Unverified — check official notice"
                })
                seen_alerts.add(digest)
            next_sources[key] = {"url": url, "urls": [item["url"] for item in links], "checkedAt": NOW}
            source_status.append({"name": name, "url": url, "status": "checked", "matchingLinks": len(links), "newLinks": len(new_links)})
        except Exception as exc:
            # Preserve the last successful snapshot so a temporary outage does not
            # make every old link look new on the next successful run.
            next_sources[key] = previous_sources.get(key, {"url": url, "urls": []})
            source_status.append({"name": name, "url": url, "status": "error", "error": str(exc)[:240]})

    alerts = sorted(alerts, key=lambda item: item.get("detectedAt", ""), reverse=True)[:150]
    snapshot = {"updatedAt": NOW, "sources": next_sources}
    output = {
        "lastChecked": NOW,
        "mode": "official-source link change detection",
        "note": "Detected links are leads only. Open the official notice and verify details before treating an item as a confirmed recruitment update.",
        "firstRunBaseline": first_run,
        "sources": source_status,
        "alerts": alerts
    }
    SNAPSHOT_FILE.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    OUTPUT_FILE.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"checked": len(source_status), "errors": sum(s["status"] == "error" for s in source_status), "newLeads": len(alerts), "firstRunBaseline": first_run}, indent=2))

if __name__ == "__main__":
    main()
