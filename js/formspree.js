(function () {
  "use strict";
  window.CyberEvidence = window.CyberEvidence || {};

  var FORMSPREE_FORM_ID = "xzegokey";
  var FORMSPREE_ENDPOINT = "https://formspree.io/f/" + FORMSPREE_FORM_ID;
  var pending = false;

  function demoReference() {
    var stamp = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
    return "CEH-DEMO-" + stamp;
  }

  function categoryName(category) {
    if (category === "social") return "Fake Social Media Account";
    if (category === "financial") return "Financial Fraud";
    if (category === "website") return "Fake Website Fraud";
    return "Not selected";
  }

  function checklistStatus(state) {
    var items = window.CyberEvidence.Evidence.getItems(state.category);
    var prepared = 0;
    var missing = 0;
    items.forEach(function (item) {
      var record = state.evidence[item.id];
      if (record && record.status === "prepared") prepared++;
      if (record && record.status === "missing") missing++;
    });
    return prepared + " prepared; " + missing + " missing";
  }

  function buildDemoPayload(state) {
    var validCategories = ["social", "financial", "website"];
    var demoCategory = categoryName(state.category);
    var reference = demoReference();
    var timestamp = new Date().toISOString();
    var evidenceStatus = checklistStatus(state);

    if (!validCategories.includes(state.category)) {
      return { error: "Select a valid complaint category before demo submission." };
    }
    if (!demoCategory || !reference || !timestamp || !evidenceStatus) {
      return { error: "The fictional demonstration fields are incomplete." };
    }

    // Construct an allowlisted payload from fixed fictional values. Do not copy
    // complainant fields, URLs, transaction details, or selected files here.
    return {
      payload: {
        demoReference: reference,
        complaintCategory: demoCategory,
        fictionalComplainantName: "Fictional Demonstration Complainant",
        fictionalIncidentSummary: "Fictional academic demonstration only. No real incident details, suspicious URLs, evidence files, or sensitive information are included.",
        evidenceChecklistStatus: evidenceStatus,
        submissionTimestamp: timestamp,
        policeSubmissionNotice: "This is not a police complaint submission."
      }
    };
  }

  window.CyberEvidence.Formspree = {
    setup: function (state) {
      var button = document.getElementById("submit-demo");
      var status = document.getElementById("submission-status");
      pending = false;
      button.disabled = false;
      button.textContent = "Submit Demo Complaint";
      status.textContent = "";
      button.onclick = function () {
        if (pending) return;

        var result = buildDemoPayload(state);
        if (result.error) {
          status.className = "submission-status error";
          status.textContent = result.error;
          return;
        }

        pending = true;
        button.disabled = true;
        button.textContent = "Submitting...";
        button.setAttribute("aria-busy", "true");
        status.className = "submission-status";
        status.textContent = "Submitting fictional demo information...";

        // Formspree receives only the fictional payload above; the local
        // complaint summary and attached evidence are never sent.
        fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { "Accept": "application/json", "Content-Type": "application/json" },
          body: JSON.stringify(result.payload)
        }).then(function (response) {
          if (!response.ok) {
            throw new Error("Formspree returned HTTP " + response.status);
          }
          return response.json();
        }).then(function () {
          status.className = "submission-status success";
          status.textContent = "Demo submitted successfully. Formspree confirmed receipt. This is an academic demonstration, not a police report.";
        }).catch(function (error) {
          status.className = "submission-status error";
          status.textContent = "Demo submission failed. No success confirmation was received" +
            (error && error.message ? " (" + error.message + ")." : ".") +
            " Please try again or continue preparing the complaint locally.";
        }).finally(function () {
          pending = false;
          button.disabled = false;
          button.textContent = "Submit Demo Complaint";
          button.removeAttribute("aria-busy");
        });
      };
    }
  };
}());
