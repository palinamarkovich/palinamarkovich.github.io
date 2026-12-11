/* Palina Markovich — concept C, страница кейса. Весь текст приходит из content.js. */
(() => {
  document.documentElement.classList.add('js');
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);

  /* те же работы и тот же порядок, что на главной: полные кейсы, затем личные проекты */
  const all = [
    ...D.cases.map(c => ({ ...c, personal: false })),
    ...D.projects.map(p => ({ ...p, title: p.name, tldr: null, personal: true }))
  ];
  const i = all.findIndex(p => p.id === new URLSearchParams(location.search).get('id'));
  if (i < 0) { location.replace('index.html#works'); return; }
  const p = all[i];
  const next = all[(i + 1) % all.length];
  const prev = all[(i - 1 + all.length) % all.length];
  const caseUrl = q => `case.html?id=${q.id}`;

  /* разметка как в карточках главной */
  const ext = h => (h.startsWith('#') || h.startsWith('mailto:')) ? '' : ' target="_blank" rel="noopener"';
  const year = q => (q.meta.find(([k]) => k === 'Year') || [])[1] || '';
  const kindDot = q => `<span class="dot ${q.personal ? 'dot--own' : 'dot--com'}" aria-hidden="true"></span>`;
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const logo = q => {
    const l = q.logo || {};
    const st = [l.bg && `--lg:${l.bg}`, l.fg && `--lg-fg:${l.fg}`, l.scale && `--lg-s:${l.scale}`].filter(Boolean).join(';');
    return `<span class="logo"${st ? ` style="${st}"` : ''} aria-hidden="true">${l.img ? `<img src="${l.img}" alt="">` : (l.mark || initials(q.name))}</span>`;
  };

  document.title = `${p.name} — Palina Markovich`;

  // плашки всех работ: слева на широком экране; на телефоне — отдельным блоком в конце кейса
  const plates = cls => `<nav class="${cls}" aria-label="All cases">${all.map(q => `
      <a class="cs-plate${q === p ? ' is-on' : ''}" href="${caseUrl(q)}"${q === p ? ' aria-current="page"' : ''}>
        ${logo(q)}<span class="card-who"><b>${q.name}</b><span class="k">${kindDot(q)}${q.kind}</span></span>
      </a>`).join('')}
    </nav>`;

  /* ---------- слева: все работы плашками — лого, компания, тип проекта; открытая выделена ---------- */
  $('#cs-side').innerHTML = `
    <div class="side-top"><a class="cs-back" href="index.html#works"><span aria-hidden="true">←</span> All work</a><span class="cs-top-logo">${logo(p)}</span></div>
    ${plates('cs-list')}
    <div class="side-cta">
      <a class="btn-t" href="${D.links.mail}">Email <span aria-hidden="true">↗</span></a>
      <a class="btn-t" href="${D.links.telegram}" target="_blank" rel="noopener">Telegram <span aria-hidden="true">↗</span></a>
      <a class="btn-t" href="${D.links.cv}" target="_blank" rel="noopener">CV <span aria-hidden="true">↗</span></a>
    </div>`;

  // на узком экране плашки листаются вбок: сразу показываем открытый кейс

  /* ---------- справа: содержимое кейса прокручивается ---------- */
  const res = typeof p.results === 'string' ? { text: p.results } : p.results;
  const decisions = Array.isArray(p.decisions)
    ? `<ol class="m-decisions">${p.decisions.map(([h, t]) => `<li><b>${h}</b>${t}</li>`).join('')}</ol>`
    : `<p>${p.decisions}</p>`;
  // видео: без звука, по кругу; при «уменьшить движение» стоит на постере, запускается кнопкой
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // видео грузится, только когда подъезжает к экрану (на телефоне ролик кейса весит до 12 МБ); до этого виден постер
  const vid = (src, poster, alt) => `<video data-src="${src}" poster="${poster}" ${still ? 'controls' : 'loop'} muted playsinline preload="none" aria-label="${alt || p.name}"></video>`;
  // ряд фото по два: сверху минимум два места (заглушки), в середине кейса — только сами фото
  const media = (list, min, cls = '') => `<div class="cs-media${cls ? ' ' + cls : ''}">${[...Array(Math.max(min, list.length)).keys()].map(k => {
      const shot = list[k];
      if (shot && shot.video) return `<figure class="cs-shot">${vid(shot.video, shot.poster, shot.alt)}</figure>`;
      const [src, pos, alt] = Array.isArray(shot) ? shot : [shot];
      return `<figure class="cs-shot">${src
        ? `<img src="${src}" alt="${alt || (k ? p.name : (p.imgAlt || p.name))}"${pos ? ` style="object-position:${pos}"` : ''}${cls || k ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`
        : `<div class="ph" role="img" aria-label="${p.name}, image coming soon">${p.name}</div>`}</figure>`;
    }).join('')}</div>`;
  const wide = `<figure class="cs-wide">${p.video
        ? vid(...p.video)
        : p.wide
        ? `<img src="${p.wide[0]}" alt="${p.wide[2] || p.name}" loading="lazy" decoding="async">`
        : `<div class="ph" role="img" aria-label="${p.name}, image coming soon">${p.name}</div>`}</figure>`;
  $('#cs-main').innerHTML = `
    ${plates('cs-list cs-list--m')}
    <div class="cs-bar">
      <dl class="cs-meta">${p.meta.filter(([k]) => k !== 'Year').map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}${p.link
        ? `<div><dt>Link</dt><dd><a class="btn-t" href="${p.link[1]}"${ext(p.link[1])}>${p.link[0]}</a></dd></div>` : ''}</dl>
    </div>
    <header class="cs-head">
      <ul class="tags"><li class="tag-year">${year(p)}</li>${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
      <h1 class="cs-title${p.titleCase ? ' cs-title--set' : ''}">${p.titleCase || p.title}</h1>
      <p class="cs-sum">${p.tldr || p.problem}</p>
    </header>
    ${media(p.imgs || [p.img], 2)}
    <article class="cs-body" aria-label="Case details">
      <section class="m-block"><h2><span class="mk" aria-hidden="true"></span>Problem</h2><p>${p.problem}</p></section>
      <section class="m-block"><h2><span class="mk" aria-hidden="true"></span>Decisions</h2>${decisions}</section>
      ${p.imgsMid ? media(p.imgsMid, 0, 'cs-media--mid') : ''}
      ${p.wideLast ? '' : wide}
      ${res ? `<section class="m-block m-result"><h2><span class="mk mk--red" aria-hidden="true"></span>Results</h2><div>
        <p>${res.text}</p>
        ${res.stats ? `<ul class="m-stats">${res.stats.map(([n, l]) => `<li><b>${n}</b>${l}</li>`).join('')}</ul>` : ''}</div></section>` : ''}
      ${p.tradeoff ? `<section class="m-block"><h2><span class="mk" aria-hidden="true"></span>The tradeoff</h2><ul class="m-list">${p.tradeoff.map(([h, t]) => `<li><b>${h}</b>${t}</li>`).join('')}</ul></section>` : ''}
      ${p.wideLast ? wide : ''}
    </article>
    <nav class="cs-pn" aria-label="Other cases">${[[prev, 'Previous case', '←', 'cs-prev'], [next, 'Next case', '→', 'cs-next']].map(([q, k, arr, cls]) => `
      <a class="cs-pn-link ${cls}" href="${caseUrl(q)}" aria-label="${k}: ${q.name}"><span class="sl-btn" aria-hidden="true">${arr}</span><span class="cs-pn-k">${k}</span></a>`).join('')}
    </nav>
    <footer class="foot"><span>© 2026 Palina Markovich</span></footer>`;

  // шапка с метой: как только контент уходит под неё, фон становится полупрозрачным со стеклом
  const bar = $('.cs-bar');
  if (bar) {
    const stick = () => { const on = scrollY > 8; bar.classList.toggle('is-stuck', on); document.documentElement.classList.toggle('is-scrolled', on); };   // is-scrolled — стекло у шапки и таб-бара на планшете и телефоне
    stick();
    addEventListener('scroll', stick, { passive: true });
  }

  // таб-бар кейсов на планшете и телефоне: сразу показываем открытый кейс
  const tabs = $('.cs-list--m'), tabOn = tabs && tabs.querySelector('.is-on');
  const kept = sessionStorage.getItem('cs-tabs-x');   // где был таб-бар на прошлом кейсе — без скачка при переходе
  sessionStorage.removeItem('cs-tabs-x');
  if (tabs && kept !== null) tabs.scrollLeft = +kept;
  if (tabOn && tabs.scrollWidth > tabs.clientWidth) {
    const l = tabOn.getBoundingClientRect().left - tabs.getBoundingClientRect().left, r = l + tabOn.offsetWidth - tabs.clientWidth;
    if (kept === null || l < 8 || r > -8) tabs.scrollLeft += l < 8 || kept === null ? l - 8 : r + 8;   // слева или справа остаётся поле 8px
  }

  // «Tab pill»: красная плашка перетекает к выбранному кейсу. Два края — две пружины, как в оригинале:
  // край по ходу движения жёсткий (620/40), второй мягкий (170/19) — плашка тянется к табу и подбирает хвост.
  if (tabs && tabOn) {
    const pill = document.createElement('span');
    pill.className = 'cs-pill'; pill.setAttribute('aria-hidden', 'true');
    tabs.prepend(pill);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const S = x => ({ x, v: 0, t: x, k: 400, c: 30 });
    const tune = (s, k, c) => { s.k = k; s.c = reduce ? 2 * Math.sqrt(k) : c; };   // без отскока, если движение уменьшено
    const step = (s, dt) => { s.v += (-s.k * (s.x - s.t) - s.c * s.v) * dt; s.x += s.v * dt; };
    const A = S(tabOn.offsetLeft), B = S(tabOn.offsetLeft + tabOn.offsetWidth);
    const render = () => {
      pill.style.transform = `translateX(${A.x.toFixed(2)}px)`;
      pill.style.width = `${Math.max(0, B.x - A.x).toFixed(2)}px`;
    };
    const place = el => { pill.style.top = `${el.offsetTop}px`; pill.style.height = `${el.offsetHeight}px`; };
    place(tabOn); render();
    addEventListener('resize', () => { const on = tabs.querySelector('.is-on'); A.x = A.t = on.offsetLeft; B.x = B.t = on.offsetLeft + on.offsetWidth; place(on); render(); });

    let raf = 0, last = 0, go = null;
    const settled = s => Math.abs(s.x - s.t) < .5 && Math.abs(s.v) < 20;
    const loop = now => {
      const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
      for (let k = 0; k < 4; k++) { step(A, dt / 4); step(B, dt / 4); }
      render();
      if (settled(A) && settled(B)) { raf = 0; if (go) location.href = go; return; }
      raf = requestAnimationFrame(loop);
    };
    tabs.addEventListener('click', e => {
      const el = e.target.closest('.cs-plate');
      if (!el || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      if (el.classList.contains('is-on') && !go) return;
      const cur = tabs.querySelector('.is-on');
      const dir = el.offsetLeft > cur.offsetLeft ? 1 : -1;
      cur.classList.remove('is-on'); cur.removeAttribute('aria-current');
      el.classList.add('is-on'); el.setAttribute('aria-current', 'page');
      A.t = el.offsetLeft; B.t = el.offsetLeft + el.offsetWidth;
      if (dir > 0) { tune(B, 620, 40); tune(A, 170, 19); } else { tune(A, 620, 40); tune(B, 170, 19); }
      go = el.href;
      sessionStorage.setItem('cs-tabs-x', String(tabs.scrollLeft));
      setTimeout(() => { if (go) location.href = go; }, 900);   // страховка: перейти, даже если кадры не идут
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
  }

  // значения в шапке — не больше двух строк: колонка шириной чуть больше половины текста в одну строку,
  // если всё равно три строки — расширяется по 4px
  const rows = el => {
    const r = document.createRange();
    r.selectNodeContents(el);
    return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size;
  };
  // длинное значение (кроме ссылки) сразу делим на две ровные строки — так шапка помещается в один ряд
  const fitMeta = () => document.querySelectorAll('.cs-meta > div').forEach(col => {
    const dd = col.querySelector('dd');
    col.style.maxWidth = '';
    dd.style.whiteSpace = 'nowrap';
    const one = Math.ceil(dd.scrollWidth);
    dd.style.whiteSpace = '';
    if (one <= 160 && rows(dd) <= 2) return;
    if (dd.querySelector('a') && rows(dd) <= 2) return;
    for (let w = Math.ceil(one / 2) + 8; w < one + 4; w += 4) {
      col.style.maxWidth = `${w}px`;
      if (rows(dd) <= 2) break;
    }
  });

  /* видео кейса: источник ставится, когда ролик в 300px от экрана; без «уменьшить движение» — играет сам */
  const vids = [...document.querySelectorAll('video[data-src]')];
  const vidIO = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const v = e.target;
    vidIO.unobserve(v);
    v.src = v.dataset.src; v.removeAttribute('data-src');
    if (!still) { v.autoplay = true; v.play().catch(() => {}); }
  }), { rootMargin: '300px 0px' });
  vids.forEach(v => vidIO ? vidIO.observe(v) : (v.src = v.dataset.src));
})();
