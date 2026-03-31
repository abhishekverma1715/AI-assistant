## 2025-01-27 - Dynamic Voice Control Accessibility
**Learning:** Voice toggle buttons must dynamically update their `aria-label` (e.g., "Start voice input" to "Stop voice input") to convey state changes to screen readers, not just icon changes.
**Action:** Ensure all toggle buttons in the app update both visual indicators and ARIA attributes in their event handlers.
