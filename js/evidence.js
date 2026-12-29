(function () {
  "use strict";
  window.CyberEvidence = window.CyberEvidence || {};

  // One checklist definition per supported complaint type drives both the
  // evidence-entry cards and the later completeness review.
  var evidenceByCategory = {
    social: [
      { id: "profile-screenshot", title: "Fake profile screenshot", description: "Screenshot showing the suspicious profile.", allowFile: true, required: true },
      { id: "profile-url", title: "Suspicious profile URL", description: "The profile address recorded in the incident form.", allowFile: false, required: true },
      { id: "identity-document", title: "Self-attested identity document", description: "Demonstration record only; do not upload real identity documents.", allowFile: false, required: true }
    ],
    financial: [
      { id: "bank-statement", title: "Highlighted bank or card statement", description: "Self-attested statement with relevant transactions highlighted.", allowFile: true, required: true },
      { id: "account-mobile", title: "Relevant account/card and registered mobile information", description: "Record only safe, demonstration details; never enter PINs or CVVs.", allowFile: false, required: true },
      { id: "transaction-sms", title: "Fraudulent transaction SMS screenshots", description: "Screenshots of relevant transaction messages.", allowFile: true, required: true },
      { id: "link-otp-screenshot", title: "Suspicious link or OTP message screenshots", description: "Do not enter active OTP values.", allowFile: true, required: false }
    ],
    website: [
      { id: "website-screenshot", title: "Suspicious website screenshot", description: "Screenshot of the suspicious website.", allowFile: true, required: true },
      { id: "website-url-record", title: "Suspicious website URL", description: "The website address recorded in the incident form.", allowFile: false, required: true },
      { id: "transaction-record", title: "Self-attested fraudulent transaction record", description: "Applicable only if a transaction occurred.", allowFile: true, required: false }
    ]
  };

  function makeElement(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function render(state) {
    var container = document.getElementById("evidence-dynamic");
    container.textContent = "";
    // Rebuild only the selected category's evidence prompts and retain records
    // in the in-memory state object when users move backward and forward.
    var items = evidenceByCategory[state.category] || [];

    items.forEach(function (item) {
      if (!state.evidence[item.id]) {
        state.evidence[item.id] = { file: null, description: "", status: item.required ? "missing" : "na" };
      }
      var record = state.evidence[item.id];
      var card = makeElement("section", "evidence-item");
      var header = makeElement("div", "evidence-item-header");
      var titleWrap = makeElement("div");
      titleWrap.appendChild(makeElement("h3", "", item.title));
      titleWrap.appendChild(makeElement("p", "", item.description));
      header.appendChild(titleWrap);
      header.appendChild(makeElement("span", "status-pill", item.required ? "Required" : "If applicable"));
      card.appendChild(header);

      var row = makeElement("div", "file-row");
      if (item.allowFile) {
        var fileWrap = makeElement("div", "file-input-wrap");
        var input = makeElement("input");
        input.type = "file";
        input.accept = ".png,.jpg,.jpeg,.pdf,image/png,image/jpeg,application/pdf";
        input.setAttribute("aria-label", "Select " + item.title);
        fileWrap.appendChild(input);
        row.appendChild(fileWrap);
        input.addEventListener("change", function () {
          var file = input.files && input.files[0];
          if (!file) return;
          var error = window.CyberEvidence.Validation.validateFile(file);
          if (error) {
            input.value = "";
            window.CyberEvidence.App.showErrors([error]);
            return;
          }
          window.CyberEvidence.App.showErrors([]);
          // Keep the File object local for preview and inventory; it is not
          // uploaded or added to the optional fictional Formspree payload.
          record.file = file;
          record.status = "prepared";
          renderFileMeta(card, record, item, input);
        });
        card.appendChild(row);
        card.appendChild(makeElement("div", "file-meta"));
        renderFileMeta(card, record, item, input);
      } else {
        row.appendChild(makeElement("div"));
      }

      var descriptionWrap = makeElement("div", "field");
      descriptionWrap.appendChild(makeElement("label", "", "Evidence filename or description"));
      var description = makeElement("input");
      description.type = "text";
      description.maxLength = 240;
      description.placeholder = "Example: sample-profile-screenshot.png";
      description.value = record.description;
      description.addEventListener("input", function () {
        record.description = description.value;
        if (description.value.trim()) record.status = "prepared";
      });
      descriptionWrap.appendChild(description);
      row.appendChild(descriptionWrap);
      if (!item.allowFile) card.appendChild(row);

      container.appendChild(card);
    });
  }

  function renderFileMeta(card, record, item, input) {
    var existing = card.querySelector(".file-meta");
    if (!existing) return;
    existing.textContent = "";
    if (!record.file) {
      existing.appendChild(makeElement("span", "file-name", "No demonstration file selected"));
      return;
    }

    var preview = null;
    if (/^image\//.test(record.file.type) || /\.(png|jpe?g)$/i.test(record.file.name)) {
      preview = makeElement("img", "image-preview");
      preview.alt = "";
      // Object URLs let the browser preview a selected local image in place.
      preview.src = URL.createObjectURL(record.file);
    }
    if (preview) existing.appendChild(preview);
    existing.appendChild(makeElement("span", "file-name", record.file.name));
    var remove = makeElement("button", "btn btn-danger file-remove", "Remove");
    remove.type = "button";
    remove.addEventListener("click", function () {
      record.file = null;
      record.status = item.required ? "missing" : "na";
      input.value = "";
      renderFileMeta(card, record, item, input);
    });
    existing.appendChild(remove);
  }

  window.CyberEvidence.Evidence = {
    getItems: function (category) { return evidenceByCategory[category] || []; },
    render: render
  };
}());
