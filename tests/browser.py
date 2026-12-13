"""End-to-end checks for the buildless GitHub Pages entry point.

python -m pip install playwright
python -m playwright install chromium  # unnecessary with system chromium
python tests/browser.py --out ../evidence --video
"""
import argparse
import base64
import json
import re
import shutil
import subprocess
import time
import traceback
from contextlib import contextmanager
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = "https://example.test/randtravelapp/"
SCREENS = [(375, 812), (390, 844), (430, 932), (768, 1024), (1440, 900)]
DEFAULT = SCREENS[1]
DESKTOP = SCREENS[-1]
LANGUAGES = ["ja", "en", "zh", "ko"]
REPORT = {}
expect.set_options(timeout=4000)


@contextmanager
def session(size=DEFAULT, *, reduced=True, seed=None, broken=False, storage=True):
    """Each case gets a clean HTTPS origin. No server or third-party traffic."""
    width, height = size
    errors = []
    network = []
    context = browser.new_context(
        viewport={"width": width, "height": height},
        is_mobile=width < 900, has_touch=width < 900, locale="ja-JP",
        reduced_motion="reduce" if reduced else "no-preference",
        permissions=["clipboard-read", "clipboard-write"],
    )
    page = context.new_page()
    page.set_default_timeout(3500)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)

    def serve(route):
        url = route.request.url.split("?", 1)[0].split("#", 1)[0]
        if not url.startswith(URL):
            errors.append("unexpected request: " + url)
            return route.abort()
        rel = unquote(url[len(URL):]) or "index.html"
        file = (ROOT / rel).resolve()
        if not file.is_relative_to(ROOT) or not file.is_file():
            errors.append("missing " + rel)
            return route.fulfill(status=404, body="")
        network.append((rel, file.stat().st_size))
        if broken and rel.startswith("photos/"):
            return route.fulfill(status=200, content_type="image/webp", body=b"broken")
        route.fulfill(path=file)

    context.route("**/*", serve)
    if not storage:
        page.add_init_script("""Object.defineProperty(window, 'localStorage',
            { get() { throw new DOMException('Disabled', 'SecurityError') } })""")
    try:
        page.goto(URL)
        if seed:
            page.evaluate("data => Object.assign(localStorage,data)", seed)
            page.reload()
        expect(page.locator("#start-button")).to_be_visible()
        yield page, network
        assert not errors, errors
    except Exception:
        page.screenshot(path=args.out / f"failed-{case}-{width}.png")
        if errors:
            print(errors)
        raise
    finally:
        context.close()


def click(page, selector):
    element = page.locator(selector).first
    if page.viewport_size["width"] < 900:
        element.tap()
    else:
        element.click()


def stored(page, key):
    return page.evaluate("key => JSON.parse(localStorage.getItem(key))", key)


def nav(page, tab):
    click(page, f"nav a[href='#{tab}']")
    expect(page).to_have_url(re.compile(f"#{tab}$"))
    expect(page.locator(f"nav a[href='#{tab}']")).to_have_attribute("aria-current", "page")


def layout(page):
    result = page.evaluate("""() => {
        const root = document.documentElement
        const controls = [...document.querySelectorAll('a,button,select,summary')]
            .filter(el => el.checkVisibility({contentVisibilityAuto:true}) && el.getClientRects().length)
        const labels = items => items.map(el => el.id || el.innerText || el.outerHTML.slice(0,64))
        return {
          overflow: root.scrollWidth - root.clientWidth,
          clipped: labels(controls.filter(el => el.scrollWidth > el.clientWidth + 2)),
          unlabeled: labels(controls.filter(el => !el.textContent.trim() &&
              !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby'))),
          small: labels(controls.filter(el => {
              const b = el.getBoundingClientRect()
              return b.width < 43.9 || b.height < 43.9
          }))
        }
    }""")
    assert result["overflow"] <= 0 and not result["clipped"] and not result["unlabeled"], result
    return result["small"]


def shot(page, stem):
    page.evaluate("document.fonts.ready")
    page.screenshot(path=args.out / f"{stem}.png", animations="disabled")


def result(page, with_photo=True):
    card = page.locator("#result")
    expect(card).to_be_visible()
    if with_photo:
        page.wait_for_function("document.querySelector('#result img')?.naturalWidth > 0")
        card.locator("img").evaluate("img => img.decode()")
    return card


