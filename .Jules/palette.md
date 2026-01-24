## 2026-01-24 - [Dynamic ARIA Labels]
**Learning:** Icon-only toggle buttons (like "Start/Stop recording") require dynamic `aria-label` updates to communicate state changes to screen readers, as the visual icon change is insufficient.
**Action:** Always couple visual toggle state changes with `setAttribute('aria-label', ...)` updates in JS event handlers.
