# Accessibility Remediation Report
**Subject:** SEIU Accidental Death & Dismemberment Insurance (AD&D)  
**URL:** `https://www.seiumb.com/benefits/seiu-accidental-death-and-dismemberment-insurance`  
**Audit Standard:** WCAG 2.1/2.2 AA (VPAT 2.5 Baseline)

---

## 1. Executive Summary
This document provides a component-level technical analysis of the SEIU Accidental Death & Dismemberment (AD&D) Insurance page. The evaluation revealed that this page utilizes the same architectural framework as the Personal Loan page, resulting in identical systemic accessibility barriers. Primary blockers include missing `href` attributes completely stripping elements from the keyboard tab order, pervasive structural flow inversions (visual paragraphs preceding structural headings), and severe auditory fragmentation caused by CSS-driven list numbering.

---

## 2. Component Analysis & Remediation Requirements

### Component 1: Main Navigation (Header)

### **Invalid Href Pseudo-Links Disguised as Buttons**
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual (Screen Reader)
- **Issue:** Interactive navigation elements (like the mobile menu toggles and "Sign In" dropdowns) utilize `href="javascript:void(0)"` which causes role mismatch and potential keyboard traps.
- **Evidence:** NVDA Screen Reader Test: Announces "Link Sign In" but behaves like a button.
- **DOM Evidence:**
```html
<a tabindex="0" href="javascript:void(0);" class="dropdown-toggle show-login-curtain cold">
```

### Component 2: Hero Section (CTA)

### **Redundant / Non-Meaningful Alt Text**
- **Severity:** MINOR
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Partner logo alt text contains redundant "logo" descriptor and lacks specific partner identification.
- **Evidence:** Manual Screen Reader (NVDA) Test: "Partner+logo graphic".
- **DOM Evidence:**
```html
<img src="..." class="img-fluid" alt="Partner+logo" width="359" height="40" loading="lazy">
```

### **Semantic DOM Inversion (Pre-Heading Navigation)**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** Semantic DOM Inversion. The breadcrumb/eyebrow navigation link precedes the `<h1>` heading in the DOM. Screen reader users encounter interactive navigation links before understanding the context of the page.
- **Evidence:** NVDA Screen Reader Test: Announces "Link Insurance" before "Heading Level 1 SEIU Accidental Death & Dismemberment Insurance Plan".
- **DOM Evidence:**
```html
<p id="product_cta_eyebrown" class="eye-brow"><a href="/benefits/insurance">Insurance ›</a></p>
<h1 class=" p-t-xs" id="product_cta_title">SEIU Accidental Death & Dismemberment Insurance Plan</h1>
```

### **Skipped Heading Levels**
- **Severity:** SERIOUS
- **Affected Impairments:** Cognitive, Visual (Screen Reader)
- **Issue:** The heading hierarchy skips multiple levels, jumping from `<h1>` directly to `<h5>`, violating WCAG 1.3.1 Info and Relationships.
- **Evidence:** Automated Scan & NVDA Test: Screen reader announces "Heading Level 1", then immediately "Heading Level 5".
- **DOM Evidence:**
```html
<h1 class=" p-t-xs" id="product_cta_title">SEIU Accidental Death & Dismemberment Insurance Plan</h1>
<h5 class="subtitle fw-light m-t-md m-b-md" id="product_cta_detail">Help protect your family anytime, anywhere</h5>
```

### **Invalid Href Pseudo-Links Disguised as Buttons**
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual (Screen Reader)
- **Issue:** The primary "Enroll Now" button utilizes an `href="javascript:void(0)"` pseudo-link instead of a semantic `<button>` tag, which disrupts screen reader interpretation and can cause focus handling issues.
- **Evidence:** NVDA Screen Reader Test: Announces "Link Enroll Now" but behaves like a button without navigating.
- **DOM Evidence:**
```html
<a id="product_cta_sign_in_cold_button" class="btn btn-purple btn-md m-r-sm pull-left" onclick="..." href="javascript:void(0)">Enroll Now</a>
```

### Component 3: Sticky Navigation (`middle-menu`)

### **Missing Semantic Landmark (No Nav Announcements)**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The sticky in-page navigation links (`Overview`, `Benefit Details`, etc.) are structured as an unordered list but are not wrapped within a `<nav>` landmark.
- **Evidence:** Automated Scan / Screen Reader: Screen readers will not announce this block as a navigational region, leaving users unaware of the secondary navigation.
- **DOM Evidence:**
```html
<ul class="d-none d-xl-flex single">
  <li><a href="#overview" class="scroll">Overview</a></li>
...
</ul>
```

