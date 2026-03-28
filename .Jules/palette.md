## 2026-01-26 - [Accessibility Gap in Chat Interface]
**Learning:** Chat interfaces often lack live regions (`aria-live`) which makes them unusable for screen readers as new messages are silent.
**Action:** Always verify `role="log"` and `aria-live="polite"` on message containers.
