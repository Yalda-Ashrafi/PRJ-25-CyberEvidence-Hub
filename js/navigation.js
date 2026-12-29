(function () {
  "use strict";
  window.CyberEvidence = window.CyberEvidence || {};

  window.CyberEvidence.Navigation = {
    setup: function () {
      var toggle = document.querySelector(".nav-toggle");
      var nav = document.getElementById("primary-nav");

      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });

      function closeMobileNav() {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }

      function applyLocation() {
        var hash = window.location.hash || "#home";
        var route = hash === "#complaint" ? "complaint" : "home";
        // Routing from the URL keeps refresh and browser Back/Forward in sync
        // with the single-page view without discarding in-memory form state.
        window.CyberEvidence.App.route(route);

        document.querySelectorAll(".nav-link").forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === hash);
        });

        closeMobileNav();
        window.requestAnimationFrame(function () {
          var target = hash === "#complaint" ? null : document.getElementById(hash.slice(1));
          if (target) target.scrollIntoView({ block: "start" });
          else if (hash === "#home" || !window.location.hash) window.scrollTo(0, 0);
        });
      }

      document.querySelectorAll(".nav-link[href]").forEach(function (link) {
        link.addEventListener("click", function () {
          closeMobileNav();
        });
      });

      document.querySelectorAll("[data-start]").forEach(function (button) {
        button.addEventListener("click", function () {
          window.CyberEvidence.Navigation.navigate("complaint");
        });
      });

      window.addEventListener("hashchange", applyLocation);
      window.addEventListener("popstate", applyLocation);

      // Start Complaint buttons share the same hash navigation as nav links.
      window.CyberEvidence.Navigation.applyLocation = applyLocation;
      window.CyberEvidence.Navigation.navigate = function (route) {
        var hash = route === "complaint" ? "#complaint" : "#home";
        if (window.location.hash === hash) {
          applyLocation();
          return;
        }
        window.location.hash = hash;
      };

      applyLocation();
    }
  };
}());
