Report Date: May 14, 2026 
Status: 🔴 FAIL (Blocker & Serious Violations)
Compliance Score: 83.78% (Calculated across 37 evaluated criteria: 31 Supports, 0 Partially Supports, 6 Does Not Support)

# VPAT® 2.5 - WCAG 2.1 / 2.2 AA

| Criteria | Conformance Level | Remarks and Explanations |
| :--- | :--- | :--- |
| **1.1.1 Non-text Content (A)** | Supports | Critical images contain descriptive alt text. |
| **1.2.1 Audio-only and Video-only (A)** | Supports | No pre-recorded media content. |
| **1.2.2 Captions (Prerecorded) (A)** | Supports | No pre-recorded video content. |
| **1.2.3 Audio Description or Media Alternative (A)** | Supports | No pre-recorded video content. |
| **1.2.5 Audio Description (Prerecorded) (AA)** | Supports | No pre-recorded video content. |
| **1.3.1 Info and Relationships (A)** | **Does Not Support** | **Serious Failure:** Broken heading hierarchy (H1 -> H5) and non-semantic markers. |
| **1.3.2 Meaningful Sequence (A)** | **Does Not Support** | **Blocker:** Hero section DOM order is inverted; speech log confirms headings announced after CTAs. |
| **1.3.3 Sensory Characteristics (A)** | Supports | No instructions rely solely on sensory characteristics. |
| **1.3.4 Orientation (AA)** | Supports | Content does not restrict view to a single orientation. |
| **1.4.1 Use of Color (A)** | Supports | Color is not used as the sole means of conveying information. |
| **1.4.3 Contrast (Minimum) (AA)** | Supports | Core text meets the 4.5:1 ratio. |
| **1.4.4 Resize Text (AA)** | Supports | Content remains functional at 200% zoom. |
| **1.4.5 Images of Text (AA)** | Supports | No critical images of text found. |
| **1.4.10 Reflow (AA)** | Supports | Content reflows vertically at 400% zoom (320px). |
| **1.4.11 Non-text Contrast (AA)** | Supports | UI components meet the 3:1 contrast ratio. |
| **1.4.12 Text Spacing (AA)** | Supports | Content remains readable with custom text spacing. |
| **2.1.1 Keyboard (A)** | **Does Not Support** | **Blocker:** Primary CTAs skipped in tab sequence; Carousel lacks controls. |
| **2.1.2 No Keyboard Trap (A)** | **Does Not Support** | **Blocker:** Sticky bar lacks `ESC` key support. |
| **2.1.4 Character Key Shortcuts (A)** | Supports | No single-key shortcuts implemented. |
| **2.2.2 Pause, Stop, Hide (A)** | Supports | No auto-playing content. |
| **2.4.1 Bypass Blocks (A)** | Supports | Skip to content link is present. |
| **2.4.2 Page Titled (A)** | Supports | Page has a descriptive `<title>`. |
| **2.4.3 Focus Order (A)** | **Does Not Support** | Sticky nav focus order inconsistent with visual flow. |
| **2.4.4 Link Purpose (In Context) (A)** | Supports | Links generally have descriptive purpose. |
| **2.4.5 Multiple Ways (AA)** | Supports | Page is reachable via global navigation. |
| **2.4.6 Headings and Labels (AA)** | Supports | Headings describe content sections. |
| **2.4.7 Focus Visible (AA)** | Supports | Focus indicator is visible. |
| **2.5.1 Pointer Gestures (A)** | Supports | No complex pointer gestures required. |
| **2.5.2 Pointer Cancellation (A)** | Supports | Actions trigger on the up-event. |
| **2.5.3 Label in Name (A)** | Supports | Accessible names match visual labels. |
| **2.5.4 Motion Actuation (A)** | Supports | No motion-based features. |
| **3.1.1 Language of Page (A)** | Supports | Language correctly defined as `lang="en"`. |
| **3.2.1 On Focus (A)** | Supports | Focus does not trigger context changes. |
| **3.2.2 On Input (A)** | Supports | Input does not trigger context changes. |
| **3.3.1 Error Identification (A)** | Supports | Errors identified if applicable. |
| **3.3.2 Labels or Instructions (A)** | Supports | Labels provided for inputs. |
| **4.1.2 Name, Role, Value (A)** | **Does Not Support** | "Apply Now" CTAs use `javascript:void(0)` without correct roles. |