def viewports():
    for size in SCREENS:
        w, h = size
        with session(size) as (p, network):
            metrics = {"initial_bytes": sum(n for _, n in network), "controls_below_44px": {}}
            assert not any(f.startswith("photos/") for f, _ in network), network
            metrics["load_ms"] = round(p.evaluate("performance.getEntriesByType('navigation')[0].duration"))
            expect(p.locator("h1")).to_have_count(1)
            expect(p.locator(".intro p")).to_have_text("47都道府県からランダムに旅先を選べます。")
            for selector in ("#start-button", ".prefecture.hokkaido", ".prefecture.okinawa"):
                expect(p.locator(selector)).to_be_in_viewport(ratio=0.99)
            box = p.locator("#start-button").bounding_box()
            metrics["cta"] = [round(box[k]) for k in ("width", "height", "y")]
            assert box["height"] >= 44 and box["y"] + box["height"] < h
            assert p.locator(".prefecture").count() == 47
            expect(p.locator("#result")).not_to_be_visible()
            shot(p, f"after-{w}")
            metrics["paints_ms"] = p.evaluate("""Object.fromEntries(performance.getEntriesByType('paint')
                .map(row => [row.name,Math.round(row.startTime)]))""")
            for lang in LANGUAGES:
                p.select_option("#language-select", lang)
                expect(p.locator("html")).to_have_attribute("lang", re.compile("^" + lang))
                assert p.evaluate("localStorage.preferredLanguage") == lang
                expect(p.locator("h1")).to_have_count(1)
                expect(p.locator(".intro p")).to_have_text(p.evaluate("t('intro')"))
                for state in ["home", "filters", "result", "visited", "favorites", "history"]:
                    if state == "filters":
                        click(p, "#filters")
                        expect(p.locator("#apply")).to_be_visible()
                    if state == "result":
                        click(p, "#cancel")
                        click(p, "#start-button")
                        result(p)
                        winner = stored(p, "rouletteHistory")[0]
                        expect(p.locator(".prefecture.winner." + winner)).to_have_count(1)
                    if state == "visited":
                        click(p, "#favorite")
                        click(p, "#visit")
                        click(p, "#close")
                    if state in ["visited", "favorites", "history"]:
                        nav(p, state)
                    small = layout(p)
                    if small:
                        metrics["controls_below_44px"][state] = list(set(small))
                    if lang == "ja" and state != "home" and (state == "result" or w in [390, 1440]):
                        shot(p, f"after-{state}-{w}")
                nav(p, "home")
            REPORT[str(w)] = metrics
            print(f"{w}x{h}", metrics)


def record(page):
    """Capture real browser frames with CDP timestamps. Encode after the draw."""
    frames = []
    cdp = page.context.new_cdp_session(page)

    def frame(event):
        frames.append((event["metadata"]["timestamp"], event["data"]))
        cdp.send("Page.screencastFrameAck", {"sessionId": event["sessionId"]})

    cdp.on("Page.screencastFrame", frame)
    cdp.send("Page.startScreencast", {"format": "jpeg", "quality": 92})
    page.wait_for_timeout(1000)

    def finish():
        page.wait_for_timeout(2900)
        cdp.send("Page.stopScreencast")
        cdp.detach()
        assert len(frames) > 10
        fps = 30
        frames.append((time.time(), ""))
        with subprocess.Popen([
            "ffmpeg", "-loglevel", "error", "-y", "-f", "image2pipe", "-vcodec", "mjpeg",
            "-framerate", str(fps), "-i", "-", "-an", "-c:v", "libx264", "-crf", "19",
            "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(args.out / "demo.mp4")
        ], stdin=subprocess.PIPE) as proc:
            sent = 0
            for (_, data), (end, _) in zip(frames, frames[1:]):
                count = round((end - frames[0][0]) * fps) - sent
                if count > 0:
                    proc.stdin.write(base64.b64decode(data) * count)
                    sent += count
            proc.stdin.close()
            assert proc.wait() == 0
    return finish


