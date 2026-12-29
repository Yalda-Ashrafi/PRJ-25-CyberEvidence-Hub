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
    var panel = document.getElementById("transactions-panel");
    panel.hidden = state.category !== "financial";
    // Start financial complaints with one editable row; users can add or
    // remove additional rows without persisting transaction data elsewhere.
    if (state.category === "financial" && state.transactions.length === 0) {
      state.transactions.push({ date: "", bank: "", amount: "", currency: "", reference: "", description: "" });
    }
    var tbody = document.getElementById("transaction-tbody");
    tbody.textContent = "";

    state.transactions.forEach(function (transaction, index) {
      var row = makeElement("tr", "transaction-row");
      ["date", "bank", "amount", "currency", "reference", "description"].forEach(function (field) {
        var td = makeElement("td");
        var input = makeElement("input");
        input.type = field === "date" ? "date" : (field === "amount" ? "number" : "text");
        input.min = field === "amount" ? "0" : null;
        input.step = field === "amount" ? "0.01" : null;
        input.value = transaction[field];
        input.setAttribute("aria-label", field + " for transaction " + (index + 1));
        input.addEventListener("input", function () { transaction[field] = input.value; });
        td.appendChild(input);
        row.appendChild(td);
      });
      var removeTd = makeElement("td");
      var remove = makeElement("button", "btn btn-danger", "Remove");
      remove.type = "button";
      remove.addEventListener("click", function () {
        state.transactions.splice(index, 1);
        render(state);
      });
      removeTd.appendChild(remove);
      row.appendChild(removeTd);
      tbody.appendChild(row);
    });
  }

  window.CyberEvidence.Transactions = {
    render: render
  };
}());
