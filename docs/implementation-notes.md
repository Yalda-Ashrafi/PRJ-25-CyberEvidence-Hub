# Implementation Notes

## University Report Guidance

### Introduction and Objectives

Explain the need for a guided evidence checklist, the selected three complaint categories, and the academic objective of making complaint preparation clearer.

### Background and Research

Discuss digital evidence organisation, responsible cybercrime reporting, privacy, and the limits of browser-based complaint preparation. Add only properly verified sources and references.

### Design and Method

Describe the responsive design, six-step workflow, category-specific checklists, validation rules, local file handling, and print output.

### Implementation

Reference the HTML structure and JavaScript modules. Explain that files remain local and that Formspree is optional and limited to fictional demonstration fields.

### Source Code Guide

The application is a static HTML/CSS/JavaScript site. `index.html` holds the homepage, complaint workflow, and shared footer. Its script tags load the helpers before `app.js`, which connects them.

| File | Main responsibilities |
|---|---|
| `js/app.js` | Keeps current workflow state, selects complaint categories in `validateCategory`, changes steps in `setStep`, and reports navigation errors through `showErrors`. |
| `js/navigation.js` | Maps URL hashes to the homepage or complaint form, keeps the active navigation item synchronized, and supports refresh and browser history. |
| `js/validation.js` | Validates required incident fields, HTTP/HTTPS URLs, selected-file formats and sizes, and transaction amounts. |
| `js/evidence.js` | Defines category-specific evidence requirements, builds evidence-entry cards, and previews supported local image files. |
| `js/transactions.js` | Builds and updates the financial transaction rows held in application memory. |
| `js/checklist.js` | Builds Prepared/Missing/Not applicable controls and calculates checklist completion as prepared items divided by all category checklist items. This is not an authenticity or legal assessment. |
| `js/complaint.js` | Builds the complaint summary using DOM text nodes, adds the evidence inventory and missing-evidence notes, and leaves signature fields blank for printing. |
| `js/pdf.js` | Calls the browser print dialog; `css/print.css` hides application controls and formats the summary for A4. No PDF service is involved. |
| `js/formspree.js` | Sends an explicit allowlist of fictional demonstration fields. It does not copy entered incident details, evidence files, URLs, or banking information into the request. |
| `css/style.css` | Shared design tokens, component styles, interactions, and reduced-motion behavior. |
| `css/responsive.css` | Tablet and mobile layout breakpoints. |
| `css/print.css` | A4 print presentation and page-break rules. |

### Privacy and Security Decisions

- Complaint details and selected `File` objects are held in memory only; the app does not persist them to browser storage.
- The file picker accepts the listed demonstration formats and validates file size before retaining a selection.
- Text entered by the user is inserted using `textContent` or form values rather than interpreted as HTML.
- Suspicious URLs are validated as strings and are never opened automatically.
- The optional Formspree request is assembled from fixed fictional values and a small set of status metadata. Evidence files, real URLs, and user-entered incident details remain local.

### Results, Testing and Evidence

Use `tests/test-cases.md`. Add screenshots only from tests actually performed. Do not copy pre-recorded or invented results.

### Analysis and Evaluation

Evaluate usability, accessibility, responsiveness, privacy, validation coverage, limitations, and what could be improved.

### Conclusion and Recommendations

Recommend broader real-world consultation, stronger evidence preservation guidance, secure institutional integration, and formal privacy review before operational use.
