## 2025-02-14 - [Icon-Only Buttons & Accessibility]
**Learning:** Icon-only buttons (like our mic and send buttons) are invisible to screen readers without explicit `aria-label` attributes. Titles are helpful for tooltips but insufficient for a11y.
**Action:** Always audit icon-only buttons for `aria-label` and ensure dynamic states (like recording/stopped) update these labels programmatically. Decorative SVGs inside buttons must be hidden with `aria-hidden="true"` to prevent redundant announcements.
