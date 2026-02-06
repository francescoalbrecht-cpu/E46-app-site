// E46 Clubhouse – tiny JS helpers (no backend yet)
(function(){
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Demo join form: store in localStorage
  const form = document.getElementById('joinForm');
  const hint = document.getElementById('joinHint');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const key = 'e46clubhouse_join_requests';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push({ ...data, ts: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(existing));
      form.reset();
      if (hint) hint.textContent = 'Gespeichert ✅ (nur lokal im Browser). Später bauen wir echtes Backend rein.';
    });
  }

  // TODO: Replace links with your real URLs
  const setLink = (id, url) => {
    const el = document.getElementById(id);
    if (el) el.href = url;
  };

  setLink('linkWhatsapp', '#');
  setLink('linkInsta', '#');
  setLink('linkTikTok', '#');
  setLink('linkWebsite', '#');

  setLink('contactMail', 'mailto:deinmail@example.com');
  setLink('contactTelegram', '#');
})();
