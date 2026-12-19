/* =============================================================
   مكتبة الدروس — التنقل: المرحلة ← الصف ← المادة ← الدرس.
   بيشتغل على صفحتين: lessons.html (المكتبة) و lesson.html (الدرس).
   الفيديوهات كلها بتضمين من يوتيوب، مفيش فيديو مستضاف على الموقع.
   ============================================================= */
(function () {
  var C = window.CURRICULUM || { stages: [], channel: {} };
  var YT_EMBED = "https://www.youtube.com/embed/";
  var YT_WATCH = "https://www.youtube.com/watch?v=";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function findStage(id) {
    for (var i = 0; i < C.stages.length; i++) if (C.stages[i].id === id) return C.stages[i];
    return null;
  }
  function findGrade(stage, id) {
    if (!stage) return null;
    for (var i = 0; i < stage.grades.length; i++) if (stage.grades[i].id === id) return stage.grades[i];
    return null;
  }
  function findSubject(grade, id) {
    if (!grade || !grade.subjects) return null;
    for (var i = 0; i < grade.subjects.length; i++) if (grade.subjects[i].id === id) return grade.subjects[i];
    return null;
  }
  function findLesson(subject, id) {
    if (!subject) return null;
    for (var i = 0; i < subject.lessons.length; i++) if (subject.lessons[i].id === id) return subject.lessons[i];
    return null;
  }

  function visibleLessons(subject) {
    return (subject.lessons || []).filter(function (l) { return !l.hidden; });
  }

  function liveLessons(subject) {
    var n = 0;
    visibleLessons(subject).forEach(function (l) { if (l.yt) n++; });
    return n;
  }
  function gradeLessonCount(grade) {
    var n = 0;
    (grade.subjects || []).forEach(function (s) { n += liveLessons(s); });
    return n;
  }

  /* ---------- ١) صفحة المكتبة (lessons.html) ---------- */

  function crumbsHtml(parts) {
    var html = '<a href="#lib">المكتبة</a>';
    parts.forEach(function (p) {
      html += '<span class="lib-sep" aria-hidden="true">‹</span>' +
        (p.href ? '<a href="' + p.href + '">' + esc(p.name) + "</a>" : '<span class="lib-here">' + esc(p.name) + "</span>");
    });
    return html;
  }

  function stageCards() {
    return C.stages.map(function (st) {
      var grades = st.grades.length;
      var lessons = 0;
      st.grades.forEach(function (g) { lessons += gradeLessonCount(g); });
      return '<a class="card lib-card" href="#lib/' + esc(st.id) + '">' +
        '<span class="chip chip--teal">' + grades + " صفوف</span>" +
        "<h3>" + esc(st.name) + "</h3>" +
        '<p class="muted">' + esc(st.desc) + "</p>" +
        '<span class="lib-meta">' + (lessons ? lessons + " درس متاح" : "الدروس لسه بتتنزل") + "</span>" +
        "</a>";
    }).join("");
  }

  function gradeCards(stage) {
    return stage.grades.map(function (g) {
      var n = gradeLessonCount(g);
      return '<a class="card lib-card" href="#lib/' + esc(stage.id) + "/" + esc(g.id) + '">' +
        '<span class="chip' + (n ? " chip--coral" : "") + '">' + (n ? n + " درس" : "قريبًا") + "</span>" +
        "<h3>" + esc(g.name) + "</h3>" +
        '<p class="muted">' + (n ? "اختار المادة وابدأ من أول درس." : "المواد بتتنزل هنا أول ما الفيديوهات تجهز.") + "</p>" +
        "</a>";
    }).join("");
  }

  function subjectCards(stage, grade) {
    if (!grade.subjects || !grade.subjects.length) {
      return '<p class="lib-empty">مفيش مواد منشورة للصف ده لسه. بننزل المرحلة اللي قبلها الأول.</p>';
    }
    return grade.subjects.map(function (s) {
      var n = liveLessons(s);
      var href = n ? "#lib/" + stage.id + "/" + grade.id + "/" + s.id : "";
      var tag = n ? '<span class="chip chip--coral">' + n + " درس</span>" : '<span class="chip">قريبًا</span>';
      var body = '<h3>' + esc(s.name) + "</h3><p class=\"muted\">" + esc(s.desc || "") + "</p>" + tag;
      return n
        ? '<a class="card lib-card" href="' + esc(href) + '">' + body + "</a>"
        : '<div class="card lib-card is-soon">' + body + "</div>";
    }).join("");
  }

  function lessonCards(stage, grade, subject) {
    var list = visibleLessons(subject);
    if (!list.length) {
      return '<p class="lib-empty">مفيش دروس منشورة في المادة دي لسه.</p>';
    }
    return list.map(function (l) {
      var inner =
        '<span class="lesson-letter" aria-hidden="true">' + esc(l.letter || "•") + "</span>" +
        "<h3>" + esc(l.title) + "</h3>" +
        (l.note ? '<p class="muted">' + esc(l.note) + "</p>" : "") +
        (l.yt
          ? '<span class="lib-meta">شوف الدرس</span>'
          : '<span class="lib-meta is-soon">الفيديو قريبًا</span>');
      return l.yt
        ? '<a class="card lib-card lesson-card" href="lesson.html?l=' + encodeURIComponent(l.id) + '">' + inner + "</a>"
        : '<div class="card lib-card lesson-card is-soon">' + inner + "</div>";
    }).join("");
  }

  function renderLibrary() {
    var crumbs = document.getElementById("lib-crumbs");
    var panel = document.getElementById("lib-panel");
    if (!crumbs || !panel) return;

    var raw = (location.hash || "").replace(/^#\/?/, "");
    var parts = raw.split("/").filter(Boolean);
    if (parts[0] !== "lib") parts = [];
    var stage = findStage(parts[1]);
    var grade = findGrade(stage, parts[2]);
    var subject = findSubject(grade, parts[3]);

    if (!stage) {
      crumbs.innerHTML = crumbsHtml([]);
      panel.className = "lib-panel grid grid--3";
      panel.innerHTML = stageCards();
      return;
    }
    if (!grade) {
      crumbs.innerHTML = crumbsHtml([{ name: stage.name }]);
      panel.className = "lib-panel grid grid--3";
      panel.innerHTML = gradeCards(stage);
      return;
    }
    if (!subject) {
      crumbs.innerHTML = crumbsHtml([
        { name: stage.name, href: "#lib/" + stage.id },
        { name: grade.name }
      ]);
      panel.className = "lib-panel grid grid--3";
      panel.innerHTML = subjectCards(stage, grade);
      return;
    }
    crumbs.innerHTML = crumbsHtml([
      { name: stage.name, href: "#lib/" + stage.id },
      { name: grade.name, href: "#lib/" + stage.id + "/" + grade.id },
      { name: subject.name }
    ]);
    panel.className = "lib-panel grid grid--3";
    panel.innerHTML = lessonCards(stage, grade, subject);
  }

  /* ---------- ٢) صفحة الدرس (lesson.html) ---------- */

  function locateLesson(id) {
    for (var i = 0; i < C.stages.length; i++) {
      var st = C.stages[i];
      for (var j = 0; j < st.grades.length; j++) {
        var g = st.grades[j];
        for (var k = 0; k < (g.subjects || []).length; k++) {
          var s = g.subjects[k];
          var l = findLesson(s, id);
          if (l && !l.hidden) return { stage: st, grade: g, subject: s, lesson: l };
        }
      }
    }
    return null;
  }

  function renderLesson() {
    var host = document.getElementById("lesson-body");
    if (!host) return;
    var id = (new URLSearchParams(location.search)).get("l") || "lam-shamsiya";
    var hit = locateLesson(id) || locateLesson("lam-shamsiya");
    if (!hit) return;

    var st = hit.stage, g = hit.grade, s = hit.subject, l = hit.lesson;

    document.title = l.title + " — " + s.name + " " + g.name + " — واضح";

    var crumbs = document.getElementById("lesson-crumbs");
    if (crumbs) {
      crumbs.innerHTML = '<a href="lessons.html#lib">المكتبة</a>' +
        '<span class="lib-sep" aria-hidden="true">‹</span><a href="lessons.html#lib/' + esc(st.id) + '">' + esc(st.name) + "</a>" +
        '<span class="lib-sep" aria-hidden="true">‹</span><a href="lessons.html#lib/' + esc(st.id) + "/" + esc(g.id) + '">' + esc(g.name) + "</a>" +
        '<span class="lib-sep" aria-hidden="true">‹</span><a href="lessons.html#lib/' + esc(st.id) + "/" + esc(g.id) + "/" + esc(s.id) + '">' + esc(s.name) + "</a>" +
        '<span class="lib-sep" aria-hidden="true">‹</span><span class="lib-here">' + esc(l.title) + "</span>";
    }

    var player;
    if (l.yt) {
      player = '<div class="phone"><div class="yt-frame">' +
        '<iframe src="' + YT_EMBED + esc(l.yt) + '?rel=0" title="' + esc(l.title) + '" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
        'allowfullscreen loading="lazy"></iframe></div></div>';
    } else {
      player = '<div class="phone"><div class="yt-frame yt-soon">' +
        '<strong>الفيديو هيتنشر على يوتيوب قريبًا</strong>' +
        '<span class="muted">الدرس لسه في التجهيز. تقدر تحمّل ورقة التدريب من هنا في الوقت ده.</span>' +
        "</div></div>";
    }

    var worksheet = l.worksheet
      ? '<div class="card card--yellow" style="margin-top:18px"><h3>ورقة التدريب</h3>' +
        "<p>" + esc(l.worksheet.title) + " — جاهزة للطباعة.</p>" +
        '<a class="btn btn--dark" href="' + esc(l.worksheet.href) + '" download>حمّل ورقة التدريب</a></div>'
      : "";

    var ytLink = l.yt
      ? '<a class="btn btn--ghost btn--sm" href="' + YT_WATCH + esc(l.yt) + '" target="_blank" rel="noopener">افتح الدرس على يوتيوب</a>'
      : "";

    var siblings = visibleLessons(s).filter(function (x) { return x.yt; }).map(function (x) {
      var cur = x.id === l.id ? " is-current" : "";
      return '<a class="chip lesson-chip' + cur + '" href="lesson.html?l=' + encodeURIComponent(x.id) + '">' +
        esc(x.letter ? x.letter + " · " : "") + esc(x.title) + "</a>";
    }).join("");

    var points = l.points || [
      "الشرح كامل في الفيديو: صوت الحرف <strong>" + esc(l.letter || "") + "</strong> وشكله في أول ووسط وآخر الكلمة.",
      "كلمات أمثلة على الحرف، وتمرين في الآخر."
    ];
    var pointsHtml = points.map(function (p) { return "<li>" + p + "</li>"; }).join("");

    host.innerHTML =
      '<div class="hero-card">' +
        '<div class="chips">' +
          '<span class="chip chip--teal">' + esc(g.name) + "</span>" +
          '<span class="chip">' + esc(s.name) + "</span>" +
          (l.yt
            ? '<span class="chip chip--coral">فيديو من قناة واضح</span>'
            : '<span class="chip chip--coral">الفيديو قريبًا</span>') +
        "</div>" +
        "<h1>" + esc(l.title) + "</h1>" +
        '<p class="lead">' + esc(l.desc || (s.desc || "")) + "</p>" +
      "</div>" +
      '<div class="lesson-grid" style="margin-top:22px">' +
        player +
        "<div>" +
          "<h2 style=\"margin-top:0\">إيه اللي في الدرس؟</h2>" +
          "<ul>" + pointsHtml +
            (l.yt ? "<li>الفيديو متضمّن من يوتيوب، فالمشاهدة بتتحسب على القناة.</li>" : "") +
          "</ul>" +
          worksheet +
          '<div class="btn-row" style="margin-top:18px">' + ytLink +
            '<a class="btn btn--ghost btn--sm" href="lessons.html#lib/' + esc(st.id) + "/" + esc(g.id) + "/" + esc(s.id) + '">كل دروس ' + esc(s.name) + "</a>" +
          "</div>" +
          (siblings ? '<div class="lesson-strip" style="margin-top:22px"><h3>باقي دروس المادة</h3><div class="chips">' + siblings + "</div></div>" : "") +
        "</div>" +
      "</div>";
  }

  function boot() {
    renderLibrary();
    renderLesson();
  }

  window.addEventListener("hashchange", renderLibrary);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
