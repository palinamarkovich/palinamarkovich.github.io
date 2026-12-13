/* Palina Markovich — concept C. Общие помощники для всех страниц: подключается сразу после content.js.
   Всё лежит в window.PM; скрипты страниц берут нужное: const { D, $, logo } = window.PM; */
window.PM = (() => {
  document.documentElement.classList.add('js');
  const D = window.PORTFOLIO;

  const $ = s => document.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const clamp = v => Math.max(0, Math.min(1, v));
  // внешняя ссылка открывается в новой вкладке; якоря и почта — в этой же
  const ext = h => (h.startsWith('#') || h.startsWith('mailto:')) ? '' : ' target="_blank" rel="noopener"';
  const caseUrl = id => `case.html?id=${id}`;

  /* все работы в одном списке и одном порядке на всех страницах: полные кейсы, затем личные проекты */
  const all = [
    ...D.cases.map(c => ({ ...c, personal: false })),
    ...D.projects.map(p => ({ ...p, title: p.name, tldr: null, personal: true }))
  ];
  const year = p => (p.meta.find(([k]) => k === 'Year') || [])[1] || '';
  // цветная точка перед типом проекта: зелёная — коммерческий, синяя — личный
  const kindDot = p => `<span class="dot ${p.personal ? 'dot--own' : 'dot--com'}" aria-hidden="true"></span>`;
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  /* логотип проекта в кружке: p.logo = { img, scale } или { mark, bg, fg }; без логотипа — инициалы. sm — маленький */
  const logo = (p, sm) => {
    const l = p.logo || {};
    const st = [l.bg && `--lg:${l.bg}`, l.fg && `--lg-fg:${l.fg}`, l.scale && `--lg-s:${l.scale}`].filter(Boolean).join(';');
    return `<span class="logo${sm ? ' logo--sm' : ''}"${st ? ` style="${st}"` : ''} aria-hidden="true">${l.img ? `<img src="${l.img}" alt="" loading="lazy" decoding="async">` : (l.mark || initials(p.name))}</span>`;
  };

  // «уменьшить движение» в настройках системы: анимации выключаются или идут сразу к концу
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  // fn выполнится не чаще раза в кадр, сколько бы раз её ни позвали (прокрутка, resize)
  const frame = fn => {
    let queued = false;
    return () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; fn(); });
    };
  };
  // смена раскладки: ширина окна или высота больше чем на 120px (поворот телефона).
  // На телефоне при прокрутке прячется панель адреса и высота окна чуть меняется — это не повод пересчитывать раскладку,
  // иначе липкие элементы и отступы меняются на ходу и страница дёргается. Такие мелкие resize идут в onMinor
  const onLayoutResize = (fn, onMinor) => {
    let w = innerWidth, h = innerHeight;
    addEventListener('resize', () => {
      if (innerWidth === w && Math.abs(innerHeight - h) < 120) { if (onMinor) onMinor(); return; }
      w = innerWidth; h = innerHeight;
      fn();
    });
  };
  // только смена ширины окна
  const onWidthResize = fn => {
    let w = innerWidth;
    addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; fn(); } });
  };

  return { D, $, pad, clamp, ext, caseUrl, all, year, kindDot, initials, logo, reduceMotion, frame, onLayoutResize, onWidthResize };
})();
