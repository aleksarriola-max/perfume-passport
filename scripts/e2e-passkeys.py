"""End-to-end passkey + collection test in real Chrome, using Chrome's virtual authenticator.
Run against `npx wrangler pages dev` (default http://localhost:8788) or the live site:
    python3 scripts/e2e-passkeys.py [base_url]
Reader A signs up, saves a perfume, signs out and back in; reader B (another browser) sees none of it."""
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8788"
PERFUME = "creed-aventus-edp"

def reader(browser):
    ctx = browser.new_context()
    page = ctx.new_page()
    cdp = ctx.new_cdp_session(page)
    cdp.send("WebAuthn.enable")
    cdp.send("WebAuthn.addVirtualAuthenticator", {"options": {
        "protocol": "ctap2", "transport": "internal", "hasResidentKey": True,
        "hasUserVerification": True, "isUserVerified": True, "automaticPresenceSimulation": True}})
    return ctx, page

def ok(cond, what):
    print(("PASS " if cond else "FAIL ") + what)
    if not cond: sys.exit(1)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
    a_ctx, a = reader(browser)
    a.goto(f"{BASE}/collection")
    a.get_by_label("Name for your passkey (optional)").fill("Reader A")
    a.get_by_role("button", name="Create my collection").click()
    a.get_by_text("Signed in. Only you can see this page.").wait_for(timeout=15000)
    ok(True, "A signs up with a passkey")

    a.goto(f"{BASE}/p/{PERFUME}")
    a.get_by_role("button", name="Favourite", exact=True).click()
    a.wait_for_timeout(1500)
    a.reload()
    a.get_by_role("button", name="✓ Favourite").wait_for(timeout=10000)
    ok(True, "A's favourite is saved on the server and survives a reload")

    a.goto(f"{BASE}/collection")
    a.get_by_role("button", name="Sign out").click()
    a.get_by_role("button", name="Sign in with a passkey").wait_for()
    ok(a.request.get(f"{BASE}/api/library").status == 401, "signed out: the API refuses A's old cookie")
    a.get_by_role("button", name="Sign in with a passkey").click()
    a.get_by_text("Signed in. Only you can see this page.").wait_for(timeout=15000)
    lib = a.request.get(f"{BASE}/api/library").json()["entries"]
    ok([e["perfumeId"] for e in lib] == [PERFUME], "A signs back in with the same passkey and gets the collection back")

    b_ctx, b = reader(browser)
    b.goto(f"{BASE}/collection")
    b.get_by_role("button", name="Create my collection").click()
    b.get_by_text("Signed in. Only you can see this page.").wait_for(timeout=15000)
    ok(b.request.get(f"{BASE}/api/library").json()["entries"] == [], "B, another reader, sees an empty collection")
    b.goto(f"{BASE}/p/{PERFUME}")
    b.get_by_role("button", name="Favourite", exact=True).wait_for(timeout=10000)
    ok(b.get_by_role("button", name="✓ Favourite").count() == 0, "B's passport page doesn't show A's favourite")

    b.goto(f"{BASE}/collection")
    b.get_by_role("button", name="Delete my account").click()
    b.get_by_role("button", name="Delete everything").click()
    b.get_by_role("button", name="Sign in with a passkey").wait_for(timeout=10000)
    ok(a.request.get(f"{BASE}/api/library").json()["entries"][0]["perfumeId"] == PERFUME, "B deletes their account; A's collection is untouched")
    browser.close()
print("all passed")
