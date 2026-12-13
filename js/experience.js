/* Главная: опыт — прилипший кадр с фото и указатель дат слева, места работы справа */
(() => {
  const { D, $, ext, caseUrl, clamp, reduceMotion, frame, onLayoutResize } = window.PM;

  // «See case ↓» в main вела вниз к кейсам; здесь кейс — отдельная страница, поэтому стрелку вниз не показываем
  const label = (t, h) => h.startsWith('#case-') ? t.replace(/\s*↓$/, '') : t;
  const link = ([t, h], cls = 'link') => h.startsWith('#case-')
    ? `<a class="${cls}" href="${caseUrl(h.slice(1))}">${label(t, h)}</a>`
    : `<a class="${cls}" href="${h}"${ext(h)}>${t}</a>`;

  /* даты в формате «номер месяца.год»: «October 2026» → «10.2026» */
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const numDate = t => t.replace(new RegExp(`(${MONTHS.join('|')}) (\\d{4})`, 'g'),
    (_, m, y) => `${String(MONTHS.indexOf(m) + 1).padStart(2, '0')}.${y}`);

  /* ---------- опыт: слева прилипший кадр и указатель, справа места работы ---------- */
  // кадр каждой строки открывается снизу вверх, пока верх строки проезжает через кадр, и приближается с 1.2 до 1
  const XP_TONES = ['var(--card)', 'var(--red)', 'var(--ink-70)', 'var(--black)'];   // заглушки, пока нет фото
  const xp = $('#exp');
  // у места работы может быть несколько фото (imgs): первое тянет линия строки, следующие открываются по очереди,
  // пока строка стоит в кадре; под каждое добавочное фото строка получает отрезок прокрутки (--more)
  const xpShots = D.experience.flatMap((e, i) => (e.imgs || [[e.img, e.imgPos]]).map(([src, pos], k) => [i, k, src, pos, e.cover]));
  const xpCount = D.experience.map(e => (e.imgs || [0]).length);
  let xpSeg = 0;   // прокрутка на одно добавочное фото
  xp.className = 'xp';
  xp.innerHTML = `
    <div class="xp-side" aria-hidden="true">
      <div class="xp-frame">${xpShots.map(([i, , src, pos, cover]) => `
        <div class="xp-img"><div class="xp-img-in${cover ? ' xp-cover' : ''}" style="--tone:${XP_TONES[i % XP_TONES.length]}">${src ? `<img src="${src}" alt=""${pos ? ` style="object-position:${pos}"` : ''} loading="lazy" decoding="async">` : cover || ''}</div></div>`).join('')}
      </div>
      <ol class="xp-idx">
        <li class="xp-idx-bg"></li>${D.experience.map((e, i) => `
        <li><button type="button" tabindex="-1" data-i="${i}">${e.period ? numDate(e.period) : e.company}</button></li>`).join('')}
      </ol>
    </div>
    <div class="xp-list">${D.experience.map(e => `
      <article class="xp-item">
        <header class="xp-head">
          <div class="xp-m" aria-hidden="true">${(e.imgs || [[e.img, e.imgPos]]).map(([src, pos]) => `<span class="xp-m-shot">${src ? `<img src="${src}" alt="" loading="lazy" decoding="async"${pos ? ` style="object-position:${pos}"` : ''}>` : `<span class="xp-m-ph">${e.cover || ''}</span>`}</span>`).join('')}</div>
          <h3>${e.company}${e.role ? `<span>${e.role}</span>` : ''}</h3>
          <p class="xp-when">${e.period ? numDate(e.period).replace('Present', '<b>Present</b>') : ''}</p>
        </header>
        <div class="xp-body">
          <div>
            ${e.intro ? `<p class="xp-intro">${e.intro}</p>` : ''}
            <ul>${e.points.map(([h, t, l]) => `<li><b>${h}</b> ${t}${(l || []).map(x => ' ' + link(x)).join('')}</li>`).join('')}</ul>
          </div>
          <div class="xp-slot" aria-hidden="true"></div>
        </div>
      </article>`).join('')}
    </div>`;
  const xpFrame = xp.querySelector('.xp-frame');
  const xpImgs = [...xp.querySelectorAll('.xp-img')];
  const xpItems = [...xp.querySelectorAll('.xp-item')];
  const xpIdx = [...xp.querySelectorAll('.xp-idx button')];
  const xpBg = xp.querySelector('.xp-idx-bg');
  let xpOn = -1;
  const xpScroll = () => {
    if (!xpFrame.offsetParent) return;   // на узком экране кадр скрыт, строки видны целиком
    if (!xpFitted) xpFit();
    const f = xpFrame.getBoundingClientRect(), span = f.height, mid = f.top + span / 2;
    xp.style.setProperty('--reach', `${xpItems[0].getBoundingClientRect().left - xp.getBoundingClientRect().left}px`);
    let on = 0;
    xpShots.forEach(([i, k], n) => {
      const r = xpItems[i].getBoundingClientRect();
      if (!k) {
        xpImgs[n].style.setProperty('--clip', `${clamp((r.top - f.top) / span) * 100}%`);
        xpImgs[n].style.setProperty('--scale', 1.2 - .2 * clamp((f.bottom - r.top) / (r.height + span)));
        return;
      }
      // k-е фото: короткая пауза после предыдущего, затем открывается за три четверти отрезка
      const c = xpSeg ? clamp((r.top + k * xpSeg - f.top) / (xpSeg * .75)) : 1;
      xpImgs[n].style.setProperty('--clip', `${c * 100}%`);
      xpImgs[n].style.setProperty('--scale', 1 + .2 * c);
    });
    xpItems.forEach((it, i) => {
      const r = it.getBoundingClientRect(), last = i === xpItems.length - 1;
      // строка проявляется, пока её верх проходит кадр, и гаснет, пока через кадр проходит низ
      const vis = Math.min(clamp((f.bottom - r.top) / span), last ? 1 : clamp((r.bottom - f.top) / span));
      it.style.setProperty('--o', .16 + .84 * vis);
      it.style.setProperty('--cross', r.top >= f.top && r.top <= f.bottom ? 1 : 0);   // линия сейчас идёт по кадру
      if (r.top <= mid) on = i;
    });
    if (on !== xpOn) {
      xpOn = on;
      const b = xpIdx[on].parentNode;
      xpBg.style.clipPath = `inset(0 0 ${b.parentNode.offsetHeight - b.offsetTop - b.offsetHeight / 2}px 0)`;   // красная линия — от верха до точки текущей даты
      xpIdx.forEach((x, k) => x.classList.toggle('is-on', k === on));
    }
  };
  // финальная точка: колонка с кадром отлипает ровно тогда, когда низ текста последней строки доходит до низа кадра,
  // дальше кадр и текст уезжают вместе. Под списком оставляем столько, сколько в колонке под кадром (указатель и поле)
  const xpList = xp.querySelector('.xp-list');
  let xpEnd = 0;   // поле под текстом последней строки
  let xpFitted = false;   // раскладка посчитана; пересчёт только при смене ширины и после загрузки шрифта, не на каждом кадре прокрутки
  // кадр высотой с последнюю строку (от линии до низа текста): её линия доходит до верха кадра ровно тогда,
  // когда низ текста встаёт на низ кадра, — в финальной точке последнее фото открыто целиком
  const xpLast = xpItems[xpItems.length - 1];
  const xpFit = () => {
    xpList.style.paddingBottom = xpFrame.style.height = '';
    xpItems.forEach(it => it.style.removeProperty('--more'));
    if (!xpFrame.offsetParent) return;
    xpEnd = parseFloat(getComputedStyle(xpLast).paddingBottom) || 0;
    xpFrame.style.height = `${xpLast.offsetHeight - xpEnd}px`;
    // отрезок на добавочное фото — 60% высоты кадра; у последней строки добавок нет (по ней считается финальная точка)
    xpSeg = xpFrame.offsetHeight * .6;
    xpItems.forEach((it, i) => { if (it !== xpLast) it.style.setProperty('--more', `${(xpCount[i] - 1) * xpSeg}px`); });
    // колонка по высоте содержимого, прилипает по центру экрана (не выше поля сверху) — у раздела нет пустот до и после
    const side = xp.querySelector('.xp-side');
    const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gap')) || 12;
    side.style.top = `${Math.max(gap, (innerHeight - side.offsetHeight) / 2)}px`;
    const below = side.getBoundingClientRect().bottom - xpFrame.getBoundingClientRect().bottom;
    xpList.style.paddingBottom = `${Math.max(0, below - xpEnd)}px`;
    xpFitted = true;
  };
  const xpQueue = frame(xpScroll);
  addEventListener('scroll', xpQueue, { passive: true });
  // на телефоне высота окна меняется при прокрутке (панель браузера) — из-за этого не пересчитываем
  onLayoutResize(() => { xpOn = -1; xpFit(); xpQueue(); });
  document.fonts && document.fonts.ready.then(() => { xpFit(); xpQueue(); });
  // указатель — для мыши: клик довозит нужную строку до середины кадра
  xpIdx.forEach((x, i) => x.addEventListener('click', () => {
    const f = xpFrame.getBoundingClientRect();
    scrollTo({ top: scrollY + xpItems[i].getBoundingClientRect().top - f.top - f.height / 2 + 1, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }));
  xpScroll();
})();
