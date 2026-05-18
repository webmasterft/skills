Report Date: May 14, 2026
Page Compliance Score: 51.35% (Calculated across 37 evaluated criteria: 19 Supports, 0 Partially Supports, 18 Does Not Support)
Status: 🔴 FAIL (Blocker & Serious Violations)

---

## Hero Section

### Meaningful Sequence / Reading Order Mismatch
- **Severity:** BLOCKER
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The DOM order in the hero section is inverted. Semantic headings are announced after interactive content (links/buttons), causing significant disorientation for screen reader users.
- **Successful criteria:** [1.3.2 Meaningful Sequence](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html)
- **Suggested remediation:** Reorder the DOM elements to match the visual and logical flow: Breadcrumb -> Heading -> Description -> CTA.
- **DOM Evidence:**
```html
Finance › link -> Apply Now link -> ... -> SEIU Rewards Visa Card heading level 1
```

### Keyboard Inoperability: Apply Now
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** The primary "Apply Now" link is skipped entirely in the tab sequence, making it impossible for keyboard-only users to access the main call to action.
- **Successful criteria:** [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Suggested remediation:** Ensure the element is a semantic `<a>` with a valid `href` or has `tabindex="0"`.
- **DOM Evidence:**
```html
<a id="..." href="javascript:void(0)">Apply Now</a>
```

### Inaccessible Fake Button (Missing Href)
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** Another instance of the "Apply Now" anchor lacks an `href` attribute entirely, which removes it from the default tab order and prevents keyboard focus.
- **Successful criteria:** [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Suggested remediation:** Use a semantic `<button>` or an `<a>` with a destination URL.
- **DOM Evidence:**
```html
<a class="btn ..." onclick="...">Apply Now</a>
```

### Ambiguous Link Purpose (Finance)
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The "Finance ›" breadcrumb link includes a decorative chevron character that is announced by screen readers, and the link text itself is too brief to convey destination context without the surrounding visual cues.
- **Successful criteria:** [2.4.4 Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
- **Suggested remediation:** Use an `aria-label` to provide context (e.g., "Back to Finance Benefits") and hide the chevron with `aria-hidden`.
- **DOM Evidence:**
```html
<a href="/benefits/finance">Finance ›</a>
```

### Fake Button Interaction
- **Severity:** SERIOUS
- **Affected Impairments:** Motor, Visual
- **Issue:** The "Apply Now" action is implemented as an anchor using `javascript:void(0)`, which fails to communicate the correct role (button) or state to assistive technologies.
- **Successful criteria:** [4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Suggested remediation:** Convert to a semantic `<button>` element.
- **DOM Evidence:**
```html
<a id="..." href="javascript:void(0)">Apply Now</a>
```

### Heading Hierarchy Disorder
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** The page structure begins with an `<h5>` element ("Finance >") before the main `<h1>`.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Demote the breadcrumb to a non-heading element.
- **DOM Evidence:**
```html
<h5 class="sc-805c6d31-0 iGfCis">Finance &gt; </h5>
```

### Non-Sequential Heading Levels
- **Severity:** MODERATE
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The heading structure skips from H1 directly to H5 for the sub-headline, breaking the hierarchical outline.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Use an `<h2>` or `<h3>` for the sub-headline.
- **DOM Evidence:**
```html
<h1 ...>SEIU Rewards Visa® Card</h1>
<h5 ...>Unlimited rewards on every purchase, everywhere</h5>
```

### Redundant Alt Text: Partner Logo
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** The partner logo includes the word "logo" in its alt attribute, which is redundant as screen readers already announce the element type.
- **Successful criteria:** [1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Suggested remediation:** Remove "logo" from the alt text (e.g., `alt="First National Bank of Omaha"`).
- **DOM Evidence:**
```html
<img src="..." alt="First National Bank of Omaha logo">
```

### Auditory Noise: Registered Symbol
- **Severity:** MINOR
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Use of `<sup>®</sup>` mid-brand-name causes unnecessary auditory pauses or noise in screen reader announcements.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Use `aria-hidden="true"` on the superscript or wrap the entire name in a span with a clean `aria-label`.
- **DOM Evidence:**
```html
<h1 ...>SEIU Rewards Visa<sup>®</sup> Card</h1>
```

---

## Sticky Navigation

### Keyboard Focus Trap (No ESC Support)
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** There is no way to escape or navigate away from the sticky bar overlays using the `ESC` key, trapping keyboard users in the component state.
- **Successful criteria:** [2.1.2 No Keyboard Trap](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)
- **Suggested remediation:** Implement a global keyboard listener for the `Escape` key to close the sticky overlay/menu.
- **DOM Evidence:**
```html
Manual Audit: Confirmed focus trap in sticky state. No ESC listener detected.
```

### Unlabeled Navigation Landmark
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The `#middle-menu` section lacks an `aria-label` to distinguish it from other navigation landmarks on the page.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Add `aria-label="Sub-navigation"` to the `<section>` or `<nav>` element.
- **DOM Evidence:**
```html
<section id="middle-menu" class="sticky"> <!-- Missing label -->
```

### Non-Semantic Section Headers
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Critical navigational anchors like "OVERVIEW" and "BENEFIT DETAILS" are implemented as `<p>` tags instead of semantic headings.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Convert labels to semantic headings (e.g., `<h2>`).
- **DOM Evidence:**
```html
<p id="overview" class="...">OVERVIEW</p>
```

### Focus Order Inconsistency
- **Severity:** SERIOUS
- **Affected Impairments:** Motor, Visual
- **Issue:** Sticky sub-navigation focus order is inconsistent with visual placement when fixed.
- **Successful criteria:** [2.4.3 Focus Order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- **Suggested remediation:** Sync DOM order with visual sticky state.
- **DOM Evidence:**
```html
<div class="sticky-nav-container">...</div>
```

---

## Main Content

### Non-Semantic Section Headers
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Major content section indicators like "BENEFIT DETAILS" and "HOW TO GET THIS" are implemented as `<p>` tags, failing to appear in the document outline.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Convert to appropriate heading levels.
- **DOM Evidence:**
```html
<p id="benefit-details" ...>BENEFIT DETAILS</p>
<p id="how-to-get-this" class="...">HOW TO GET THIS</p>
```

### Non-Semantic List Implementation
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Benefit boxes are implemented using generic `<div>` elements instead of a semantic list (`<ul>`/`<li>`), losing the relationship context for screen readers.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Use `<ul>` for the container and `<li>` for individual benefit boxes.
- **DOM Evidence:**
```html
<div class="row gx-0 boxes-container">
    <div class="col-lg-3 ..."> <!-- Should be <li> -->
```

### Unlabeled Content Landmarks
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Several nested `<section>` tags lack accessible names, making it difficult for landmark navigation.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Provide an `aria-label` or `aria-labelledby` for every meaningful `<section>`.
- **DOM Evidence:**
```html
<section class="section-normal bg-gray"> <!-- Unlabeled -->
```

### Invalid Nesting in Semantic Text
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** A `<div>` element is invalidly nested inside an `<h3>` heading, which can cause parsing errors in assistive technologies.
- **Successful criteria:** [4.1.1 Parsing](https://www.w3.org/WAI/WCAG22/Understanding/parsing.html)
- **Suggested remediation:** Remove the block-level `<div>` from the heading or change it to a `<span>`.
- **DOM Evidence:**
```html
<h3>... <div id="awebChromeHelper">&nbsp;</div></h3>
```

### Auditory Noise and Word Splitting (Superscript)
- **Severity:** MODERATE
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** `<sup>` tags used for footnotes split words mid-sentence, causing screen readers to announce them as separate words or with confusing pauses.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Use CSS for styling superscript or wrap in a way that preserves word integrity.
- **DOM Evidence:**
```html
<span>Earn cash back<sup>1</sup> on purchases</span>
```

### Non-Semantic List Header
- **Severity:** MODERATE
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** "How To Apply" is a `<p>` tag that is not semantically linked to the following instructions.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Convert to a heading.
- **DOM Evidence:**
```html
<p class="list-header"><strong>How To Apply</strong></p>
```

### Redundant Pauses in Screen Reader
- **Severity:** MINOR
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Use of `<br>` tags within paragraphs causes unnatural pauses in announcements.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Use CSS margins or block-level elements for spacing.
- **DOM Evidence:**
```html
<p ...>Must apply here for this offer.*<br> Please see the ...</p>
```

### Redundant Empty Tags
- **Severity:** MINOR
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** Empty `<p class="subhead">` tags are present in the DOM, adding unnecessary nodes to the accessibility tree.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Remove empty semantic tags.
- **DOM Evidence:**
```html
<p class="subhead ..."></p>
```

---

## Slider / Carousel

### Missing Keyboard Navigation Controls
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** The slider component has zero focusable controls, making it entirely inaccessible to keyboard and screen reader users.
- **Successful criteria:** [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
- **Suggested remediation:** Provide focusable "Previous" and "Next" buttons with descriptive `aria-labels`.
- **DOM Evidence:**
```html
<div class="regular slider ..."> <!-- No buttons -->
```

---

## Footer / Footnotes

### Missing List Semantics (Footnotes)
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Footnotes 1, 2, and 3 are implemented as individual `<p>` tags rather than a semantic list.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Suggested remediation:** Use an `<ol>` or `<ul>` for footnote groups.
- **DOM Evidence:**
```html
<p>1. See the Rewards Terms...</p>
<p>2. For additional information...</p>
```

### Missing New Window Warning
- **Severity:** SERIOUS
- **Affected Impairments:** Cognitive, Visual
- **Issue:** External links (e.g., "Summary of Credit Terms") open in new tabs/windows without notifying the user, which can be disorienting.
- **Successful criteria:** [2.4.4 Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
- **Suggested remediation:** Add `aria-label="... (opens in a new window)"` or a visible icon with screen-reader-only text.
- **DOM Evidence:**
```html
<a rel="noopener noreferrer" href="..." target="_blank">Summary of Credit Terms</a>
```
