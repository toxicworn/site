const translations = {
  ru: {
    subtitle: "ИИ-помощник для Minecraft",
    intro: "Для работы мода <strong>Cortex</strong> требуется API-ключ. Если у вас его ещё нет — не проблема. Получить ключ можно абсолютно бесплатно за пару минут.",
    stepsTitle: "Как получить и настроить ключ:",
    step1Title: "Откройте GroqCloud",
    step1Desc: "Перейдите в панель управления ключами и создайте бесплатный аккаунт.",
    groqBtn: "Перейти на https://groq.com ↗",
    step2Title: "Создайте API-ключ",
    step2Desc: "Нажмите кнопку <strong>Create API Key</strong>, задайте любое имя и скопируйте полученный ключ.",
    step3Title: "Вставьте ключ в игру",
    step3Desc: "Запустите Minecraft, нажмите на <strong>иконку шестерёнки</strong> в главном меню рядом с кнопкой «Одиночная игра» и вставьте скопированный ключ в открывшееся поле.",
    readyText: "Всё готово! Приятной игры с Cortex."
  },
  en: {
    subtitle: "AI Assistant for Minecraft",
    intro: "The <strong>Cortex</strong> mod requires an API key to work. Don't have one yet? No problem — you can get a key completely for free in just a couple of minutes.",
    stepsTitle: "How to get and set up your key:",
    step1Title: "Open GroqCloud",
    step1Desc: "Go to the API keys dashboard and register a free account.",
    groqBtn: "Open https://groq.com ↗",
    step2Title: "Create an API Key",
    step2Desc: "Click <strong>Create API Key</strong>, enter any name, and copy your generated key.",
    step3Title: "Paste the key in-game",
    step3Desc: "Launch Minecraft, click the <strong>gear icon</strong> in the main menu next to Singleplayer, and paste the copied key into the field.",
    readyText: "You're all set! Enjoy playing with Cortex."
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.ru;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (dict[key]) {
      element.innerHTML = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  try {
    localStorage.setItem("cortex_lang", lang);
  } catch (e) {
    // Игнорируем ошибку, если localStorage недоступен
  }
}

document.addEventListener("DOMContentLoaded", () => {
  let savedLang = null;
  try {
    savedLang = localStorage.getItem("cortex_lang");
  } catch (e) {
    savedLang = null;
  }

  const browserLang = navigator.language && navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
  const initialLang = savedLang || browserLang;

  setLanguage(initialLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedLang = btn.getAttribute("data-lang");
      setLanguage(selectedLang);
    });
  });
});
