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
    if (key === "whatsapp" && v) v = "+" + v.replace(/[^0-9]/g, "");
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

  // 3) واتساب
  var num = val("whatsapp").replace(/[^0-9]/g, "");
  var msg = val("whatsappMsg");
  var waHref = num
    ? "https://wa.me/" + num + (msg ? "?text=" + encodeURIComponent(msg) : "")
    : "booking.html#contact";

  var links = document.querySelectorAll("[data-wa]");
  for (var k = 0; k < links.length; k++) {
    links[k].setAttribute("href", waHref);
    if (num) {
      links[k].setAttribute("target", "_blank");
      links[k].setAttribute("rel", "noopener");
    } else {
      links[k].removeAttribute("target");
    }
  }

  // 4) زر واتساب العائم: بيظهر بس لما يكون فيه رقم
  var floatWa = document.getElementById("float-wa");
  var floatBook = document.getElementById("float-book");
  if (floatWa && floatBook) {
    if (num) {
      floatWa.hidden = false;
      floatBook.hidden = true;
    } else {
      floatWa.hidden = true;
      floatBook.hidden = false;
    }
  }

  // 5) تنبيه صفحة الحجز لما الرقم لسه مش موجود
  var missing = document.getElementById("contact-missing");
  if (missing) missing.hidden = !!num;

  // زر «احجز على واتساب» بيظهر بس لما يكون فيه رقم
  var waCta = document.querySelectorAll(".js-wa-only");
  for (var m = 0; m < waCta.length; m++) waCta[m].hidden = !num;

  // 6) السنة في الفوتر
  var y = document.getElementById("year");
  if (y) y.textContent = "٢٠٢٦";
})();
