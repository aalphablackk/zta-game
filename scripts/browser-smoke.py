"""Actual local browser smoke against a freshly exported ZTA static site."""
import os
import re
import sys
import threading
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright, expect

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

root=Path(sys.argv[1] if len(sys.argv)>1 else "out").resolve()
screens=Path(sys.argv[2] if len(sys.argv)>2 else "qa-artifacts").resolve()
screens.mkdir(parents=True,exist_ok=True)
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url="http://127.0.0.1:"+str(server.server_address[1])
with sync_playwright() as p:
    args=["--no-sandbox","--disable-dev-shm-usage","--disable-gpu"]
    executable=os.environ.get("ZTA_BROWSER")
    if executable and os.environ.get("ZTA_SINGLE_PROCESS") == "1":
        args.append("--single-process")
    browser=p.chromium.launch(executable_path=executable,headless=True,args=args)
    context=browser.new_context(viewport={"width":390,"height":844},reduced_motion="reduce",accept_downloads=True)
    page=context.new_page()
    page.set_default_timeout(8000)
    errors=[]
    page.on("pageerror",lambda err:errors.append(str(err)))
    page.on("dialog",lambda dialog:dialog.accept())
    def nav(title):
        page.get_by_role("navigation",name="Main navigation").get_by_role("button",name=re.compile(title,re.I)).click()
    def button(title):
        return page.get_by_role("button",name=re.compile(title,re.I)).first
    def head(title):
        expect(page.get_by_role("heading",name=re.compile(title,re.I)).first).to_be_visible()
    def assert_width(width,view):
        if page.evaluate("document.documentElement.scrollWidth > innerWidth"):
            print("OVERFLOW",width,view,page.evaluate("Array.from(document.querySelectorAll('body *')).filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>[e.tagName,e.className,e.getBoundingClientRect().right,e.textContent.slice(0,50)]).slice(0,20)"))
            page.screenshot(path=str(screens/f"overflow-{width}-{view}.png"))
            raise AssertionError(f"Horizontal overflow at {width} in {view}")
    def state():
        return page.evaluate("JSON.parse(localStorage.getItem('zta.local-save.v2'))")
    page.goto(url)
    expect(page.get_by_role("heading",name="Create your character")).to_be_visible()
    button("Female").click()
    page.get_by_label("Your name").fill("QA Player")
    button("Begin your life").click()
    head("QA Player")
    page.screenshot(path=str(screens/"home-mobile.png"))
    nav("Career")
    head("Money & career")
    button("Neighbourhood errands").click()
    button("Complete shift").click()
    expect(page.locator(".zg-wallet")).to_contain_text("$18.00")
    assert state()["moneyCents"]==1800
    assert state()["clock"]["minuteOfDay"]==120
    button("^Record milestone$").click()
    expect(page.get_by_text("First step (day 1)",exact=False)).to_be_visible()
    assert state()["flags"]["path:done:first-step"] is True
    head("Explore career paths")
    # Choose and train a new career without discarding progress.
    # All other careers remain displayed; select Engineer by its row.
    row=page.locator(".zg-release").filter(has_text="Engineer").first
    row.get_by_role("button",name="Explore").click()
    expect(page.get_by_text("Certificate level 0/3",exact=False)).to_be_visible()
    assert state()["flags"]["packActive"]=="engineer"
    nav("World")
    head("Explore your city")
    button("Found a wallet").click()
    head("Found a wallet")
    button("Safe option").click()
    expect(page.get_by_text("Session complete",exact=False)).to_be_visible()
    assert state()["life"]["eventDay"]["wallet"]==1
    page.screenshot(path=str(screens/"scene-mobile.png"))
    nav("Day")
    page.get_by_text("Memories & wellbeing", exact=True).click()
    head("Optional daily goals")
    # Day 1 has enough time after a short job and safe scene.
    button("End day & sleep").click()
    expect(page.locator(".zg-calendar")).to_contain_text("Day 2")
    assert state()["clock"]["remainingMinutes"]==1440
    nav("Style")
    head("Wardrobe")
    nav("More")
    head("Achievements")
    head("Generational legacy")
    head("Install ZTA")
    with page.expect_download() as download:
        button("Download save backup").click()
    path=screens/"qa-save.json"
    download.value.save_as(str(path))
    assert path.stat().st_size>0
    page.reload()
    expect(page.locator(".zg-calendar")).to_contain_text("Day 2")
    assert state()["moneyCents"]>=1800
    # Check rendered navigation at every requested width.
    for width in [320,390,768,1024,1440]:
        page.set_viewport_size({"width":width,"height":844})
        for view in ["Home","Day","Career","World","Style","More"]:
            nav(view)
            assert_width(width,view)
        print(f"PASS all six views at {width}px")
    nav("Home")
    page.screenshot(path=str(screens/"home-desktop.png"))
    # Wait for an install and a controlled online reload before going offline.
    page.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.ready.then(r=>!!r.active)",timeout=20000)
    page.reload()
    page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=15000)
    context.set_offline(True)
    page.reload()
    expect(page.locator(".zg-calendar")).to_contain_text("Day 2")
    nav("Career")
    head("Musician path")
    assert state()["moneyCents"]>=1800
    print("PASS controlled offline reload and persisted state")
    context.set_offline(False)
    assert not errors,errors
    print("PASS onboarding, real earned cents, path proof, career selection, safe scene, day transition, all tabs, save export/reload, all five widths, offline reload; zero page errors")
    browser.close()
server.shutdown()
