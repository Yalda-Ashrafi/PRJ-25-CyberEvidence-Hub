# System Design

## Architecture

The project is a static client-side application using HTML, CSS, and modular vanilla JavaScript.

- `index.html` contains the homepage and workflow interface.
- `css/style.css` contains the visual design and component styles.
- `css/responsive.css` handles tablet and mobile layouts.
- `css/print.css` defines the A4 print layout.
- JavaScript modules manage navigation, validation, evidence, transactions, checklist state, summary rendering, printing, and optional Formspree submission.

## State

Application state is held in memory for the current browser session. It includes:

- Selected complaint category
- Incident form values
- Evidence records
- Financial transaction records
- Current workflow step

No evidence file or personal data is persisted to localStorage or a database.

## Safe Rendering

User-provided values are inserted through DOM text nodes or input values rather than by interpolating untrusted HTML.