### **Missing Href Attribute (Keyboard Trap/Focus Loss)**
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Visual (Screen Reader)
- **Issue:** The sticky navigation "Enroll Now" button is implemented as an anchor `<a>` tag but is completely missing the `href` attribute. Because of this, it is removed from the document's sequential focus navigation order, it receives no focus ring, and is entirely inaccessible to keyboard users.
- **Evidence:** Manual Keyboard Test: Hitting `TAB` completely bypasses the "Enroll Now" button; no focus ring appears.
- **DOM Evidence:**
```html
<div class="items-fixed buttons flex-grow-1">
    <a class="btn btn-purple m-r-xs" onclick="...">Enroll Now</a>
</div>
```

### Component 5: Overview

### **Redundant / Non-Meaningful Alt Text**
- **Severity:** MINOR
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Decorative list item icons contain redundant alt text ("check"), causing unnecessary noise for screen reader users when the adjacent text already conveys the meaning.
- **Evidence:** NVDA Screen Reader Test: Announces "graphic check Guaranteed acceptance..."
- **DOM Evidence:**
```html
<li class="col-12 col-lg-6">
  <span class="icon"><img src="..." alt="check"></span>
  <span class="text">Guaranteed acceptance—no medical health questions</span>
</li>
```

### **Improper Heading Semantics (Lengthy Paragraph Text)**
- **Severity:** SERIOUS
- **Affected Impairments:** Cognitive, Visual (Screen Reader)
- **Issue:** The `<h2>` element contains a lengthy paragraph of descriptive text rather than a concise section title. Headings are intended to provide structural outlines; using them for long blocks of text creates excessive auditory noise when screen reader users navigate via the Headings rotor/list.
- **Evidence:** NVDA Headings List Test: The entire paragraph is read out in the headings menu, violating structural brevity.
- **DOM Evidence:**
```html
<h2 class="header text-center">SEIU Accidental Death and Dismemberment Insurance (AD&amp;D) is an important coverage that can help supplement your existing life insurance. It provides a benefit in case you should experience a death due to a covered accident</h2>
```

### **Semantic DOM Inversion (Section Labels)**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** Semantic DOM Inversion. The visual section label (`<p>` tag "OVERVIEW") precedes the primary section heading (`<h2>`). Screen readers read the paragraph text without heading context.
- **Evidence:** NVDA Screen Reader Test: Reads "OVERVIEW" as a standard paragraph before reaching the `<h2>` section title.
- **DOM Evidence:**
```html
<p id="overview" class="section-indicator text-center">OVERVIEW</p>
<h2 class="header text-center">SEIU Accidental Death and Dismemberment Insurance (AD&D) is an important coverage...</h2>
```

### Component 6: Video Player

### **Structural Flow Inversion**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** Structural Flow Inversion. The embedded JWPlayer video application is positioned in the DOM *before* the `<h2>` heading that introduces and describes it. Screen reader users land in an application context before knowing what the video is about.
- **Evidence:** NVDA Screen Reader Test: Focus enters `role="application"` for the JWPlayer before encountering the heading "Why SEIU Accidental Death & Dismemberment Insurance Might Be Right For You".
- **DOM Evidence:**
```html
<div id="botr_LCYde9Uw_XDr5hdIt_div" class="jwplayer..." role="application">...</div>
...
<h2 class="header">Why SEIU Accidental Death & Dismemberment Insurance Might Be Right For You</h2>
```

### **Aggressive Live Region Spam (`aria-live="assertive"`)**
- **Severity:** BLOCKER
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** The hidden accessibility spans for video time and volume updates use `aria-live="assertive"`. If these elements update dynamically while the video plays, they will continuously interrupt and override all other screen reader speech, making the page unusable. They should use `aria-live="polite"` or be removed if not strictly necessary.
- **Evidence:** DOM Inspection: Hardcoded `assertive` live regions on dynamic time/volume trackers.
- **DOM Evidence:**
```html
<div class="jw-hidden-accessibility">
    <span class="jw-time-update" aria-live="assertive">0 seconds of 58 seconds</span>
    <span class="jw-volume-update" aria-live="assertive">Volume 90%</span>
</div>
```

