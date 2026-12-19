/* =============================================================
   مكتبة الدروس — المرحلة ← الصف ← المادة ← الدرس.
   الفيديو مش مستضاف على الموقع: كل درس بيتعرض بتضمين من يوتيوب.
   ============================================================= */

/* ===== المكان الوحيد اللي بيتغيّر لما لينكات الفيديوهات تتغير =====
   كل سطر: معرّف الدرس في المكتبة : معرّف الفيديو على يوتيوب (اللي بعد v=).
   لو درس اتعاد رفعه على يوتيوب، غيّر رقمه هنا وبس — مش محتاج تلمس حاجة تانية.
   درس لسه من غير فيديو: سيب معرّفه برة القايمة دي، وحط hidden: true في بياناته
   (أو soon: true لو عايزه يظهر «قريبًا»). */
window.YT_IDS = {
  "alef": "x_BW3XOsfgg",
  "ba": "-5f7vUXqPyk",
  "ta": "9M89VE89q4Q",
  "haa": "C5-2x-BU4E8",
  "jeem": "ZAyfTrQpJLo",
  "kha": "mXdbtOsP1t4",
  "dal": "RiozIdMesMQ",
  "ra": "ThvWpQ3_Vzk",
  "sin": "c4XZP0Ta6mQ",
  "lam": "mibDERZnZ4Y",
  "mim": "6w87JpcZt9U",
  "nun": "OGClwdRRIjI"
};

