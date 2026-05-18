# SEIUMB Accessibility Conformance Report
**VPAT® Version 2.5 (Revised Section 508 / WCAG 2.1/2.2 AA)**

**Name of Product/Version:** SEIU Accidental Death & Dismemberment Insurance (AD&D) Page  
**Report Date:** 2026-05-15  
**Product Description:** Marketing and enrollment page for the SEIU AD&D Insurance Plan  
**Contact Information:** Accessibility Team  
**Evaluation Methods Used:** Manual screen reader testing (NVDA), keyboard operability checks, DOM inspection, automated scanning.

## 1. Executive Summary
The SEIU AD&D Insurance page shares the exact same architectural framework as the Personal Loan page. Consequently, it exhibits the same systemic accessibility barriers, including missing `href` attributes (resulting in keyboard inoperability), pervasive semantic flow inversions across all content blocks, and missing semantic `<nav>` announcements on the sticky menu. Remediation of these core architectural components is required to achieve WCAG AA conformance.

## 2. Applicable Standards/Guidelines
This report covers the degree of conformance for the following accessibility standard/guidelines:
- **Web Content Accessibility Guidelines 2.1/2.2:** Level A and Level AA

## 3. Terms
The terms used in the Conformance Level information are defined as follows:
- **Supports:** The functionality of the product has at least one method that meets the criterion without known defects.
- **Partially Supports:** Some functionality of the product does not meet the criterion.
- **Does Not Support:** The majority of product functionality does not meet the criterion.
- **Not Applicable:** The criterion is not relevant to the product.

## 4. WCAG 2.1/2.2 AA Report (42-Criteria Baseline)

| Criteria | Conformance Level | Remarks and Explanations |
| :--- | :--- | :--- |
| **1.1.1 Non-text Content (A)** | Partially Supports | Decorative list icons have redundant "check" alt text. Partner logo has "Partner+logo" alt text. |
| **1.2.1 Audio-only and Video-only (Prerecorded) (A)** | Not Applicable | No audio-only or video-only media. |
| **1.2.2 Captions (Prerecorded) (A)** | Supports | Video player supports captions if provided by JWPlayer source. |
| **1.2.3 Audio Description or Media Alternative (Prerecorded) (A)** | Partially Supports | Requires validation that JWPlayer provides audio descriptions. |
| **1.2.4 Captions (Live) (AA)** | Not Applicable | No live media. |
| **1.2.5 Audio Description (Prerecorded) (AA)** | Partially Supports | Requires validation that JWPlayer provides audio descriptions. |
| **1.3.1 Info and Relationships (A)** | Does Not Support | **BLOCKER**: List semantics are audibly fragmented due to CSS `custom-counter` usage. **SERIOUS**: Sticky navigation links are not wrapped in a `<nav>` landmark (No Nav Announcements). **SERIOUS**: Headings skip from H1 to H5 in the Hero section. |
| **1.3.2 Meaningful Sequence (A)** | Does Not Support | **SERIOUS**: Pervasive semantic inversion. Visual labels (`<p>`) precede structural headings (`<h2>`) in Overview, Benefit Details, How to Get This, and FAQs. The JWPlayer application also precedes its descriptive heading. |
| **1.3.3 Sensory Characteristics (A)** | Supports | Instructions do not rely solely on sensory characteristics. |
| **1.4.1 Use of Color (A)** | Supports | Color is not used as the only visual means of conveying information. |
| **1.4.2 Audio Control (A)** | Supports | Audio does not play automatically. |
| **1.4.3 Contrast (Minimum) (AA)** | Partially Supports | Needs full contrast audit, especially on purple `#7d3f98` backgrounds. |
| **1.4.4 Resize text (AA)** | Supports | Text can be resized up to 200% without loss of content. |
| **1.4.5 Images of Text (AA)** | Supports | Text is used rather than images of text. |
| **1.4.10 Reflow (AA)** | Supports | Content reflows without requiring 2D scrolling. |
| **1.4.11 Non-text Contrast (AA)** | Partially Supports | Need to verify focus ring contrast against all backgrounds. |
| **1.4.12 Text Spacing (AA)** | Supports | No overriding text spacing rules that prevent adjustments. |
| **1.4.13 Content on Hover or Focus (AA)** | Partially Supports | Needs verification for tooltips or flyouts. |
| **2.1.1 Keyboard (A)** | Does Not Support | **BLOCKER**: Primary "Enroll Now" CTA in sticky navigation lacks an `href` attribute, making it invisible to keyboard focus and rendering it inaccessible. Promotional carousel lacks keyboard controls. |
| **2.1.2 No Keyboard Trap (A)** | Partially Supports | **BLOCKER**: `href="javascript:void(0)"` pseudo-links act as buttons and may trap focus during interaction. |
| **2.1.4 Character Key Shortcuts (A)** | Supports | No custom single-character shortcuts implemented. |
| **2.2.1 Timing Adjustable (A)** | Not Applicable | No timed interactions. |
| **2.2.2 Pause, Stop, Hide (A)** | Does Not Support | **BLOCKER**: Product carousel animation lacks pause controls. |
| **2.4.1 Bypass Blocks (A)** | Partially Supports | Need to verify existence of a functioning "Skip to main content" link. |
| **2.4.2 Page Titled (A)** | Supports | Page has a `<title>`. |
| **2.4.3 Focus Order (A)** | Does Not Support | **BLOCKER**: Focus order skips missing `href` links. |
| **2.4.4 Link Purpose (In Context) (A)** | Partially Supports | "Learn More" links inside the carousel may need ARIA labels for context outside visual grouping. |
| **2.4.5 Multiple Ways (AA)** | Supports | Multiple ways provided (navigation, sitemap). |
| **2.4.6 Headings and Labels (AA)** | Partially Supports | Headings are descriptive, but structure is inverted. |
| **2.4.7 Focus Visible (AA)** | Does Not Support | **BLOCKER**: Missing `href` on sticky nav CTA removes focus ring entirely. |
| **2.5.1 Pointer Gestures (A)** | Supports | No complex multipoint gestures required. |
| **2.5.2 Pointer Cancellation (A)** | Supports | Down-event does not execute function. |
| **2.5.3 Label in Name (A)** | Partially Supports | Validated visual labels match accessible names. |
| **2.5.8 Target Size (Minimum) (AA)** | Partially Supports | Need to verify all mobile links meet 24x24px minimum. |
| **3.1.1 Language of Page (A)** | Supports | `<html lang="en">` is present. |
| **3.1.2 Language of Parts (AA)** | Not Applicable | Single language used. |
| **3.2.1 On Focus (A)** | Supports | Focus does not initiate context changes. |
| **3.2.2 On Input (A)** | Supports | Input does not initiate context changes without warning. |
| **3.2.3 Consistent Navigation (AA)** | Supports | Navigation is consistent across pages. |
| **3.2.4 Consistent Identification (AA)** | Supports | Components are consistently identified. |
| **3.3.1 Error Identification (A)** | Not Applicable | No form submissions on this specific page. |
| **3.3.2 Labels or Instructions (A)** | Not Applicable | No form inputs. |
| **4.1.2 Name, Role, Value (A)** | Does Not Support | **BLOCKER**: `<a href="javascript:void(0)">` acts as a button but retains a link role. Missing `href` causes loss of interactive role. |
