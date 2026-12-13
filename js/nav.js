/* Главная: красная колонка, оглавление-барабан и появление блоков при прокрутке. Подключается последним */
(() => {
  const { $, reduceMotion } = window.PM;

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
  const drumReduce = reduceMotion.matches;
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
})();
