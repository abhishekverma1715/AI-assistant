## 2026-02-01 - Dynamic ARIA Labels
**Learning:** Dynamic UI states (like a mic toggling between start/stop) must have corresponding dynamic ARIA labels. Static labels become incorrect and misleading when the state changes.
**Action:** Always hook into the state change logic (e.g., event listeners) to update `aria-label` alongside visual changes (text/icon).
