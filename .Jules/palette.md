## 2024-05-22 - Dynamic Accessibility for State Toggles
**Learning:** When a button changes its visual state (like icon or text) to indicate a toggle (e.g., Start/Stop), the `aria-label` must update synchronously to convey the new action to screen reader users.
**Action:** Always pair `textContent` updates with `setAttribute("aria-label", ...)` in toggle event handlers.