### **Misuse of `role="application"` (Navigation Trap)**
- **Severity:** BLOCKER
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The root container uses `role="application"`. This aggressively intercepts standard screen reader keyboard commands (like 'H' for headings or arrow keys for reading). Combined with the structural flow inversion, users are trapped in an application mode without context, disabling their normal virtual cursor navigation.
- **Evidence:** NVDA Test: Focus shifts into forms/application mode, disabling standard web navigation keys.
- **DOM Evidence:**
```html
<div id="botr_LCYde9Uw_XDr5hdIt_div" class="jwplayer..." role="application" aria-describedby="...">
```

### Component 7: Benefit Details

### **Unannounced File Type on Link**
- **Severity:** MINOR
- **Affected Impairments:** Cognitive, Visual (Screen Reader)
- **Issue:** The "rate chart" link points directly to a PDF document but fails to warn the user about the file format either visually or via hidden text. This can disorient users who expect to be taken to another webpage.
- **Evidence:** Manual Test: Activating the link loads a `.pdf` file in the browser without prior warning.
- **DOM Evidence:**
```html
<a href=".../seiu_add_insurance_rates.pdf" onclick="..."><strong>rate chart</strong></a>
```

### **Improper Heading Semantics (Lengthy Paragraph Text)**
- **Severity:** SERIOUS
- **Affected Impairments:** Cognitive, Visual (Screen Reader)
- **Issue:** Similar to the Overview section, the primary `<h2>` element contains a lengthy paragraph of text rather than a concise section identifier. This creates excessive auditory noise in the Headings rotor menu.
- **Evidence:** NVDA Headings List Test: The entire multi-line description is read out as a single heading entry.
- **DOM Evidence:**
```html
<h2 class="header text-center">Help build a financial safety net for you and your family with the SEIU Accidental Death &amp; Dismemberment (AD&amp;D) Insurance Plan issued by The Prudential Insurance Company of America</h2>
```

### **Semantic DOM Inversion (Section Labels)**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** Semantic DOM Inversion. The section indicator paragraph precedes the main section heading in the DOM.
- **Evidence:** NVDA Screen Reader Test: Reads the paragraph before the heading context.
- **DOM Evidence:**
```html
<p id="benefit-details" class="section-indicator">BENEFIT DETAILS</p>
<h2 class="header text-center">Help build a financial safety net...</h2>
```

### Component 8: How to Get This

### **Semantic DOM Inversion (Section Labels)**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** Semantic DOM Inversion. The section indicator paragraph precedes the main section heading in the DOM.
- **Evidence:** NVDA Screen Reader Test: Reads the paragraph before the heading context.
- **DOM Evidence:**
```html
<p id="how-to-get-this" class="section-indicator text-center">HOW TO GET THIS</p>
<h2 class="header text-center">Enroll in the SEIU Accidental Death and Dismemberment (AD&D) Insurance Plan</h2>
```

### **Malformed Href Attribute (Broken Email Link)**
- **Severity:** SERIOUS
- **Affected Impairments:** Motor, Cognitive, Visual (Screen Reader)
- **Issue:** The `mailto:` anchor contains a space instead of a hyphen (`ask us` instead of `ask-us`), resulting in a malformed URI string. Activating this link will likely fail to properly populate the user's default email client, breaking the critical functional flow for requesting a printed application.
- **Evidence:** Code Inspection: The `href` attribute does not match the visual accessible name.
- **DOM Evidence:**
```html
<a href="mailto:ask us@seiumb.com" onclick="...">ask-us@seiumb.com</a>
```

### **Auditory Fragmentation (CSS Custom Counters)**
- **Severity:** BLOCKER
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** Auditory Fragmentation. The ordered list utilizes a custom CSS counter class (`custom-counter`) which overrides native list markers using `::before` pseudo-elements. This causes NVDA to announce the numbers disjointedly from the list content.
- **Evidence:** NVDA Screen Reader Test: Announces "1" (pause) "Make sure you’re signed in...".
- **DOM Evidence:**
```html
<ol class="custom-counter">
    <li>Make sure you’re signed in to your SEIU Member Benefits account...</li>
```

### Component 9: FAQs

### **Semantic DOM Inversion (Section Labels)**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** Semantic DOM Inversion. The section indicator paragraph precedes the main section heading in the DOM.
- **Evidence:** NVDA Screen Reader Test: Reads "FAQs" before reaching the heading.
- **DOM Evidence:**
```html
<p id="faq" class="section-indicator text-center">FAQs</p>
<h2 class="header text-center">Your questions, answered</h2>
```

