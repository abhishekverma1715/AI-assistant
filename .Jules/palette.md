# Palette's UX Journal

This journal tracks critical accessibility and UX learnings, patterns, and insights specific to this project.

## 2024-05-22 - Missing Accessibility on Icon Controls
**Learning:** The application relies heavily on icon-only buttons (Mic, Send) without accessible labels, creating barriers for screen reader users. The dynamic state of the microphone was visual-only.
**Action:** Always verify `aria-label` is present on icon buttons and ensure state changes (start/stop) are reflected in ARIA attributes, not just text/icon content.
