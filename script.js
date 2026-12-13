// Tiếng Việt nằm sẵn trong HTML. Đây là bản tiếng Anh theo từng key data-i18n.
const EN = {
  "nav.about": "About",
  "nav.fit": "Job Fit",
  "nav.exp": "Experience",
  "nav.skills": "Skills",
  "nav.edu": "Education",
  "nav.contact": "Contact",

  "hero.eyebrow": "Applying for · Sales Representative, ADIDAS · Hội An",
  "hero.lead1":
    "Experienced in advising customers on fashion from international brands.",
  "hero.lead2": "FPT University graduate in Information Technology, IELTS 7.0.",
  "hero.lead3":
    "Eager to learn and quick to pick things up. Looking to work in a professional environment.",
  "hero.cta1": "Contact on Zalo",
  "hero.cta2": "Why I'm a fit",

  "stat.1": "year+ advising fashion customers online",
  "stat.2": "months in the service industry (F&B) at 3 venues",
  "stat.3": "IELTS",
  "stat.4": "authentic brands advised",

  "about.title": "About me",
  "about.p1":
    "Alongside my Information Technology background, I have spent a good amount of time working in the service industry. My roles include online fashion sales advisor and F&B store staff. As a result, I have built solid experience in communicating, handling situations and supporting customers to achieve the best results at work.",
  "about.p2":
    "I am also proficient in management tools such as Word, Excel and PowerPoint. In addition, I can streamline workflows by applying AI in depth, for example tracking figures, preparing reports and quickly handling repetitive operational tasks.",
  "about.p3":
    "My other interests include photography, video shooting and editing, and sports (basketball, gym).",

  "fit.title": "Fit for the role",
  "fit.sub": "Matched against the job description requirements",
  "fit.1.tag": "Advising on apparel, footwear & accessories",
  "fit.1.d":
    "Hands-on experience advising customers on apparel, shoes and fashion accessories from international brands.",
  "fit.2.tag": "Customer care before, during and after purchase",
  "fit.2.d":
    "Answering questions and supporting customers while they choose, then carefully packing and shipping so orders arrive correct and complete.",
  "fit.3.tag": "Strong communication, proactive",
  "fit.3.d":
    "Worked at 3 F&B venues with constant daily contact with guests, so I am used to greeting, listening and recommending proactively. Confident serving international guests.",
  "fit.4.tag": "Rotating morning/afternoon shifts",
  "fit.4.d":
    "Used to rotating shifts and peak hours in F&B, ready to adapt flexibly.",
  "fit.5.tag": "Store operations",
  "fit.5.d":
    "Familiar with daily operations such as checking and packing goods, tracking orders and keeping the work area tidy. Proficient in Word and Excel for tracking figures.",

  "exp.title": "Work experience",
  "exp.retail": "Fashion sales & advisory",
  "exp.fnb": "F&B service (barista/server)",
  "kat.time": "2022 – 2024 · 1+ year",
  "kat.role": "Fashion fanpage admin",
  "kat.b1":
    "Managed a fashion fanpage, replying to and advising customers on tops, bottoms, shoes and accessories.",
  "kat.b2":
    "Answered questions and supported customers throughout the buying process.",
  "kat.b3": "Packed and shipped orders to customers.",
  "ush.time": "2023 – 2024 · 3 months",
  "ush.role": "Online sales associate",
  "ush.b1":
    "Advised on a wide range of fashion products, including authentic brands: Adidas, Nike, Puma, New Balance...",
  "ush.b2":
    "Supported customers and answered questions about products and orders.",
  "ush.b3": "Packed and shipped orders.",
  view: "View page ↗",
  view2: "View venue ↗",
  "fnb.role": "Barista/server",
  "nago.time": "2026 · 7 months",
  "dd.time": "2025 · 3 months",
  "reden.time": "2024 · 4 months",
  "fnb.b1":
    "Served guests and prepared drinks, keeping quality consistent when busy.",
  "fnb.b2": "Worked rotating shifts and coordinated smoothly with teammates.",
  "fnb.b3":
    "Communicated face to face and handled guest requests quickly and politely.",

  "skills.title": "Skills",
  "skills.sales": "Sales & customer service",
  "skills.tech": "Tech & operations",
  "skills.lang": "Languages",
  s1: "Needs-based product advice",
  s2: "After-sales customer care",
  s3: "Handling questions & situations",
  s4: "Packing & shipping orders",
  s5: "Rotating shifts & peak hours",
  s6: "Teamwork",
  t1: "Word, Excel, PowerPoint",
  t2: "Applying AI to operations & management",
  t4: "Quickly learning sales tools & software",
  t5: "Tracking figures & reporting",
  l2: "English: IELTS 7.0",
  l3: "Japanese: currently learning N5",

  "edu.title": "Education & certificates",
  "edu.fpt.t": "FPT University",
  "edu.fpt.d": "Major in Information Technology · Graduated 2026",
  "edu.ielts.t": "IELTS 7.0",
  "edu.jp.t": "Japanese",
  "edu.jp.d": "Currently learning N5",

  "contact.title": "Get in touch for more details",
  "contact.sub":
    "I am available for an interview and happy to discuss the role in more detail.",
  "c.phone": "Phone",
  "c.area": "Location",
};

const TITLE = {
  vi: "Hayden Phan's Portfolio",
  en: "Hayden Phan's Portfolio",
};

const els = [...document.querySelectorAll("[data-i18n]")];
els.forEach((el) => {
  el.dataset.vi = el.textContent.trim();
});

function setLang(l) {
  document.documentElement.lang = l;
  document.title = TITLE[l];
  els.forEach((el) => {
    el.textContent =
      l === "en" && EN[el.dataset.i18n] ? EN[el.dataset.i18n] : el.dataset.vi;
  });
  document
    .querySelectorAll("[data-lang]")
    .forEach((s) => s.classList.toggle("on", s.dataset.lang === l));
  try {
    localStorage.setItem("lang", l);
  } catch (e) {}
}

let current = "vi";
try {
  current = localStorage.getItem("lang") || "vi";
} catch (e) {}
setLang(current);

document.getElementById("langBtn").addEventListener("click", () => {
  current = current === "vi" ? "en" : "vi";
  setLang(current);
});

// Menu mobile
const nav = document.getElementById("nav");
document
  .getElementById("menuBtn")
  .addEventListener("click", () => nav.classList.toggle("open"));
nav
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => nav.classList.remove("open")),
  );

// Hiệu ứng xuất hiện khi cuộn
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
