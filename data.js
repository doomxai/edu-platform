/* =============================================================
   مكتبة الدروس — المرحلة ← الصف ← المادة ← الدرس.
   كل درس ليه معرّف فيديو يوتيوب (yt) من قناة واضح، والفيديو
   بيتعرض على الموقع بتضمين من يوتيوب (مفيش فيديو مستضاف هنا).
   لو الدرس لسه من غير فيديو، سيب yt فاضي وحط soon: true.
   ============================================================= */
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
                { id: "ba", letter: "ب", title: "حرف الباء", yt: "-5f7vUXqPyk" },
                { id: "ta", letter: "ت", title: "حرف التاء", yt: "9M89VE89q4Q" },
                { id: "haa-khaa", letter: "ح خ", title: "الحاء والخاء", yt: "a8uT1yqyXD4", note: "درس واحد للحرفين مع بعض." },
                { id: "kha", letter: "خ", title: "حرف الخاء", yt: "mXdbtOsP1t4" },
                { id: "dal", letter: "د", title: "حرف الدال", yt: "RiozIdMesMQ" },
                { id: "dhal", letter: "ذ", title: "حرف الذال", yt: "8PCswWKKtlc" },
                { id: "ra", letter: "ر", title: "حرف الراء", yt: "oC-b3c2VC94" },
                { id: "zay", letter: "ز", title: "حرف الزاي", yt: "HflHJ9M_nfM" },
                { id: "shin", letter: "ش", title: "حرف الشين", yt: "VBYUwArhav0" },
                { id: "taa", letter: "ط", title: "حرف الطاء", yt: "odO68mgCehU" },
                { id: "zaa", letter: "ظ", title: "حرف الظاء", yt: "ZqBxWc40gD4" },
                { id: "ain", letter: "ع", title: "حرف العين", yt: "VYGoum3vYN0" },
                { id: "qaf", letter: "ق", title: "حرف القاف", yt: "el0xEU8EDgU" },
                { id: "kaf", letter: "ك", title: "حرف الكاف", yt: "YlJnpiEf9bM" },
                { id: "lam", letter: "ل", title: "حرف اللام", yt: "XyfM_O13FLc" },
                {
                  id: "lam-shamsiya",
                  letter: "ال",
                  title: "اللام الشمسية والقمرية",
                  yt: "VHus2bUN824",
                  desc: "القمرية اللام بتتنطق، والشمسية اللام مش بتتنطق والحرف بعدها متشدد.",
                  points: [
                    "الفرق في سطر واحد: <strong>القمرية</strong> اللام بتتنطق، و<strong>الشمسية</strong> اللام مش بتتنطق والحرف بعدها متشدد.",
                    "٣ كلمات قمرية (القمر، الكتاب، العلم) و٣ كلمات شمسية (الشمس، النور، الرمان).",
                    "تمرين في الآخر: «الرمان شمسية ولا قمرية؟» مع سبب الإجابة، مش الإجابة وبس."
                  ],
                  worksheet: { href: "worksheet-lam.pdf", title: "ورقة تدريب اللام الشمسية والقمرية" }
                },
                { id: "mim", letter: "م", title: "حرف الميم", yt: "6w87JpcZt9U" },
                { id: "nun", letter: "ن", title: "حرف النون", yt: "9vXXNFtOQ8k" },
                { id: "ha", letter: "ه", title: "حرف الهاء", yt: "c0f904TydJ8" },
                { id: "waw", letter: "و", title: "حرف الواو", yt: "zEq3CBQIh3U" },
                { id: "ya", letter: "ي", title: "حرف الياء", yt: "q58ARX8SNRY" }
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
                  letter: "س",
                  title: "حل معادلة من الدرجة الأولى",
                  yt: "",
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