def animation():
    with session(reduced=False) as (p, _):
        finish = record(p) if args.video else None
        p.evaluate("""() => {
          window.changes = []
          document.addEventListener('click', event => {
            if (event.target.closest('#start-button')) window.started = performance.now()
          }, true)
          new MutationObserver(records => {
            const hot = document.querySelector('.prefecture.flash')
            if (hot) changes.push([Math.round(performance.now()-started), hot.classList[0], document.querySelector('#ticker').textContent === hot.getAttribute('aria-label')])
            if (document.querySelector('#result[open]') && !window.elapsed)
              window.elapsed = Math.round(performance.now()-started)
          }).observe(document.body, {attributes:true, subtree:true, attributeFilter:['class','open']})
        }""")
        click(p, "#start-button")
        expect(p.locator("#skip")).to_be_visible()
        card = result(p)
        elapsed = p.evaluate("window.elapsed")
        changes = p.evaluate("changes")
        assert 1950 < elapsed < 3200, elapsed
        REPORT["draw_ms"] = elapsed
        REPORT["animation"] = changes
        print(elapsed, changes)
        expect(card).to_contain_text(p.locator(".prefecture.winner").get_attribute("aria-label"))
        if finish:
            finish()
        assert len(changes) > 6 and all(item[2] for item in changes)
        assert changes[-1][0] - changes[-4][0] > changes[3][0] - changes[0][0]
        click(p, "#again")
        expect(p.locator("#skip")).to_be_visible()
        start = time.monotonic()
        click(p, "#skip")
        result(p)
        assert time.monotonic() - start < 1.25
        assert len(stored(p, "rouletteHistory")) == 2
        click(p, "#close")
        p.evaluate("""() => {
            const el = document.querySelector('#start-button')
            el.click(); el.click()
        }""")
        click(p, "#skip")
        result(p)
        p.wait_for_timeout(2900)
        assert len(stored(p, "rouletteHistory")) == 3


def filters():
    with session() as (p, _):
        click(p, "#filters")
        click(p, "#none")
        expect(p.locator("#apply")).to_be_disabled()
        click(p, "#cancel")
        expect(p.locator("#start-button")).to_be_enabled()
        click(p, "#filters")
        click(p, "#none")
        click(p, "[data-region='2']")
        expect(p.locator("#apply")).to_contain_text("7件")
        expect(p.locator("[data-pref=tokyo]")).to_have_attribute("aria-pressed", "true")
        click(p, "[data-region='2']")
        expect(p.locator("#filterError")).not_to_be_empty()
        click(p, "#all")
        expect(p.locator("#apply")).to_be_enabled()
        click(p, "#none")
        p.locator("details").filter(has=p.locator("[data-pref=tokyo]")).locator("summary").click()
        click(p, "[data-pref=tokyo]")
        click(p, "#apply")
        expect(p.locator("#sheet")).not_to_be_visible()
        assert stored(p, "selectedPrefectures") == ["tokyo"]
        p.reload()
        click(p, "#start-button")
        expect(result(p)).to_contain_text("東京都")
        click(p, "#visit")
        click(p, "#close")
        click(p, "#unvisited")
        expect(p.locator("#start-button")).to_be_disabled()
        assert stored(p, "unvisitedOnly") is True
        click(p, "#filters")
        expect(p.locator("#apply")).to_be_disabled()
        click(p, "#filterOnly")
        expect(p.locator("#apply")).to_be_enabled()
        click(p, "#cancel")
        expect(p.locator("#sheet")).not_to_be_visible()
        assert stored(p, "unvisitedOnly") is True
        shot(p, "after-empty-pool")
        click(p, "#unvisited")
        expect(p.locator("#start-button")).to_be_enabled()
        click(p, ".prefecture.hokkaido")
        assert sorted(stored(p, "selectedPrefectures")) == ["hokkaido", "tokyo"]
        click(p, "#unvisited")
        click(p, "#start-button")
        expect(result(p)).to_contain_text("北海道")
        click(p, "#close")
        click(p, ".prefecture.hokkaido")
        assert stored(p, "selectedPrefectures") == ["tokyo"]
        expect(p.locator("#start-button")).to_be_disabled()


