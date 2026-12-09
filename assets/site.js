(function () {
  var KEY = "site-lang";
  var root = document.documentElement;

  function set(lang) {
    root.setAttribute("data-lang", lang);
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
    var btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = lang === "ar" ? "English" : "العربية";
  }

  var saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}

  // ?lang=ar or ?lang=en (the app's links use it) wins over everything.
  var q = null;
  try {
    q = new URLSearchParams(location.search).get("lang");
  } catch (e) {}

  var browser =
    (navigator.language || "en").toLowerCase().indexOf("ar") === 0
      ? "ar"
      : "en";
  var lang = q === "ar" || q === "en" ? q : saved || browser;
  root.setAttribute("data-lang", lang);

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("lang-toggle");
    if (btn)
      btn.addEventListener("click", function () {
        set(root.getAttribute("data-lang") === "ar" ? "en" : "ar");
      });
    set(root.getAttribute("data-lang"));
  });
})();
