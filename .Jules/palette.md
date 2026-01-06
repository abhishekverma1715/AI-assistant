## 2026-01-06 - Dynamic Accessibility for Voice Input
**Learning:** Screen readers announce static ARIA labels immediately, but dynamic state changes (like 'Start' vs 'Stop' listening) require explicit ARIA attribute updates to keep users informed of the current mode.
**Action:** Always pair visual state toggles (like icons or animations) with programmatic updates to `aria-label` or `aria-pressed`.
