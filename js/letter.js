/* Главная: письмо в левой колонке — одно предложение с полями, отправка через Web3Forms */
(() => {
  const { D, $ } = window.PM;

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
})();
