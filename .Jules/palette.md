## 2026-01-29 - [Dynamic ARIA Labels for Toggle Buttons]
**Learning:** For toggle buttons that change state and icon (like a mic button switching between 'Start' and 'Stop'), simply changing the visible text/icon is insufficient for screen readers. The `aria-label` must also be dynamically updated to reflect the *current* action the button will perform, not just the state it is in.
**Action:** Always couple visual state changes (like `textContent` or class toggles) with `setAttribute('aria-label', ...)` updates in the event handlers.
