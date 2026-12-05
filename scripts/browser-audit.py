"""Render each published route and run selected deterministic browser workflows.
Route rendering is not equivalent to verifying every tool's output."""
import argparse
import json
import re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--base", default="http://127.0.0.1:3000")
parser.add_argument("--manifest", default="audit-manifest.json")
parser.add_argument("--report", default="browser-audit.json")
args = parser.parse_args()
base = args.base.rstrip("/")
manifest = json.loads(Path(args.manifest).read_text())
report = {"routes": [], "interactions": []}

def visit(page, path):
    response = page.goto(base + path, wait_until="domcontentloaded", timeout=45000)
    assert response is not None and response.status == 200, f"HTTP {response.status if response else 'no response'}"
    expect(page.locator("main h1").first).to_be_visible(timeout=15000)
    assert not re.search(r"Application error|This page could not be found", page.locator("main").inner_text()), "Application or 404 error"

def workspace(page, slug):
    visit(page, "/tools/" + slug)
    root = page.locator(f'[data-tool-workspace="{slug}"]')
    expect(root).to_be_visible(timeout=20000)
    expect(root.locator("[data-tool-loading]")).to_have_count(0, timeout=20000)
    expect(root.locator("button,input,textarea,select,canvas").first).to_be_attached(timeout=20000)
    expect(page.locator("[data-tool-failed]")).to_have_count(0)
    return root

def record(group, name, run):
    try:
        run()
        report[group].append({"name": name, "status": "passed"})
        print("PASS", name, flush=True)
    except Exception as error:
        report[group].append({"name": name, "status": "failed", "error": str(error)[:1000]})
        print("FAIL", name, str(error)[:300], flush=True)

def route_check(context, tool, errors):
    page = context.new_page()
    try:
        page.on("pageerror", lambda error: errors.append(str(error)))
        root = workspace(page, tool["slug"])
        assert root.inner_text().strip() or root.locator("canvas").count(), "Empty workspace"
        assert not errors, "; ".join(errors[:3])
    finally:
        page.close()

def text_case(page, slug, source, expected):
    root = workspace(page, slug)
    root.locator("textarea").first.fill(source)
    root.get_by_role("button", name="Process text", exact=True).click()
    expect(root.get_by_text(expected, exact=False).first).to_be_visible(timeout=10000)

def calculator(page, slug, amount, rate, years, expected):
    root = workspace(page, slug)
    inputs = root.locator('input[inputmode="decimal"]')
    inputs.nth(0).fill(amount)
    inputs.nth(1).fill(rate)
    if years is not None:
        inputs.nth(2).fill(years)
    root.get_by_role("button", name="Calculate now", exact=True).click()
    expect(root.get_by_text(expected, exact=False).first).to_be_visible(timeout=10000)

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for label, viewport in [("desktop", {"width":1280,"height":900}), ("mobile", {"width":390,"height":844})]:
        context = browser.new_context(viewport=viewport)
        for tool in manifest["tools"]:
            record("routes", label + ":" + tool["slug"], lambda tool=tool: route_check(context,tool,[]))
        for path in manifest["pages"]:
            def run_page(path=path):
                page = context.new_page()
                try: visit(page,path)
                finally: page.close()
            record("routes", label+":"+path, run_page)
        context.close()
    context = browser.new_context(viewport={"width":1280,"height":900})
    page = context.new_page()
    cases = [
        ("word counter",lambda:text_case(page,"word-character-counter","one two three","Words: 3")),
        ("duplicate lines",lambda:text_case(page,"remove-duplicate-lines","pear\napple\npear","pear\napple")),
        ("JSON formatter",lambda:text_case(page,"json-formatter-validator",'{"a":1}','"a": 1')),
        ("invalid JSON",lambda:text_case(page,"json-formatter-validator","{broken","Invalid JSON")),
        ("Base64 encode",lambda:text_case(page,"base64-encoder-decoder","Hello","SGVsbG8=")),
        ("regex matches",lambda:text_case(page,"regex-tester","\\d+\nOrder 42","42 at 6")),
        ("percentage",lambda:calculator(page,"percentage-calculator","200","15",None,"30.00 is 15% of 200")),
        ("GST",lambda:calculator(page,"gst-calculator","100","18",None,"118.00")),
        ("EMI",lambda:calculator(page,"emi-loan-calculator","100000","12","1","8884.88")),
        ("SIP zero return",lambda:calculator(page,"sip-mutual-fund-calculator","100","0","1","1200.00")),
    ]
    for name, run in cases:
        record("interactions",name,run)
    def engagement():
        root=workspace(page,"instagram-engagement-calculator")
        for label,value in [("Followers","100"),("Likes","5"),("Comments","2")]:
            root.get_by_label(label, exact=True).fill(value)
        expect(root.get_by_text("7.00%",exact=True)).to_be_visible()
        root.get_by_label("Followers",exact=True).fill("0")
        expect(root.get_by_text("Enter positive whole-number followers",exact=False)).to_be_visible()
    record("interactions","engagement validation",engagement)
    def caption():
        root=workspace(page,"instagram-caption-generator")
        root.locator("input").first.fill("gardening")
        root.get_by_label("Draft tone").select_option(label="Professional tone")
        root.get_by_role("button",name="Generate copy").click()
        expect(root.locator("textarea")).to_have_value(re.compile("A closer look at gardening"))
    record("interactions","caption tone",caption)
    context.close()
    browser.close()

Path(args.report).write_text(json.dumps(report,indent=2))
failures=[x for group in report.values() for x in group if x["status"]!="passed"]
print(f"Route checks {sum(x['status']=='passed' for x in report['routes'])}/{len(report['routes'])}; interaction checks {sum(x['status']=='passed' for x in report['interactions'])}/{len(report['interactions'])}; failed {len(failures)}")
raise SystemExit(bool(failures))
