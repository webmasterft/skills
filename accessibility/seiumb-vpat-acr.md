Report Date: May 14, 2026 
Status: 🔴 FAIL (Blocker & Serious Violations)
Compliance Score: 72.97% (Calculated across 37 evaluated criteria: 27 Supports, 0 Partially Supports, 10 Does Not Support)

# VPAT® 2.5 - WCAG 2.1 / 2.2 AA

| Criteria | Conformance Level | Remarks and Explanations |
| :--- | :--- | :--- |
| **1.1.1 Non-text Content (A)** | Does Not Support | Partner logos include redundant "logo" text; decorative checkmark icons lack `aria-hidden` and are announced as "check". |
| **1.2.1 Audio-only and Video-only (A)** | Supports | No pre-recorded audio-only or video-only content. |
| **1.2.2 Captions (Prerecorded) (A)** | Supports | No pre-recorded video content. |
| **1.2.3 Audio Description or Media Alternative (A)** | Supports | No pre-recorded video content. |
| **1.2.5 Audio Description (Prerecorded) (AA)** | Supports | No pre-recorded video content. |
| **1.3.1 Info and Relationships (A)** | Does Not Support | Severe failures: Broken heading hierarchy (H5 before H1, skips H1->H5), non-semantic section headers (`p` tags), non-semantic list implementations for benefit boxes and footnotes, missing navigation landmarks, and invalid element nesting. |
| **1.3.2 Meaningful Sequence (A)** | Does Not Support | The Hero section DOM order is inverted, causing headings to be announced after interactive CTAs. |
| **1.3.3 Sensory Characteristics (A)** | Supports | No instructions rely solely on sensory characteristics. |
| **1.3.4 Orientation (AA)** | Supports | Content does not restrict view to a single orientation. |
| **1.4.1 Use of Color (A)** | Supports | Color is not used as the sole means of conveying information. |
| **1.4.3 Contrast (Minimum) (AA)** | Supports | Core text and CTAs (e.g., "Apply Now" at 7.2:1) meet the 4.5:1 ratio. |
| **1.4.4 Resize Text (AA)** | Supports | Content remains functional at 200% zoom. |
| **1.4.5 Images of Text (AA)** | Supports | No critical images of text found. |
| **1.4.10 Reflow (AA)** | Supports | Content reflows vertically at 400% zoom (320px). |
| **1.4.11 Non-text Contrast (AA)** | Supports | UI components and focus indicators meet the 3:1 contrast ratio. |
| **1.4.12 Text Spacing (AA)** | Supports | Content remains readable with custom text spacing. |
| **2.1.1 Keyboard (A)** | Does Not Support | Blocker: Primary "Apply Now" CTAs are skipped in tab sequence or lack focusable `href` attributes. Slider component lacks all keyboard controls. |
| **2.1.2 No Keyboard Trap (A)** | Does Not Support | Blocker: The sticky navigation bar creates a focus trap with no `ESC` key support to navigate away. |
| **2.1.4 Character Key Shortcuts (A)** | Supports | No single-key shortcuts implemented. |
| **2.2.2 Pause, Stop, Hide (A)** | Supports | No auto-playing or moving content. |
| **2.4.1 Bypass Blocks (A)** | Supports | Skip to content link is present. |
| **2.4.2 Page Titled (A)** | Supports | Page has a descriptive `<title>`. |
| **2.4.3 Focus Order (A)** | Does Not Support | Sticky navigation focus order is inconsistent with visual state and causes disorientation during transitions. |
| **2.4.4 Link Purpose (In Context) (A)** | Does Not Support | "Finance" breadcrumb link purpose is ambiguous; external links (e.g., "Summary of Credit Terms") lack warnings when opening in new windows. |
| **2.4.5 Multiple Ways (AA)** | Supports | Page is reachable via global navigation. |
| **2.4.6 Headings and Labels (AA)** | Supports | Headings describe content sections (though implemented non-semantically). |
| **2.4.7 Focus Visible (AA)** | Supports | Focus indicator is visible on all reachable interactive elements. |
| **2.5.1 Pointer Gestures (A)** | Supports | No complex pointer gestures required. |
| **2.5.2 Pointer Cancellation (A)** | Supports | Actions trigger on the up-event. |
| **2.5.3 Label in Name (A)** | Supports | Accessible names match visual labels. |
| **2.5.4 Motion Actuation (A)** | Supports | No motion-based features. |
| **3.1.1 Language of Page (A)** | Supports | Language is correctly defined as `lang="en"`. |
| **3.2.1 On Focus (A)** | Supports | Focus does not trigger context changes. |
| **3.2.2 On Input (A)** | Supports | Input does not trigger context changes. |
| **3.3.1 Error Identification (A)** | Supports | Errors are clearly identified if applicable. |
| **3.3.2 Labels or Instructions (A)** | Does Not Support | Search input lacks a persistent, visible label. |
| **4.1.1 Parsing (A)** | Does Not Support | Block-level `div` elements are nested inside semantic `h3` tags. |
| **4.1.2 Name, Role, Value (A)** | Does Not Support | "Apply Now" CTAs use `javascript:void(0)` without correct semantic roles; social media icons lack `aria-hidden` attributes. |
