/* Параллакс при прокрутке, как на brunsohn-clean.vercel.app: картинка внутри рамки едет медленнее страницы.
   Пока рамка проходит экран снизу вверх, картинка сдвигается от −7% до +7% своей высоты; чтобы края не открывались,
   она чуть увеличена (×1.18). Используются отдельные свойства translate и scale, поэтому
   увеличение при наведении (transform) и прочие анимации не ломаются.
   При «уменьшить движение» ничего не делаем. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const SEL = '.cs-shot img, .cs-shot video, .xp-m-shot img';   // обложки карточек не трогаем: увеличение для запаса меняло их кадр
  const RANGE = .07, SCALE = 1.18;   // сдвиг ±7% высоты картинки < запас от увеличения (9% с каждой стороны)
  let items = [], raf = 0;

  const collect = () => {
    items = [...document.querySelectorAll(SEL)].map(el => {
      el.style.scale = SCALE;
      el.style.willChange = 'translate';
      return { el, frame: el.parentElement };
    });
  };

  const update = () => {
    raf = 0;
    const vh = innerHeight;
    for (const { el, frame } of items) {
      const r = frame.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100 || !r.height) continue;   // вне экрана — не трогаем
      const p = (vh - r.top) / (vh + r.height);                          // 0 — рамка внизу экрана, 1 — ушла вверх
      const y = (Math.min(1, Math.max(0, p)) - .5) * 2 * RANGE * el.offsetHeight;
      el.style.translate = `0 ${y.toFixed(1)}px`;
    }
  };
  const tick = () => { if (!raf) raf = requestAnimationFrame(update); };

  const start = () => { collect(); update(); };
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', tick);
  // карточки и фото рисуются скриптами страницы — собираем после них и ещё раз после загрузки картинок
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
  start();
})();
