## 2026-01-25 - Dynamic State Announcement
**Learning:** Toggling icon buttons (like mic start/stop) visual state is insufficient for screen readers; they need explicit `aria-label` updates to understand the current action (e.g., "Start" vs "Stop").
**Action:** Always pair visual state toggles (icons/text) with `setAttribute('aria-label', ...)` updates in JS event handlers.
