Report Date: May 14, 2026
Page Compliance Score: 81.08% (Calculated across 37 evaluated criteria: 30 Supports, 0 Partially Supports, 7 Does Not Support)
Status: 🔴 FAIL (Blocker & Serious Violations)

---

## Hero Section

### Redundant Alt Text: Partner Logo
- **Severity:** MINOR
- **Affected Impairments:** Visual
- **Issue:** The alt text for the partner logo includes the word "logo" ("First National Bank of Omaha logo"), which is redundant.
- **Successful criteria:** [1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
- **Evidence:** Visual Audit confirmation.
- **DOM Evidence:**
```html
<img src="https://cdn.neamb.com/.../fnbo_359x40.png" alt="First National Bank of Omaha logo" ...>
```

### Auditory Noise: Superscript Symbols
- **Severity:** MINOR
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The use of `<sup>®</sup>` tags mid-text causes unnatural pauses and word-splitting in screen reader announcements.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Evidence:** Manual Screen Reader (NVDA) Test.
- **DOM Evidence:**
```html
SEIU Platinum Edition<sup>®</sup> Visa<sup>®</sup> Card
```

### Missing New Window Warning
- **Severity:** MODERATE
- **Affected Impairments:** Cognitive, Visual
- **Issue:** The "Summary of Credit Terms" link opens in a new tab without providing a textual or audible warning.
- **Successful criteria:** [2.4.4 Link Purpose (In Context)](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
- **Evidence:** Manual Interaction Test.
- **DOM Evidence:**
```html
<a href="https://www.firstbankcard.com/..." target="_blank">Summary of Credit Terms</a>
```

### Missing Section Landmark Label
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The primary Hero `<section>` lacks an `aria-label` or `aria-labelledby`, preventing it from being identified as a functional navigation landmark.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Evidence:** Landmark Scan confirmation.
- **DOM Evidence:**
```html
<section class="section-cta c-34">
```

### Non-Sequential Heading Levels
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The heading structure skips from H1 directly to H5 for the sub-headline.
- **Successful criteria:** [1.3.1 Info and Relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
- **Evidence:** Structural Hierarchy Audit.
- **DOM Evidence:**
```html
<h1 ...>...</h1>
<h5 class="subtitle ..." id="product_cta_detail">The lowest intro rate of any SEIU card</h5>
```

### Meaningful Sequence / Reading Order Mismatch
- **Severity:** BLOCKER
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The DOM order is inverted. Breadcrumbs and CTAs are announced before the primary H1 heading.
- **Successful criteria:** [1.3.2 Meaningful Sequence](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html)
- **Evidence:** NVDA Speech Log confirmation.
- **DOM Evidence:**
```html
<p id="product_cta_eyebrown" ...>Finance ›</p>
<h1 id="product_cta_title">...</h1>
```

### Keyboard Inoperability / Role Mismatch: Apply Now
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual
- **Issue:** The primary CTA is a "fake button" implementation using an anchor tag with a void javascript link. Link is skipped in tab sequences.
- **Successful criteria:** [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) | [4.1.2 Name, Role, Value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- **Evidence:** Manual Tab Test confirmation.
- **DOM Evidence:**
```html
<a id="product_cta_sign_in_cold_button" ... href="javascript:void(0)">Apply Now</a>
```
