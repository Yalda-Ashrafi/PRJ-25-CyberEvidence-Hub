(function () {
  "use strict";
  window.CyberEvidence = window.CyberEvidence || {};

  function makeElement(tag, className, text) {
    var element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function render(state) {
    var items = window.CyberEvidence.Evidence.getItems(state.category);
    var container = document.getElementById("evidence-checklist");
    container.textContent = "";

    items.forEach(function (item) {
      var record = state.evidence[item.id];
      if (!record) {
        record = { file: null, description: "", status: item.required ? "missing" : "na" };
        state.evidence[item.id] = record;
      }
      if (record.file) record.status = "prepared";
      if (!record.file && record.description.trim() && item.allowFile === false) record.status = "prepared";

      var row = makeElement("div", "checklist-row");
      var title = makeElement("div");
      title.appendChild(makeElement("strong", "", item.title));
      title.appendChild(makeElement("small", "", item.description));
      row.appendChild(title);

      var buttons = makeElement("div", "status-buttons");
      [
        { value: "prepared", label: "Prepared", className: "prepared" },
        { value: "missing", label: "Missing", className: "missing" },
        { value: "na", label: "Not applicable", className: "na" }
      ].forEach(function (option) {
        var button = makeElement("button", option.className + (record.status === option.value ? " active" : ""), option.label);
        button.type = "button";
        button.setAttribute("aria-pressed", String(record.status === option.value));
        button.addEventListener("click", function () {
          record.status = option.value;
          // Re-render so the selected status, progress, and missing-item notice
          // always reflect the same evidence state.
          render(state);
        });
        buttons.appendChild(button);
      });
      row.appendChild(buttons);
      container.appendChild(row);
    });
    renderProgress(state);
  }

  function renderProgress(state) {
    var items = window.CyberEvidence.Evidence.getItems(state.category);
    var prepared = 0;
    items.forEach(function (item) {
      var record = state.evidence[item.id];
      if (record && record.status === "prepared") prepared++;
    });
    // Completion is Prepared divided by all category items; Not applicable does
    // not count as prepared, and the label below defines what the percentage means.
    var percentage = items.length ? Math.round((prepared / items.length) * 100) : 0;
    var progress = document.getElementById("checklist-progress");
    progress.textContent = "";
    var label = makeElement("div", "progress-label");
    label.appendChild(makeElement("span", "", "Evidence Prepared: " + prepared + " of " + items.length + " items"));
    label.appendChild(makeElement("span", "", "Completion: " + percentage + "%"));
    progress.appendChild(label);
    var track = makeElement("div", "progress-track");
    var fill = makeElement("span");
    fill.style.width = percentage + "%";
    track.appendChild(fill);
    progress.appendChild(track);
    progress.appendChild(makeElement("div", "progress-caption", "This percentage represents checklist completion only, not authenticity or legal admissibility."));

    var missing = items.filter(function (item) {
      var record = state.evidence[item.id];
      return record && record.status === "missing";
    });
    if (missing.length) {
      var warning = makeElement("div", "missing-warning", "Missing evidence warning: " + missing.map(function (item) { return item.title; }).join(", ") + ". Prepare or mark as not applicable before final review.");
      progress.appendChild(warning);
    }
  }

  window.CyberEvidence.Checklist = {
    render: render,
    renderProgress: renderProgress
  };
}());
