## 2026-02-03 - Button Focus Visibility
**Learning:** Icon-only buttons in the dark theme lacked visible focus states, making keyboard navigation impossible.
**Action:** Standardized on `outline: 2px solid var(--accent-primary)` with `outline-offset: 2px` for `:focus-visible` to ensure high contrast and visibility without breaking the design aesthetic.
