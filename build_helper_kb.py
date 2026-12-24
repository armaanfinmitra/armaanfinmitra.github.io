#!/usr/bin/env python3
"""Build helper-kb.json for the FinMitra helper widget.

Reads the site's own HTML pages (index, service pages, faq, help, deals) and
writes helper-kb.json at the repo root. The helper widget on every page loads
this file, so the answers always match what the pages say.

Run by hand:   python3 build_helper_kb.py
Or daily:      .github/workflows/update-helper-kb.yml (GitHub Actions)
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "helper-kb.json"

SERVICE_PAGES = {
    "gold-loan.html": ("gold-loan", "Gold Loan", ["gold loan", "gold", "sona", "sone", "gold finance", "jewellery loan", "gold mortgage"]),
    "personal-loan.html": ("personal-loan", "Personal Loan", ["personal loan", "unsecured loan", "loan without collateral", "nijer loan"]),
    "business-loan.html": ("business-loan", "Business Loan", ["business loan", "msme loan", "startup loan", "vyapar loan", "shop loan"]),
    "loan-against-property.html": ("loan-against-property", "Loan Against Property", ["loan against property", "lap", "property loan", "mortgage loan", "makan loan"]),
    "home-insurance.html": ("home-insurance", "Home Insurance", ["home insurance", "house insurance", "ghar insurance", "household insurance"]),
    "health-insurance.html": ("health-insurance", "Health Insurance", ["health insurance", "mediclaim", "medical insurance", "family floater", "hospital insurance", "swasthya bima"]),
    "life-insurance.html": ("life-insurance", "Life Insurance", ["life insurance", "term plan", "term insurance", "jeevan bima", "life cover"]),
    "motor-insurance.html": ("motor-insurance", "Motor Insurance", ["motor insurance", "car insurance", "bike insurance", "two wheeler insurance", "vehicle insurance", "gaadi insurance"]),
}

# Extra search words for the services that live only on the home page cards.
CARD_KEYS = {
    "General Insurance": ["general insurance", "shop insurance", "dukan insurance", "contents insurance", "home shop cover"],
    "Fire & Burglary": ["fire insurance", "burglary", "theft insurance", "chori", "aag", "fire and burglary", "shop fire"],
    "Health Insurance": ["health insurance", "mediclaim", "medical insurance", "family floater", "hospital", "swasthya bima"],
    "Motor Insurance": ["motor insurance", "car insurance", "bike insurance", "vehicle insurance", "gaadi insurance"],
    "Home Insurance": ["home insurance", "house insurance", "ghar insurance"],
    "Life Insurance": ["life insurance", "term plan", "term insurance", "jeevan bima", "80c"],
    "Marine / Transit": ["marine insurance", "transit insurance", "goods in transit", "transport insurance", "maalsamaan"],
    "CPM Insurance": ["cpm", "cpm insurance", "plant and machinery", "jcb", "crane", "mixer", "contractor machine"],
    "WC Insurance": ["wc insurance", "workmen compensation", "workmen", "labour insurance", "worker insurance", "employee compensation"],
    "Travel Insurance": ["travel insurance", "schengen", "visa insurance", "trip insurance", "abroad travel"],
    "Personal Loan": ["personal loan", "unsecured loan", "nijer loan"],
    "Commercial Vehicle & Construction Equipment Loan": ["commercial vehicle loan", "truck loan", "tempo loan", "bus loan", "construction equipment loan", "cv loan", "jcb loan"],
    "Business Loan": ["business loan", "msme loan", "startup loan", "vyapar loan"],
    "Loan Against Property": ["loan against property", "lap", "property loan", "mortgage loan"],
    "Home Loan": ["home loan", "housing loan", "ghar ka loan", "makan loan", "house loan"],
    "Used Tractor Loan": ["tractor loan", "used tractor", "kheti loan", "farmer loan", "agriculture loan"],
    "Gold Loan": ["gold loan", "gold", "sona", "sone", "jewellery loan"],
    "Car Loan": ["car loan", "four wheeler loan", "gaadi loan", "new car loan"],
    "Two Wheeler Loan": ["two wheeler loan", "bike loan", "scooter loan", "motorcycle loan"],
    "Education Loan": ["education loan", "student loan", "college loan", "padhai loan", "study loan"],
    "Machinery Finance Loan": ["machinery loan", "machine loan", "equipment loan", "machinery finance"],
}

# Small Hindi/Hinglish word list appended to every entry so spelling variants match.
STOPWORDS = set("a an the is are am do does did i we you your my me our of for to in on at and or what which how who whom when where why can could will would should shall may might be been being it its this that these those with about from by as if then than there here please tell give know need want have has had".split())


def clean(text):
    return re.sub(r"\s+", " ", (text or "")).strip()


def tokens(text):
    return [t for t in re.findall(r"[a-z0-9]+", text.lower()) if t not in STOPWORDS and len(t) > 1]


def parse_index_cards(soup):
    """Insurance and loan cards on the home page."""
    out = []
    for art in soup.select("article.ins"):
        title = clean(art.find("h3").get_text(" "))
        hi = clean(art.select_one(".ins__hi").get_text(" ")) if art.select_one(".ins__hi") else ""
        desc = clean(art.select_one(".ins__desc").get_text(" ")) if art.select_one(".ins__desc") else ""
        bullets = [clean(li.get_text(" ")) for li in art.select(".ins__list li")]
        docs = clean(art.select_one(".ins__docs").get_text(" ")) if art.select_one(".ins__docs") else ""
        docs = re.sub(r"^Documents\s*", "", docs)
        body = [desc] if desc else []
        if bullets:
            body.append("Covers: " + "; ".join(bullets))
        if docs:
            body.append("Documents: " + docs)
        out.append({
            "id": "ins-" + re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-"),
            "title": title,
            "keys": CARD_KEYS.get(title, []) + tokens(title),
            "answer": "\n".join(body) + "\n\nCall or WhatsApp +91 94338 34757 to start.",
            "url": "index.html#insurance",
            "follow": [],
            "kind": "insurance-card",
        })
    for art in soup.select("article.loan"):
        title = clean(art.find("h3").get_text(" "))
        hi = clean(art.select_one(".loan__hi").get_text(" ")) if art.select_one(".loan__hi") else ""
        bullets = [clean(li.get_text(" ")) for li in art.select(".loan__list li")]
        body = []
        if hi:
            body.append(hi)
        if bullets:
            body.append("Terms: " + "; ".join(bullets))
        out.append({
            "id": "loan-" + re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-"),
            "title": title,
            "keys": CARD_KEYS.get(title, []) + tokens(title),
            "answer": "\n".join(body) + "\n\nCall or WhatsApp +91 94338 34757 to check your eligibility.",
            "url": "index.html#loans",
            "follow": [],
            "kind": "loan-card",
        })
    return out


def parse_service_page(path, sid, name, keys):
    soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
    for tag in soup(["script", "style"]):
        tag.decompose()
    entries = []
    h1 = clean(soup.find("h1").get_text(" ")) if soup.find("h1") else name
    # intro paragraph right after the h1 block
    intro = ""
    blk = soup.find("h1")
    if blk:
        p = blk.find_next("p")
        if p:
            intro = clean(p.get_text(" "))
    parts = [name + " — " + h1, intro] if intro else [name + " — " + h1]
    docs = []
    for h2 in soup.find_all("h2"):
        heading = clean(h2.get_text(" "))
        if heading.lower().startswith("documents"):
            ul = h2.find_next(["ul", "ol"])
            if ul:
                docs = [clean(li.get_text(" ")) for li in ul.find_all("li")]
        elif heading.lower().startswith(("typical", "what the policy", "what we", "range", "how much")):
            ul = h2.find_next(["ul", "ol"])
            if ul:
                items = [clean(li.get_text(" ")) for li in ul.find_all("li")]
                parts.append("Terms: " + "; ".join(items))
    if docs:
        parts.append("Documents: " + "; ".join(docs))
    # FAQ questions on the service page become their own entries + follow-up chips
    faq_qs = []
    for det in soup.select(".faq details"):
        q = clean(det.find("summary").get_text(" ")) if det.find("summary") else ""
        a = clean(det.get_text(" ")) if det else ""
        if q:
            a = clean(a.replace(q, "", 1))
            faq_qs.append(q)
            entries.append({
                "id": sid + "-" + re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-")[:40],
                "title": q,
                "keys": tokens(q) + tokens(name),
                "answer": a + "\n\nMore on " + name + ": " + path.name,
                "url": path.name,
                "follow": [],
                "kind": "service-faq",
            })
    main = {
        "id": sid,
        "title": name,
        "keys": keys + tokens(name),
        "answer": "\n\n".join(parts) + "\n\nFull page: " + path.name,
        "url": path.name,
        "follow": faq_qs[:4],
        "kind": "service",
    }
    return [main] + entries


def parse_faq_page(path):
    soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
    out = []
    for det in soup.select("details"):
        q = clean(det.find("summary").get_text(" ")) if det.find("summary") else ""
        a = clean(det.get_text(" ")) if det else ""
        if not q:
            continue
        a = clean(a.replace(q, "", 1))
        out.append({
            "id": "faq-" + re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-")[:40],
            "title": q,
            "keys": tokens(q) + ["faq"],
            "answer": a,
            "url": "faq.html",
            "follow": [],
            "kind": "faq",
        })
    return out


def parse_deals(path):
    soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
    cards = soup.select("article.card")
    names = [clean(c.find(["h3", "h4", "b"]).get_text(" ")) for c in cards if c.find(["h3", "h4", "b"])]
    names = [n for n in names if n][:12]
    if not names:
        return []
    return [{
        "id": "deals",
        "title": "Deals and offers",
        "keys": ["deals", "offers", "discount", "cashback", "credit card", "mutual fund", "demat", "digital gold", "partner offer"],
        "answer": "We list partner deals on the Deals page: " + "; ".join(names) + ".\n\nSee all offers: deals.html",
        "url": "deals.html",
        "follow": ["credit card offers", "mutual fund SIP"],
        "kind": "deals",
    }]


def parse_help(path):
    soup = BeautifulSoup(path.read_text(encoding="utf-8"), "html.parser")
    text = clean(soup.get_text(" "))
    out = []
    m = re.search(r"(A/14[^.]{5,120}?700074)", text)
    address = m.group(1) if m else ""
    m2 = re.search(r"(Monday to Saturday[^.]{0,40}|open Monday[^.]{0,60})", text)
    hours = m2.group(1) if m2 else ""
    if address:
        out.append({
            "id": "office",
            "title": "Office address and hours",
            "keys": ["address", "office", "location", "where", "kahan", "timing", "hours", "open", "visit", "map", "kolkata", "dum dum"],
            "answer": "Office: " + address + ("\n" + hours if hours else "") + "\nCall or WhatsApp: +91 94338 34757\nEmail: saikatdas01@zohomail.in",
            "url": "help.html",
            "follow": ["How do I contact you?", "What does Armaan FinMitra do?"],
            "kind": "site",
        })
    return out


SYNONYMS_BY_ID = {
    "charge": ["fees", "charge", "commission", "free", "cost", "price", "paisa"],
    "contact": ["contact", "call", "phone", "whatsapp", "number", "email", "telegram", "arattai"],
    "office": ["address", "office", "location", "where", "hours", "timing", "open", "visit"],
    "address": ["address", "office", "location", "where", "hours", "timing", "open", "visit"],
    "document": ["documents", "papers", "kagaz", "requirements", "what to bring", "aadhaar", "pan", "kyc", "photo"],
    "claim": ["claim", "settlement", "reimbursement", "cashless"],
    "renew": ["renewal", "lapse", "expire", "renew", "due"],
    "workmen": ["wc", "workmen", "labour", "worker"],
    "outside": ["service area", "outside kolkata", "all india", "other city", "bharat", "delhi", "mumbai",
                "bangalore", "bengaluru", "chennai", "hyderabad", "pune", "bihar", "assam", "up", "outside", "pan india"],
    "approval": ["approval", "approve", "sanction", "rejection"],
    "deals": ["deals", "offers", "discount", "cashback"],
}


def enrich(entries):
    for e in entries:
        blob = (e["id"] + " " + e["title"]).lower()
        for needle, words in SYNONYMS_BY_ID.items():
            if needle in blob:
                e["keys"] = e["keys"] + words
        # de-duplicate and keep it tidy
        seen, keys = set(), []
        for k in e["keys"]:
            k = k.lower().strip()
            if k and k not in seen:
                seen.add(k)
                keys.append(k)
        e["keys"] = keys
    return entries


def parse_advisor_and_disclosures():
    out = []
    help_p, disc_p = ROOT / "help.html", ROOT / "disclosures.html"
    advisor, area = "", ""
    if help_p.exists():
        text = clean(BeautifulSoup(help_p.read_text(encoding="utf-8"), "html.parser").get_text(" "))
        m = re.search(r"Advisor\s+((?:Mr|Mrs|Ms)\.?\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)", text)
        if m:
            advisor = m.group(1)
        m2 = re.search(r"Service area\s+(.{3,60}?)\s+(?:Protection|Funding|Loans)", text)
        if m2:
            area = m2.group(1).strip()
    if advisor:
        out.append({
            "id": "advisor",
            "title": "Who is the advisor?",
            "keys": ["advisor", "who", "owner", "proprietor", "founder", "saikat", "saikat das", "person", "team"],
            "answer": "The advisor is " + advisor + ", based in South Dum Dum, Kolkata." +
                      (" Service area: " + area + "." if area else "") +
                      "\nCall or WhatsApp +91 94338 34757.",
            "url": "help.html",
            "follow": [],
            "kind": "site",
        })
    if disc_p.exists():
        text = clean(BeautifulSoup(disc_p.read_text(encoding="utf-8"), "html.parser").get_text(" "))
        out.append({
            "id": "disclosures",
            "title": "Disclosures, IRDAI and complaints",
            "keys": ["irdai", "disclosure", "disclosures", "complaint", "grievance", "rebate", "ombudsman",
                     "bima bharosa", "rbi", "regulation", "regulated", "licence", "license", "how are you paid"],
            "answer": "Armaan FinMitra is an advisory and distribution service for insurance and loans; we do not issue policies or lend money ourselves. "
                      "Advice is free — we are paid by the insurer or lender only if a policy or loan is issued. "
                      "Insurance complaints: IRDAI Bima Bharosa (bimabharosa.irdai.gov.in), helpline 155255 or 1800 4254 732, or the Insurance Ombudsman (cioins.co.in). "
                      "Loan complaints: the lender's grievance officer, then RBI (cms.rbi.org.in).\nFull details: disclosures.html",
            "url": "disclosures.html",
            "follow": [],
            "kind": "site",
        })
    return out


def main():
    index = BeautifulSoup((ROOT / "index.html").read_text(encoding="utf-8"), "html.parser")
    entries = []
    entries += parse_index_cards(index)
    for fname, (sid, name, keys) in SERVICE_PAGES.items():
        p = ROOT / fname
        if p.exists():
            entries += parse_service_page(p, sid, name, keys)
    if (ROOT / "faq.html").exists():
        entries += parse_faq_page(ROOT / "faq.html")
    if (ROOT / "help.html").exists():
        entries += parse_help(ROOT / "help.html")
    if (ROOT / "deals.html").exists():
        entries += parse_deals(ROOT / "deals.html")
    entries += parse_advisor_and_disclosures()

    # de-duplicate by id, keep the richer (longer) answer
    best = {}
    for e in entries:
        k = e["id"]
        if k not in best or len(e["answer"]) > len(best[k]["answer"]):
            best[k] = e
    entries = list(best.values())

    entries = enrich(entries)

    payload = {
        "updated": date.today().isoformat(),
        "count": len(entries),
        "entries": entries,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"wrote {OUT} with {len(entries)} entries")


if __name__ == "__main__":
    sys.exit(main())
