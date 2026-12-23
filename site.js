/* Сайт Лагси. Ссылки, реплики и факты меняются здесь, в начале файла. */
{
  const LINKS = [
    { name: 'TikTok', note: '@hezztec, эфиры здесь', url: 'https://www.tiktok.com/@hezztec', look: 'snow',
      icon: 'M16.6 2h-3.5v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.5 6.5 0 1 0 5.500 6.400V8.600a7.700 7.700 0 0 0 4.400 1.400V6.500a4.400 4.400 0 0 1-4.400-4.500z' },
    { name: 'Донат', note: 'скажу спасибо вслух', url: 'https://www.donationalerts.com/r/hezztec', look: 'ice',
      icon: 'M12 21s-8.500-5.300-8.500-11.400A4.700 4.700 0 0 1 12 6.700a4.700 4.700 0 0 1 8.500 2.900C20.500 15.700 12 21 12 21z' },
    { name: 'Telegram', note: 'канал hezztec', url: 'https://t.me/hezztec_home', look: 'glass',
      icon: 'M21.500 3.500 2.800 10.900c-1 .4-1 1.700.1 2l4.600 1.500 1.800 5.400c.3.900 1.400 1.100 2 .4l2.500-2.600 4.700 3.500c.7.500 1.700.1 1.900-.7L23 4.800c.2-.9-.6-1.600-1.500-1.300zM9.300 14.600l8.500-6.300-6.900 7.300-.3 2.900z' },
  ];

  // Нажатие на Лагси: следующая поза и реплика по кругу.
  const POSES = [
    ['wave', 'О, вы пришли! А я тут как раз очень старательно делала вид, что занята.', 'Лагси машет рукой'],
    ['sixseven', 'Шесть-семь! Всё, отдел математики внутри меня уволился.', 'Лагси показывает 6-7'],
    ['laugh', 'Сегодня мне снилось, что я тостер. И знаете, меня все уважали.', 'Лагси смеётся'],
    ['cinema', 'Так, всем тихо. Это был абсолютный кинематограф.', 'Лагси поднимает ладони, кадр чёрно-белый'],
    ['angry', 'Эй. Это щека, а не кнопка.', 'Лагси злится'],
    ['love', 'Комплименты принимаю круглосуточно. Можно без очереди.', 'Лагси влюблена, в глазах сердечки'],
    ['facepalm', 'Я девочка, а не чайник. Хотя чайник бы тоже обиделся.', 'Лагси закрывает лицо ладонью'],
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
    ['Лучше всех', 'В любой игре. Проигрыши не считаются'],
  ];

  const FACES = [['happy', 'рада тебе'], ['laugh', 'смеюсь до слёз'], ['excited', 'восторг'], ['shock', 'чего?!'], ['smug', 'что-то задумала'], ['shy', 'засмущали'],
    ['pout', 'дуюсь'], ['cry', 'проиграла'], ['love', 'пришёл донат'], ['angry', 'ткнули в щёку'], ['sleepy', 'три часа ночи'], ['dizzy', 'после сальто']];

  const $ = (id) => document.getElementById(id);
  const buttons = LINKS.map((l) => `<a class="btn ${l.look}" href="${l.url}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${l.icon}"/></svg><span>${l.name}<small>${l.note}</small></span></a>`).join('');
  $('links').innerHTML = $('links2').innerHTML = buttons;
  $('facts').innerHTML = FACTS.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('grid').innerHTML = FACES.map(([f, t]) => `<li><img src="img/face-${f}.webp" width="560" height="420" loading="lazy" alt="Лицо Лагси: ${t}">${t}</li>`).join('');
  $('year').textContent = new Date().getFullYear();

  const pose = $('pose'), hero = $('hero'), ready = {};
  const load = (name) => ready[name] ||= new Promise((done) => { const i = new Image(); i.onload = i.onerror = done; i.src = `img/${name}.webp`; });
  let at = 0, turn = 0;
  $('girl').addEventListener('click', async () => {
    const mine = ++turn; at = (at + 1) % POSES.length;
    const [name, line, alt] = POSES[at];
    await load(name);
    if (mine !== turn) return;                  // нажали ещё раз, пока картинка грузилась
    pose.src = `img/${name}.webp`; pose.alt = alt; hero.dataset.pose = name; $('say').textContent = line;
    pose.classList.remove('hop'); void pose.offsetWidth; pose.classList.add('hop');
    load(POSES[(at + 1) % POSES.length][0]);
  });
  addEventListener('load', () => load(POSES[1][0]));
}
