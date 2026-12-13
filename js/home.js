/* Главная: старт страницы и левая колонка. Весь текст приходит из content.js */
(() => {
  const { D, $, all, caseUrl } = window.PM;

  // старые ссылки вида #case-… ведут на страницу кейса (проверяем до того, как якорь убран из адреса)
  if (all.some(p => `#${p.id}` === location.hash)) { location.replace(caseUrl(location.hash.slice(1))); return; }
  // главная всегда открывается с первого экрана: без якоря в адресе (#works, #about…) и без восстановления прошлой прокрутки
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  scrollTo(0, 0);

  /* ---------- колонка ---------- */
  document.querySelectorAll('[data-link]').forEach(a => { a.href = D.links[a.dataset.link]; });
  $('#name').textContent = `${D.name}, ${D.role}`;
})();
