# CyberEvidence Hub

### Organise Digital Evidence. Prepare Your Complaint.

**PRJ-25 | Cybercrime Evidence Checklist & Police Complaint Formatter**

CyberEvidence Hub is a guided cybersecurity platform designed to help users organise digital evidence, review checklist completeness, and prepare a structured, printable complaint summary. It is an academic demonstration system, not an official police service.

> **Academic demonstration only.** This project is not connected to official police services and does not submit complaints to police authorities. Use fictional information for demonstrations.

## Project Information

| | |
|---|---|
| Application | CyberEvidence Hub |
| Project code | PRJ-25 |
| Project title | Cybercrime Evidence Checklist & Police Complaint Formatter |
| Student | Yalda Ashrafi |
| Student ID | AIU24102294 |
| Course | CCS2263 - Cybersecurity Systems |
| Project type | Individual university project |

## Purpose and Scope

The project implements a guided web form based on the Section 8 requirements provided for the assignment. Its focus is limited to evidence organisation, field validation, checklist review, and printable complaint-summary preparation for these three categories:

1. **Fake social media account** — profile information and screenshot preparation.
2. **Financial fraud** — transaction details, statement preparation, and relevant message records.
3. **Fake website fraud** — suspicious website information and transaction records when applicable.

CyberEvidence Hub is not an investigation or case-management system. It has no police dashboard, user accounts, database, crime prediction, or official police integration.

## What the Application Does

- Guides users through a six-step complaint-preparation workflow.
- Shows category-specific evidence checklists.
- Accepts local demonstration files in PNG, JPG/JPEG, or PDF format, up to 10 MB per file.
- Previews selected images and lets users remove selected files.
- Records multiple financial transactions in a structured table.
- Tracks evidence as **Prepared**, **Missing**, or **Not applicable**.
- Shows missing-evidence reminders and a checklist completion percentage. The percentage is only a count of checklist items marked prepared; it does not assess authenticity, legal admissibility, or police acceptance.
- Builds a structured complaint summary, including incident details, evidence inventory, missing items, and blank signature/date fields.
- Uses the browser print dialog to print the summary or save it as a PDF.
- Provides a separate Formspree submission for fixed fictional academic demonstration details.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Browser Print API (`window.print()`)

There are no framework, backend, database, or package-install requirements.

## Run Locally

### Option 1: Visual Studio Code Live Server

1. Clone the repository and open its project folder in VS Code.
2. Open `index.html`.
3. Right-click the editor and choose **Open with Live Server**.

### Option 2: Open in a browser

Open `index.html` directly in a modern browser. A local static server is also suitable.

The website's normal preparation flow works without Formspree or a server-side component.

Deployed Website:
https://yalda-ashrafi.github.io/PRJ-25-CyberEvidence-Hub/
## How to Use

1. Select one of the three complaint categories.
2. Enter fictional or safe demonstration incident details.
3. Add evidence descriptions and optionally select demonstration files.
4. Review the category evidence checklist and missing-item reminders.
5. Preview the complaint summary.
6. Use **Print / Save as PDF** to produce a copy for review.

Moving between workflow steps keeps data in the current page session. The application does not write complaint details or evidence files to `localStorage`.

## Formspree Demonstration Submission

The **Submit Demo Complaint** button sends a separate, limited academic demonstration payload. The current Formspree configuration is in `js/formspree.js`. Formspree is not needed to prepare or print a complaint summary.

The submission contains a generated demo reference, selected complaint category, a fixed fictional complainant label, a fixed fictional incident description, evidence checklist status, a timestamp, and a notice that it is not a police complaint.

It does **not** send incident form values, suspicious URLs, transaction details, evidence filenames, selected files, identity documents, bank statements, SMS records, passwords, PINs, CVVs, or OTP values. Use fictional category and checklist selections for demonstrations. A success message appears only after Formspree responds successfully.

## Privacy and Safety

- Use fictional data for demonstrations. Do not enter real victims' details or actual sensitive information.
- Never enter passwords, PINs, CVVs, active OTP values, or full banking credentials.
- Do not select real identity documents or sensitive evidence for demonstrations.
- Selected files are handled locally by the browser and are not uploaded.
- Suspicious URLs are recorded as text and are never opened automatically.
- Preserve original evidence separately; this application does not verify or forensically preserve evidence.
- The generated summary is for review and preparation only. It is not submitted to police.

## Project Structure

```text
PRJ-25-CyberEvidence-Hub/
├── index.html
├── css/
│   ├── style.css          # Shared visual styles and design tokens
│   ├── responsive.css     # Tablet and mobile layouts
│   └── print.css          # A4 complaint-summary print layout
├── js/
│   ├── app.js             # Application state and workflow steps
│   ├── navigation.js      # Hash navigation and view routing
│   ├── validation.js      # Incident, URL, file, and transaction validation
│   ├── evidence.js        # Category evidence prompts and local file previews
│   ├── transactions.js    # Financial transaction rows
│   ├── checklist.js       # Evidence status and completion calculation
│   ├── complaint.js       # Complaint-summary construction
│   ├── pdf.js             # Browser print action
│   └── formspree.js       # Fictional demonstration submission
├── docs/
│   ├── requirements.md
│   ├── system-design.md
│   └── implementation-notes.md
├── tests/
│   ├── test-cases.md      # Test cases and execution status
│   └── dummy-data.md      # Fictional test data
└── README.md
```

## Testing

Use the test plan in [`tests/test-cases.md`](tests/test-cases.md) and fictional inputs from [`tests/dummy-data.md`](tests/dummy-data.md). The test plan covers the three categories, missing evidence, validation, printing, mobile layout, and Formspree success/failure cases.

Test statuses and results should reflect tests actually executed. Add genuine screenshots of test evidence before using them in an assessment; do not present pending cases as passed.

## Screenshots

Add screenshots from actual application tests here when available. Do not include real personal information or evidence in screenshots.

## References

The implementation was guided by the Section 8 requirements supplied for this university project. Add a complete bibliographic citation for the assigned Cyber Security Awareness e-Book here after checking its actual title, author or organisation, date, and publication details. No unverified reference is asserted in this README.
