(function () {
  "use strict";
  window.CyberEvidence = window.CyberEvidence || {};

  window.CyberEvidence.Pdf = {
    print: function () {
      // The dedicated print stylesheet formats the summary for A4; printing
      // stays local and does not depend on Formspree or a PDF library.
      window.print();
    }
  };
}());
