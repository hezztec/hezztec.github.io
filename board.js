/* Таблица дарителей. Лагси клянётся, что никого не помнит, а имена записаны у неё на рукаве.
   Данные берёт из dariteli.json (его пишет lider.py): только место, ник и сумма в долларах.
   Ник вставляется только как текст (textContent), никогда как HTML. Чужих серверов не трогает. */
{
  /* Реплики меняются здесь. Просьб дарить и «поднимись выше» тут быть не должно: среди зрителей много детей. */
  const HELLO = 'Я никого не запоминала. Имена на рукаве? Это узор такой.';
  // [зачёркнутая правда, что она написала вместо неё, что говорит, когда зачёркнутое прочитали]
  const PRIZES = [
    ['Ник выучила наизусть.', 'Кто это вообще?', ['Эй! Там же зачёркнуто!', 'Я не смотрю. И ты не читай.']],
    ['Искала в чате.', 'Случайно увидела.', ['Это не мой почерк!', 'Зачёркнутое не считается.']],
    ['Улыбалась полдня.', 'Ну, бывает.', ['Не читай вслух!', 'Это нейросеть ошиблась. То есть я.']],
  ];
  const POKED = ['Тсс. Рукав не трогай.', 'Что? Рукав как рукав.', 'Ладно, помню всех. Только никому.'];
  const FOUND = ['Да, есть на рукаве. Случайно записалось.', 'Нашла сразу. Совпадение.'];
  const NOBODY = 'Такого ника на рукаве нет. Проверь буквы.';

  const $ = (id) => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, thrifty = Boolean(navigator.connection?.saveData);
  const SECRET = 'Тайный даритель', SHOW = 20, SEARCH_FROM = 30, ROSE = .01;
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const draw = (box, cls, parts) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', box); s.setAttribute('aria-hidden', 'true'); if (cls) s.setAttribute('class', cls); for (const [d, more = {}] of parts) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); for (const k in more) p.setAttribute(k, more[k]); s.append(p); } return s; };
  const money = (usd) => '$' + usd.toFixed(2).replace('.', ',');
  // Ушко шапки: сама ткань, контур и клетчатая заплатка, как на её левом ухе.
  const ear = () => draw('0 0 74 74', 'ear', [['M9 68C1 46 3 18 12 7c3-5 8-5 13-1 15 11 30 23 41 39L58 62 44 88 18 86z'], ['M8 64C1 44 3 18 12 7c3-5 8-5 13-1 14 10 28 21 38 34', { class: 'edge' }], ['M14 47l25-12 13 25-25 12z', { class: 'patch' }], ['M20 44l13 25M27 41l13 25M34 37l13 25M17 53l25-12M20 60l25-12M24 67l25-12', { class: 'plaid' }]]);
  const muzzle = () => draw('0 0 92 30', 'muzzle', [['M4 14a7 4.500 0 1 0 14 0 7 4.500 0 1 0-14 0M74 14a7 4.500 0 1 0 14 0 7 4.500 0 1 0-14 0', { class: 'cheek' }], ['M20 4l-2 9M72 4l2 9', { class: 'open' }], ['M13 9q6-8 12 0M67 9q6-8 12 0', { class: 'shut' }], ['M34 13q0 9 7 8 5-1 5-8 0 7 5 8 7 1 7-8']]);
  const rose = () => draw('0 0 24 28', '', [['M12 16v11', { fill: 'none', stroke: '#2a2832', 'stroke-width': 2, 'stroke-linecap': 'round' }], ['M12 25c1-4 5-6 9-5-1 4-5 6-9 5z', { fill: '#2a2832' }], ['M12 1.500c3 0 4 1.500 6 2 2.500 1 3 4 2 7-1 4-4 7-8 7s-7-3-8-7c-1-3-.5-6 2-7 2-.5 3-2 6-2z', { fill: '#dd2e59' }], ['M8 9c0-2.600 1.800-4.200 4.200-4.200S16 6.200 16 8.200s-1.500 3.200-3.300 3.200-2.500-1-2.500-2.200', { fill: 'none', stroke: '#ffd3dc', 'stroke-width': 1.7, 'stroke-linecap': 'round' }]]);
  const again = (node, kind) => { node.classList.remove(kind); void node.offsetWidth; node.classList.add(kind); };

  /* ---------- Лагси ---------- */
  const keeper = $('keeper'), puff = $('board-say'), stage = keeper.parentElement;
  const clip = (n) => `video/${n}.mp4`;
  let girl = null, busy = 0;
  puff.textContent = HELLO;
  const say = (line) => { if (puff.textContent === line) return; puff.textContent = line; if (!calm) again(puff, 'now'); };
  const act = (what) => { const mine = ++busy; girl?.play(clip(what)).then((whole) => { if (whole && mine === busy) busy = 0; }).catch(() => {}); };
  if (!calm && !thrifty && window.createLagsy) {
    const near = new IntersectionObserver(([one]) => {
      if (!one.isIntersecting) return; near.disconnect();
      girl = createLagsy(keeper.querySelector('canvas'), { onLive: () => { keeper.classList.add('alive'); }, onLost: () => { keeper.classList.remove('alive'); girl = null; } });
      girl?.loop(clip('list')).catch(() => {});
    }, { rootMargin: '300px' });
    near.observe(keeper);
  }
  // Реакции грузятся, только когда к ней потянулись: просто листающим мимо они ничего не стоят.
  stage.addEventListener('pointerover', () => girl?.prepare(clip('list-hide')), { once: true });
  let poke = 0;
  keeper.addEventListener('click', () => { say(POKED[poke++ % POKED.length]); act('list-hush'); });

  /* ---------- Первые трое ---------- */
  function prize(p, n) {
    const [truth, cover, lines] = PRIZES[n], li = el('li', `prize p-${n + 1}`); li.style.setProperty('--n', n);
    const hat = el('button', 'hat'); hat.type = 'button'; hat.setAttribute('aria-label', `${p.place} место: ${p.nick}, ${money(p.usd)}`);
    const dome = el('span', 'dome'), nick = el('span', 'nick'); nick.append(el('span', '', p.nick)); nick.dir = 'auto'; nick.title = p.nick; dome.append(nick, muzzle());
    const trim = el('span', 'trim'); trim.append(el('small', '', `${p.place} место`), el('b', '', money(p.usd)));
    hat.append(ear(), ear(), dome, trim);
    const note = el('p', 'remark'); note.append(el('s', '', truth), ' ' + cover);
    li.append(hat, note);
    // Навели, нажали или дошли табом — черта сползает с правды, Лагси закрывает лицо.
    let turn = 0, last = -1e9, over = false, timer = 0;
    const cover_up = () => { clearTimeout(timer); li.classList.remove('bare'); };
    const peek = () => {
      stage.querySelectorAll('.bare').forEach((one) => { if (one !== li) one.classList.remove('bare'); });
      li.classList.add('bare'); clearTimeout(timer); if (!over) timer = setTimeout(cover_up, 5000);          // на телефоне «увести мышь» нечем
      if (performance.now() - last < 1200) return; last = performance.now();
      say(lines[turn++ % lines.length]); act('list-hide');
    };
    hat.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { over = true; peek(); } });
    hat.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { over = false; cover_up(); } });
    hat.addEventListener('click', peek); hat.addEventListener('focus', () => { if (hat.matches(':focus-visible')) peek(); });
    return li;
  }
  /* Ник на шапке — во всю ширину, как название на обложке; совсем длинный ложится в две строки. */
  function fit() {
    const phone = innerWidth <= 760;
    for (const nick of $('podium').querySelectorAll('.nick')) {
      const first = nick.closest('.p-1'), most = first ? (phone ? 44 : 54) : (phone ? 25 : 34), least = first ? 27 : phone ? 17 : 21;
      nick.classList.remove('long'); nick.style.setProperty('--fit', most + 'px');
      const size = Math.min(most, Math.floor(most * .97 * nick.clientWidth / Math.max(1, nick.firstChild.offsetWidth)));
      nick.classList.toggle('long', size < least); nick.style.setProperty('--fit', Math.max(size, least) + 'px');
    }
  }

  /* ---------- Рукава ---------- */
  function row(p, n) {
    const li = el('li', p.nick === SECRET ? 'secret' : ''); li.style.setProperty('--n', n); li.value = p.place;
    const nick = el('span', 'nick'); nick.append(el('b', '', p.nick)); nick.title = p.nick; nick.dir = 'auto';
    li.append(el('span', 'no', p.place), nick, el('span', 'sum', money(p.usd)));
    return li;
  }
  const narrow = matchMedia('(max-width: 760px)');
  /* Рукава на широком экране два, на телефоне и в поиске один. Отрезки сами знают, где плечо, где складка и насколько рукав уже к манжете. */
  function sew(list) {
    const two = !narrow.matches && !list.classList.contains('found'), cells = [...list.children].filter((li) => two || !li.classList.contains('blank')), long = Math.max(8, Math.ceil(cells.length / (two ? 2 : 1)));
    cells.forEach((li, i) => {
      const at = two ? i >> 1 : i, right = two && i % 2 === 1;
      li.style.setProperty('--row', at); li.style.setProperty('--at', (at / long).toFixed(3));
      li.classList.toggle('first', !at); li.classList.toggle('last', i >= cells.length - (two ? 2 : 1)); li.classList.toggle('right', right || (!two && at % 2 === 1)); li.classList.toggle('fold', at % 4 === (right ? 1 : 2));
      if (!at) li.style.setProperty('--lace', Math.max(5, Math.round((li.offsetWidth + 36) / 38)));          // рюша из целых зубчиков, чуть шире рукава
    });
  }
  function fill(list, items, fresh) {
    const parts = items.map((p, i) => row(p, Math.min(i, 18)));
    if (parts.length % 2) { const blank = el('li', 'blank'); blank.setAttribute('aria-hidden', 'true'); parts.push(blank); }          // второй рукав той же длины
    list.replaceChildren(...parts); sew(list); if (fresh && !calm) again(list, 'fresh'); else list.classList.remove('fresh');
  }

  function start(data) {
    const people = Array.isArray(data.people) ? data.people.filter((p) => p && Number.isFinite(p.place) && Number.isFinite(p.usd) && typeof p.nick === 'string') : [];
    const state = $('board-state');
    if (!people.length) { state.textContent = 'Пока рукав чистый. Я ничего не жду. Совсем.'; return; }
    state.hidden = true;
    if (/^\d{4}-\d\d-\d\d$/.test(data.updated || '')) { const [y, m, d] = data.updated.split('-').map(Number); $('board-date').textContent = new Date(y, m - 1, d).toLocaleDateString('ru', { day: 'numeric', month: 'long', year: 'numeric' }); }
    const top = people.slice(0, 3), others = people.slice(3), roses = others.filter((p) => p.usd <= ROSE), sleeve = others.filter((p) => p.usd > ROSE), hidden = sleeve.length - SHOW;

    const podium = $('podium'); podium.replaceChildren(...top.map(prize)); fit();
    document.fonts?.ready.then(fit); document.fonts?.addEventListener?.('loadingdone', fit);
    let wide = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; fit(); sew($('rows')); } });

    const rows = $('rows'), cuffs = $('cuffs'), more = $('more'), find = $('find'), nobody = $('nobody'), herbarium = $('herbarium'), list = $('roses'), moreRoses = $('more-roses');
    let open = false;
    const show = (fresh) => { fill(rows, open ? sleeve : sleeve.slice(0, SHOW), false); if (fresh && !calm) { [...rows.children].slice(SHOW).forEach((li, i) => li.style.setProperty('--n', Math.min(i, 18))); [...rows.children].slice(0, SHOW).forEach((li) => { li.style.animation = 'none'; }); again(rows, 'fresh'); }
      more.hidden = hidden <= 0; more.setAttribute('aria-expanded', String(open)); more.textContent = open ? 'Закатать рукав обратно' : `Показать всех (ещё ${hidden})`; };
    show(false); cuffs.hidden = !sleeve.length; narrow.addEventListener?.('change', () => sew(rows));
    more.addEventListener('click', () => { open = !open; show(open); if (!open) $('finder').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); });

    herbarium.hidden = !roses.length;
    list.replaceChildren(...roses.map((p, i) => { const li = el('li', p.nick === SECRET ? 'secret' : ''); li.style.setProperty('--r', (i * 47 % 31) - 15 + 'deg'); const nick = el('span', '', p.nick); nick.dir = 'auto'; li.append(rose(), nick); return li; }));
    const press = (short) => { list.classList.toggle('short', short); moreRoses.setAttribute('aria-expanded', String(!short)); moreRoses.textContent = short ? `Весь гербарий (${roses.length})` : 'Закрыть гербарий'; };
    if (roses.length > 60) { moreRoses.hidden = false; press(true); moreRoses.addEventListener('click', () => { const short = !list.classList.contains('short'); press(short); if (short) herbarium.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); }); }

    if (people.length > SEARCH_FROM) {
      $('finder').hidden = false; let was = false, lucky = 0;
      find.addEventListener('input', () => {
        const q = find.value.trim().toLocaleLowerCase('ru'), hits = q ? people.filter((p) => p.nick.toLocaleLowerCase('ru').includes(q)) : [];
        rows.classList.toggle('found', Boolean(q)); herbarium.hidden = Boolean(q) || !roses.length; if (!q) nobody.textContent = ''; else if (!hits.length) nobody.textContent = NOBODY; else if (!was) nobody.textContent = FOUND[lucky++ % FOUND.length];
        if (!q) { was = false; cuffs.hidden = !sleeve.length; show(false); return; }
        fill(rows, hits, true); rows.querySelector('.blank')?.remove(); more.hidden = true; cuffs.hidden = !hits.length;
        was = hits.length > 0;
      });
    }
    // Шапки надеваются, когда до них долистали.
    if (!calm && 'IntersectionObserver' in window) {
      const caps = [...podium.children]; caps.forEach((c) => { c.style.opacity = 0; });
      const watch = new IntersectionObserver(([one]) => { if (!one.isIntersecting) return; watch.disconnect(); caps.forEach((c) => { c.style.opacity = ''; c.classList.add('in'); }); setTimeout(() => caps.forEach((c) => c.classList.remove('in')), 1700); }, { rootMargin: '0px 0px -8% 0px' });
      watch.observe(podium);
    }
  }
  fetch('dariteli.json', { cache: 'no-cache' }).then((r) => { if (!r.ok) throw 0; return r.json(); }).then(start)
    .catch(() => { $('board-state').hidden = false; $('board-state').textContent = 'Рукав пока не загрузился. Загляни попозже.'; });
}