def migration():
    old = ["kyoto", "tokyo", "kyoto", "okinawa", "saga"]
    seed = {"selectedPrefectures": '["tokyo","kyoto"]',
            "visitedPrefectures": '["kyoto"]', "preferredLanguage": "en",
            "rouletteHistory": json.dumps(old), "unvisitedOnly": "true"}
    with session(seed=seed) as (p, _):
        expect(p.locator("#language-select")).to_have_value("en")
        assert stored(p, "rouletteHistory") == old
        nav(p, "history")
        expect(p.locator("#collection")).to_contain_text("Date unknown")
        expect(p.locator("[data-open]")).to_have_count(5)
        shot(p, "after-legacy")
        nav(p, "home")
        start = time.monotonic()
        click(p, "#start-button")
        expect(result(p)).to_contain_text("Tokyo")
        assert time.monotonic() - start < 1.25
        assert stored(p, "rouletteHistory") == ["tokyo"] + old
        dates = stored(p, "rouletteDates")
        assert dates[0]["id"] == "tokyo" and dates[0]["date"], dates
        assert [item["id"] for item in dates[1:]] == old
        assert not any(item["date"] for item in dates[1:])
        p.reload()
        expect(result(p)).to_contain_text("Tokyo")
        assert stored(p, "rouletteHistory") == ["tokyo"] + old
        click(p, "#favorite")
        click(p, "#visit")
        p.reload()
        assert sorted(stored(p, "visitedPrefectures")) == ["kyoto", "tokyo"]
        click(p, "#visit")
        assert stored(p, "visitedPrefectures") == ["kyoto"]
        click(p, "#close")
        nav(p, "favorites")
        expect(p.locator("[data-open]")).to_have_count(1)
        click(p, "[data-open]")
        expect(result(p)).to_contain_text("Tokyo")
        click(p, "#favorite")
        click(p, "#close")
        expect(p.locator("[data-open]")).to_have_count(0)
        nav(p, "history")
        p.locator("[data-open]").nth(2).click()
        expect(result(p)).to_contain_text("Tokyo")
        click(p, "#favorite")
        assert stored(p, "favoriteTrips") == [{"id": "tokyo", "date": None}]
        click(p, "#favorite")
        click(p, "#close")
        p.locator("[data-open]").nth(1).click()
        expect(result(p)).to_contain_text("Kyoto")
        p.go_back()
        expect(p.locator("#result")).not_to_be_visible()
        assert stored(p, "rouletteHistory") == ["tokyo"] + old
        click(p, "[data-delete]")
        expect(p.locator("#confirm")).to_be_visible()
        p.keyboard.press("Escape")
        expect(p.locator("#confirm")).not_to_be_visible()
        assert len(stored(p, "rouletteHistory")) == 6
        click(p, "[data-delete]")
        click(p, "#confirm")
        assert stored(p, "rouletteHistory") == old
        click(p, "#clearHistory")
        expect(p.locator("#confirm")).to_be_visible()
        assert stored(p, "rouletteHistory") == old
        click(p, "#confirm")
        p.reload()
        expect(p.locator("[data-open]")).to_have_count(0)
        assert stored(p, "rouletteHistory") == []
        assert stored(p, "visitedPrefectures") == ["kyoto"]


def outbound():
    with session(DESKTOP, seed={"selectedPrefectures": '["kyoto"]'}) as (p, _):
        click(p, "#start-button")
        links = result(p).locator("a[href^='https://']").evaluate_all(
            "links => links.map(a => [a.href,a.target,a.rel])")
        queries = [unquote(url) for url, *_ in links if urlsplit(url).hostname == "www.google.com"]
        assert len(queries) == 3 and all("京都府" in q for q in queries), queries
        for keyword in ["観光", "ホテル", "グルメ"]:
            assert any(keyword in q for q in queries)
        assert sum(1 for url, *_ in links if url.startswith("https://px.a8.net/")) == 2
        assert all(target == "_blank" and "noopener" in rel for _, target, rel in links), links
        click(p, "#copy")
        p.wait_for_function("async () => (await navigator.clipboard.readText()).includes('京都府')")
        copied = p.evaluate("navigator.clipboard.readText()")
        assert URL + "#home/kyoto" in copied, copied
        p.evaluate("Object.defineProperty(navigator,'share',{value:async v => window.shared=v,configurable:true})")
        click(p, "#share")
        assert "京都府" in p.evaluate("JSON.stringify(window.shared)")
        assert p.evaluate("window.shared.url") == URL + "#home/kyoto"
        p.evaluate("delete navigator.share")
        p.evaluate("navigator.clipboard.writeText('')")
        click(p, "#share")
        p.wait_for_function("async () => (await navigator.clipboard.readText()).includes('京都府')")
        link = p.evaluate("window.shared.url")
        p.goto(URL)
        p.goto(link)
        expect(result(p)).to_contain_text("京都府")
        assert stored(p, "rouletteHistory") == ["kyoto"]


