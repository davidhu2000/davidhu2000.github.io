(function () {
  if (window.__dhAnalyticsLoaded) return;
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") return;
  window.__dhAnalyticsLoaded = true;

  var id = "G-1QNQSLWFZT";
  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
})();
