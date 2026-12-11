---
name: a11y-audit
description: Audit files, components, or a running page for WCAG 2.1 or 2.2 accessibility issues and save a report. Use when asked to "audit accessibility", "a11y audit", "WCAG audit", "audit for accessibility", "check WCAG compliance", or "generate accessibility report".
---

# Accessibility Audit

Follow [accessibility-review.md](./references/accessibility-review.md) for the finding format, severity definitions, and reporting rules, and [wcag-22-criteria.md](./references/wcag-22-criteria.md) or [wcag-21-criteria.md](./references/wcag-21-criteria.md) (depending on the target version) for criterion names, levels, and URLs.

1. **Confirm scope.** Identify what to audit from the user's request: specific files, a folder, a component, or a running URL. If nothing was specified, ask once. Determine the target WCAG version (2.2 by default, or 2.1 if the user, client, or project requires it) and level (AA by default, with AAA findings reported as advisory).

2. **Inventory.** List the files or pages in scope. For a component or page, also include the CSS, templates, and scripts that affect its rendering and behavior (styles, focus handling, dynamic content).

3. **Static review.** Read the code and check for at least:
   - Text alternatives for images, icons, and media
   - Semantic structure: landmarks, heading order, lists, tables
   - Form labels, instructions, error identification and suggestions
   - Accessible names, roles, and states of interactive elements and custom widgets
   - Keyboard operability: focusable elements, tab order, no keyboard traps, visible focus
   - Color contrast for text, UI components, and focus indicators (resolve actual color values where possible)
   - Reflow, text spacing, and zoom behavior in CSS
   - Motion, timing, and auto-playing content
   - If the target is WCAG 2.2, also the 2.2 additions: Focus Not Obscured, Dragging Movements, Target Size (Minimum), Consistent Help, Redundant Entry, Accessible Authentication

4. **Live check (only if a running URL is available).** Use the browser to verify keyboard navigation and focus visibility, check layout at 320 CSS px width and 200% zoom, and confirm dynamic updates (dialogs, menus, alerts, validation). If the project already has an automated checker such as axe-core, Pa11y, or Lighthouse configured, run it and fold its results in, de-duplicating against your own findings. Do not install new tools without asking.

5. **Compile findings.** Write every issue in the required format, grouped and ordered by severity (Blocker, Critical, Serious, Moderate, Minor). Mark anything that could not be confirmed as "Needs manual verification" with the exact test to perform.

6. **Save the report.** Write it to `a11y-reports/<YYYY-MM-DD>-<scope-name>.md` with a header listing the date, scope, WCAG version and target level, and method (static review, live check, tools used), followed by the findings and the summary line.

7. **Report back.** In chat, give the report path, the summary counts, and every Blocker and Critical finding (or the top three Serious findings if there are none). Do not change source files unless the user asks for fixes.
