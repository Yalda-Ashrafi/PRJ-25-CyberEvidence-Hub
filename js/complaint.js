(function () {
  "use strict";
  window.CyberEvidence = window.CyberEvidence || {};

  function makeElement(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    // Use textContent rather than HTML parsing for user-entered complaint text.
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function categoryName(category) {
    if (category === "social") return "Fake Facebook or Other Social Media Account Complaint";
    if (category === "financial") return "Financial Fraud Complaint";
    if (category === "website") return "Fake Website Fraud Complaint";
    return "Not selected";
  }

  function appendGrid(parent, entries) {
    var grid = makeElement("dl", "summary-grid");
    entries.forEach(function (entry) {
      grid.appendChild(makeElement("dt", "", entry[0]));
      grid.appendChild(makeElement("dd", "", entry[1] || "Not provided"));
    });
    parent.appendChild(grid);
  }

  function render(state) {
    var summary = document.getElementById("complaint-summary");
    summary.textContent = "";
    var incident = state.incident || {};

    // Build the printable document from DOM nodes so incident text is displayed
    // as text, not interpreted as markup.
    var header = makeElement("header", "summary-header");
    header.appendChild(makeElement("h2", "", "Cybercrime Complaint Summary"));
    header.appendChild(makeElement("p", "", "Prepared using CyberEvidence Hub"));
    summary.appendChild(header);
    summary.appendChild(makeElement("div", "summary-review-notice", "Complaint Summary for Police Review. Not submitted to any police authority."));

    var details = makeElement("section", "summary-section");
    details.appendChild(makeElement("h3", "", "Complainant Information"));
    appendGrid(details, [
      ["Complainant name", incident.name],
      ["Contact detail", incident.contact]
    ]);
    summary.appendChild(details);

    var complaint = makeElement("section", "summary-section");
    complaint.appendChild(makeElement("h3", "", "Complaint Details"));
    appendGrid(complaint, [
      ["Complaint category", categoryName(state.category)],
      ["Incident date", incident.date],
      ["Platform", incident.platform],
      ["Suspicious profile URL", incident.profileUrl],
      ["Suspicious website URL", incident.websiteUrl]
    ]);
    summary.appendChild(complaint);

    var description = makeElement("section", "summary-section");
    description.appendChild(makeElement("h3", "", "Incident Description"));
    description.appendChild(makeElement("p", "", incident.description || "Not provided"));
    summary.appendChild(description);

    if (incident.timeline) {
      var timeline = makeElement("section", "summary-section");
      timeline.appendChild(makeElement("h3", "", "Incident Timeline"));
      timeline.appendChild(makeElement("p", "", incident.timeline));
      summary.appendChild(timeline);
    }

    if (state.category === "financial" && state.transactions.length) {
      var transactions = makeElement("section", "summary-section");
      transactions.appendChild(makeElement("h3", "", "Financial Transaction Details"));
      var list = makeElement("ol", "summary-list");
      state.transactions.forEach(function (transaction) {
        var text = [
          transaction.date || "Date not provided",
          transaction.bank || "Bank/service not provided",
          (transaction.amount ? transaction.amount + " " + (transaction.currency || "") : "Amount not provided"),
          transaction.reference ? "Reference: " + transaction.reference : "Reference not provided",
          transaction.description || "No description"
        ].join(" | ");
        list.appendChild(makeElement("li", "", text));
      });
      transactions.appendChild(list);
      summary.appendChild(transactions);
    }

    var inventory = makeElement("section", "summary-section");
    inventory.appendChild(makeElement("h3", "", "Evidence Inventory"));
    var inventoryList = makeElement("ul", "summary-list");
    window.CyberEvidence.Evidence.getItems(state.category).forEach(function (item) {
      var record = state.evidence[item.id] || { file: null, description: "", status: "missing" };
      var filename = record.file ? record.file.name : (record.description || "No filename or description recorded");
      inventoryList.appendChild(makeElement("li", "", item.title + " — " + filename + " — " + record.status));
    });
    inventory.appendChild(inventoryList);
    summary.appendChild(inventory);

    var missingItems = window.CyberEvidence.Evidence.getItems(state.category).filter(function (item) {
      var record = state.evidence[item.id];
      return record && record.status === "missing";
    });
    if (missingItems.length) {
      var missing = makeElement("section", "summary-section");
      missing.appendChild(makeElement("h3", "", "Missing Evidence Notes"));
      missing.appendChild(makeElement("p", "", missingItems.map(function (item) { return item.title; }).join(", ")));
      summary.appendChild(missing);
    }

    // Leave these lines empty for handwritten completion after printing.
    var signature = makeElement("section", "signature-area");
    signature.setAttribute("aria-label", "Signature and date fields");
    var signatureField = makeElement("div", "signature-field");
    signatureField.appendChild(makeElement("span", "signature-label", "Complainant Signature:"));
    signatureField.appendChild(makeElement("span", "signature-writing-line"));
    var dateField = makeElement("div", "signature-field");
    dateField.appendChild(makeElement("span", "signature-label", "Date of Signature:"));
    dateField.appendChild(makeElement("span", "signature-writing-line"));
    signature.appendChild(signatureField);
    signature.appendChild(dateField);
    summary.appendChild(signature);
  }

  window.CyberEvidence.Complaint = { render: render };
}());
