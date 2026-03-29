## 2024-05-22 - [Accessibility: Hidden Labels & Dynamic ARIA]
**Learning:** Icon-only buttons (like a microphone toggle) require dynamic `aria-label` updates in JS to communicate state changes (Start vs Stop) to screen readers. Static titles are insufficient.
**Action:** Always pair visual state changes (like icon swaps or text updates) with `setAttribute("aria-label", ...)` in the event handler.
