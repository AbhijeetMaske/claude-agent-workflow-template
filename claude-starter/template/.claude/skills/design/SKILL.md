---
name: design
description: UI and visual design guidance. Use when designing or reshaping screens, components, pages or simple graphics, so the result follows the project's existing design system and stays accessible.
---

# Design

1. **Start from what exists.** Find the project's tokens, components, colours, type scale and spacing (theme file, Tailwind config, design-system folder, brand kit) and reuse them. Do not introduce a second palette or component for the same job.
2. **Define the job.** Who uses this screen, what is the single primary action, what are the empty, loading, error and long-content states.
3. **Hierarchy first.** One clear primary action per view; group related things; use size, weight and spacing before colour.
4. **Consistency over novelty.** Match existing patterns for forms, tables, dialogs and navigation unless the plan says to change them.
5. **Accessibility is not optional.** Text contrast of at least 4.5:1, visible focus, keyboard reachability, real labels on inputs, meaningful alt text, touch targets of at least 44px, no meaning carried by colour alone.
6. **Responsive.** Check a narrow phone width and a wide desktop; nothing should scroll sideways by accident.
7. **Check it in the browser.** Open the screen, look at it, and check the console for errors before calling it done.
8. **Respect module and permission rules.** Hide menu items and actions the user's role or subscription does not allow.
