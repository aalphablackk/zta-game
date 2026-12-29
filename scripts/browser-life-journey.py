"""Verify the connected life journey in a real local browser after npm run build."""
import os
import re
import sys
import threading
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass
root = Path(sys.argv[1] if len(sys.argv) > 1 else "out").resolve()
screens = Path(sys.argv[2] if len(sys.argv) > 2 else "qa-artifacts").resolve()
screens.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()
url = "http://127.0.0.1:" + str(server.server_address[1])
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("ZTA_BROWSER"), headless=True, args=["--no-sandbox","--disable-dev-shm-usage","--disable-gpu"])
    page = browser.new_page(viewport={"width":390,"height":844}, reduced_motion="reduce")
    errors=[]
    page.on("pageerror", lambda err:errors.append(str(err)))
    page.on("dialog", lambda dialog:dialog.accept())
    def button(s): return page.get_by_role("button", name=re.compile(s,re.I)).first
    def nav(s): page.get_by_role("navigation", name="Main navigation").get_by_role("button", name=s).click()
    def state(): return page.evaluate("JSON.parse(localStorage.getItem('zta.local-save.v2'))")
    page.goto(url)
    button("Begin your life").click()
    expect(page.get_by_role("heading",name="A new beginning")).to_be_visible()
    button("Find work").click()
    for i in range(2):
        button("Neighbourhood errands").click()
        button("Complete shift").click()
    expect(page.locator(".zg-wallet")).to_contain_text("$36.00")
    nav("Day")
    page.get_by_text("Make your home yours", exact=True).click()
    page.locator(".zg-release").filter(has_text="Comfort bed").get_by_role("button",name=re.compile("Buy")).click()
    assert any(o["definitionId"]=="bed-comfort" for o in state()["home"]["objects"])
    nav("Home")
    button("Select Comfort bed").click()
    button("Take a nap").click()
    button("Start activity").click()
    button("Free meal").click()
    assert state()["flags"]["day:community-meal"]==1
    button("Go into town").click()
    button("Community square").click()
    button("Offer practical help").click()
    expect(page.get_by_text("You've already spent time together today.", exact=True)).to_be_visible()
    assert state()["flags"]["town:discovered:square"] is True
    for w in [320,390,1440]:
        page.set_viewport_size({"width":w,"height":844})
        assert not page.evaluate("document.documentElement.scrollWidth > innerWidth"),f"Town overflow {w}px"
        if w!=320: page.screenshot(path=str(screens/f"town-{w}.png"))
    page.reload()
    nav("World")
    button("Community square").click()
    expect(page.get_by_text("You've already spent time together today.", exact=True)).to_be_visible()
    nav("Day")
    page.get_by_text("Make your home yours", exact=True).click()
    page.locator(".zg-release").filter(has_text="Comfort bed").get_by_role("button",name=re.compile("Sell")).click()
    assert any(o["definitionId"]=="bed-basic" for o in state()["home"]["objects"])
    button("End day & sleep").click()
    expect(page.locator(".zg-calendar")).to_contain_text("Day 2")
    assert not errors,errors
    print("PASS real home → two shifts → buy/use bed → free meal → NPC conversation → boundary/reload → sell → end day; three widths and zero page errors.")
