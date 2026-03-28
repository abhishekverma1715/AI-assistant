
from playwright.sync_api import sync_playwright

def verify_a11y():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        page.goto("http://127.0.0.1:8000")

        # Verify ARIA labels
        mic_btn = page.locator("#micBtn")
        send_btn = page.locator("#sendBtn")

        print(f"Mic ARIA: {mic_btn.get_attribute('aria-label')}")
        print(f"Send ARIA: {send_btn.get_attribute('aria-label')}")

        # Verify visually hidden class exists in CSS
        # (This is harder to test directly via computed style without a specific element using it properly,
        # but we can check if the label for inputBox is hidden)
        label = page.locator("label[for='inputBox']")

        # Check computed style for the label
        # We expect width/height to be 1px and clip to be present
        clip = label.evaluate("el => getComputedStyle(el).clip")
        print(f"Label clip: {clip}")

        # Check focus style on mic button
        mic_btn.focus()
        page.screenshot(path="verification/focus_state.png")

        browser.close()

if __name__ == "__main__":
    verify_a11y()