### **Incorrect Role for Interactive Element (Toggle Actions)**
- **Severity:** SERIOUS
- **Affected Impairments:** Motor, Visual (Screen Reader)
- **Issue:** The "View More" and "View Less" controls act as state-toggling elements to reveal hidden FAQs, but they are marked up as anchors (`<a href="#">`). A link implies navigation, whereas a `<button>` implies a page action. Furthermore, spacebar activation fails on standard anchors, and activating an `href="#"` link often forces the viewport to jump to the top of the page, disorienting keyboard users. They also lack the required `aria-expanded` state attribute.
- **Evidence:** Code Inspection: Toggles are anchors without button roles or ARIA states.
- **DOM Evidence:**
```html
<a href="#" class="toggle-faqs view-more">
    View More
    <span class="sr-only"> questions </span>
</a>
```

### Component 10: Promotional Banner

### **Improper Heading Semantics (Lengthy Paragraph Text)**
- **Severity:** SERIOUS
- **Affected Impairments:** Cognitive, Visual (Screen Reader)
- **Issue:** The component consists entirely of a single sentence/paragraph of marketing copy that has been incorrectly marked up as an `<h2>` heading. Headings must be used to define structural outlines, not to style body text. This creates excessive noise and structural confusion when navigating via the screen reader headings list.
- **Evidence:** NVDA Headings List Test: The entire marketing sentence is read out as a single heading entry.
- **DOM Evidence:**
```html
<h2 class="header text-center">Being backed by one of the leading plans by The Prudential Insurance Company of America adds confidence and long-term reliability for SEIU members.</h2>
```

### Component 11: Promotional Carousel

### **Redundant Tabindex Attribute**
- **Severity:** MINOR
- **Affected Impairments:** Visual (Screen Reader)
- **Issue:** The "Learn More" call-to-action anchors unnecessarily include `tabindex="0"`. Anchors with an `href` attribute are natively focusable by the browser. Explicitly defining a tabindex on natively focusable elements is an anti-pattern that can occasionally cause double-focus bugs or sequence issues in certain screen reader configurations.
- **Evidence:** Code Inspection: Redundant assignment on native anchors.
- **DOM Evidence:**
```html
<a href="/benefits/seiu-group-term-life-insurance" class="btn..." tabindex="0">
```

### **Keyboard Inoperability**
- **Severity:** BLOCKER
- **Affected Impairments:** Motor, Cognitive, Visual (Screen Reader)
- **Issue:** Keyboard Inoperability. The Slick Slider carousel lacks keyboard-accessible controls to pause, play, or navigate between slides. Users reliant on keyboards cannot stop the animation or interact with hidden slides.
- **Evidence:** Manual Keyboard Test: `TAB` focus jumps directly to the "Learn More" button inside the active slide, completely missing any navigational arrows or pause controls.
- **DOM Evidence:**
```html
<div class="regular slider two-product-card-carousel slick-initialized slick-slider" role="region" aria-label="Product cards carousel" aria-roledescription="carousel">
... (Lacking <button> elements for previous/next/pause)
```

### Component 12: Terms & Conditions

### **Hardcoded Pixel Font Sizes (Inline Styles)**
- **Severity:** MINOR
- **Affected Impairments:** Visual (Low Vision)
- **Issue:** Important disclaimer text uses inline CSS with hardcoded pixel values (`font-size: 19px;`) instead of relative scalable units like `rem` or `em`. While modern browsers can zoom entire pages, hardcoded pixel values bypass custom user stylesheets and restrict granular font-resizing tools relied upon by users with low vision.
- **Evidence:** Code Inspection: Inline `19px` styling applied directly to `<span>` elements.
- **DOM Evidence:**
```html
<p><span style="font-size: 19px;">THIS IS AN EXCEPTED BENEFITS POLICY...</span></p>
```

### **Missing Semantic Heading**
- **Severity:** SERIOUS
- **Affected Impairments:** Visual (Screen Reader), Cognitive
- **Issue:** The text "Additional Information" functions visually as the primary section title (utilizing bolding and a `.title` class), but it is marked up as a standard `<p>` paragraph. This violates WCAG 1.3.1 (Info and Relationships) because screen reader users navigating via the Headings List will be completely unaware of this section's existence.
- **Evidence:** NVDA Screen Reader Test: The text is read as body copy, not a structural landmark.
- **DOM Evidence:**
```html
<p class="title"><strong>Additional Information</strong></p>
```
