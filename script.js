(function () {
  const buttons = Array.from(document.querySelectorAll(".lang-button"));
  const localized = Array.from(document.querySelectorAll("[data-en][data-zh]"));
  const storageKey = "zexi-tan-site-language";

  function setLanguage(lang) {
    const nextLang = lang === "zh" ? "zh" : "en";
    document.documentElement.lang = nextLang === "zh" ? "zh-CN" : "en";

    localized.forEach((element) => {
      const value = element.dataset[nextLang];
      if (typeof value === "string") {
        element.textContent = value;
      }
    });

    buttons.forEach((button) => {
      const isActive = button.dataset.lang === nextLang;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    try {
      window.localStorage.setItem(storageKey, nextLang);
    } catch (error) {
      // Local storage can be unavailable in restrictive browser contexts.
    }
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  let initialLanguage = "en";
  try {
    initialLanguage = window.localStorage.getItem(storageKey) || initialLanguage;
  } catch (error) {
    initialLanguage = "en";
  }

  setLanguage(initialLanguage);
})();
