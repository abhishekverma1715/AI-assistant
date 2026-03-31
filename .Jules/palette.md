## 2024-05-21 - Chat Log Accessibility
**Learning:** Using `role="log"` combined with `aria-live="polite"` on a chat container is the most effective pattern for announcing incoming messages to screen readers without interrupting their current task or shifting focus. This mimics native OS notification behavior.
**Action:** Apply `role="log"` and `aria-live="polite"` to all dynamic message containers in future chat implementations.
