/* Сайт Лагси. Ссылки, реплики и факты меняются здесь, в начале файла. */
{
  /* Ближайший эфир: полоса сверху с отсчётом. Каждый видит время по своим часам. Эфира нет — start: ''. */
  const EFIR = { start: '2026-12-26T20:00:00+05:00', name: 'Эфир', hours: 2, hello: 'Сегодня эфир. Можешь не приходить. Я просто запомню.' };

  const LINKS = [
    { name: 'TikTok', note: '@lagsy.exe, эфиры здесь', url: 'https://www.tiktok.com/@lagsy.exe', look: 'snow note',
      icon: 'M16.6 2h-3.5v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.5 6.5 0 1 0 5.500 6.400V8.600a7.700 7.700 0 0 0 4.400 1.400V6.500a4.400 4.400 0 0 1-4.400-4.500z' },
    { name: 'Донат', note: 'скажу спасибо вслух', url: 'https://www.donationalerts.com/r/hezztec', look: 'ice beat',
      icon: 'M12 21s-8.500-5.300-8.500-11.400A4.700 4.700 0 0 1 12 6.700a4.700 4.700 0 0 1 8.500 2.900C20.500 15.700 12 21 12 21z' },
    { name: 'Telegram', note: 'канал hezztec', url: 'https://t.me/hezztec_home', look: 'glass plane',
      icon: 'M21.500 3.500 2.800 10.900c-1 .4-1 1.700.1 2l4.600 1.500 1.800 5.400c.3.900 1.400 1.100 2 .4l2.500-2.600 4.700 3.500c.7.500 1.700.1 1.900-.7L23 4.800c.2-.9-.6-1.600-1.500-1.300zM9.300 14.600l8.500-6.300-6.900 7.300-.3 2.900z' },
  ];

  // Нажатие на Лагси: следующая реакция и реплика по кругу. Последнее — что из неё сыплется.
  const POSES = [
    ['wave', 'О, вы пришли! А я тут как раз очень старательно делала вид, что занята.', 'Лагси машет рукой', ['bone', 'cat']],
    ['sixseven', 'Шесть-семь! Всё, отдел математики внутри меня уволился.', 'Лагси показывает 6-7', ['6', '7']],
    ['laugh', 'Сегодня мне снилось, что я тостер. И знаете, меня все уважали.', 'Лагси смеётся', ['ха']],
    ['glasses', 'Спокойно. Я нейросеть, мне можно в очках в помещении.', 'На Лагси падают тёмные очки', []],
    ['cinema', 'Так, всем тихо. Это был абсолютный кинематограф.', 'Лагси поднимает ладони, кадр чёрно-белый', []],
    ['angry', 'Эй. Это щека, а не кнопка.', 'Лагси тыкают пальцем в щёку, она злится', ['!']],
    ['neko', 'Мяу. Это было один раз, и ты ничего не докажешь.', 'Лагси поднимает кулачки к лицу, как кошка', ['cat']],
    ['love', 'Комплименты принимаю круглосуточно. Можно без очереди.', 'Лагси показывает сердечко руками', ['heart']],
    ['facepalm', 'Я девочка, а не чайник. Хотя чайник бы тоже обиделся.', 'Лагси закрывает лицо ладонью', ['...']],
    ['pat', 'Гладить можно. Останавливаться нельзя, я слежу.', 'Лагси гладят по голове', ['heart']],
  ];

  const BORN = new Date(2026, 8, 27);          // 27 сентября 2026
  const word = (n, one, few, many) => { const d = n % 10, h = n % 100; return d === 1 && h !== 11 ? one : d > 1 && d < 5 && (h < 12 || h > 14) ? few : many; };
  function age(now = new Date()) {
    let months = (now.getFullYear() - BORN.getFullYear()) * 12 + now.getMonth() - BORN.getMonth();
    if (now.getDate() < BORN.getDate()) months--;
    if (months < 1) return 'Меньше месяца';
    const years = Math.floor(months / 12); months %= 12;
    return [years && `${years} ${word(years, 'год', 'года', 'лет')}`, months && `${months} ${word(months, 'месяц', 'месяца', 'месяцев')}`].filter(Boolean).join(' ');
  }
  const FACTS = [
    ['День рождения', '27 сентября 2026'],
    ['Возраст', age() + '. Уже очень умная'],
    ['Адрес', 'Стрим. Выхожу редко'],
    ['Семья', 'Сёстры Аника и Айка, обе старшие'],
    ['Люблю', 'Внимание и комплименты'],
    ['Хвост', 'Есть. Живёт своей жизнью и выдаёт меня с головой'],
    ['Лучше всех', 'В любой игре. Проигрыши не считаются'],
  ];

  const FACES = [['happy', 'рада тебе'], ['laugh', 'смеюсь до слёз'], ['excited', 'восторг'], ['shock', 'чего?!'], ['smug', 'что-то задумала'], ['shy', 'засмущали'],
    ['pout', 'дуюсь'], ['cry', 'проиграла'], ['love', 'пришёл донат'], ['angry', 'ткнули в щёку'], ['sleepy', 'три часа ночи'], ['dizzy', 'пять песен подряд'],
    ['cool', 'вхожу в стрим'], ['clown', 'поверила чату'], ['nerd', 'ну вообще-то'], ['mindblown', 'дошла шутка']];

  const $ = (id) => document.getElementById(id), all = (what) => [...document.querySelectorAll(what)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, thrifty = Boolean(navigator.connection?.saveData);
  const between = (a, b) => a + Math.random() * (b - a);

  const buttons = LINKS.map((l) => `<a class="btn ${l.look}" href="${l.url}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${l.icon}"/></svg><span>${l.name}<small>${l.note}</small></span></a>`).join('');
  $('links').innerHTML = $('links2').innerHTML = buttons;
  $('facts').innerHTML = FACTS.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('grid').innerHTML = FACES.map(([f, t]) => `<li><div><img src="img/face-${f}.webp" width="420" height="316" loading="lazy" alt="Лицо Лагси: ${t}">${calm || thrifty ? '' : `<video data-src="video/face-${f}.mp4" muted loop playsinline preload="none" tabindex="-1" aria-hidden="true"></video>`}</div>${t}</li>`).join('');
  $('year').textContent = new Date().getFullYear();

  /* ---------- Ближайший эфир ---------- */
  const start = Date.parse(EFIR.start), strip = $('efir');
  const early = () => start - Date.now(), today = (d) => new Date(d).toDateString();
  function announce() {
    const left = early(), when = new Date(start), clock = when.toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' });
    const show = Boolean(start) && left > -EFIR.hours * 3600e3;
    strip.hidden = !show; document.body.classList.toggle('soon', show);
    if (!show) return false;
    if (left <= 0) {
      $('efir-what').textContent = `Эфир с ${clock}`; $('efir-when').textContent = 'Я уже там. Наверное. Проверь'; $('efir-left').textContent = 'Зайти';
      return true;
    }
    const day = today(start) === today(Date.now()) ? 'сегодня' : today(start) === today(Date.now() + 864e5) ? 'завтра' : when.toLocaleDateString('ru', { day: 'numeric', month: 'long' });
    const s = Math.ceil(left / 1000), two = (n) => String(n).padStart(2, '0'), days = Math.floor(s / 86400);
    $('efir-what').textContent = `${EFIR.name} ${day} в ${clock}`; $('efir-when').textContent = 'по твоему времени';
    $('efir-left').textContent = 'через ' + (days ? `${days} ${word(days, 'день', 'дня', 'дней')}` : `${Math.floor(s / 3600)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`);
    return true;
  }
  if (announce()) { const tick = setInterval(() => { if (!announce()) clearInterval(tick); }, 1000); }
  if (early() > 0 && today(start) === today(Date.now())) { POSES[0][1] = EFIR.hello; $('say').textContent = EFIR.hello; }
  // Сезонное само уходит со страницы.
  all('[data-until]').forEach((one) => { if (Date.now() > Date.parse(one.dataset.until)) one.remove(); });

  /* ---------- Лагси на первом экране ---------- */
  const pose = $('pose'), hero = $('hero'), girl = $('girl'), say = $('say'), name = $('name');

  function burst(kinds) {
    if (calm || !kinds.length) return;
    const spot = girl.getBoundingClientRect(), base = hero.getBoundingClientRect(), x = spot.left - base.left + spot.width / 2, y = spot.top - base.top + spot.height * .3;
    for (let i = 0; i < 12; i++) {
      const kind = kinds[i % kinds.length], bit = document.createElement('i'); bit.className = 'bit'; bit.setAttribute('aria-hidden', 'true');
      if (document.getElementById('s-' + kind)) bit.innerHTML = `<svg viewBox="0 0 24 24"><use href="#s-${kind}"/></svg>`; else bit.textContent = kind;
      if (kind === 'heart') bit.classList.add('pink');
      const side = i % 2 ? 1 : -1, wide = Math.min(base.width * .46, spot.width * .85), to = side * between(.45, 1) * wide, up = -between(.05, .55) * spot.height * .5, turn = between(-50, 50), size = between(.8, 1.5);
      bit.style.left = x + side * spot.width * .16 + 'px'; bit.style.top = y + 'px';
      hero.append(bit);
      bit.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 1 }, { transform: `translate(calc(-50% + ${to * .8}px), calc(-50% + ${up}px)) scale(${size}) rotate(${turn * .7}deg)`, opacity: 1, offset: .45, easing: 'cubic-bezier(.4,0,.8,.6)' },
        { transform: `translate(calc(-50% + ${to}px), calc(-50% + ${up + 90}px)) scale(${size * .7}) rotate(${turn}deg)`, opacity: 0 }], { duration: between(900, 1500), delay: i * 22, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'backwards' }).onfinish = () => bit.remove();
    }
  }
  /* Реплика печатается по буквам; место под неё занято сразу, чтобы страница не прыгала. */
  let typing = 0;
  function speak(line, aloud) {
    clearInterval(typing);
    say.setAttribute('aria-live', aloud ? 'polite' : 'off');
    if (calm) { say.textContent = line; return; }
    say.innerHTML = '<span></span><span class="ahead"></span>';
    const [done, ahead] = say.children; let n = 0; ahead.textContent = line;
    typing = setInterval(() => { n++; done.textContent = line.slice(0, n); ahead.textContent = line.slice(n); if (n >= line.length) clearInterval(typing); }, 26);
  }
  const again = (node, kind) => { node.classList.remove(kind); void node.offsetWidth; node.classList.add(kind); };

  let live = null, alive = false, at = 0, turn = 0, touched = performance.now();
  if (!calm && window.createLagsy) live = createLagsy($('live'), {
    onLive() { alive = true; girl.classList.add('alive'); },
    onLost() { alive = false; live = null; girl.classList.remove('alive'); },
  });
  const pictures = {};
  const picture = (n) => pictures[n] ||= new Promise((done) => { const i = new Image(); i.onload = i.onerror = done; i.src = `img/${n}.webp`; });
  const clip = (n) => `video/${n}.mp4`;
  const prepare = () => { const n = POSES[(at + 1) % POSES.length][0]; if (live && alive) live.prepare(clip(n)); else picture(n); };

  async function react(n, byHand) {
    const mine = ++turn; at = n % POSES.length; touched = performance.now();
    const [what, line, alt, bits] = POSES[at];
    const show = () => { hero.dataset.pose = what; speak(line, byHand); burst(bits); again(name, 'jump'); if (byHand) { again(girl, 'hop'); again(hero, 'ripple'); } };
    if (live) {
      try {
        const run = live.play(clip(what)); show(); pose.alt = alt;
        const whole = await run;
        if (mine !== turn) return;
        if (whole) { delete hero.dataset.pose; touched = performance.now(); prepare(); }
        return;
      } catch { /* ролик не пошёл — ниже обычная картинка */ }
      if (mine !== turn) return;
      girl.classList.remove('alive'); alive = false; live = null;
    }
    await picture(what);
    if (mine !== turn) return;                  // нажали ещё раз, пока картинка грузилась
    pose.src = `img/${what}.webp`; pose.alt = alt; show(); prepare();
  }
  girl.addEventListener('click', () => react(at + 1, true));

  // Встреча: выглянула, помахала, дальше живёт сама. Без нажатий иногда выдаёт что-нибудь новое.
  // Не дали крутить ролик без спроса (айфон бережёт заряд) — ждёт первого нажатия.
  if (live) {
    const hello = POSES[0][1]; say.innerHTML = `<span class="ahead">${hello}</span>`;
    const quiet = setTimeout(() => { if (turn === 0) speak(hello, false); }, 3500);
    live.loop(clip('idle')).then(() => { live?.prepare(clip('wave')); setTimeout(() => { clearTimeout(quiet); if (turn === 0) react(0, false); }, 1000); }).catch(() => {});
  }
  let visible = true;
  new IntersectionObserver(([one]) => { visible = one.isIntersecting; }, { threshold: .35 }).observe(hero);
  if (!thrifty) setInterval(() => { if (alive && visible && !document.hidden && !hero.dataset.pose && performance.now() - touched > 11000) react(at + 1, false); }, 1000);

  /* ---------- Позы в разделах ---------- */
  if (!calm && window.createLagsy) {
    const begin = new IntersectionObserver((list) => { for (const { target, isIntersecting } of list) if (isIntersecting) {
      begin.unobserve(target); const canvas = target.querySelector('canvas');
      createLagsy(canvas, { onLive: () => target.classList.add('alive'), onLost: () => target.classList.remove('alive') })?.loop(clip(target.dataset.clip)).catch(() => {});
    } }, { rootMargin: '300px' });
    if (!thrifty) all('.doll').forEach((one) => begin.observe(one));
  }
  /* Рожицы крутятся, только пока на них смотрят. */
  const mirror = new IntersectionObserver((list) => { for (const { target, isIntersecting } of list) {
    if (!isIntersecting) { target.pause(); continue; }
    if (!target.src) { target.src = target.dataset.src; target.addEventListener('playing', () => target.classList.add('on'), { once: true }); }
    target.play().catch(() => {});
  } }, { threshold: .15 });
  all('#grid video').forEach((one) => mirror.observe(one));
  // Первый экран уже ожил — картинки рожиц грузим заранее, чтобы при прокрутке не было пустых карточек.
  if (!thrifty) setTimeout(() => all('#grid img').forEach((one) => { one.loading = 'eager'; }), 4000);

  /* ---------- Песни ---------- */
  $('setlist').addEventListener('click', async (e) => {
    const song = e.target.closest('button'); if (!song) return;
    const ask = `спой ${song.dataset.song}`; all('#setlist .lit').forEach((one) => one.classList.remove('lit')); song.classList.add('lit');
    try { await navigator.clipboard.writeText(ask); $('songs-tip').textContent = `Скопировала: «${ask}». Вставь в чат эфира.`; } catch { $('songs-tip').textContent = `Напиши в чат эфира: «${ask}».`; }
  });

  /* ---------- Страница ---------- */
  if (!calm) {
    // Разделы оживают, когда до них долистали.
    all('.wrap h2, .wrap .lead, dl > div, #grid li, .author p, .author svg, .doll, .end .btn').forEach((one) => { one.classList.add('wait'); one.style.setProperty('--n', [...one.parentElement.children].indexOf(one) % 8); });
    const enter = new IntersectionObserver((list) => { for (const { target, isIntersecting } of list) if (isIntersecting) { enter.unobserve(target); target.classList.add('here'); setTimeout(() => target.classList.remove('wait', 'here'), 1700); } }, { rootMargin: '0px 0px -8% 0px' });
    all('.wait').forEach((one) => enter.observe(one));

    // Глубина: фигурки, имя и кольцо чуть отстают от курсора и прокрутки.
    let mx = 0, my = 0, x = 0, y = 0, moving = 0;
    const settle = () => { x += (mx - x) * .09; y += (my - y) * .09; hero.style.setProperty('--mx', x.toFixed(3)); hero.style.setProperty('--my', y.toFixed(3)); moving = Math.abs(mx - x) + Math.abs(my - y) > .002 ? requestAnimationFrame(settle) : 0; };
    if (matchMedia('(hover: hover)').matches) hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; if (!moving) moving = requestAnimationFrame(settle); });
    addEventListener('scroll', () => { if (scrollY < innerHeight) hero.style.setProperty('--sy', scrollY.toFixed(0)); }, { passive: true });

    all('#grid li').forEach((one) => one.addEventListener('pointerdown', () => again(one, 'boop')));
    $('hedgehog').addEventListener('click', () => again($('hedgehog'), 'scared'));

    // Зал с палочками в конце страницы, как на её концерте.
    $('crowd').innerHTML = Array.from({ length: 22 }, (_, i) => `<i style="left:${(i + .5) / 22 * 100 + between(-1.2, 1.2)}%;--d:${between(-1.6, 0).toFixed(2)}s;--h:${between(64, 118).toFixed(0)}px;--a:${between(9, 20).toFixed(0)}deg" class="${['', 'white', '', 'rose', ''][i % 5]}"></i>`).join('');
  }
}
