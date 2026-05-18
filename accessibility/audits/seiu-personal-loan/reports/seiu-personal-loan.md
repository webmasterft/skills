# Accessibility Remediation Report: SEIU Personal Loan Program

**Audit Scope:** Full Page
**URL:** `https://www.seiumb.com/benefits/seiu-personal-loan`

---

## 1. Executive Summary
This report outlines the component-level accessibility blockers for the **SEIU Personal Loan** page. Findings are strictly sorted in ascending severity (MINOR to BLOCKER) and structured according to the standardized IAAP formatting protocol.

---

## 2. Component Audits

## [Hero Section]

### Redundant / Non-Meaningful Alt Text
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** The partner logo contains the redundant word "logo" in its alt text.
- **Evidence:** Manual Screen Reader (NVDA) Test: "First National Bank of Omaha logo graphic".
- **DOM Evidence:**

```html
<img src="...fnbo...png" class="img-fluid" alt="First National Bank of Omaha logo" width="359" height="40" loading="lazy">
```

### Heading Level Skip
- **Severity:** SERIOUS
- **Affected Impairments:** Visual, Cognitive
- **Issue:** The heading structure skips from H1 directly to H5 for the subtitle, breaking the hierarchical outline of the page.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<h1 class=" p-t-xs" id="product_cta_title">SEIU Personal Loan</h1>
<h5 class="subtitle fw-light m-t-md m-b-md" id="product_cta_detail">Reduce debt once and for all</h5>
```

### Missing Section Landmark Label
- **Severity:** SERIOUS
- **Affected Impairments:** Visual
- **Issue:** The primary Hero `<section>` lacks an `aria-label`, preventing it from being identified as a functional landmark.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<section class="section-cta c-34">
```

### Meaningful Sequence / Reading Order Mismatch
- **Severity:** BLOCKER
- **Affected Impairments:** Visual
- **Issue:** The logical reading order is severely inverted. Screen readers announce the interactive CTA and the subtitle before the primary H1 heading, destroying navigational context.
- **Evidence:** Manual Screen Reader (NVDA) Test.
- **DOM Evidence:**

```html
<p ... id="product_cta_eyebrown"><a href="...">Finance ›</a></p>
...
<a id="product_cta_sign_in_cold_button" ...>See Your Personalized Results</a>
...
<h1 ... id="product_cta_title">SEIU Personal Loan</h1>
```

### Keyboard Inoperability / Role Mismatch: Start Quote
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** The primary CTA is a "fake button" implemented as an anchor tag with `href="javascript:void(0)"`. It is announced as a generic link rather than a button.
- **Evidence:** Manual Screen Reader (NVDA) Test: "See Your Personalized Results link".
- **DOM Evidence:**

```html
<a id="product_cta_sign_in_cold_button" class="btn btn-purple btn-md m-r-sm pull-left" onclick="..." href="javascript:void(0)">See Your Personalized Results</a>
```

---

## [Sticky In-Page Navigation]

