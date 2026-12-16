/* Главная: «Обо мне» на первом экране — строки, по которым ездит красная полоса */
(() => {
  const { D, $, pad, frame } = window.PM;

  /* ---------- about: пункты на весь первый экран; при наведении по строкам ездит красная полоса ---------- */
  // два одинаковых списка в одной ячейке: обычный и красный поверх; у красного clip-path открывает только строку под курсором
  const ab = $('#about-in');
  ab.className = 'ab';
  const abRows = D.meet.map((m, i) => `
    <li class="ab-row" style="--i:${i + 1}">
      <h3>${m.kicker}</h3>
      <div class="ab-ph">${m.img ? `<span class="ab-frame"><img src="${m.img}" alt="" decoding="async"></span>` : ''}</div>
      <p>${m.sub}</p>
      <span class="ab-n">${pad(i + 1)}</span>
    </li>`).join('');
  ab.innerHTML = `
    <div class="ab-lists">
      <ol class="ab-list">${abRows}</ol>
      <ol class="ab-list ab-list--hot" aria-hidden="true">${abRows}</ol>
    </div>`;
  const abBox = ab.querySelector('.ab-lists');
  const abHot = ab.querySelector('.ab-list--hot');
  const abItems = [...ab.querySelectorAll('.ab-list:not(.ab-list--hot) .ab-row')];
  const band = (t, b) => { abHot.style.clipPath = `inset(${t}px 0 ${abBox.offsetHeight - b}px 0)`; };
  let abOn = null;   // строка под полосой: при смене высоты блока (ресайз, догрузка шрифта) полоса пересчитывается
  // описание на красной полосе проявляется по словам, как на unitedcarriers.com/careers:
  // слово поднимается с 50% и проявляется за 0.6 с (0.445, 0.05, 0.55, 0.95), каждое следующее — на 10 мс позже
  // только на экранах с мышью: на тач-экране описание видно и без полосы, а слова-блоки переносятся чуть иначе,
  // чем обычный текст, — под полосой текст «прыгал». Там красная строка показывает тот же текст без анимации
  const abHotRows = [...abHot.querySelectorAll('.ab-row')];
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) abHotRows.forEach(row => {
    const p = row.querySelector('p');
    if (!p) return;
    let k = 0;
    p.innerHTML = p.textContent.split(/(\s+)/).map(w => /^\s*$/.test(w) ? w : `<span class="ab-w" style="--wd:${(++k * .01).toFixed(2)}s">${w}</span>`).join('');
  });
  const bandTo = r => {
    abOn = r;
    abHotRows.forEach((h, k) => h.classList.toggle('is-on', abItems[k] === r));
    if (r) band(r.offsetTop, r.offsetTop + r.offsetHeight);
  };
  new ResizeObserver(() => bandTo(abOn)).observe(abBox);
  abItems.forEach(r => r.addEventListener('pointerenter', () => bandTo(r)));
  // ушли мышью: полоса схлопывается в край, через который вышел курсор (сбоку — в середину строки); на тач-экране остаётся
  abBox.addEventListener('pointerleave', e => {
    if (e.pointerType !== 'mouse') return;
    const y = e.clientY - abBox.getBoundingClientRect().top;
    const r = abItems.find(r => y >= r.offsetTop && y < r.offsetTop + r.offsetHeight);
    const at = r ? r.offsetTop + r.offsetHeight / 2 : Math.max(0, Math.min(abBox.offsetHeight, y));
    abOn = null;
    abHotRows.forEach(h => h.classList.remove('is-on'));
    band(at, at);
  });
  // при прокрутке полоса сама идёт по строкам сверху вниз; пока курсор над списком — ведёт наведение
  let abHover = false, abAuto = null;
  abBox.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') abHover = true; });
  abBox.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { abHover = false; abAuto = null; } });
  const abNarrow = matchMedia('(max-width: 960px)');
  const abScroll = () => {
    if (abHover) return;
    // планшет и телефон: подсвечена строка, через которую проходит середина экрана под закреплённой полосой ссылок
    if (abNarrow.matches) {
      const bar = document.querySelector('.side-cta').offsetHeight || 48, line = bar + (innerHeight - bar) / 2 - abBox.getBoundingClientRect().top;
      const r = line >= 0 && line < abBox.offsetHeight ? abItems.find(r => line < r.offsetTop + r.offsetHeight) : null;
      if (r === abAuto) return;
      abAuto = r;
      if (r) bandTo(r);
      else { abOn = null; abHotRows.forEach(h => h.classList.remove('is-on')); const at = line < 0 ? 0 : abBox.offsetHeight; band(at, at); }   // полоса уходит в край, через который ушла строка
      return;
    }
    // старт: блок в начале страницы — сразу с прокруткой; ниже (телефон) — когда его верх дошёл до 60% экрана
    const top = abBox.getBoundingClientRect().top + scrollY;
    const s0 = Math.max(0, top - innerHeight * .6);
    const d = scrollY - s0;
    // у верха страницы полоса бежит вдвое быстрее прокрутки, чтобы пройти все строки, пока они на экране
    const y = d * (s0 > 0 ? 1 : 2);
    const r = d > 0 ? (abItems.find(r => y < r.offsetTop + r.offsetHeight) || abItems[abItems.length - 1]) : null;
    if (r === abAuto) return;
    abAuto = r;
    if (r) bandTo(r); else { abOn = null; abHotRows.forEach(h => h.classList.remove('is-on')); band(0, 0); }
  };
  const abQueue = frame(abScroll);
  addEventListener('scroll', abQueue, { passive: true });
  addEventListener('resize', () => { abAuto = undefined; abQueue(); });
  abScroll();
})();
