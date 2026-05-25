// NAV BURGER
const burger = document.getElementById('burger');
const navMobile = document.getElementById('navMobile');
if (burger && navMobile) {
  burger.addEventListener('click', () => navMobile.classList.toggle('open'));
  navMobile.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navMobile.classList.remove('open'))
  );
}

// NAV SCROLL SHADOW
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

// REVEAL ON SCROLL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// COPY IBAN
const copyBtn = document.getElementById('copyIban');
const ibanField = document.getElementById('ibanField');
if (copyBtn && ibanField) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(ibanField.textContent.trim())
      .then(() => {
        copyBtn.textContent = 'Copiato ✓';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = 'Copia IBAN';
          copyBtn.classList.remove('copied');
        }, 2000);
      })
      .catch(() => {
        const range = document.createRange();
        range.selectNodeContents(ibanField);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
      });
  });
}
