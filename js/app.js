(function () {
  "use strict";

  var CyberEvidence = window.CyberEvidence;
  // This state lives only in memory so incident details and selected files are
  // not written to browser storage. The hash identifies the visible app view.
  var state = {
    category: null,
    incident: null,
    evidence: {},
    transactions: [],
    currentStep: 1
  };

  var homeView = document.getElementById("home");
  var complaintView = document.getElementById("complaint-view");
  var nextButton = document.getElementById("next-button");
  var backButton = document.getElementById("back-button");
  var reviewButton = document.getElementById("review-button");
  var errorBox = document.getElementById("workflow-errors");

  function showErrors(errors) {
    if (!errors || !errors.length) {
      errorBox.hidden = true;
      errorBox.textContent = "";
      return;
    }
    errorBox.hidden = false;
    errorBox.textContent = "";
    var list = document.createElement("ul");
    errors.forEach(function (error) {
      var item = document.createElement("li");
      item.textContent = error;
      list.appendChild(item);
    });
    errorBox.appendChild(list);
  }

  function route(routeName) {
    var showComplaint = routeName === "complaint";
    homeView.hidden = showComplaint;
    complaintView.hidden = !showComplaint;
    if (showComplaint) setStep(state.currentStep);
  }

  function setStep(step) {
    state.currentStep = step;
    document.querySelectorAll(".workflow-step").forEach(function (element) {
      element.hidden = Number(element.dataset.step) !== step;
    });
    document.querySelectorAll("[data-progress]").forEach(function (element) {
      var number = Number(element.dataset.progress);
      element.classList.toggle("active", number === step);
      element.classList.toggle("complete", number < step);
    });

    backButton.hidden = step === 1;
    nextButton.hidden = step === 3 || step === 6;
    reviewButton.hidden = step !== 3;
    nextButton.textContent = step === 4 ? "Preview Summary" : (step === 5 ? "Continue" : "Next");
    showErrors([]);

    // Build category-dependent content only when its workflow step is shown.
    if (step === 2) updateIncidentFields();
    if (step === 3) {
      CyberEvidence.Evidence.render(state);
      CyberEvidence.Transactions.render(state);
    }
    if (step === 4) CyberEvidence.Checklist.render(state);
    if (step === 5) CyberEvidence.Complaint.render(state);
    if (step === 6) CyberEvidence.Formspree.setup(state);
  }

  function updateIncidentFields() {
    document.getElementById("platform-field").hidden = state.category !== "social";
    document.getElementById("profile-field").hidden = state.category !== "social";
    document.getElementById("website-field").hidden = state.category !== "website";
  }

  function validateCategory() {
    var selected = document.querySelector('input[name="category"]:checked');
    if (!selected) return ["Select a complaint category."];
    // Category keys match the checklist definitions in evidence.js.
    state.category = selected.value;
    return [];
  }

  function handleNext() {
    if (state.currentStep === 1) {
      var categoryErrors = validateCategory();
      if (categoryErrors.length) {
        showErrors(categoryErrors);
        return;
      }
    }
    if (state.currentStep === 2) {
      var incidentErrors = CyberEvidence.Validation.validateIncident(state);
      if (incidentErrors.length) {
        showErrors(incidentErrors);
        return;
      }
    }
    if (state.currentStep === 3) {
      var transactionErrors = CyberEvidence.Validation.validateTransactions(state);
      if (transactionErrors.length) {
        showErrors(transactionErrors);
        return;
      }
    }
    if (state.currentStep < 6) setStep(state.currentStep + 1);
  }

  function handleReview() {
    var transactionErrors = CyberEvidence.Validation.validateTransactions(state);
    if (transactionErrors.length) {
      showErrors(transactionErrors);
      return;
    }
    setStep(4);
  }

  document.querySelectorAll('input[name="category"]').forEach(function (input) {
    input.addEventListener("change", function () {
      state.category = input.value;
      showErrors([]);
    });
  });

  nextButton.addEventListener("click", handleNext);
  reviewButton.addEventListener("click", handleReview);
  backButton.addEventListener("click", function () {
    if (state.currentStep > 1) setStep(state.currentStep - 1);
  });

  document.getElementById("add-transaction").addEventListener("click", function () {
    state.transactions.push({ date: "", bank: "", amount: "", currency: "", reference: "", description: "" });
    CyberEvidence.Transactions.render(state);
  });
  document.getElementById("print-summary").addEventListener("click", function () {
    CyberEvidence.Pdf.print();
  });

  CyberEvidence.App = { state: state, showErrors: showErrors, route: route };
  CyberEvidence.Navigation.setup();
}());
