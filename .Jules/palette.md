## 2025-01-28 - Icon-Only Button Accessibility & Theming
**Learning:** The application frequently uses icon-only buttons (like Mic/Send) without `aria-label`s, making them inaccessible to screen readers. Additionally, newer components (mic button) were bypassing the CSS variable system, leading to inconsistent theming (light button in dark mode).
**Action:** Always verify `aria-label` presence for icon-only controls. Enforce usage of `--bg-*` and `--accent-*` variables for all new UI elements to ensure dark mode consistency.
