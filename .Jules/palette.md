## 2025-01-30 - Dynamic ARIA Labels for Toggle States
**Learning:** When a button changes its visual state (like a microphone icon changing from "mic" to "stop"), the `aria-label` MUST update dynamically to reflect the new action. Relying on static labels for dynamic buttons leaves screen reader users confused about the current state and action.
**Action:** Always pair `textContent` or icon updates on toggle buttons with a corresponding `setAttribute('aria-label', ...)` call.
