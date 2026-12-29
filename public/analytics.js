(function () {
  if (window.__dhAnalyticsLoaded) return;
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") return;
  window.__dhAnalyticsLoaded = true;

  var id = "G-1QNQSLWFZT";
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;

  function load() {
    if (!script.isConnected) document.head.appendChild(script);
  }

  // Other project sites share this loader and start analytics immediately.
  if (!document.currentScript?.hasAttribute("data-idle")) return load();

  script.fetchPriority = "low";
  setTimeout(load, 1000);
  window.addEventListener("load", function () {
    if (window.requestIdleCallback) window.requestIdleCallback(load);
    else load();
  });
})();