def keyboard():
    with session(DESKTOP) as (p, _):
        for _ in range(60):
            p.keyboard.press("Tab")
            if p.evaluate("document.activeElement.id == 'start-button'"):
                break
        expect(p.locator("#start-button")).to_be_focused()
        assert p.evaluate("getComputedStyle(document.activeElement).outlineStyle != 'none'")
        p.keyboard.press("Enter")
        result(p)
        p.keyboard.press("Escape")
        expect(p.locator("#result")).not_to_be_visible()
        expect(p.locator("#start-button")).to_be_focused()
        p.focus(".prefecture.hokkaido")
        p.keyboard.press("ArrowDown")
        expect(p.locator(".prefecture.aomori")).to_be_focused()
        p.keyboard.press("Enter")
        assert "aomori" not in stored(p, "selectedPrefectures")
        p.keyboard.press("Space")
        assert "aomori" in stored(p, "selectedPrefectures")
        p.focus("#filters")
        p.keyboard.press("Space")
        expect(p.locator("#sheet")).to_be_visible()
        for _ in range(8):
            p.keyboard.press("Tab")
            assert p.evaluate("document.activeElement.closest('#sheet') != null")
        p.keyboard.press("Escape")
        expect(p.locator("#filters")).to_be_focused()


def resilience():
    with session(broken=True) as (p, network):
        click(p, "#start-button")
        card = result(p, with_photo=False)
        p.wait_for_function("!document.querySelector('#result img')?.getClientRects().length")
        assert any(f.startswith("photos/") for f, _ in network)
        expect(card.locator("#again")).to_be_visible()
        shot(p, "after-photo-fallback")
    with session(storage=False) as (p, _):
        click(p, "#start-button")
        result(p)
        click(p, "#close")
        nav(p, "history")
        expect(p.locator("[data-open]")).to_have_count(1)
    with session(seed={"selectedPrefectures": "{", "preferredLanguage": "nonexistent",
                       "visitedPrefectures": "null", "rouletteHistory": "42"}) as (p, _):
        click(p, "#start-button")
        result(p)


def fairness():
    with session() as (p, _):
        REPORT["draw_cases"] = p.evaluate("""() => {
          const max = 2**32
          let trials = 0
          if (choose([]) !== null) throw Error("empty draw")
          for (let n=1; n<=47; n++) {
            const pool = ids.slice(0,n)
            const limit = max - (max % n)
            for (const base of [0,n,limit-n]) {
              for(let i=0; i<n; i++) {
                if(choose(pool, () => base+i) !== pool[i]) throw Error("index: "+n+"/"+i)
                trials++
              }
            }
            for(let i=limit; i<max; i++) {
              const values = [i, n-1]
              if(choose(pool, () => values.shift()) !== pool[n-1] || values.length)
                throw Error("rejection: "+n+"/"+i)
              trials++
            }
          }
          return trials
        }""")


