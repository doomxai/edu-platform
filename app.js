/* تشغيل الإعدادات على الصفحة. مش محتاج تعدّل هنا. */
(function () {
  var c = window.SITE || {};
  var EMPTY = "هيتحدد قريبًا";

  function val(k) {
    return (c[k] || "").toString().trim();
  }

  // 1) الخانات اللي بتتملى من config.js
  var slots = document.querySelectorAll("[data-cfg]");
  for (var i = 0; i < slots.length; i++) {
    var el = slots[i];
    var key = el.getAttribute("data-cfg");
    var v = val(key);
    if (v) {
      el.textContent = v;
      el.classList.remove("is-empty");
    } else {
      el.textContent = el.getAttribute("data-empty") || EMPTY;
      el.classList.add("is-empty");
    }
  }

  // 2) اسم المشروع
  var names = document.querySelectorAll("[data-project]");
  for (var j = 0; j < names.length; j++) {
    names[j].textContent = val("project") || names[j].textContent;
  }

  // 3) كل زرار حجز بيودي على فورم الحجز
  var formUrl = val("formUrl");
  var links = document.querySelectorAll("[data-form]");
  for (var k = 0; k < links.length; k++) {
    if (!formUrl) continue;
    links[k].setAttribute("href", formUrl);
    links[k].setAttribute("target", "_blank");
    links[k].setAttribute("rel", "noopener");
  }

  // 4) الفورم المدمج في صفحة الحجز
  var embed = document.getElementById("booking-form");
  if (embed && val("formEmbed")) embed.src = val("formEmbed");

  // 5) تنبيه لو لينك الفورم لسه مش متظبط
  var missing = document.getElementById("form-missing");
  if (missing) missing.hidden = !!formUrl;

  // 6) السنة في الفوتر
  var y = document.getElementById("year");
  if (y) y.textContent = "٢٠٢٦";
  // 7) تبديل الثيم (فاتح / ليلي) — الاختيار بيتحفظ في المتصفح
  var root = document.documentElement;
  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }
  function paintThemeButtons() {
    var dark = isDark();
    var btns = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < btns.length; i++) {
      var label = dark ? "الوضع النهاري" : "الوضع الليلي";
      btns[i].setAttribute("aria-label", label);
      btns[i].setAttribute("title", label);
      btns[i].setAttribute("aria-pressed", dark ? "true" : "false");
      var txt = btns[i].querySelector(".theme-label");
      if (txt) txt.textContent = dark ? "نهاري" : "ليلي";
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#05070e" : "#f6f3ff");
  }
  function setTheme(mode) {
    if (mode === "dark") root.setAttribute("data-theme", "dark");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem("wadeh-theme", mode);
    } catch (e) {}
    paintThemeButtons();
  }
  var toggles = document.querySelectorAll("[data-theme-toggle]");
  for (var t = 0; t < toggles.length; t++) {
    toggles[t].addEventListener("click", function () {
      setTheme(isDark() ? "light" : "dark");
    });
  }
  paintThemeButtons();

})();