### Missing Navigation Landmark
- **Severity:** SERIOUS
- **Affected Impairments:** Visual
- **Issue:** The section serves as primary in-page navigation but uses a generic `<section>` and `<ul>` without a `<nav>` landmark or an `aria-label`.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<section id="middle-menu" class="sticky">
```

### Missing Focus Indicator
- **Severity:** SERIOUS
- **Affected Impairments:** Motor, Low Vision
- **Issue:** When the menu becomes "sticky" on scroll, the primary CTA button completely loses its visible focus ring.
- **Evidence:** Manual Keyboard Test: "button on the right that is not with the focus ring".
- **DOM Evidence:**

```html
<a class="btn btn-purple m-r-xs" ...>See Your Personalized Results</a>
```

### Meaningful Sequence & DOM Duplication
- **Severity:** BLOCKER
- **Affected Impairments:** Visual
- **Issue:** The accessibility tree reads the navigation list twice—first backwards and then forwards. The sticky state relies on DOM duplication without properly hiding (`aria-hidden="true"`) the inactive instance.
- **Evidence:** Manual Screen Reader (NVDA) Test confirms duplicated list elements.
- **DOM Evidence:**

```html
<!-- Accessibility tree registers duplicate list elements, one in reverse order -->
```

### Keyboard Inoperability / Role Mismatch
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** The right-aligned CTA is completely inaccessible to keyboard users during the sticky state, and uses an invalid `javascript:void(0)` pseudo-link.
- **Evidence:** Manual Keyboard Test: "not accessible".
- **DOM Evidence:**

```html
<a class="btn btn-purple m-r-xs" onclick="..." href="javascript:void(0)">See Your Personalized Results</a>
```

---

## [Overview Section]

### Disjointed Superscript Announcement
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** Superscript reference numbers (e.g., `<sup>1</sup>`) are announced by screen readers as isolated numbers on a new line, breaking the auditory flow.
- **Evidence:** Manual Screen Reader (NVDA) Test: "high-rate credit card balances. \n 1 \n blank".
- **DOM Evidence:**

```html
balances.<sup>1</sup>
```

### Inverted Semantic Order
- **Severity:** MINOR
- **Affected Impairments:** Visual, Cognitive
- **Issue:** The section indicator ("OVERVIEW") is placed before the primary H2 heading in the DOM.
- **Evidence:** Manual Screen Reader (NVDA) Test: "OVERVIEW \n heading level 2 Simplify your life...".
- **DOM Evidence:**

```html
<p id="overview" class="section-indicator text-center">OVERVIEW</p>
<h2 class="header text-center">Simplify your life...</h2>
```

### Redundant List Markers
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** Decorative checkmark icons within the list use `alt="check"`, creating repetitive auditory noise.
- **Evidence:** Manual Screen Reader (NVDA) Test: "list with 5 items graphic check".
- **DOM Evidence:**

```html
<span class="icon"><img loading="lazy" src="..." alt="check"></span>
```

### Missing Section Landmark Label
- **Severity:** SERIOUS
- **Affected Impairments:** Visual
- **Issue:** The Overview `<section>` lacks an accessible name.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<section class="section-normal bg-gray">
```

---

## [Benefit Details Section]

### Disjointed Superscript Announcement / Node Break
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** The superscript `<sup>5</sup>` inside the H2 causes the screen reader to split the heading into two separate heading announcements.
- **Evidence:** Manual Screen Reader (NVDA) Test: "heading level 2 How much could you owe after 5 years? \n heading level 2 5".
- **DOM Evidence:**

```html
<h2 class="text-white">How much could you owe after 5 years?<sup>5</sup></h2>
```

### Inverted Semantic Order
- **Severity:** MINOR
- **Affected Impairments:** Visual, Cognitive
- **Issue:** The section indicator ("BENEFIT DETAILS") is placed before the primary H2 heading.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<p id="benefit-details" class="section-indicator">BENEFIT DETAILS</p>
<h2 class="header text-center">The SEIU Personal Loan Program...</h2>
```

### Complex Image Missing Long Description
- **Severity:** BLOCKER
- **Affected Impairments:** Visual
- **Issue:** The "SEIU Personal Loan payoff chart" is a complex graphic conveying critical financial comparison data. The current `alt` text simply names the chart, depriving screen reader users of the actual data insights.
- **Evidence:** Manual Screen Reader (NVDA) Test: "graphic SEIU Personal Loan payoff chart".
- **DOM Evidence:**

```html
<img loading="lazy" alt="SEIU Personal Loan payoff chart" class="img-fluid img-center" src="...">
```

---

## [How to Get This Section]

### Inverted Semantic Order
- **Severity:** MINOR
- **Affected Impairments:** Visual, Cognitive
- **Issue:** The section indicator ("HOW TO GET THIS") is placed before the primary H2 heading.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<p id="how-to-get-this" class="section-indicator text-center">HOW TO GET THIS</p>
<h2 class="header text-center">How to apply for your personal loan</h2>
```