def destinations():
    with session() as (p, _):
        ids = p.evaluate("ids")
        assert len(set(ids)) == 47
        p.evaluate("""async () => {
            for (const id of ids) {
                const map = document.querySelector('#japan-map')
                const pin = new DOMPoint(...points[id]).matrixTransform(map.getScreenCTM())
                const land = [...parts[id].querySelectorAll('path,polygon')]
                if(!land.some(el => el.isPointInFill(pin.matrixTransform(el.getScreenCTM().inverse()))))
                    throw Error('pin outside land: '+id)
                const img = new Image()
                img.src = 'photos/' + id + '.webp'
                await img.decode()
                if(!photos[id].author || !photos[id].license || !photos[id].source)
                    throw Error('credit: '+id)
                for(const lang of languages) {
                    const row = sights[id][lang]
                    if(!prefectureMeta[id].blurb[lang] || !row || row.tags.length < 2 ||
                       row.spots.length !== 3 || !row.spots.every(Boolean)) throw Error(id+':'+lang)
                }
            }
        }""")
        p.evaluate("localStorage.visitedPrefectures = JSON.stringify(ids)")
        p.reload()
        nav(p, "visited")
        expect(p.locator("#controls")).to_contain_text("全国制覇")
        shot(p, "after-complete")
        expect(p.locator("#controls [data-counter]")).to_have_count(8)
        assert p.locator("#controls [data-counter]").filter(has_text="制覇").count() == 8
        click(p, ".prefecture.hokkaido")
        assert len(stored(p, "visitedPrefectures")) == 46
        click(p, ".prefecture.hokkaido")
        assert len(stored(p, "visitedPrefectures")) == 47
        nav(p, "home")
        click(p, "#unvisited")
        expect(p.locator("#start-button")).to_be_disabled()


def all_cards():
    """Exercise all shareable result routes in the narrowest mobile viewport."""
    with session(SCREENS[0]) as (p, _):
        ids = p.evaluate("ids")
        scanned = 0
        for lang in LANGUAGES:
            p.select_option("#language-select", lang)
            for id_ in ids:
                p.evaluate("id => location.hash = '#home/' + id", id_)
                p.wait_for_function("""id => {
                    const img = document.querySelector('#result img')
                    return img?.src.endsWith('/'+id+'.webp') && img.naturalWidth > 0
                }""", arg=id_)
                errors = p.evaluate("""id => {
                    const card = document.querySelector('#result')
                    card.querySelectorAll('details').forEach(el => el.open = true)
                    const row = sights[id][lang]
                    const text = card.innerText
                    const checks = {
                      translated: [nameOf(byId[id]), ...row.tags, ...row.spots,
                        prefectureMeta[id].blurb[lang]].every(word => text.includes(word)),
                      alt: card.querySelector('img').alt === photos[id].alt[lang],
                      credits: text.includes(photos[id].author) && text.includes(photos[id].license),
                      winner: document.querySelector('.prefecture.winner').classList.contains(id),
                      overflow: card.scrollWidth <= card.clientWidth && document.documentElement.scrollWidth <= innerWidth
                    }
                    return Object.keys(checks).filter(key => !checks[key])
                }""", id_)
                assert not errors, (lang, id_, errors)
                layout(p)
                scanned += 1
            p.evaluate("location.hash = '#home'")
            expect(p.locator("#result")).not_to_be_visible()
        assert stored(p, "rouletteHistory") in (None, [])
        REPORT["result_routes"] = scanned


def tabs():
    with session(seed={"selectedPrefectures": '["kyoto"]'}) as (first, _):
        other = first.context.new_page()
        errors = []
        other.on("pageerror", lambda error: errors.append(str(error)))
        other.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        other.set_default_timeout(3500)
        other.goto(URL)
        click(first, "#start-button")
        result(first)
        click(first, "#visit")
        click(first, "#favorite")
        nav(other, "favorites")
        expect(other.locator("[data-open]")).to_have_count(1)
        click(other, "[data-star]")
        expect(first.locator("#favorite")).to_have_attribute("aria-pressed", "false")
        nav(other, "history")
        click(other, "[data-delete]")
        expect(other.locator("#confirm")).to_be_visible()
        click(first, "#again")
        result(first)
        expect(other.locator("#confirm")).not_to_be_visible()
        expect(other.locator("[data-open]")).to_have_count(2)
        expect(other).to_have_url(URL + "#history")
        assert stored(first, "rouletteHistory") == ["kyoto", "kyoto"]
        nav(other, "visited")
        expect(other.locator(".prefecture.kyoto")).to_have_attribute("aria-pressed", "true")
        assert not errors, errors


