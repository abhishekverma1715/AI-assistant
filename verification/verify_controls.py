
from playwright.sync_api import sync_playwright, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("http://0.0.0.0:8000/")

    # 1. Verify ARIA Labels on controls
    mic_btn = page.locator("#micBtn")
    send_btn = page.locator("#sendBtn")
    input_box = page.locator("#inputBox")

    expect(mic_btn).to_have_attribute("aria-label", "Start voice input")
    expect(send_btn).to_have_attribute("aria-label", "Send message")
    expect(input_box).to_have_attribute("aria-label", "Message to AI")

    # 2. Verify Send Button SVG hidden
    svg = send_btn.locator("svg")
    expect(svg).to_have_attribute("aria-hidden", "true")

    # 3. Focus and Snapshot
    # Focus input to trigger custom ring (though we can't easily see it in screenshot unless high res)
    input_box.focus()
    page.screenshot(path="verification/controls_verification.png")

    # 4. Check dynamic label change (Mocking voice API might be hard, but let's try to check the attribute if we can trigger it)
    # Since we can't easily fake voice input without more complex setup, checking the initial state and static attributes is the main verification here.

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