window.CURRICULUM = {
  channel: {
    id: "UChGB7nbVuyEMvrF6lQS8r2Q",
    handle: "@wadeh.academy",
    url: "https://www.youtube.com/@wadeh.academy"
  },

  stages: [
    {
      id: "primary",
      name: "ابتدائي",
      desc: "من التأسيس لحد سادسة ابتدائي: الحروف والقراءة والمد والتنوين، وبعدها القواعد والإملاء.",
      grades: [
        {
          id: "p1",
          name: "أولى ابتدائي",
          subjects: [
            {
              id: "arabic",
              name: "لغة عربية",
              desc: "دروس الحروف: صوت الحرف وشكله في أول ووسط وآخر الكلمة.",
              lessons: [
                { id: "alef", letter: "أ", title: "حرف الألف" },
                { id: "ba", letter: "ب", title: "حرف الباء" },
                { id: "ta", letter: "ت", title: "حرف التاء" },
                { id: "haa", letter: "ح", title: "حرف الحاء" },
                { id: "jeem", letter: "ج", title: "حرف الجيم" },
                { id: "kha", letter: "خ", title: "حرف الخاء" },
                { id: "dal", letter: "د", title: "حرف الدال" },
                { id: "dhal", letter: "ذ", title: "حرف الذال", hidden: true },
                { id: "ra", letter: "ر", title: "حرف الراء" },
                { id: "zay", letter: "ز", title: "حرف الزاي", hidden: true },
                { id: "sin", letter: "س", title: "حرف السين" },
                { id: "shin", letter: "ش", title: "حرف الشين", hidden: true },
                { id: "taa", letter: "ط", title: "حرف الطاء", hidden: true },
                { id: "zaa", letter: "ظ", title: "حرف الظاء", hidden: true },
                { id: "ain", letter: "ع", title: "حرف العين", hidden: true },
                { id: "qaf", letter: "ق", title: "حرف القاف", hidden: true },
                { id: "kaf", letter: "ك", title: "حرف الكاف", hidden: true },
                { id: "lam", letter: "ل", title: "حرف اللام" },
                {
                  id: "lam-shamsiya",
                  hidden: true,
                  letter: "ال",
                  title: "اللام الشمسية والقمرية",
                  desc: "القمرية اللام بتتنطق، والشمسية اللام مش بتتنطق والحرف بعدها متشدد.",
                  points: [
                    "الفرق في سطر واحد: <strong>القمرية</strong> اللام بتتنطق، و<strong>الشمسية</strong> اللام مش بتتنطق والحرف بعدها متشدد.",
                    "٣ كلمات قمرية (القمر، الكتاب، العلم) و٣ كلمات شمسية (الشمس، النور، الرمان).",
                    "تمرين في الآخر: «الرمان شمسية ولا قمرية؟» مع سبب الإجابة، مش الإجابة وبس."
                  ],
                  worksheet: { href: "worksheet-lam.pdf", title: "ورقة تدريب اللام الشمسية والقمرية" }
                },
                { id: "mim", letter: "م", title: "حرف الميم" },
                { id: "nun", letter: "ن", title: "حرف النون" },
                { id: "ha", letter: "ه", title: "حرف الهاء", hidden: true },
                { id: "waw", letter: "و", title: "حرف الواو", hidden: true },
                { id: "ya", letter: "ي", title: "حرف الياء", hidden: true },
                { id: "haa-khaa", letter: "ح خ", title: "الحاء والخاء", hidden: true, note: "درس واحد للحرفين مع بعض — اتشال بعد ما نزل درس لكل حرف لوحده." }
              ]
            },
            { id: "english", name: "لغة إنجليزية", desc: "الحروف والأصوات والكلمات الأولى.", lessons: [] },
            { id: "math", name: "رياضيات", desc: "الأعداد من ١ لـ ١٠٠، الجمع والطرح.", lessons: [] },
            { id: "science", name: "علوم", desc: "الحواس، الكائنات الحية، والبيئة.", lessons: [] },
            { id: "social", name: "دراسات اجتماعية", desc: "أنا وأسرتي والمدرسة والحي.", lessons: [] },
            { id: "religion", name: "تربية دينية", desc: "آداب وسلوك وقصص الأنبياء بشكل مبسط.", lessons: [] }
          ]
        },
        { id: "p2", name: "ثانية ابتدائي", subjects: [] },
        { id: "p3", name: "ثالثة ابتدائي", subjects: [] },
        { id: "p4", name: "رابعة ابتدائي", subjects: [] },
        { id: "p5", name: "خامسة ابتدائي", subjects: [] },
        { id: "p6", name: "سادسة ابتدائي", subjects: [] }
      ]
    },
    {
      id: "prep",
      name: "إعدادي",
      desc: "أولى لتالتة إعدادي: قواعد النحو، الجبر والهندسة، والعلوم.",
      grades: [
        {
          id: "m1",
          name: "أولى إعدادي",
          subjects: [
            {
              id: "math",
              name: "رياضيات",
              desc: "الجبر والهندسة.",
              lessons: [
                {
                  id: "equation",
                  hidden: true,
                  letter: "س",
                  title: "حل معادلة من الدرجة الأولى",
                  soon: true,
                  desc: "المعادلة زي الميزان، اللي تعمله في ناحية اعمله في التانية.",
                  points: [
                    "الفكرة في سطر: المعادلة زي الميزان، واللي تعمله في ناحية اعمله في التانية.",
                    "مثال محلول خطوة بخطوة، وبعدها التحقق من الحل عشان الطالب يتعلم يراجع نفسه.",
                    "تمرين في الآخر، والإجابة في ورقة التدريب مش في الفيديو."
                  ],
                  worksheet: { href: "worksheet-equation.pdf", title: "ورقة تدريب حل المعادلة" }
                }
              ]
            },
            { id: "arabic", name: "لغة عربية", desc: "نحو وقواعد وإملاء.", lessons: [] },
            { id: "english", name: "لغة إنجليزية", desc: "قواعد وكلمات وقراءة.", lessons: [] },
            { id: "science", name: "علوم", desc: "أحياء وفيزياء وكيمياء مبسطة.", lessons: [] },
            { id: "social", name: "دراسات اجتماعية", desc: "جغرافيا وتاريخ.", lessons: [] }
          ]
        },
        { id: "m2", name: "ثانية إعدادي", subjects: [] },
        { id: "m3", name: "ثالثة إعدادي", subjects: [] }
      ]
    },
    {
      id: "secondary",
      name: "ثانوي",
      desc: "أولى لتالتة ثانوي: مواد الثانوية العامة بفروعها.",
      grades: [
        { id: "s1", name: "أولى ثانوي", subjects: [] },
        { id: "s2", name: "ثانية ثانوي", subjects: [] },
        { id: "s3", name: "ثالثة ثانوي", subjects: [] }
      ]
    }
  ]
};

/* ===== ربط المعرّفات بالدروس ===== */
(function () {
  var IDS = window.YT_IDS || {};
  (window.CURRICULUM.stages || []).forEach(function (st) {
    (st.grades || []).forEach(function (g) {
      (g.subjects || []).forEach(function (s) {
        (s.lessons || []).forEach(function (l) {
          l.yt = l.yt || IDS[l.id] || "";
        });
      });
    });
  });
})();
