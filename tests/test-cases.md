# Test Plan

All actual results remain pending until the test is executed.

| ID | Test case | Steps | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| T01 | Complete social media complaint | Select social media; enter dummy incident details; organise evidence; review | Summary contains category, details, inventory, and missing evidence notes | Pending | Pending |
| T02 | Complete financial fraud complaint | Select financial fraud; enter dummy details and transaction; organise evidence | Transaction table appears and summary contains transaction details | Pending | Pending |
| T03 | Complete fake website complaint | Select fake website; enter dummy details; organise evidence | Website incident fields and evidence checklist appear | Pending | Pending |
| T04 | Missing evidence warning | Leave required evidence items missing and open review | Warning lists missing evidence items | Pending | Pending |
| T05 | Invalid URL warning | Enter invalid profile or website URL | Clear URL validation message appears | Pending | Pending |
| T06 | Empty required fields | Leave required incident fields empty | User-friendly field errors appear; navigation does not continue | Pending | Pending |
| T07 | Invalid transaction amount | Enter a negative or non-numeric transaction amount | Clear transaction amount error appears | Pending | Pending |
| T08 | Unsupported file type | Select an unsupported demonstration file | File is rejected with an unsupported-format message | Pending | Pending |
| T09 | PDF printing | Open summary and use Print / Save as PDF | Browser print dialog opens and print stylesheet creates an A4 complaint summary | Pending | Pending |
| T10 | Responsive mobile layout | Open at a mobile viewport | Navigation, cards, forms, and tables remain usable | Pending | Pending |
| T11 | Formspree success with dummy data | Submit fictional payload `CEH-FICTIONAL-TEST-001` to form `xzegokey` | Success appears only after confirmed Formspree response and submission appears in dashboard | HTTP test returned a successful response: `next=.../thanks`, `ok=True` | Pass |
| T12 | Formspree failure handling | Configure failure or disconnect network | Failure or network error is shown and no success is claimed | Pending | Pending |
