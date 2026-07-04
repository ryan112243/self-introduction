const translations = {
  zh: {
    "nav.about": "關於",
    "nav.interests": "興趣",
    "nav.connect": "連結",
    "hero.eyebrow": "15 歲高中生 / 程式與數學探索中",
    "hero.title": "嗨，我是 Ryan。",
    "hero.copy":
      "我喜歡把問題拆開、寫成程式，再用數學把想法變清楚。這裡是我的自我介紹、學習方向和社群連結。",
    "quick.role": "身份",
    "quick.roleValue": "高中生",
    "quick.age": "年齡",
    "quick.ageValue": "15 歲",
    "quick.focus": "目前關注",
    "quick.focusValue": "程式 / 數學",
    "about.eyebrow": "About me",
    "about.title": "關於我",
    "about.body":
      "我是 Ryan，目前 15 歲，是一名高中生。平常喜歡寫程式、研究數學，也喜歡用自己的方式理解抽象問題。對我來說，程式像是把想法變成可以運作的東西，數學則像是讓思考更精準的工具。",
    "about.body2":
      "這個網站會用來整理我的個人介紹、學習紀錄和未來作品。之後如果有專案、競賽或筆記，也可以慢慢放上來。",
    "interests.eyebrow": "Interests",
    "interests.title": "我正在探索的事",
    "interests.codeTitle": "寫程式",
    "interests.codeBody": "練習把想法做成網站、工具或小作品，享受從錯誤訊息一路修到成功的過程。",
    "interests.mathTitle": "數學",
    "interests.mathBody": "喜歡推理、公式、結構和解題，也想把數學能力用在程式與演算法上。",
    "interests.nextTitle": "下一步",
    "interests.nextBody": "持續累積 GitHub 作品、學習更多技術，讓每個專案都比上一個更完整。",
    "connect.eyebrow": "Connect",
    "connect.title": "找到我",
    "connect.wallet": "錢包地址",
    "footer.text": "Built with HTML, CSS and JavaScript.",
    "footer.back": "回到上方",
    copiedDiscord: "已複製 Discord：@ryan_28032",
    copiedWallet: "已複製錢包地址"
  },
  en: {
    "nav.about": "About",
    "nav.interests": "Interests",
    "nav.connect": "Links",
    "hero.eyebrow": "15-year-old high school student / Programming and math",
    "hero.title": "Hi, I am Ryan.",
    "hero.copy":
      "I like breaking problems down, turning ideas into code, and using mathematics to make my thinking clearer. This is my personal intro, learning direction, and social links.",
    "quick.role": "Role",
    "quick.roleValue": "High school student",
    "quick.age": "Age",
    "quick.ageValue": "15",
    "quick.focus": "Focus",
    "quick.focusValue": "Programming / Math",
    "about.eyebrow": "About me",
    "about.title": "About Me",
    "about.body":
      "I am Ryan, a 15-year-old high school student. I enjoy programming, studying mathematics, and finding my own way to understand abstract problems. To me, code turns ideas into working things, while math makes thinking more precise.",
    "about.body2":
      "This site is a place for my introduction, learning notes, and future projects. As I build more work, competitions, or notes, I can keep adding them here.",
    "interests.eyebrow": "Interests",
    "interests.title": "What I Am Exploring",
    "interests.codeTitle": "Programming",
    "interests.codeBody":
      "I practice building websites, tools, and small projects, and I enjoy the process of debugging from error messages to working results.",
    "interests.mathTitle": "Mathematics",
    "interests.mathBody":
      "I like reasoning, formulas, structure, and problem solving, and I want to use math in programming and algorithms.",
    "interests.nextTitle": "Next Step",
    "interests.nextBody":
      "I am continuing to grow my GitHub projects, learn more technologies, and make every project more complete than the last.",
    "connect.eyebrow": "Connect",
    "connect.title": "Find Me",
    "connect.wallet": "Wallet",
    "footer.text": "Built with HTML, CSS and JavaScript.",
    "footer.back": "Back to top",
    copiedDiscord: "Discord copied: @ryan_28032",
    copiedWallet: "Wallet address copied"
  }
};

const languageToggle = document.querySelector("#languageToggle");
const copyDiscord = document.querySelector("#copyDiscord");
const copyWallet = document.querySelector("#copyWallet");
const copyStatus = document.querySelector("#copyStatus");
let currentLanguage = localStorage.getItem("language") || "zh";

function applyLanguage(language) {
  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });
  languageToggle.textContent = language === "zh" ? "EN" : "中";
  localStorage.setItem("language", language);
  currentLanguage = language;
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
  copyStatus.textContent = "";
});

async function copyText(text, successKey) {
  const copyWithFallback = () => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  };

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!copyWithFallback()) {
      throw new Error("Copy fallback failed");
    }
    copyStatus.textContent = translations[currentLanguage][successKey];
  } catch {
    copyStatus.textContent = copyWithFallback() ? translations[currentLanguage][successKey] : text;
  }
}

copyDiscord.addEventListener("click", () => {
  copyText("@ryan_28032", "copiedDiscord");
});

copyWallet.addEventListener("click", () => {
  copyText("0x3838b104FB3C6169d45404109a10541658b0D789", "copiedWallet");
});

applyLanguage(currentLanguage);
