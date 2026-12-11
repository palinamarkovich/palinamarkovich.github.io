/* Palina Markovich — concept C, страница всех работ. Весь текст приходит из content.js. */
(() => {
  document.documentElement.classList.add('js');
  const D = window.PORTFOLIO;
  const $ = s => document.querySelector(s);

  /* те же работы и тот же порядок, что на главной: полные кейсы, затем личные проекты */
  const all = [
    ...D.cases.map(c => ({ ...c, personal: false, img: c.cardImg || c.img })),   // у кейсов на карточке — своя обложка (cardImg)
    ...D.projects.map(p => ({
      ...p, personal: true, tldr: null,
      title: (p.meta.find(([k]) => k === 'Product' || k === 'Project') || [])[1] || p.name,   // «ArtPass, art events app»
      img: p.cardImg || p.img || (p.imgs && p.imgs[0] && p.imgs[0][0]),
      imgAlt: p.imgAlt || (p.imgs && p.imgs[0] && p.imgs[0][2])
    }))
  ];
  const caseUrl = q => `case.html?id=${q.id}`;

  /* разметка как в карточках главной */
  const year = q => (q.meta.find(([k]) => k === 'Year') || [])[1] || '';
  const kindDot = q => `<span class="dot ${q.personal ? 'dot--own' : 'dot--com'}" aria-hidden="true"></span>`;
  const initials = n => n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const logo = q => {
    const l = q.logo || {};
    const st = [l.bg && `--lg:${l.bg}`, l.fg && `--lg-fg:${l.fg}`, l.scale && `--lg-s:${l.scale}`].filter(Boolean).join(';');
    return `<span class="logo"${st ? ` style="${st}"` : ''} aria-hidden="true">${l.img ? `<img src="${l.img}" alt="">` : (l.mark || initials(q.name))}</span>`;
  };
  // обложка карточки: на телефоне — уменьшенная копия 640px (в 2–3 раза легче), на широких экранах — полная 1230px
  const cardSet = src => {
    const m = /^(.*-card)\.jpg(\?.*)?$/.exec(src || '');
    return m ? ` srcset="${m[1]}-640.jpg 640w, ${m[1]}-960.jpg 960w, ${src} 1230w" sizes="(max-width: 680px) 92vw, 40vw"` : '';
  };
  const card = (p, i) => `
    <article class="card" id="${p.id}" data-i="${i}">
      <div class="card-in">
      <div class="card-media">${p.img
        ? `<img src="${p.img}"${cardSet(p.img)} alt="${p.imgAlt || p.name}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`
        : `<div class="ph" role="img" aria-label="${p.name}, image coming soon">${p.name}</div>`}</div>
      <div class="card-body">
        <div class="card-id"><span class="card-brand">${logo(p)}<span class="card-who"><b>${p.name}</b><span class="k">${kindDot(p)}${p.kind}</span></span></span>
          <a class="card-open" href="${caseUrl(p)}" aria-label="Open case: ${p.name}"><span aria-hidden="true">→</span></a></div>
        <h3>${p.title}</h3>
        <p class="card-sum">${p.tldr || p.problem}</p>
        <ul class="tags"><li class="tag-year">${year(p)}</li>${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
      <span class="card-ov" aria-hidden="true"></span>
      </div>
    </article>`;

  /* ---------- слева: назад на главную и ссылки; на узком экране — закреплённая шапка ---------- */
  $('#wk-side').innerHTML = `
    <div class="side-top"><a class="cs-back" href="index.html#works"><span aria-hidden="true">←</span> Home</a></div>
    <div class="side-cta">
      <a class="btn-t" href="${D.links.mail}">Email <span aria-hidden="true">↗</span></a>
      <a class="btn-t" href="${D.links.telegram}" target="_blank" rel="noopener">Telegram <span aria-hidden="true">↗</span></a>
      <a class="btn-t" href="${D.links.cv}" target="_blank" rel="noopener">CV <span aria-hidden="true">↗</span></a>
    </div>`;

  /* ---------- справа: заголовок и все работы ---------- */
  $('#wk-main').innerHTML = `
    <header class="cs-head">
      <h1 class="cs-title">All works</h1>
      <p class="cs-sum">${D.cases.length} commercial cases and ${D.projects.length} personal projects.</p>
    </header>
    <div class="works-list">${all.map(card).join('')}</div>
    <footer class="foot"><span>© 2026 Palina Markovich</span></footer>`;

  // вся карточка ведёт на страницу кейса; ссылка «Open case» внутри — для клавиатуры
  document.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const c = e.target.closest('.card');
    if (c) location.href = caseUrl(all[+c.dataset.i]);
  });

  /* как на главной: от 681px обложка всегда слева, текст справа, карточка растёт по тексту; стопка — только на телефоне */
  const tabletCards = matchMedia('(min-width: 681px)');
  const cardFit = () => {
    const root = document.documentElement, ins = [...document.querySelectorAll('.card-in')];
    if (!ins.length) return;
    root.classList.remove('cards-stack');
    if (tabletCards.matches) return;
    const over = ins.some(c => {
      const b = c.querySelector('.card-body'), tg = c.querySelector('.tags'), t = tg && tg.offsetParent ? tg : c.querySelector('.card-sum');
      return t.getBoundingClientRect().bottom + parseFloat(getComputedStyle(b).paddingBottom) > c.getBoundingClientRect().bottom + 1;
    });
    root.classList.toggle('cards-stack', over);
  };
  let fitTick = 0;
  addEventListener('resize', () => { cancelAnimationFrame(fitTick); fitTick = requestAnimationFrame(cardFit); });
  cardFit();
  document.fonts && document.fonts.ready.then(cardFit);
})();
