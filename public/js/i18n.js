/* ============================================================
   ACADÉMIE AYLAN — i18n Language Manager
   Depends on: translations.js (must load first)
   ============================================================ */

const I18n = {

  currentLang: localStorage.getItem('aylan_lang') || 'ar',

  /* ── Translate a key, optionally interpolating {vars} ── */
  t(key, vars = {}) {
    let text =
      TRANSLATIONS[this.currentLang]?.[key] ??
      TRANSLATIONS['ar'][key] ??
      key;

    Object.keys(vars).forEach(k => {
      text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
    });
    return text;
  },

  /* ── Switch language and re-render the page ── */
  setLang(lang) {
    if (!TRANSLATIONS[lang]) return;

    this.currentLang = lang;
    localStorage.setItem('aylan_lang', lang);

    const isRTL = lang === 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir  = isRTL ? 'rtl' : 'ltr';

    // Replace only the lang-* class, keep all others
    document.body.classList.forEach(c => {
      if (c.startsWith('lang-')) document.body.classList.remove(c);
    });
    document.body.classList.add(`lang-${lang}`);

    this.applyTranslations();
    updateActiveLangBtn();

    // Fire a custom event so page scripts can react (e.g. re-render cards)
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  },

  /* ── Walk the DOM and apply translations ── */
  applyTranslations() {
    // Elements with a text translation
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key  = el.getAttribute('data-i18n');
      const attr = el.getAttribute('data-i18n-attr'); // e.g. "placeholder", "title"
      const translated = this.t(key);
      if (attr) {
        el.setAttribute(attr, translated);
      } else {
        // Preserve child elements (icons, badges) — only update text nodes
        if (el.children.length === 0) {
          el.textContent = translated;
        } else {
          // Find the first direct text node and update it
          for (const node of el.childNodes) {
            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
              node.textContent = translated;
              break;
            }
          }
        }
      }
    });

    // Shorthand for placeholder-only updates
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
    });
  },

  /* ── Call once on page load ── */
  init() {
    this.setLang(this.currentLang);
  }
};
