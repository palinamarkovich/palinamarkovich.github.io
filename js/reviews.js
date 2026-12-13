/* Главная: отзывы — строки, общий кадр с фото автора; на планшете и телефоне всё развёрнуто и без анимаций */
(() => {
  const { D, $, initials, onWidthResize } = window.PM;

  /* ---------- отзывы: строки как в референсе. Одно фото прилипает посередине и меняется на автора активной строки;
     активная строка (по прокрутке или под мышью) разворачивается: чей отзыв над заголовком и отзыв целиком ---------- */
  const rvBox = $('#rv');
  const rvPh = (r, cls) => `<span class="${cls}${r.avatarLogo ? ` ${cls}--logo` : ''}" aria-hidden="true">${r.avatar ? `<img src="${r.avatar}" alt="" loading="lazy" decoding="async">` : `<span>${initials(r.name)}</span>`}</span>`;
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
  onWidthResize(rvClamp);   // пересчёт только при смене ширины, не от панели адреса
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
})();
