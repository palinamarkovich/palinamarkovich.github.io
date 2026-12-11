/* Тёмная тема: при первом заходе — как в системе, потом — как выбрал человек (запоминается).
   Подключается в <head>, чтобы страница сразу открылась в нужной теме, без вспышки светлой.
   Переключатель — текстом «Light / Dark», активный вариант тёмный, второй серый. */
(() => {
  const root = document.documentElement, KEY = 'pm-theme';
  const sys = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const cur = () => saved() || (sys.matches ? 'dark' : 'light');
  const apply = () => {
    const t = cur();
    root.dataset.theme = t;
    document.querySelectorAll('.theme-sw').forEach(b => b.setAttribute('aria-checked', t === 'dark'));
  };
  apply();
  sys.addEventListener('change', apply);
  addEventListener('storage', e => { if (e.key === KEY) apply(); });

  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'theme-sw';
    b.setAttribute('role', 'switch'); b.setAttribute('aria-label', 'Dark theme');
    b.innerHTML = '<span class="theme-sw-i">Light</span><span class="theme-sw-sep" aria-hidden="true">/</span><span class="theme-sw-i">Dark</span>';
    b.addEventListener('click', () => {
      const t = cur() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, t); } catch {}
      apply();
    });
    if (document.querySelector('.side--case')) b.classList.add('theme-sw--case');
    // на широком экране — внизу колонки, в начале строки ссылок (ссылки уходят вправо),
    // на планшете и телефоне — в правом конце закреплённой шапки
    const wide = matchMedia('(min-width: 961px)'), cta = document.querySelector('.side .side-cta');
    const place = () => {
      const host = wide.matches && cta ? cta : document.body;
      if (b.parentNode !== host) host === cta ? cta.prepend(b) : host.append(b);
      b.classList.toggle('theme-sw--cta', host === cta);
    };
    place();
    wide.addEventListener('change', place);
    apply();
  });
})();
