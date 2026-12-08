/* Immersive Digital Co
   Cookie consent banner + gated Google Analytics for the standalone pages
   (work-with-me, prep). The main site (index.html, 404.html) carries its own
   inline copy of this logic. Both share the same localStorage key, so a visitor
   only chooses once across the whole domain.
   Nothing loads until the visitor clicks Accept. */
(function () {
  var KEY = "idc-consent";
  var GA_ID = "G-X23GQYWES2";

  function loadGA() {
    if (window.__idcGaLoaded) return;
    window.__idcGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);
    var g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.getElementsByTagName("head")[0].appendChild(g);
  }

  // Lead signals: email and phone link clicks. Only fires after consent.
  document.addEventListener("click", function (e) {
    if (typeof window.gtag !== "function") return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (href.indexOf("mailto:") === 0) window.gtag("event", "contact_email_click");
    else if (href.indexOf("tel:") === 0) window.gtag("event", "contact_phone_click");
  });

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === "accepted") { loadGA(); return; }
  if (choice === "declined") return;

  function showBanner() {
    var css =
      "#idc-consent{position:fixed;left:24px;right:24px;bottom:24px;z-index:9999;max-width:560px;margin:0 auto;" +
      "background:#0A0A0A;color:#FFFFFF;border:1px solid #3D3D3D;border-radius:12px;padding:20px 24px;" +
      "font-family:\"Poppins\",\"Inter\",system-ui,-apple-system,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,0.6)}" +
      "#idc-consent h4{margin:0 0 8px;font-size:13px;font-weight:600;letter-spacing:0.20em;text-transform:uppercase;color:#C6F84E}" +
      "#idc-consent p{margin:0 0 16px;font-size:13px;line-height:1.5;color:#888888}" +
      "#idc-consent a{color:#C6F84E}" +
      "#idc-consent .idc-actions{display:flex;gap:12px;flex-wrap:wrap}" +
      "#idc-consent button{font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;border-radius:6px;" +
      "padding:10px 22px;border:1px solid #3D3D3D;transition:background .15s,color .15s}" +
      "#idc-consent .idc-accept{background:#C6F84E;color:#0A0A0A;border-color:#C6F84E}" +
      "#idc-consent .idc-accept:hover{background:#A8DA32;border-color:#A8DA32}" +
      "#idc-consent .idc-decline{background:transparent;color:#FFFFFF}" +
      "#idc-consent .idc-decline:hover{background:#1A1A1A}";
    var style = document.createElement("style");
    style.appendChild(document.createTextNode(css));
    document.getElementsByTagName("head")[0].appendChild(style);

    var banner = document.createElement("div");
    banner.id = "idc-consent";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-live", "polite");
    banner.setAttribute("aria-label", "Cookie consent");
    banner.innerHTML =
      "<h4>Cookies</h4>" +
      "<p>We use analytics cookies to understand how visitors use this site. Nothing loads until you choose. " +
      "See our <a href=\"/privacy\">Privacy Policy</a> and <a href=\"/cookies\">Cookie Policy</a>.</p>" +
      "<div class=\"idc-actions\">" +
      "<button class=\"idc-accept\" type=\"button\">Accept</button>" +
      "<button class=\"idc-decline\" type=\"button\">Decline</button>" +
      "</div>";
    document.body.appendChild(banner);

    function close() { if (banner.parentNode) banner.parentNode.removeChild(banner); }
    banner.querySelector(".idc-accept").addEventListener("click", function () {
      try { localStorage.setItem(KEY, "accepted"); } catch (e) {}
      close(); loadGA();
    });
    banner.querySelector(".idc-decline").addEventListener("click", function () {
      try { localStorage.setItem(KEY, "declined"); } catch (e) {}
      close();
    });
  }

  if (document.body) showBanner();
  else document.addEventListener("DOMContentLoaded", showBanner);
})();