def scroll():
    with session(seed={"rouletteHistory": json.dumps(["kyoto", "tokyo"] * 15)}) as (p, _):
        nav(p, "history")
        p.locator("#row20").evaluate("el => el.scrollIntoView({block:'center'})")
        assert p.evaluate("scrollY > innerHeight")
        click(p, "#row20")
        result(p)
        assert p.evaluate("scrollY === 0")
        click(p, "#close")
        expect(p.locator("#row20")).to_be_focused()
        expect(p.locator("#row20")).to_be_in_viewport(ratio=0.9)
        nav(p, "home")
        expect(p.locator("#start-button")).to_be_in_viewport()
    with session(DESKTOP) as (p, _):
        nav(p, "visited")
        for summary in p.locator(".visitPanel summary").all():
            summary.click()
        p.locator("[data-pref=okinawa]").evaluate("el => el.scrollIntoView({block:'center'})")
        offset = p.locator(".visitPanel").evaluate("el => el.scrollTop")
        assert offset > 0
        click(p, "[data-pref=okinawa]")
        assert stored(p, "visitedPrefectures") == ["okinawa"]
        assert p.locator(".visitPanel").evaluate("el => el.scrollTop") >= offset - 2
        expect(p.locator("[data-pref=okinawa]")).to_be_in_viewport()


def credits():
    for w,h in SCREENS:
        with session((w,h)) as (p, network):
            click(p, "#creditsLink")
            expect(p).to_have_url(URL+"#credits")
            expect(p.locator(".catalog article")).to_have_count(47)
            for lang in LANGUAGES:
                p.select_option("#language-select",lang)
                expect(p.locator("html")).to_have_attribute("lang",lang)
                assert not layout(p)
                incorrect=p.evaluate("""() => ids.filter(id=>{
                    const row=document.getElementById('credit-'+id)
                    const photo=photos[id]
                    return !(row && row.querySelector('h2').innerText===nameOf(byId[id]) &&
                        row.textContent.includes(photo.author) && row.textContent.includes(photo.license) &&
                        row.querySelector('img').alt===photo.alt[lang] &&
                        row.querySelector('.original').getAttribute('href')===photo.source &&
                        row.querySelector('.license').getAttribute('href')===photo.url)
                })""")
                assert not incorrect,incorrect
                if lang=="ja" and w in (390,1440):
                    shot(p,f"credits-{w}")
                p.select_option("#findPhoto","niigata")
                expect(p.locator("#credit-niigata")).to_be_in_viewport()
                expect(p.locator("#credit-niigata")).to_contain_text("CC0 1.0")
                p.select_option("#findPhoto","")
            nav(p,"home")
            expect(p.locator("#start-button")).to_be_visible()
            if w not in [390,1440]:
                continue
            p.select_option("#language-select","ja")
            for key in ["tokyo","niigata","kyoto","fukuoka"]:
                p.goto(URL+"#home/"+key)
                card=result(p)
                expect(card.locator("img")).to_have_attribute("src",f"photos/{key}.webp")
                p.evaluate("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
                shot(p,f"replacement-{key}-{w}")
                click(p,".credit summary")
                click(p,".allCredits")
                expect(p.locator("#credit-"+key)).to_be_in_viewport()
                p.reload()
                expect(p.locator("#credit-"+key)).to_be_in_viewport()
                p.go_back()
                result(p)
                expect(p.locator(".winner."+key)).to_have_count(1)
            assert stored(p,"rouletteHistory") in (None,[])
    REPORT["credits_checked"]=47*len(SCREENS)*len(LANGUAGES)


SCENARIOS = [credits, tabs, scroll, fairness, destinations, all_cards, viewports, animation, filters, migration, outbound, keyboard, resilience]

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=ROOT.parent / "evidence")
    parser.add_argument("--video", action="store_true", help="requires ffmpeg with libx264")
    parser.add_argument("cases", nargs="*", help="optional scenario names")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    names = [fn.__name__ for fn in SCENARIOS]
    if any(name not in names for name in args.cases):
        parser.error("Choose from " + ", ".join(names))
    outcomes = {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        REPORT["chromium"] = browser.version
        for func in SCENARIOS:
            case = func.__name__
            if args.cases and case not in args.cases:
                continue
            print("Testing", case, flush=True)
            try:
                func()
                outcomes[case] = "pass"
            except Exception as error:
                traceback.print_exc()
                outcomes[case] = f"{type(error).__name__}: {error}"
        browser.close()
    REPORT["tests"] = outcomes
    print(outcomes)
    (args.out / "browser-results.json").write_text(json.dumps(REPORT, indent=2, ensure_ascii=False))
    raise SystemExit(int(any(value != "pass" for value in outcomes.values())))
