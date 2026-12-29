"""Game-first visual and interaction acceptance against the actual static export."""
import os
import re
import sys
import threading
from functools import partial
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


root = Path(sys.argv[1] if len(sys.argv) > 1 else "out").resolve()
screens = Path(sys.argv[2] if len(sys.argv) > 2 else "qa-artifacts").resolve()
screens.mkdir(parents=True, exist_ok=True)
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=str(root)))
threading.Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as p:
    args = ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"]
    if os.environ.get("ZTA_SINGLE_PROCESS") == "1":
        args.append("--single-process")
    browser = p.chromium.launch(executable_path=os.environ.get("ZTA_BROWSER"), headless=True, args=args)
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.set_default_timeout(8000)

    def button(label):
        return page.get_by_role("button", name=re.compile(label, re.I)).first

    def nav(label):
        page.get_by_role("navigation", name="Main navigation").get_by_role("button", name=label).click()

    def state():
        return page.evaluate("JSON.parse(localStorage.getItem('zta.local-save.v2'))")

    def capture(name):
        for width, height in [(320, 800), (390, 844), (768, 1024), (1440, 900)]:
            page.set_viewport_size({"width": width, "height": height})
            if page.evaluate("document.documentElement.scrollWidth > innerWidth"):
                print("OVERFLOW", name, width, page.evaluate("Array.from(document.querySelectorAll('body *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>[e.tagName,e.className,e.getBoundingClientRect().right,e.textContent.slice(0,35)]).slice(0,25)"))
                page.screenshot(path=str(screens / f"overflow-{name}-{width}.png"))
                raise AssertionError(f"{name} overflow at {width}")
            if width in (390, 1440):
                page.screenshot(path=str(screens / f"{name}-{width}.png"))
        page.set_viewport_size({"width": 390, "height": 844})

    page.goto("http://127.0.0.1:" + str(server.server_address[1]))
    page.get_by_label("Your name").fill("Alex")
    button("Begin your life").click()
    expect(page.locator(".zg-scene .zg-hero-character")).to_be_visible()
    expect(page.get_by_role("heading", name="A new beginning")).to_be_visible()
    capture("game-home")

    button("Select Computer").click()
    button("Work on music").click()
    expect(page.get_by_role("heading", name="Music practice")).to_be_visible()
    capture("game-practice")
    for beat in ("Kick", "Snare", "Kick"):
        button("^" + beat + "$").click()
    button("Finish practice").click()
    expect(page.locator(".zg-game-toast")).to_contain_text("+6 skill XP")
    assert state()["skills"]["music-production"] == 6
    assert state()["clock"]["minuteOfDay"] == 60
    button("Dismiss feedback").click()

    button("Find work").click()
    button("Neighbourhood errands").click()
    expect(page.locator(".zg-game-reward")).to_contain_text("$18.00")
    capture("game-work")
    for choice in ("Check the address","Use the marked crossing","Confirm the delivery"):
        button("^" + choice + "$").click()
    button("Complete shift").click()
    expect(page.locator(".zg-game-toast")).to_contain_text("+$18.00")
    assert state()["moneyCents"] == 1800
    nav("World")
    capture("game-city")
    button("Community square").click()
    expect(page.locator(".zg-dialogue")).to_contain_text("Maya")
    capture("game-dialogue")
    button("Offer practical help").click()
    expect(page.get_by_text("You've already spent time together today.", exact=True)).to_be_visible()
    assert state()["flags"]["town:discovered:square"] is True
    button("Back to town").click()
    button("Found a wallet").click()
    expect(page.locator(".zg-round-track")).to_be_visible()
    capture("game-encounter")
    # Play actual rounds instead of auto-resolution.
    for choice in ("Hand it to staff", "Ask staff to verify", "Let staff manage it"):
        button("^" + choice + "$").click()
    button("Complete session").click()
    expect(page.get_by_role("heading", name="Session complete")).to_be_visible()
    assert state()["life"]["eventDay"]["wallet"] == 1
    nav("Day")
    expect(page.get_by_role("heading", name="Wind down")).to_be_visible()
    capture("game-rest")
    page.once("dialog", lambda dialog: dialog.accept())
    button("End day & sleep").click()
    expect(page.locator(".zg-calendar")).to_contain_text("Day 2")
    assert state()["clock"]["remainingMinutes"] == 1440
    page.reload()
    expect(page.get_by_role("heading", name="Build a routine")).to_be_visible()
    assert not errors, errors
    browser.close()

print("PASS scene-first home, music gameplay, work reward, town dialogue, played encounter, next day and screenshots at 390/1440; four responsive widths, no browser errors")
