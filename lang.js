// ── SHARED LANG SWITCHER ──────────────────────
function setLang(lang) {
  // Gestisci elementi con data-it / data-en
  document.querySelectorAll('[data-it]').forEach(el => {
    const txt = el.getAttribute('data-' + lang);
    if (txt !== null) el.innerHTML = txt;
  });

  // Gestisci span .lang-it / .lang-en
  document.querySelectorAll('.lang-it').forEach(el => {
    el.style.display = lang === 'it' ? '' : 'none';
  });
  document.querySelectorAll('.lang-en').forEach(el => {
    el.style.display = lang === 'en' ? '' : 'none';
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim() === lang.toUpperCase());
  });
  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);
}

(function() {
  const saved = localStorage.getItem('lang');
  if (saved && saved !== 'it') setLang(saved);
})();
