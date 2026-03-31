## 2026-02-06 - [Dynamic ARIA Labels for Toggle Buttons]
**Learning:** Icon-only toggle buttons (like the microphone) require dynamic `aria-label` updates to communicate state changes to screen readers, not just visual icon changes.
**Action:** Ensure JS event handlers update `aria-label` alongside visual state changes (e.g., in `onstart` and `onend` handlers).
