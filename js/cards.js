/* Главная: карточки кейсов — стопка при прокрутке, обложка рядом с текстом, клик по всей карточке */
(() => {
  const { $, all, caseUrl, year, kindDot, logo, clamp, reduceMotion, frame, onLayoutResize } = window.PM;

  /* ---------- карточки: одна разметка и одна ось для всех работ ---------- */
  // обложка карточки: на телефоне — уменьшенная копия 640px (в 2–3 раза легче), на широких экранах — полная 1230px
  const cardSet = src => {
    const m = /^(.*-card)\.avif(\?.*)?$/.exec(src || '');
    return m ? ` srcset="${m[1]}-640.avif 640w, ${m[1]}-960.avif 960w, ${src} 1230w" sizes="(max-width: 680px) 92vw, 40vw"` : '';
  };
  const card = (p, i) => `
    <article class="card ${p.personal ? '' : 'card--commercial'} reveal" id="${p.id}" data-i="${i}">
      <div class="card-in">
      <div class="card-media">${(p.cardImg || p.img)
        ? `<img src="${p.cardImg || p.img}"${cardSet(p.cardImg || p.img)} alt="${p.imgAlt || p.name}" loading="lazy" decoding="async">`
        : `<div class="ph" role="img" aria-label="${p.name}, image coming soon">${p.name}</div>`}</div>
      <div class="card-body">
        <div class="card-id"><span class="card-brand">${logo(p)}<span class="card-who"><b>${p.name}</b><span class="k">${kindDot(p)}${p.kind}</span></span></span>
          <a class="card-open" href="${caseUrl(p.id)}" aria-label="Open case: ${p.name}"><span aria-hidden="true">→</span></a></div>
        <h3>${p.title}</h3>
        <p class="card-sum">${p.tldr || p.problem}</p>
        <ul class="tags"><li class="tag-year">${year(p)}</li>${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
      <span class="card-ov" aria-hidden="true"></span>
      </div>
    </article>`;
  /* под крупными кейсами — одна плашка «See all works»: открывает первый кейс, слева на его странице — список всех работ */
  $('#cases').innerHTML = all.filter(p => !p.personal).map(p => card(p, all.indexOf(p))).join('') +
    `<a class="see-all reveal" href="${caseUrl(all[0].id)}"><span class="see-all-t">See all works <span class="see-all-n">${all.length}</span></span><span class="sl-btn" aria-hidden="true">→</span></a>`;

  /* ---------- крупные карточки ложатся стопкой: следующая наезжает, предыдущая уходит вглубь ---------- */
  // прилипшая карточка уменьшается до 0.7, заваливается назад на 30°, слегка поворачивается и темнеет,
  // пока следующая проезжает её высоту. Последняя карточка не уходит. На всех экранах; без анимаций — выключено
  const stack = [...document.querySelectorAll('#cases .card')];
  const stackTilt = stack.map(() => (Math.random() - .5) * 15);
  const stackOff = reduceMotion;
  // телефон: высокая карточка прилипает, когда показалась целиком; невысокая — под полосой ссылок
  const stackPhone = matchMedia('(max-width: 680px)');
  const stackNarrow = matchMedia('(max-width: 960px), (pointer: coarse)');
  const stackTops = () => stack.forEach(c => {
    if (!stackPhone.matches) { c.style.removeProperty('--stk'); return; }
    const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gap')) || 8;
    c.style.setProperty('--stk', `${Math.min(gap + (document.querySelector('.side-cta').offsetHeight || 48), innerHeight - c.offsetHeight - gap)}px`);
  });
  /* «тяжёлая» секция: пока карточки ложатся в стопку, секция едет в SLOW раз медленнее прокрутки.
     Раскладка та же (зазоры, прилипание, анимация стопки) — просто как будто страница прокручена на v, а не на scrollY:
     v = scrollY до первого прилипания, дальше растёт в SLOW раз медленнее, пока последняя карточка не накроет стопку,
     потом снова 1:1. Каждый элемент секции сдвигается translate на разницу «где был бы при v» − «где он при scrollY».
     Чтобы страница после секции не наехала, в конце секции — распорка на недостающую прокрутку */
  const SLOW = .4;
  const casesEl = $('#cases');
  const spacer = document.createElement('div');
  spacer.setAttribute('aria-hidden', 'true');
  // последняя карточка и «See all works» в конце сдвинуты вниз на место распорки, а распорка идёт позже в DOM и лежит поверх них —
  // без этого она перехватывала клики, и последняя карточка с кнопкой не нажимались
  spacer.style.pointerEvents = 'none';
  casesEl.append(spacer);
  let sm = null;   // замеры: естественные позиции карточек, где начинается и кончается замедление
  const stackMeasure = () => {
    const kids = [...casesEl.children].filter(k => k !== spacer);
    kids.forEach(k => { k.style.translate = ''; });
    spacer.style.height = '0px';
    sm = null;
    // замедление секции — только на вебе с мышью: на телефоне и планшете оно спорит с липкими карточками и панелью адреса,
    // карточки дрожат, а высота распорки меняется на ходу и страница ниже прыгает. Там карточки едут 1:1, как обычная прокрутка
    if (stackOff.matches || stack.length < 2 || stackNarrow.matches) return;
    // естественные позиции — без прилипания
    stack.forEach(c => { c.style.position = 'relative'; c.style.top = 'auto'; });
    // offsetTop, а не getBoundingClientRect: на карточках ещё может висеть сдвиг появления (.reveal, 14px)
    const base = casesEl.getBoundingClientRect().top + scrollY;
    const nat = kids.map(k => base + k.offsetTop - (k.offsetParent === casesEl ? 0 : casesEl.offsetTop));
    stack.forEach(c => { c.style.position = c.style.top = ''; });
    const sticks = kids.map(k => stack.includes(k) && getComputedStyle(k).position === 'sticky' ? parseFloat(getComputedStyle(k).top) || 0 : null);
    const last = stack[stack.length - 1], li = kids.indexOf(last);
    const s0 = nat[kids.indexOf(stack[0])] - (sticks[kids.indexOf(stack[0])] ?? 0);
    const prevStick = sticks[li - 1] ?? sticks[kids.indexOf(stack[stack.length - 2])] ?? 0;
    const v1 = nat[li] - prevStick;                     // последняя карточка накрыла стопку
    if (v1 <= s0) return;
    const extra = (v1 - s0) * (1 / SLOW - 1);
    spacer.style.height = `${extra}px`;
    sm = { kids, nat, sticks, s0, v1, s1: s0 + (v1 - s0) / SLOW, extra };
  };
  const stackSlow = () => {
    if (!sm) return;
    const s = scrollY, { kids, nat, sticks, s0, s1, extra } = sm;
    const v = s <= s0 ? s : s >= s1 ? s - extra : s0 + (s - s0) * SLOW;
    // сначала читаем, где элемент стоит без сдвига (липкие браузер иногда держит чуть ниже своего top), потом пишем
    const raw = kids.map(k => k.getBoundingClientRect().top - (k.__t || 0));
    kids.forEach((k, i) => {
      // липкая: стоит там же, где сейчас, или ниже — где была бы при v; остальные просто сдвигаются на s − v
      const t = sticks[i] === null ? s - v : Math.max(0, nat[i] - v - raw[i]);
      k.__t = t;
      k.style.translate = t ? `0 ${t.toFixed(1)}px` : '';
    });
  };

  const stackScroll = () => {
    stackSlow();
    stack.forEach((c, i) => {
      const inner = c.firstElementChild, ov = inner.lastElementChild, next = stack[i + 1];
      if (!next || stackOff.matches) { inner.style.transform = inner.style.opacity = ov.style.opacity = ''; return; }
      const h = c.offsetHeight, top = c.getBoundingClientRect().top;
      const p = clamp((top + h - next.getBoundingClientRect().top) / h);
      const e = p * p;   // power1.in, как у референса
      inner.style.transform = p ? `scale(${1 - .3 * e}) rotateX(${30 * e}deg) rotateZ(${stackTilt[i] * e}deg)` : '';
      ov.style.opacity = .3 * p;
      // накрытая карточка гаснет к концу наезда: под последней крупной и в зазоре до ленты старых слоёв не видно
      inner.style.opacity = 1 - clamp((p - .8) / .2);
    });
  };
  const stackQueue = frame(stackScroll);
  addEventListener('scroll', stackQueue, { passive: true });
  addEventListener('load', () => { stackTops(); stackMeasure(); stackQueue(); });
  stackTops();
  stackMeasure();
  stackQueue();

  /* высота крупной карточки = высота обложки в её пропорции. От 681px обложка всегда слева, текст справа:
     если текст выше обложки, карточка растёт, обложка тянется (styles.css). Стопка «текст над обложкой» — только на телефоне */
  const tabletCards = matchMedia('(min-width: 681px)');
  const cardFit = () => {
    const root = document.documentElement, ins = [...document.querySelectorAll('.card-in')];
    if (!ins.length) return;
    root.classList.remove('cards-stack');
    if (tabletCards.matches) return;   // планшет и веб: всегда обложка слева, текст справа
    const over = ins.some(c => {
      const b = c.querySelector('.card-body'), tg = c.querySelector('.tags'), t = tg && tg.offsetParent ? tg : c.querySelector('.card-sum');
      return t.getBoundingClientRect().bottom + parseFloat(getComputedStyle(b).paddingBottom) > c.getBoundingClientRect().bottom + 1;
    });
    root.classList.toggle('cards-stack', over);
  };
  // смена раскладки — заново проверяем, влезает ли текст, и меряем стопку; панель адреса на телефоне — только перерисовка стопки
  const relayout = frame(() => { cardFit(); stackTops(); stackMeasure(); stackQueue(); });
  onLayoutResize(relayout, stackQueue);
  cardFit();
  stackTops();
  stackMeasure();
  stackQueue();
  document.fonts && document.fonts.ready.then(cardFit);

  /* ---------- кейс открывается отдельной страницей ---------- */
  // вся карточка ведёт на страницу кейса; ссылка «Open case» внутри — для клавиатуры
  document.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const c = e.target.closest('.card, .sq[data-i]');
    if (c) location.href = caseUrl(all[+c.dataset.i].id);
  });
})();
