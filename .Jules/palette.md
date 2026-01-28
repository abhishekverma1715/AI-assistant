## 2024-10-26 - Accessibility Gaps in Chat Controls
**Learning:** The chat interface relied entirely on visual icons (SVG/Unicode) for controls, leaving screen reader users without context for the mic and send buttons. The main chat container also lacked a live region role, meaning new AI responses were silent updates.
**Action:** Always verify icon-only buttons have `aria-label` and chat logs have `role="log"` + `aria-live="polite"`.
