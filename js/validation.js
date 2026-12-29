(function () {
  "use strict";
  window.CyberEvidence = window.CyberEvidence || {};

  function setFieldError(name, message) {
    var input = document.querySelector('[name="' + name + '"]');
    var error = document.querySelector('[data-error-for="' + name + '"]');
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (error) error.textContent = message || "";
  }

  function isValidUrl(value) {
    if (!value) return false;
    try {
      var url = new URL(value);
      // Only accept web addresses; validation never visits the submitted URL.
      return url.protocol === "http:" || url.protocol === "https:";
    } catch (error) {
      return false;
    }
  }

  function validateIncident(state) {
    var errors = [];
    var form = document.getElementById("incident-form");
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var contact = String(data.get("contact") || "").trim();
    var date = String(data.get("date") || "").trim();
    var description = String(data.get("description") || "").trim();
    var platform = String(data.get("platform") || "").trim();
    var profileUrl = String(data.get("profileUrl") || "").trim();
    var websiteUrl = String(data.get("websiteUrl") || "").trim();

    // Read values once, then apply field-level feedback and collect errors for
    // the workflow alert so users can correct all required fields together.
    setFieldError("name", name ? "" : "Enter a complainant name.");
    setFieldError("contact", contact ? "" : "Enter a safe demonstration contact detail.");
    setFieldError("date", date ? "" : "Select the incident date.");
    setFieldError("description", description ? "" : "Describe the incident.");

    if (!name) errors.push("Complainant name is required.");
    if (!contact) errors.push("Contact detail is required.");
    if (!date) errors.push("Incident date is required.");
    if (!description) errors.push("Incident description is required.");

    if (state.category === "social") {
      setFieldError("platform", platform ? "" : "Enter the social media platform name.");
      setFieldError("profileUrl", !profileUrl ? "Enter the suspicious profile URL." : (!isValidUrl(profileUrl) ? "Enter a valid http:// or https:// URL." : ""));
      if (!platform) errors.push("Platform name is required.");
      if (!profileUrl) errors.push("Suspicious profile URL is required.");
      else if (!isValidUrl(profileUrl)) errors.push("Suspicious profile URL is invalid.");
    } else {
      setFieldError("platform", "");
      setFieldError("profileUrl", "");
    }

    if (state.category === "website") {
      setFieldError("websiteUrl", !websiteUrl ? "Enter the suspicious website URL." : (!isValidUrl(websiteUrl) ? "Enter a valid http:// or https:// URL." : ""));
      if (!websiteUrl) errors.push("Suspicious website URL is required.");
      else if (!isValidUrl(websiteUrl)) errors.push("Suspicious website URL is invalid.");
    } else {
      setFieldError("websiteUrl", "");
    }

    state.incident = {
      name: name,
      contact: contact,
      date: date,
      description: description,
      timeline: String(data.get("timeline") || "").trim(),
      platform: platform,
      profileUrl: profileUrl,
      websiteUrl: websiteUrl
    };
    return errors;
  }

  function validateFile(file) {
    var allowed = ["image/png", "image/jpeg", "application/pdf"];
    // Some browsers provide an empty MIME type, so the extension is checked too.
    var extensionAllowed = /\.(png|jpe?g|pdf)$/i.test(file.name);
    if (!allowed.includes(file.type) && !extensionAllowed) return "Unsupported file type. Select a PNG, JPG/JPEG, or PDF file.";
    if (file.size > 10 * 1024 * 1024) return "File is too large. Select a file smaller than 10 MB.";
    return "";
  }

  function validateTransactions(state) {
    var errors = [];
    state.transactions.forEach(function (transaction, index) {
      var amount = Number(transaction.amount);
      if (transaction.amount !== "" && (!Number.isFinite(amount) || amount < 0)) {
        errors.push("Transaction " + (index + 1) + " has an invalid amount.");
      }
    });
    return errors;
  }

  window.CyberEvidence.Validation = {
    isValidUrl: isValidUrl,
    validateIncident: validateIncident,
    validateFile: validateFile,
    validateTransactions: validateTransactions
  };
}());
