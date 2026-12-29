"""End-to-end player day review against the static Next export."""
import json
import os
import re
import sys
import threading
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


root = Path(sys.argv[1] if len(sys.argv) > 1 else "out").resolve()
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
with sync_playwright() as p:
    args = ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]
    if os.environ.get("ZTA_SINGLE_PROCESS") == "1":
        args.append("--single-process")
    browser = p.chromium.launch(
        executable_path=os.environ.get("ZTA_BROWSER"), headless=True, args=args
    )
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))

    def button(name):
        return page.get_by_role("button", name=re.compile(name, re.I)).first

    def nav(name):
        page.get_by_role("navigation", name="Main navigation").get_by_role("button", name=name).click()

    def saved():
        return page.evaluate("JSON.parse(localStorage.getItem('zta.local-save.v2'))")

    page.goto("http://127.0.0.1:" + str(server.server_address[1]))
    page.get_by_label("Your name").fill("Day Review QA")
    button("Begin your life").click()
    button("Find work").click()
    button("Neighbourhood errands").click()
    button("Complete shift").click()
    expect(page.locator(".zg-wallet")).to_contain_text("$18.00")
    nav("Home")
    button("Free meal").click()
    button("Review day").click()
    panel = page.locator(".zg-day-review")
    panel.get_by_text("Open today's journal", exact=True).click()
    expect(panel).to_contain_text("Activity earnings$18.00")
    expect(panel).to_contain_text("Work2h")
    expect(panel).to_contain_text("Care25m")
    before = saved()
    panel.get_by_role("button", name="6h", exact=True).click()
    expect(panel).to_contain_text("After 6h of sleep")
    expect(panel).to_contain_text("2h below your 8-hour sleep target")
    for width in [320, 390, 768, 1440]:
        page.set_viewport_size({"width": width, "height": 844})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Overflow at {width}px"
    assert saved() == before, "Preview must not change persistent game state"
    page.once("dialog", lambda dialog: dialog.dismiss())
    button("End day & sleep").click()
    assert saved() == before, "Cancellation must not advance the date"
    page.once("dialog", lambda dialog: dialog.accept())
    button("End day & sleep").click()
    expect(page.locator(".zg-calendar")).to_contain_text("Day 2")
    expect(page.locator(".zg-yesterday")).to_contain_text("Yesterday · Day 1")
    assert saved()["clock"]["remainingMinutes"] == 1440
    assert saved()["health"]["sleepDebtMinutes"] == 120
    page.reload()
    expect(page.locator(".zg-yesterday")).to_contain_text("Yesterday · Day 1")
    nav("Day")
    expect(page.get_by_label("Sleep duration (minutes)")).to_have_value("480")
    assert not errors, json.dumps(errors)
    browser.close()
print("PASS daily play → preview → cancel → explicit sleep → next-day recap/reload; four widths, no page errors")