### Auditory Fragmentation (Custom CSS Counters)
- **Severity:** SERIOUS
- **Affected Impairments:** Visual
- **Issue:** The `<ol class="custom-counter">` uses CSS pseudo-elements (`::before`) to render numbers. This causes screen readers to read the number completely disjointed from the list item text (on a separate auditory line), fragmenting the content flow.
- **Evidence:** Manual Screen Reader (NVDA) Test: "1 \n Make sure you’re signed in...".
- **DOM Evidence:**

```html
<ol class="custom-counter">
    <li>Make sure you’re signed in...</li>
```

### Unwarned Target Switch
- **Severity:** SERIOUS
- **Affected Impairments:** Visual, Cognitive
- **Issue:** The "Key Information" link opens in a new browser tab (`target="_blank"`) but lacks an auditory warning.
- **Evidence:** Manual Screen Reader (NVDA) Test: "link Key Information".
- **DOM Evidence:**

```html
<a rel="noopener noreferrer" href="..." target="_blank" onclick="...">Key Information </a>
```

### Pseudo-List Formatting
- **Severity:** SERIOUS
- **Affected Impairments:** Visual
- **Issue:** The "Before You Apply" checklist simulates a list using `<br>` tags and unstructured paragraphs instead of semantic `<ul>` and `<li>` elements.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<p><strong>Before submitting your personal loan application, you should be able to answer YES to the following statements:</strong><br><br>
<strong>YES,</strong> I understand...<br><br>
<strong>YES,</strong> I have received...
```

---

## [FAQs Section]

### Inverted Semantic Order
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** The "FAQs" visual indicator precedes the main heading for the section, altering the logical flow.
- **Evidence:** Manual Screen Reader (NVDA) Test.
- **DOM Evidence:**

```html
<p id="faq" class="section-indicator text-center">FAQs</p>
<p class="section-indicator text-center"><a name="faqs"></a>...
```

### Missing Section Landmark Label
- **Severity:** SERIOUS
- **Affected Impairments:** Visual
- **Issue:** The FAQ section lacks an `aria-label`, making it difficult for screen reader users to jump directly to this region using landmark shortcuts.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<section class="section-reduced accordions bg-white" itemscope="" itemtype="https://schema.org/FAQPage">
```

---

## [More Benefits (Carousel) Section]

### Empty Semantic Node
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** An empty `<p class="subhead..."></p>` tag exists in the DOM, creating potential auditory noise.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<p class="subhead no-margin-auto text-center"></p>
```

### Carousel Missing Navigational Controls
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** The Slick Slider implementation fails to provide accessible Previous/Next button controls to screen reader users, forcing them to linearly tab through the entire carousel contents without control over the animation.
- **Evidence:** Manual Screen Reader (NVDA) Test confirms no button controls are announced before or after the carousel region.
- **DOM Evidence:**

```html
<div class="regular slider two-product-card-carousel slick-initialized slick-slider" role="region"...>
```

---

## [Terms & Conditions Section]

### Non-Semantic Heading Structure
- **Severity:** SERIOUS
- **Affected Impairments:** Visual, Cognitive
- **Issue:** "Additional Information" is marked up visually as a heading using `<p class="title"><strong>` rather than a semantic HTML heading (e.g., `<h2>` or `<h3>`). This prevents users from navigating to the terms using heading shortcuts.
- **Evidence:** Manual Screen Reader (NVDA) Test announces it as plain text.
- **DOM Evidence:**

```html
<p class="title"><strong>Additional Information</strong></p>
```

### Pseudo-List Formatting
- **Severity:** SERIOUS
- **Affected Impairments:** Visual
- **Issue:** The numbered terms (1 through 5) are manually typed out within separate `<p>` tags instead of using an ordered list `<ol>`, depriving users of the structural context.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<p>1. This Loan cannot be used to pay...</p>
<p>2. Your Fixed For Life APR...</p>
```

### Unwarned Target Switch
- **Severity:** SERIOUS
- **Affected Impairments:** Visual, Cognitive
- **Issue:** The "Key Information" link opens in a new browser tab (`target="_blank"`) but lacks an auditory warning.
- **Evidence:** Manual Technical Audit.
- **DOM Evidence:**

```html
<a rel="noopener noreferrer" href="..." target="_blank">Key Information</a>
```
