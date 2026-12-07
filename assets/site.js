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
  var lang =
    saved ||
    ((navigator.language || "en").toLowerCase().indexOf("ar") === 0
      ? "ar"
      : "en");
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
