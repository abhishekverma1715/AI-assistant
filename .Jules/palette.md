## 2026-01-20 - Dynamic ARIA Labels for State Toggles
**Learning:** When a button toggles state (like Mic Start/Stop), changing the icon is not enough. The `aria-label` must dynamically update to reflect the *next* action (e.g., "Stop voice input" when active).
**Action:** Use `setAttribute("aria-label", "Value")` in the JS event handlers alongside visual state changes.

## 2026-01-20 - Focus Ring Consistency
**Learning:** Custom CSS buttons often lose default focus rings. Re-implementing them with `:focus-visible` ensures keyboard users can see where they are without ugly rings for mouse users.
**Action:** Use `outline: 2px solid var(--color); outline-offset: 2px;` on `:focus-visible` for all custom buttons.
