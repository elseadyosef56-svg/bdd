(() => {
  const root = document.documentElement;
  const key = "ltx_lang";
  const btn = document.getElementById("langToggle");

  function applyLang(lang) {
    const isAr = lang === "ar";
    root.lang = isAr ? "ar" : "en";
    root.dir = isAr ? "rtl" : "ltr";
    if (btn) btn.textContent = isAr ? "EN" : "AR";
    localStorage.setItem(key, lang);

    document.querySelectorAll("[data-ph-ar]").forEach((el) => {
      el.placeholder = isAr ? el.dataset.phAr : el.dataset.phEn;
    });
  }

  const saved = localStorage.getItem(key);
  applyLang(saved === "ar" ? "ar" : "en");

  if (btn) {
    btn.addEventListener("click", () => {
      applyLang(root.lang === "ar" ? "en" : "ar");
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("form[data-mail]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const lines = [];
      formData.forEach((value, name) => lines.push(`${name}: ${value}`));
      const subject = encodeURIComponent("LTX Website Form Submission");
      const body = encodeURIComponent(lines.join("\n"));
      window.location.href = `mailto:elseadyosef56@gmail.com?subject=${subject}&body=${body}`;
    });
  });
})();
