/* Palina Markovich — concept C. Весь текст приходит из content.js. */
(() => {
  document.documentElement.classList.add('js');
  // главная всегда открывается с первого экрана: без якоря в адресе (#works, #about…) и без восстановления прошлой прокрутки
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  scrollTo(0, 0);
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const ext = h => (h.startsWith('#') || h.startsWith('mailto:')) ? '' : ' target="_blank" rel="noopener"';
  // «See case ↓» в main вела вниз к кейсам; здесь кейс — отдельная страница, поэтому стрелку вниз не показываем
  const caseUrl = id => `case.html?id=${id}`;
  const label = (t, h) => h.startsWith('#case-') ? t.replace(/\s*↓$/, '') : t;
  const link = ([t, h], cls = 'link') => h.startsWith('#case-')
    ? `<a class="${cls}" href="${caseUrl(h.slice(1))}">${label(t, h)}</a>`
    : `<a class="${cls}" href="${h}"${ext(h)}>${t}</a>`;

  /* ---------- колонка ---------- */
  document.querySelectorAll('[data-link]').forEach(a => { a.href = D.links[a.dataset.link]; });
  $('#name').textContent = `${D.name}, ${D.role}`;

  /* ---------- письмо в колонке: одно предложение с полями; пока только интерфейс, без отправки ---------- */
  const letter = $('#letter');
  const field = (name, ph, label, extra = '') =>
    `<span class="lt-f" data-f="${name}"><input name="${name}" placeholder="${ph}" aria-label="${label}" autocomplete="off" spellcheck="false" ${extra}></span>`;
  letter.innerHTML = `
    <p class="lt-text lt-hi">Hello,</p>
    <p class="lt-text">I’m <span class="lt-name">${D.name}</span>, ${D.intro.replace(/^I[’']m /, '')}.</p>
    <p class="lt-text">I can make them for ${field('name', 'your name / company', 'Your name or company', 'required autocomplete="name"')}.<br>
      We can work ${field('where', 'remotely / in Wroclaw', 'Where we work, optional')},<br>
      and I’ll write back to ${field('email', 'your email', 'Your email', 'type="email" inputmode="email" required autocomplete="email"')}.</p>
    <button class="lt-send" type="submit" aria-disabled="true">Send the letter <span aria-hidden="true">↗</span></button>
    <span class="lt-sizer" aria-hidden="true"></span>`;
  const ltInputs = [...letter.querySelectorAll('input')];
  const ltSend = letter.querySelector('.lt-send');
  const ltSizer = letter.querySelector('.lt-sizer');
  // поле шириной по тексту (или по подсказке, пока пусто), но не шире колонки
  // имя и email — с запасом справа, чтобы длинный ввод не упирался в край строки
  const ltRoom = { name: 48, email: 48, where: 2 };
  const ltFit = inp => { ltSizer.textContent = inp.value || inp.placeholder; inp.style.width = `${ltSizer.offsetWidth + ltRoom[inp.name]}px`; };
  const ltOk = {
    name: v => v.trim().length > 0,
    where: () => true,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
  };
  let ltTried = false;   // ошибки показываем только после первой попытки отправки
  const ltCheck = () => {
    let all = true;
    ltInputs.forEach(inp => {
      const ok = ltOk[inp.name](inp.value);
      all = all && ok;
      inp.parentNode.classList.toggle('is-bad', ltTried && !ok);
      inp.setAttribute('aria-invalid', ltTried && !ok);
    });
    ltSend.setAttribute('aria-disabled', !all);
    return all;
  };
  ltInputs.forEach(inp => {
    ltFit(inp);
    inp.addEventListener('input', () => { ltFit(inp); ltCheck(); });
  });
  document.fonts && document.fonts.ready.then(() => ltInputs.forEach(ltFit));
  const ltEsc = t => t.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  // Enter в любом поле и клик по кнопке — попытка отправки; при ошибке фокус на первое неверное поле
  // письмо уходит через Web3Forms (статический сайт, без своего сервера) на почту из ключа D.formKey
  let ltBusy = false;
  letter.addEventListener('submit', async e => {
    e.preventDefault();
    if (ltBusy) return;
    ltTried = true;
    if (!ltCheck()) { ltInputs.find(inp => !ltOk[inp.name](inp.value)).focus(); return; }
    const v = Object.fromEntries(ltInputs.map(inp => [inp.name, inp.value.trim()]));
    ltBusy = true;
    ltSend.setAttribute('aria-disabled', 'true');
    ltSend.firstChild.textContent = 'Sending… ';
    letter.querySelector('.lt-err')?.remove();
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: D.formKey,
          subject: `Portfolio: letter from ${v.name}`,
          from_name: v.name,
          name: v.name,
          email: v.email,
          where: v.where || 'not specified',
          message: `I can make them for ${v.name}. We can work ${v.where || '(not specified)'}, and I’ll write back to ${v.email}.`
        })
      });
      const res = await r.json().catch(() => ({}));
      if (!r.ok || !res.success) throw new Error(res.message || r.status);
      // письмо ушло: благодарность от первого лица (я, а не «мы»), рамка карточки становится зелёной
      letter.innerHTML = `<p class="lt-text lt-thanks" role="status" tabindex="-1">Thank you, ${ltEsc(v.name)}! Your letter is in my inbox. I’ll read it and write back to you soon.</p>`;
      letter.closest('.side-intro')?.classList.add('is-sent');
      letter.firstElementChild.focus();
    } catch {
      // не ушло: поля остаются заполненными, рядом — прямой адрес
      ltBusy = false;
      ltSend.firstChild.textContent = 'Send the letter ';
      ltCheck();
      ltSend.insertAdjacentHTML('afterend', `<p class="lt-err" role="alert">Couldn’t send it. Try again or write to <a class="link" href="${D.links.mail}">${D.links.mail.replace('mailto:', '')}</a>.</p>`);
    }
  });
  ltCheck();

  /* все работы в одном списке: полные кейсы, затем личные проекты */
  const all = [
    ...D.cases.map(c => ({ ...c, personal: false })),
    ...D.projects.map(p => ({ ...p, title: p.name, tldr: null, personal: true }))
  ];
  const year = p => (p.meta.find(([k]) => k === 'Year') || [])[1] || '';

  const kindDot = p => `<span class="dot ${p.personal ? 'dot--own' : 'dot--com'}" aria-hidden="true"></span>`;
  /* логотип кейса. TODO: настоящие логотипы — p.logo = { img } или { mark, bg, fg }; пока инициалы на тёмной плитке */
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const logo = (p, sm) => {
    const l = p.logo || {};
    const st = [l.bg && `--lg:${l.bg}`, l.fg && `--lg-fg:${l.fg}`, l.scale && `--lg-s:${l.scale}`].filter(Boolean).join(';');
    return `<span class="logo${sm ? ' logo--sm' : ''}"${st ? ` style="${st}"` : ''} aria-hidden="true">${l.img ? `<img src="${l.img}" alt="">` : (l.mark || initials(p.name))}</span>`;
  };

  /* ---------- карточки: одна разметка и одна ось для всех работ ---------- */
  // обложка карточки: на телефоне — уменьшенная копия 640px (в 2–3 раза легче), на широких экранах — полная 1230px
  const cardSet = src => {
    const m = /^(.*-card)\.jpg(\?.*)?$/.exec(src || '');
    return m ? ` srcset="${m[1]}-640.jpg 640w, ${m[1]}-960.jpg 960w, ${src} 1230w" sizes="(max-width: 680px) 92vw, 40vw"` : '';
  };
  const card = (p, i) => `
    <article class="card ${p.personal ? '' : 'card--commercial'} reveal" id="${p.id}" data-i="${i}">
      <div class="card-in">
      <div class="card-media">${(p.cardImg || p.img)
        ? `<img src="${p.cardImg || p.img}"${cardSet(p.cardImg || p.img)} alt="${p.imgAlt || p.name}" loading="lazy">`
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
  const stackOff = matchMedia('(prefers-reduced-motion: reduce)');
  // телефон: высокая карточка прилипает, когда показалась целиком; невысокая — под полосой ссылок
  const stackPhone = matchMedia('(max-width: 680px)');
  const stackNarrow = matchMedia('(max-width: 960px), (pointer: coarse)');
  const stackTops = () => stack.forEach(c => {
    if (!stackPhone.matches) { c.style.removeProperty('--stk'); return; }
    const gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gap')) || 8;
    c.style.setProperty('--stk', `${Math.min(gap + 48, innerHeight - c.offsetHeight - gap)}px`);
  });
  let stackTick = false;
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
    stackTick = false;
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
  const stackQueue = () => { if (!stackTick) { stackTick = true; requestAnimationFrame(stackScroll); } };
  addEventListener('scroll', stackQueue, { passive: true });
  // на телефоне панель адреса при прокрутке прячется и меняет высоту окна: такой resize не пересчитывает раскладку,
  // иначе липкие места карточек и распорка меняются на ходу и страница дёргается
  let stackW = innerWidth, stackH = innerHeight;
  addEventListener('resize', () => {
    if (innerWidth === stackW && Math.abs(innerHeight - stackH) < 120) { stackQueue(); return; }
    stackW = innerWidth; stackH = innerHeight;
    stackTops(); stackMeasure(); stackQueue();
  });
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
  let fitTick = 0;
  let fitW = innerWidth, fitH = innerHeight;
  addEventListener('resize', () => {
    if (innerWidth === fitW && Math.abs(innerHeight - fitH) < 120) return;   // только панель адреса на телефоне — раскладка та же
    fitW = innerWidth; fitH = innerHeight;
    cancelAnimationFrame(fitTick); fitTick = requestAnimationFrame(() => { cardFit(); stackTops(); stackMeasure(); stackQueue(); });
  });
  cardFit();
  stackTops();
  stackMeasure();
  stackQueue();
  document.fonts && document.fonts.ready.then(cardFit);

  /* стрелки ← → для горизонтальных лент (отзывы, короткие кейсы) */
  const slider = (track, nav) => {
    const btns = [...nav.querySelectorAll('.sl-btn')];
    const sync = () => {
      btns[0].disabled = track.scrollLeft <= 2;
      btns[1].disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    };
    btns.forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      const item = track.firstElementChild;
      const step = item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      track.scrollBy({ left: step * +b.dataset.d, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
    track.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
  };

  /* ---------- кейс открывается отдельной страницей ---------- */
  // вся карточка ведёт на страницу кейса; ссылка «Open case» внутри — для клавиатуры
  document.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const c = e.target.closest('.card, .sq[data-i]');
    if (c) location.href = caseUrl(all[+c.dataset.i].id);
  });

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
        <div class="xp-img"><div class="xp-img-in${cover ? ' xp-cover' : ''}" style="--tone:${XP_TONES[i % XP_TONES.length]}">${src ? `<img src="${src}" alt=""${pos ? ` style="object-position:${pos}"` : ''}>` : cover || ''}</div></div>`).join('')}
      </div>
      <ol class="xp-idx">
        <li class="xp-idx-bg"></li>${D.experience.map((e, i) => `
        <li><button type="button" tabindex="-1" data-i="${i}">${e.period ? numDate(e.period) : e.company}</button></li>`).join('')}
      </ol>
    </div>
    <div class="xp-list">${D.experience.map(e => `
      <article class="xp-item">
        <header class="xp-head">
          <div class="xp-m" aria-hidden="true">${(e.imgs || [[e.img, e.imgPos]]).map(([src, pos]) => `<span class="xp-m-shot">${src ? `<img src="${src}" alt="" loading="lazy"${pos ? ` style="object-position:${pos}"` : ''}>` : `<span class="xp-m-ph">${e.cover || ''}</span>`}</span>`).join('')}</div>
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
  const clamp = v => Math.max(0, Math.min(1, v));
  let xpOn = -1, xpTick = false;
  const xpScroll = () => {
    xpTick = false;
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
  const xpQueue = () => { if (!xpTick) { xpTick = true; requestAnimationFrame(xpScroll); } };
  addEventListener('scroll', xpQueue, { passive: true });
  let xpW = innerWidth, xpH = innerHeight;
  // на телефоне высота окна меняется при прокрутке (панель браузера) — из-за этого не пересчитываем
  addEventListener('resize', () => {
    if (innerWidth === xpW && Math.abs(innerHeight - xpH) < 120) return;
    xpW = innerWidth; xpH = innerHeight;
    xpOn = -1; xpFit(); xpQueue();
  });
  document.fonts && document.fonts.ready.then(() => { xpFit(); xpQueue(); });
  // указатель — для мыши: клик довозит нужную строку до середины кадра
  xpIdx.forEach((x, i) => x.addEventListener('click', () => {
    const f = xpFrame.getBoundingClientRect();
    scrollTo({ top: scrollY + xpItems[i].getBoundingClientRect().top - f.top - f.height / 2 + 1, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }));
  xpScroll();

  /* ---------- отзывы: строки как в референсе. Одно фото прилипает посередине и меняется на автора активной строки;
     активная строка (по прокрутке или под мышью) разворачивается: чей отзыв над заголовком и отзыв целиком ---------- */
  const rvBox = $('#rv');
  const rvPh = (r, cls) => `<span class="${cls}${r.avatarLogo ? ` ${cls}--logo` : ''}" aria-hidden="true">${r.avatar ? `<img src="${r.avatar}" alt="" loading="lazy">` : `<span>${initials(r.name)}</span>`}</span>`;
  rvBox.style.setProperty('--n', D.reviews.length);
  // слова отзыва появляются по одному, как текст на первом экране; задержка растёт до 0.8s и дальше не копится
  let rvK = 0;
  const rvWords = t => t.split(/(\s+)/).map(w => /^\s*$/.test(w) ? w : `<span class="rv-w" style="--wd:${Math.min(++rvK * .008, .8).toFixed(3)}s">${w}</span>`).join('');
  rvBox.innerHTML = D.reviews.map((r, i) => {
    const all = r.pull ? [r.pull, ...(r.sub ? [r.sub] : []), ...r.text] : [];   // весь отзыв по абзацам
    rvK = 0;
    return `
    <article class="rv-row${i ? '' : ' is-on'}" style="grid-row: ${i + 1}" aria-label="Review: ${r.name}">
      ${rvPh(r, 'rv-ph')}
      <div class="rv-head">
        <h3 class="rv-q${all.length ? '' : ' rv-q--empty'}">${all.length ? `<span class="rv-qm" aria-hidden="true">“</span>${r.title || r.pull}` : 'Review coming soon'}</h3>
      </div>
      <div class="rv-side rv-fold"><div><span class="rv-sp" aria-hidden="true"></span><span class="rv-who"><b>${r.name}</b><span class="rv-c">, </span><span class="rv-role">${r.role}</span></span></div></div>
      <div class="rv-body rv-fold"><div>
        <blockquote class="rv-text">${all.map((t, k) => `<p>${rvWords(t)}${k === all.length - 1 ? `<span class="rv-w" style="--wd:${Math.min(++rvK * .008, .8).toFixed(3)}s"><span class="rv-qm rv-qm--end" aria-hidden="true">”</span></span>` : ''}</p>`).join('')}</blockquote>   <!-- открывающая кавычка — у заголовка, закрывающая — в конце отзыва -->
        <button type="button" class="link rv-more" aria-expanded="false">Show full review</button>
        ${r.linkedin ? `<a class="btn-t rv-link" href="${r.linkedin}" target="_blank" rel="noopener">View on LinkedIn <span aria-hidden="true">↗</span></a>` : ''}
      </div></div>
    </article>`;
  }).join('') + `
    <div class="rv-frame">${D.reviews.map((r, i) => rvPh(r, 'rv-img' + (i ? '' : ' is-on'))).join('')}</div>`;
  const rvRows = [...rvBox.querySelectorAll('.rv-row')];
  /* планшет и телефон: длинный отзыв свёрнут до нескольких строк, кнопка «Show full review» / «Show less» */
  const rvPhone = matchMedia('(max-width: 960px)');
  const rvClamp = () => rvRows.forEach(r => {
    const t = r.querySelector('.rv-text');
    if (!rvPhone.matches) { r.classList.remove('rv-long'); return; }
    const open = r.classList.contains('rv-open');
    r.classList.remove('rv-open', 'rv-long');
    // длинный — если весь текст выше 8 строк плюс запас в 2 строки (сворачивать ради одной-двух строк не стоит)
    const long = t.offsetHeight > parseFloat(getComputedStyle(t).lineHeight) * 10;
    r.classList.toggle('rv-long', long);
    r.classList.toggle('rv-open', long && open);
  });
  rvRows.forEach(r => r.querySelector('.rv-more').addEventListener('click', e => {
    e.stopPropagation();
    const open = r.classList.toggle('rv-open');
    e.currentTarget.textContent = open ? 'Show less' : 'Show full review';
    e.currentTarget.setAttribute('aria-expanded', open);
    if (!open && r.getBoundingClientRect().top < 0) r.scrollIntoView({ block: 'start' });   // свернули, а начало отзыва ушло вверх — возвращаем к нему
  }));
  let rvW = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== rvW) { rvW = innerWidth; rvClamp(); } });   // пересчёт только при смене ширины, не от панели адреса
  document.fonts && document.fonts.ready.then(rvClamp);
  rvClamp();
  const rvImgs = [...rvBox.querySelectorAll('.rv-img')];
  let rvAt = -1;
  // кадр стоит у активной строки, верх фото — по верху заголовка. Конечное место считается сразу, а не догоняется по кадрам:
  // все строки выше активной будут свёрнуты, а высота свёрнутой строки = поля + заголовок + линия, и она не меняется во время анимации.
  // Кадр едет туда одним плавным движением, вместе с разворачиванием строки
  const rvFrame = rvBox.querySelector('.rv-frame');
  const rvShut = r => { const cs = getComputedStyle(r); return parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + r.querySelector('.rv-head').offsetHeight; };
  const rvPlace = () => {
    const r = rvRows[rvAt];
    if (!r) return;
    let y = parseFloat(getComputedStyle(r).paddingTop) + parseFloat(getComputedStyle(r).borderTopWidth);
    for (let k = 0; k < rvAt; k++) y += rvShut(rvRows[k]);
    rvFrame.style.setProperty('--y', `${y}px`);
  };
  new ResizeObserver(rvPlace).observe(rvBox);   // при смене ширины заголовки переносятся иначе — пересчёт (то же значение не перезапускает анимацию)
  const rvOn = i => {
    if (rvPhone.matches) return;   // планшет и телефон: все отзывы развёрнуты, ничего не переключается и не анимируется
    if (i === rvAt) return;
    rvAt = i;
    rvRows.forEach((r, k) => r.classList.toggle('is-on', k === i));
    rvImgs.forEach((m, k) => m.classList.toggle('is-on', k === i));
    rvPlace();
  };
  // открывается только наведением: строка под курсором разворачивается и остаётся открытой, пока не навели на другую.
  // Сначала открыт первый отзыв. Пока строки меняют высоту (.8s), курсор их не переключает, иначе соседние строки съезжают под мышь и мигают
  let rvT = 0;
  rvOn(0);
  rvRows.forEach((r, i) => {
    r.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || i === rvAt || performance.now() - rvT < 850) return;
      rvT = performance.now(); rvOn(i);
    });
    r.addEventListener('click', () => rvOn(i));   // на сенсорном экране шире 960px — касанием
  });

  /* ---------- about: пункты на весь первый экран; при наведении по строкам ездит красная полоса ---------- */
  // два одинаковых списка в одной ячейке: обычный и красный поверх; у красного clip-path открывает только строку под курсором
  const ab = $('#about-in');
  ab.className = 'ab';
  const abRows = D.meet.map((m, i) => `
    <li class="ab-row" style="--i:${i + 1}">
      <h3>${m.kicker}</h3>
      <div class="ab-ph">${m.img ? `<span class="ab-frame"><img src="${m.img}" alt=""></span>` : ''}</div>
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
  const abHotRows = [...abHot.querySelectorAll('.ab-row')];
  abHotRows.forEach(row => {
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
      const bar = 48, line = bar + (innerHeight - bar) / 2 - abBox.getBoundingClientRect().top;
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
  addEventListener('scroll', () => requestAnimationFrame(abScroll), { passive: true });
  addEventListener('resize', () => { abAuto = undefined; requestAnimationFrame(abScroll); });
  abScroll();

  /* ---------- красная колонка гаснет, когда пройдены первые полэкрана ---------- */
  const side = $('.side');
  new IntersectionObserver(([e]) => side.classList.toggle('is-red', e.isIntersecting))
    .observe($('.fade-sentinel'));


  /* ---------- активный раздел в оглавлении ---------- */
  // активен последний раздел, верх которого прошёл 40% экрана; у самого низа страницы — последний раздел
  const toc = [...document.querySelectorAll('.toc a')];
  const secs = [...document.querySelectorAll('.sec')];
  const foot = $('.foot');
  /* барабан: пружина тянет позицию к активному пункту, пункты расставляются по расстоянию до неё (--d, --ad в CSS).
     Небольшой перелёт и доводка — как у колеса будильника. Без анимаций — сразу на место */
  const drumReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let drumX = 0, drumV = 0, drumT = 0, drumRaf = 0, drumLast = 0;
  const drumPaint = () => toc.forEach((a, k) => { const d = k - drumX; a.style.setProperty('--d', d.toFixed(3)); a.style.setProperty('--ad', Math.abs(d).toFixed(3)); });
  const drumStep = now => {
    const dt = Math.min((now - drumLast) / 1000, 1 / 30); drumLast = now;
    for (let k = 0; k < 4; k++) { const acc = -260 * (drumX - drumT) - 24 * drumV; drumV += acc * dt / 4; drumX += drumV * dt / 4; }   // жёсткость 260, демпфирование 24
    if (Math.abs(drumX - drumT) < .001 && Math.abs(drumV) < .01) { drumX = drumT; drumV = 0; drumRaf = 0; drumPaint(); return; }
    drumPaint(); drumRaf = requestAnimationFrame(drumStep);
  };
  const drumTo = k => {
    drumT = k;
    if (drumReduce) { drumX = k; drumPaint(); return; }
    if (!drumRaf) { drumLast = performance.now(); drumRaf = requestAnimationFrame(drumStep); }
  };
  drumPaint();
  const markToc = () => {
    const line = innerHeight * .4;
    let id = secs[0].id;
    secs.forEach(s => { if (s.getBoundingClientRect().top <= line) id = s.id; });
    if (foot.getBoundingClientRect().top < innerHeight) id = secs[secs.length - 1].id;
    toc.forEach((a, k) => { const on = a.dataset.s === id; a.classList.toggle('is-on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) drumTo(k); });
  };
  const steps = Array.from({ length: 21 }, (_, k) => k / 20);
  const tocIO = new IntersectionObserver(markToc, { threshold: steps });
  [...secs, foot].forEach(s => tocIO.observe(s));
  addEventListener('scrollend', markToc); // один раз после прыжка по якорю, не на каждый кадр
  markToc();

  /* ---------- появление при скролле ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* старые ссылки вида #case-… ведут на страницу кейса */
  if (all.some(p => `#${p.id}` === location.hash)) location.replace(caseUrl(location.hash.slice(1)));
})();
