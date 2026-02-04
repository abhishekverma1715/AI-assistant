## 2024-05-22 - [Accessibility] Dynamic Labels for State Changes
**Learning:** Screen readers need explicit notification when a button's function changes (e.g., Mic "Start" vs "Stop"). Updating text content isn't enough; updating `aria-label` is crucial.
**Action:** Always couple text/icon updates with `setAttribute('aria-label', ...)` in event handlers.
