/* Verdance v5 · этап 1. Прототип трёх направлений. Без зависимостей и сети.
   Данные — выдуманные (имена тренеров, расписание, цикл). Дата прототипа — 7 декабря 2026. */
(() => {
  'use strict';

  /* ---------- Дата и цикл ---------- */
  const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const WD = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const WD_LONG = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
  const TODAY = Date.UTC(2026, 11, 7);
  const DAY = 864e5;
  const CYCLE = 28;
  const idxOf = (y, m, d) => Math.round((Date.UTC(y, m, d) - TODAY) / DAY);
  const cdOf = (i) => ((i % CYCLE) + CYCLE) % CYCLE + 1;
  // Брендовые фазы (ru.ts → RESTORE/RISE/PEAK/BALANCE). Границы — пример; в продукте берутся из RecommendationRule.
  const phaseOf = (cd) => (cd <= 5 ? 'restore' : cd <= 12 ? 'rise' : cd <= 16 ? 'peak' : 'balance');
  const PHASE = { restore: 'Восстановление', rise: 'Подъём', peak: 'Пик', balance: 'Баланс' };
  const LOAD = {
    restore: ['мягкая нагрузка', 'стретчинг, пилатес, гамаки'],
    rise: ['можно прибавить темп', 'барре, кикбоксинг'],
    peak: ['подойдёт активная нагрузка', 'кикбоксинг, барре'],
    balance: ['умеренная нагрузка', 'пилатес, стретчинг'],
  };

  /* ---------- Контент (синтетический) ---------- */
  const STORIES = [
    { cap: 'Барре', kicker: 'Новый класс', title: 'Барре по субботам', text: 'Станок, осанка и мягкая сила. Первое занятие — 12 декабря в 11:00.', cta: 'Открыть расписание', tone: '#9C8A7E', sub: 'Новый класс · с 12 декабря', img: 'barre' },
    { cap: 'Утро', kicker: 'Расписание', title: 'Утро в 8:00', text: 'С 14 декабря добавили утренний пилатес по будням. Успеть до работы — реально.', cta: 'Открыть расписание', tone: '#8E978A', sub: 'Пилатес по будням · с 14 декабря', img: 'mat' },
    { cap: 'Гамаки', kicker: 'Новый формат', title: 'Невесомость', text: 'Стретчинг в гамаках по вторникам и четвергам: вытяжение без нагрузки на спину.', cta: 'Открыть расписание', tone: '#A38F8B', sub: 'Гамаки · вторник и четверг', img: 'aerial' },
    { cap: 'Ринг', kicker: 'Студия', title: 'Ринг готов', text: 'Кикбоксинг в своём темпе: груши, перчатки и тренер рядом.', cta: 'Открыть расписание', tone: '#A0927F', sub: 'Кикбоксинг · с понедельника', img: 'ring' },
    { cap: 'В подарок', kicker: 'Подарок', title: 'Занятие в подарок', text: 'Сертификат на занятие или абонемент оформим на ресепшене за пару минут.', cta: 'Понятно', tone: '#9F9384', sub: 'Сертификаты на ресепшене', img: 'reception' },
  ];
  const SLOTS = [
    { t: '08:30', n: 'Пилатес', who: 'Анна', room: 'Зал 1', left: 3, dur: 55, fit: true, img: 'mat' },
    { t: '12:00', n: 'Стретчинг', who: 'Ксения', room: 'Зал 2', left: 6, dur: 50, fit: true, img: 'hall-hammocks' },
    { t: '19:00', n: 'Пилатес', who: 'Анна', room: 'Зал 1', left: 2, dur: 55, fit: true, img: 'mat' },
    { t: '20:15', n: 'Гамаки', who: 'Вера', room: 'Зал 2', left: 4, dur: 60, fit: true, img: 'aerial' },
    { t: '21:00', n: 'Кикбоксинг', who: 'Мила', room: 'Ринг', left: 0, dur: 50, fit: false, img: 'boxing' },
  ];
  const SHEET_PHOTOS = { mat: ['mat', 'hall', 'reception'], 'hall-hammocks': ['hall-hammocks', 'hall', 'reception'], aerial: ['aerial', 'hall-hammocks', 'reception'], boxing: ['boxing', 'ring', 'reception'] };
  const pic = (img, extra = '') => `<span class="photo img ${extra}" style="background-image:url(../photos/${img}.jpg)"></span>`;
  const PLACES = (n) => (n === 0 ? 'мест нет' : n === 1 ? '1 место' : n < 5 ? `${n} места` : `${n} мест`);

  /* ---------- Иконки (линейные, 1.6) ---------- */
  const sv = (p, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const IC = {
    home: sv('<path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z"/>'),
    cal: sv('<rect x="4" y="5.5" width="16" height="14.5" rx="3"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/>'),
    grow: sv('<path d="M12 20v-8"/><path d="M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Z"/><path d="M12 14c0-3-2.3-5-5.5-5 0 3 2.3 5 5.5 5Z"/>'),
    user: sv('<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20c1.3-3.6 4-5.3 7.2-5.3s5.9 1.7 7.2 5.3"/>'),
    chat: sv('<path d="M5 18.5V7.5A3 3 0 0 1 8 4.5h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8.5z"/>'),
    close: sv('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    back: sv('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
    plus: sv('<path d="M12 5v14M5 12h14"/>', 26),
    check: sv('<path d="M5.5 12.5l4 4 9-9"/>', 16),
    filter: sv('<path d="M4 7h16M7 12h10M10 17h4"/>'),
    down: sv('<path d="M6 9.5l6 6 6-6"/>', 18),
  };
  const statusBar = (light) => `<div class="sb${light ? ' light' : ''}"><span>9:41</span><span class="ic">
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
    <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.6 6.6 0 0 0 8 4a6.6 6.6 0 0 0-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3Zm0 3.5c-.5 0-1 .2-1.3.5L8 11.2l1.3-1.4c-.3-.3-.8-.5-1.3-.5Z"/></svg>
    <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.2" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity=".45"/></svg></span></div>`;

  /* Маскот направления C — оригинальный: «камешек» с гребнем из трёх лезвий знака. */
  const mascot = (s = 56) => `<svg width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M22 17c2-6 5-10 9-12-1 4-1.5 8-1 12z" fill="#3D0F1A"/>
    <path d="M28 16c3-5 7-8 12-9-2 3-3.5 6.5-4 10z" fill="#681E28"/>
    <path d="M34 18c3-3 7-5 12-5-2.5 2-4.5 4.5-5.5 7.5z" fill="#8A3A40"/>
    <ellipse cx="32" cy="38" rx="21" ry="20" fill="#681E28"/>
    <ellipse cx="24.5" cy="36" rx="4.2" ry="5" fill="#fff"/><ellipse cx="39.5" cy="36" rx="4.2" ry="5" fill="#fff"/>
    <circle cx="25.5" cy="37" r="2.2" fill="#2E1A17"/><circle cx="40.5" cy="37" r="2.2" fill="#2E1A17"/>
    <path d="M27.5 46c2.8 2.3 6.2 2.3 9 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="19" cy="44.5" rx="3" ry="1.8" fill="#D5A871" opacity=".55"/><ellipse cx="45" cy="44.5" rx="3" ry="1.8" fill="#D5A871" opacity=".55"/>
  </svg>`;

  /* ---------- Календарь ---------- */
  const key = (y, m, d) => `${y}-${m}-${d}`;
  function dayClasses(y, m, d, st) {
    const i = idxOf(y, m, d);
    const cd = cdOf(i);
    const c = [];
    if (i === 0) c.push('today', 'period');
    else if (cd <= 5) c.push(i < 0 ? 'period' : 'forecast');
    if (i >= 0 && cd >= 13 && cd <= 16) c.push('peak');
    if (i < 0) c.push('past');
    return c;
  }
  function dayCell(y, m, d, st, extra = '') {
    const c = dayClasses(y, m, d, st);
    const b = st.book[key(y, m, d)];
    const i = idxOf(y, m, d);
    const label = `${d} ${MONTHS_GEN[m]}, день цикла ${cdOf(i)}${b ? `, запись: ${b.n} ${b.t}` : ''}`;
    return `<button class="day ${c.join(' ')} ${extra}" data-a="day" data-y="${y}" data-m="${m}" data-d="${d}" aria-label="${label}"><span class="n">${d}</span>${b ? '<i class="bk"></i>' : ''}</button>`;
  }
  const weekHtml = (st) => {
    let h = WD.map((w) => `<div class="wd">${w}</div>`).join('');
    for (let d = 7; d <= 13; d++) h += dayCell(2026, 11, d, st);
    return h;
  };
  function monthGrid(y, m, st) {
    const off = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;
    const n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    let h = WD.map((w) => `<div class="wd">${w}</div>`).join('');
    for (let k = 0; k < off; k++) h += '<span></span>';
    for (let d = 1; d <= n; d++) h += dayCell(y, m, d, st);
    return h;
  }
  function yearHtml() {
    let h = '';
    for (let k = 0; k < 12; k++) {
      const y = 2026 + Math.floor((6 + k) / 12);
      const m = (6 + k) % 12;
      const off = (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;
      const n = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      let g = '';
      for (let q = 0; q < off; q++) g += '<i></i>';
      for (let d = 1; d <= n; d++) {
        const i = idxOf(y, m, d);
        const cd = cdOf(i);
        let c = '';
        if (cd <= 5) c = i <= 0 ? 'p' : 'f';
        else if (i >= 0 && cd >= 13 && cd <= 16) c = 'k';
        g += `<i class="${c}">${d}</i>`;
      }
      h += `<div class="ym"><b>${MONTHS[m]}${m === 0 ? ' 2027' : ''}</b><div class="g">${g}</div></div>`;
    }
    return h;
  }
  const legend = () => `<div class="legend"><span><i class="p"></i>месячные</span><span><i class="f"></i>прогноз</span><span><i class="k"></i>фаза «Пик»</span><span><i class="b"></i>запись</span></div>`;
  const monthOverlay = () => `<div class="month" data-part="month">
      ${statusBar()}
      <div class="mhead"><button class="round glass" data-a="month-close" aria-label="Закрыть">${IC.close}</button>
        <div class="seg glass"><button aria-pressed="true" data-a="cal-mode" data-v="month">Месяц</button><button aria-pressed="false" data-a="cal-mode" data-v="year">Год</button></div>
        <button class="round glass" data-a="today" aria-label="К сегодня">${IC.cal}</button></div>
      <div class="mbody" data-part="mbody"></div>
      <button class="fab-edit" data-a="toast" data-t="Редактор дат — на этапе 2">Изменить даты</button>
    </div>`;

  /* ---------- Общие куски ---------- */
  const tabbar = (active, dir) => {
    const items = [['home', 'Главная', IC.home], ['schedule', 'Расписание', IC.cal], ['progress', 'Прогресс', IC.grow], ['profile', 'Профиль', IC.user]];
    return `<nav class="tabbar glass" aria-label="Разделы">${items.map(([k, l, i]) => `<button data-a="nav" data-s="${k}" ${k === active ? 'aria-current="page"' : ''}>${i}<span>${l}</span></button>`).join('')}</nav>`;
  };
  const storiesRow = (st) => `<div class="stories" role="list" aria-label="Истории студии">${STORIES.map((s, i) => `<button class="story${st.seen.has(i) ? ' seen' : ''}" data-a="story" data-i="${i}" role="listitem"><span class="ringw"><span class="photo ph" style="background:${s.tone}"></span></span><span class="cap">${s.cap}</span></button>`).join('')}</div>`;
  const overlays = () => `
    <div class="ov" data-part="sheet"><div class="scrim" data-a="close"></div><div class="sheet glass" role="dialog" aria-modal="true" data-part="sheet-body"></div></div>
    <div class="viewer" data-part="viewer" role="dialog" aria-label="История"></div>
    <div class="toast glass" data-part="toast" role="status"></div>
    <div class="home-ind"></div>`;
  const todayLoad = () => {
    const ph = phaseOf(cdOf(0));
    return { ph, name: PHASE[ph], load: LOAD[ph][0], ex: LOAD[ph][1] };
  };

  /* ---------- Направление A · «Тишина» ---------- */
  const A = {
    home(st) {
      const L = todayLoad();
      const booked = st.book[key(2026, 11, 7)];
      return `${statusBar()}<div class="screen" data-part="scroll">
        <div class="hdr" style="height:58px"><img src="../brand/verdance-wordmark-deep.svg" alt="Verdance"></div>
        ${storiesRow(st)}
        <div class="blk"><h2>Декабрь</h2><button class="link muted" data-a="month">Месяц</button></div>
        <div class="week" data-part="week">${weekHtml(st)}</div>
        <div class="hint"><span>День 1 · ${L.load}</span><span class="muted"><button class="link" data-a="rules">Как это работает</button></span></div>
        <div class="blk"><h2>Ближайшее</h2></div>
        <button class="next" data-a="slot" data-i="2"><span class="photo" data-label="фото студии"></span>
          <span class="row"><span><span class="nm">Пилатес</span><span class="mt" style="display:block">Сегодня, 19:00 · Анна</span></span><span class="muted">${booked ? 'Вы записаны' : PLACES(2)}</span></span></button>
      </div>${monthOverlay()}${tabbar('home')}${overlays()}`;
    },
    onboarding() {
      const days = Array.from({ length: 31 }, (_, k) => `<div>${k + 1}</div>`).join('');
      const months = ['сентября', 'октября', 'ноября', 'декабря'].map((m) => `<div>${m}</div>`).join('');
      return `${statusBar()}<div class="ob">
        <div class="ob-top"><button class="round glass sm" data-a="toast" data-t="Предыдущий вопрос" aria-label="Назад">${IC.back}</button><div class="progress" aria-label="Шаг 4 из 11"><b></b></div><button class="skip" data-a="toast" data-t="Можно указать позже в профиле">Пропустить</button></div>
        <div class="ob-q"><h1 class="ob-title">Когда начались последние месячные?</h1>
        <p class="ob-sub">Так мы подскажем, какая нагрузка подойдёт в разные дни. Тренер увидит это только с вашего разрешения.</p></div>
        <div class="ob-fill"></div>
        <div class="wheel" data-part="wheel"><div class="lens glass"></div><div class="wc" data-wheel="d" data-init="6">${days}</div><div class="wc" data-wheel="m" data-init="3">${months}</div></div>
        <div style="text-align:center;padding:14px 0 18px"><button class="link muted" data-a="toast" data-t="Хорошо, спросим через пару дней">Не помню точно</button></div>
        <div class="ob-cta"><button class="btn" data-a="toast" data-t="Дальше: сколько обычно длится цикл">Дальше</button></div>
      </div>${overlays()}`;
    },
    schedule(st) {
      return `${statusBar()}<div class="screen" data-part="scroll">
        <div class="sc-head"><h1>Расписание</h1><button class="round glass" data-a="toast" data-t="Фильтры: тренер, зал, тип занятия" aria-label="Фильтры">${IC.filter}</button></div>
        ${daysRow()}
        <div class="slots">${SLOTS.map((s, i) => slotRow(s, i, st)).join('')}</div>
      </div>${tabbar('schedule')}${overlays()}`;
    },
  };

  const daysRow = () => `<div class="days" role="tablist">${['Сегодня', 'Вт 8', 'Ср 9', 'Чт 10', 'Пт 11', 'Сб 12', 'Вс 13'].map((d, i) => `<button aria-pressed="${i === 0}" data-a="dayfilter">${d}</button>`).join('')}</div>`;
  const slotStatus = (s, i, st) => (st.mine.has(i) ? '<span class="st mine">Вы записаны</span>' : `<span class="st">${PLACES(s.left)}</span>`);
  const slotRow = (s, i, st, extra = '', fit = false) => `<button class="slot" data-a="slot" data-i="${i}"><span class="tm">${s.t}</span><span><span class="nm">${s.n}${fit ? '<i class="fit" title="подходит сейчас"></i>' : ''}</span><span class="mt" style="display:block">${s.who} · ${s.room} · ${s.dur} мин</span>${extra}</span>${slotStatus(s, i, st)}</button>`;

  /* ---------- Направление B · «Витрина» ---------- */
  const B = {
    home(st) {
      const L = todayLoad();
      const s = STORIES[st.hero];
      const booked = st.book[key(2026, 11, 7)];
      return `${statusBar(true)}<div class="screen" data-part="scroll">
        <div class="hero" data-a="story" data-i="${st.hero}" data-part="hero">
          <span class="photo" data-label="фото студии" style="background:${s.tone}"></span><div class="shade"></div>
          <div class="bars">${STORIES.map((_, i) => `<i class="${i === st.hero ? 'on' : ''}"></i>`).join('')}</div>
          <div class="tools"><button class="round glass-dark" data-a="toast" data-t="Обращения в студию — на этапе 2" aria-label="Написать в студию">${IC.chat}</button></div>
          <div class="txt"><h2>${s.title}</h2><p>${s.sub}</p></div>
        </div>
        <div class="home-body">
          <div class="wk-head"><h2>Эта неделя</h2><button class="link" data-a="month">Месяц</button></div>
          <div class="week" data-part="week">${weekHtml(st)}</div>
          <div class="hint"><span>${L.name}: подойдёт ${L.load}</span><span class="muted"><button class="link" data-a="rules">Как это работает</button></span></div>
          <button class="next" data-a="slot" data-i="2"><span class="photo" data-label="фото студии"></span><span><span class="nm">Пилатес</span><span class="mt" style="display:block">Сегодня, 19:00 · ${booked ? 'вы записаны' : PLACES(2)}</span></span></button>
        </div>
      </div>${monthOverlay()}${tabbar('home')}${overlays()}`;
    },
    onboarding(st) {
      const off = 1; // 1 декабря 2026 — вторник
      let g = WD.map((w) => `<div class="wd" style="font-size:12px;color:var(--muted);padding-bottom:4px">${w}</div>`).join('');
      for (let k = 0; k < off; k++) g += '<span></span>';
      for (let d = 1; d <= 31; d++) {
        const fut = d > 7;
        g += `<button class="day${fut ? ' past empty' : ''}${d === st.obDay ? ' sel' : ''}" ${fut ? 'disabled' : `data-a="obday" data-d="${d}"`} style="height:46px"><span class="n">${d}</span></button>`;
      }
      return `${statusBar(true)}<div class="ob">
        <div class="ob-hero"><span class="photo" data-label="фото студии" style="background:#A39383"></span>
          <div class="ob-top"><button class="round glass-dark sm" data-a="toast" data-t="Предыдущий вопрос" aria-label="Назад">${IC.back}</button><div class="progress" aria-label="Шаг 4 из 11"><b style="background:#fff"></b></div><button class="skip" data-a="toast" data-t="Можно указать позже в профиле">Пропустить</button></div></div>
        <div class="ob-card">
          <div class="ob-q"><h1 class="ob-title">Когда начались последние месячные?</h1>
          <p class="ob-sub">Подскажем, какая нагрузка подойдёт в разные дни. Тренер увидит это только с вашего разрешения.</p></div>
          <div style="padding:18px 0 0"><div style="display:flex;justify-content:space-between;align-items:baseline;padding:0 20px 6px"><b style="font:600 18px/1.2 var(--head)">Декабрь</b><button class="link muted" style="font-size:14px" data-a="toast" data-t="Хорошо, спросим через пару дней">Не помню точно</button></div>
          <div class="pick">${g}</div></div>
          <div class="ob-fill"></div>
          <div class="ob-cta"><button class="btn" data-a="toast" data-t="Дальше: сколько обычно длится цикл">Дальше</button></div>
        </div>
      </div>${overlays()}`;
    },
    schedule(st) {
      return `${statusBar()}<div class="screen" data-part="scroll">
        <div class="sc-head"><h1>Расписание</h1><button class="round glass" data-a="toast" data-t="Фильтры: тренер, зал, тип занятия" aria-label="Фильтры">${IC.filter}</button></div>
        ${daysRow()}
        <div class="slots">${SLOTS.map((s, i) => `<button class="sc-card" data-a="slot" data-i="${i}"><span class="photo" data-label="фото студии"></span><span><span class="tm" style="display:block">${s.t} <span class="muted">· ${s.dur} мин</span></span><span class="nm" style="display:block">${s.n}</span><span class="mt" style="display:block">${s.who} · ${st.mine.has(i) ? 'вы записаны' : PLACES(s.left)}</span></span></button>`).join('')}</div>
      </div>${tabbar('schedule')}${overlays()}`;
    },
  };

  /* ---------- Направление C · «Ритм» ---------- */
  const C = {
    home(st) {
      const L = todayLoad();
      const band = [];
      for (let d = 7; d <= 13; d++) band.push(`<i style="background:var(--ph-${phaseOf(cdOf(idxOf(2026, 11, d)))})"></i>`);
      const q = SLOTS[1];
      const mine = st.mine.has(1);
      return `${statusBar()}<div class="screen" data-part="scroll">
        <div class="hdr"><span class="d">Понедельник, 7 декабря</span><button class="round glass" data-a="month" aria-label="Открыть месяц">${IC.cal}</button></div>
        ${storiesRow(st)}
        <div class="dayhero"><div><div class="big">День <span class="num">1</span></div><div class="ph">${L.name}</div></div></div>
        <div class="week" data-part="week">${weekHtml(st)}</div>
        <div class="band" aria-hidden="true">${band.join('')}</div>
        <div class="tip">${mascot(56)}<div class="say">Сегодня — мягко: стретчинг или пилатес.<span class="muted">Подсказка по правилам студии · <button class="link" data-a="rules">как это работает</button></span></div></div>
        <div class="quick" data-a="slot" data-i="1"><div><div class="nm">${q.n}</div><div class="mt">${q.t} · ${q.who} · ${PLACES(q.left)}</div></div>${mine ? '<span class="muted">Вы записаны</span>' : '<button class="btn" data-a="quickbook" data-i="1">Записаться</button>'}</div>
      </div>${monthOverlay()}${tabbar('home')}${overlays()}`;
    },
    onboarding(st) {
      const opts = [['Сегодня', '7 декабря'], ['Вчера', '6 декабря'], ['Выбрать дату', 'откроем календарь'], ['Не помню точно', 'спросим через пару дней']];
      return `${statusBar()}<div class="ob">
        <div class="ob-top"><button class="round glass sm" data-a="toast" data-t="Предыдущий вопрос" aria-label="Назад">${IC.back}</button><div class="progress" aria-label="Шаг 4 из 11"><b></b></div><button class="skip" data-a="toast" data-t="Можно указать позже в профиле">Пропустить</button></div>
        <div class="mascot-wrap">${mascot(76)}</div>
        <div class="ob-q" style="padding-top:14px"><h1 class="ob-title">Когда начались последние месячные?</h1>
        <p class="ob-sub">Так подсказки по нагрузке будут точнее. Тренер увидит это только с вашего разрешения.</p></div>
        <div style="padding:22px 20px 0" role="radiogroup">${opts.map(([a, b], i) => `<button class="opt" role="radio" aria-checked="${st.obOpt === i}" data-a="obopt" data-i="${i}"><span>${a}<small>${b}</small></span><span class="chk">${IC.check}</span></button>`).join('')}</div>
        <div class="ob-fill"></div>
        <div class="ob-cta"><button class="btn" data-a="toast" data-t="Дальше: сколько обычно длится цикл">Дальше</button></div>
      </div>${overlays()}`;
    },
    schedule(st) {
      const list = SLOTS.map((s, i) => [s, i]).filter(([s]) => !st.fitOnly || s.fit);
      return `${statusBar()}<div class="screen" data-part="scroll">
        <div class="sc-head"><h1>Занятия</h1><button class="round glass" data-a="toast" data-t="Фильтры: тренер, зал, тип занятия" aria-label="Фильтры">${IC.filter}</button></div>
        ${daysRow()}
        <div class="filter"><span><i class="fit-key"></i>Подходит сейчас<span class="muted" style="display:block;font-size:13px">По правилам студии · <button class="link" data-a="rules">как это работает</button></span></span><button class="toggle" role="switch" aria-checked="${st.fitOnly}" aria-label="Показывать только подходящие" data-a="fitonly"></button></div>
        <div class="slots">${list.map(([s, i]) => slotRow(s, i, st, '', s.fit)).join('')}</div>
      </div>${tabbar('schedule')}${overlays()}`;
    },
  };

  /* ---------- Выбор владельца · «Б · Глянец» (развитие B) ----------
     Главная — обложка журнала: фото на весь экран, белая надпись логотипа, номер недели, заголовок-антиква.
     Фото — из презентации студии (временно, до собственной съёмки). */
  const coverBars = (st) => `<div class="bars">${STORIES.map((_, i) => `<i class="${i === st.hero ? 'on' : ''}"></i>`).join('')}</div>`;
  const L = {
    home(st) {
      const T = todayLoad();
      const s = STORIES[st.hero];
      const booked = st.book[key(2026, 11, 7)];
      return `${statusBar(true)}<div class="screen" data-part="scroll">
        <div class="cover" data-a="story" data-i="${st.hero}" data-part="hero">
          ${pic(s.img, 'kb')}<div class="vig"></div>
          ${coverBars(st)}
          <div class="mast"><img src="../brand/verdance-wordmark-white.svg" alt="Verdance"><button class="round glass-dark sm" data-a="toast" data-t="Обращения в студию — на этапе 2" aria-label="Написать в студию">${IC.chat}</button></div>
          <div class="issue">Неделя 50 · 7–13 декабря</div>
          <div class="cl"><div class="eyebrow">${s.kicker}</div><h2>${s.title}</h2></div>
        </div>
        <div class="leaf">
          <div class="wk-head"><span class="eyebrow">Эта неделя</span><button class="link eyebrow" data-a="month">Месяц</button></div>
          <div class="week" data-part="week">${weekHtml(st)}</div>
          <p class="hint">${T.name}: подойдёт ${T.load} · <button class="link" data-a="rules">как это работает</button></p>
          <button class="next" data-a="slot" data-i="2">${pic(SLOTS[2].img, 'th')}<span><span class="nm">Пилатес</span><span class="mt">Сегодня, 19:00 · Анна · ${booked ? 'вы записаны' : PLACES(2)}</span></span></button>
        </div>
      </div>${monthOverlay()}${tabbar('home')}${overlays()}`;
    },
    onboarding(st) {
      const chips = Array.from({ length: 14 }, (_, k) => {
        const dt = new Date(TODAY - (13 - k) * DAY);
        const d = dt.getUTCDate();
        const w = WD[(dt.getUTCDay() + 6) % 7];
        const lbl = k === 13 ? 'Сегодня' : k === 12 ? 'Вчера' : w;
        return `<button class="chip" aria-pressed="${d === st.obDay}" data-a="obday" data-d="${d}" aria-label="${d} ${MONTHS_GEN[dt.getUTCMonth()]}"><span class="w">${lbl}</span><span class="n">${d}</span></button>`;
      }).join('');
      return `${statusBar(true)}<div class="ob">
        <div class="ob-hero">${pic('barre')}<div class="vig"></div>
          <div class="ob-top"><button class="round glass-dark sm" data-a="toast" data-t="Предыдущий вопрос" aria-label="Назад">${IC.back}</button><div class="progress" aria-label="Шаг 4 из 11"><b></b></div><button class="skip" data-a="toast" data-t="Можно указать позже в профиле">Пропустить</button></div>
          <div class="eyebrow step">Вопрос 4 из 11</div></div>
        <div class="ob-card">
          <div class="ob-q"><h1 class="ob-title">Когда начались последние месячные?</h1>
          <p class="ob-sub">Подскажем, какая нагрузка подойдёт в разные дни. Тренер увидит это только с вашего разрешения.</p></div>
          <div class="eyebrow strip-h">Ноябрь — декабрь</div>
          <div class="strip" data-center>${chips}</div>
          <div class="ob-fill"></div>
          <div style="text-align:center;padding:0 0 14px"><button class="link muted" data-a="toast" data-t="Хорошо, спросим через пару дней">Не помню точно</button></div>
          <div class="ob-cta"><button class="btn" data-a="toast" data-t="Дальше: сколько обычно длится цикл">Дальше</button></div>
        </div>
      </div>${overlays()}`;
    },
    schedule(st) {
      const lead = SLOTS[2];
      const row = (s, i) => `<button class="lrow" data-a="slot" data-i="${i}"><span class="tm">${s.t}</span><span><span class="nm">${s.n}</span><span class="mt">${s.who} · ${s.room} · ${st.mine.has(i) ? 'вы записаны' : PLACES(s.left)}</span></span>${pic(s.img, 'th')}</button>`;
      return `${statusBar()}<div class="screen" data-part="scroll">
        <div class="sc-head"><div><div class="eyebrow">Понедельник · 7 декабря</div><h1>Расписание</h1></div><button class="round glass" data-a="toast" data-t="Фильтры: тренер, зал, тип занятия" aria-label="Фильтры">${IC.filter}</button></div>
        ${daysRow()}
        <button class="lead" data-a="slot" data-i="2">${pic(lead.img)}<span class="vig"></span><span class="lt"><span class="eyebrow">${lead.t} · ${lead.who} · ${st.mine.has(2) ? 'вы записаны' : PLACES(lead.left)}</span><span class="nm">${lead.n}</span></span></button>
        <div class="slots">${SLOTS.map((s, i) => (i === 2 ? '' : row(s, i))).join('')}</div>
      </div>${tabbar('schedule')}${overlays()}`;
    },
  };

  const DIRS = { A, B, C, L };

  /* ---------- Листы ---------- */
  function bookingSheet(i, st) {
    const s = SLOTS[i];
    const mine = st.mine.has(i);
    const full = s.left === 0 && !mine;
    return `<div class="grab"></div><button class="round glass sm x" data-a="close" aria-label="Закрыть">${IC.close}</button>
      <div class="carousel">${st.dir === 'L' ? SHEET_PHOTOS[s.img].map((x) => pic(x)).join('') : [0, 1, 2].map(() => '<span class="photo" data-label="фото студии"></span>').join('')}</div>
      <h3>${s.n}</h3><div class="sub">Сегодня, ${s.t} · ${s.dur} мин</div>
      <div class="facts"><span>${s.who}</span><span>${s.room}</span><span>${PLACES(s.left)}</span></div>
      ${full || mine ? '' : `<div class="payline"><span>Абонемент · осталось 4 из 8</span><span class="muted">спишется 1</span></div>`}
      ${mine ? `<button class="btn done" data-a="toast" data-t="Отмена без списания — ${shift(s.t)}">Вы записаны · отменить</button>`
        : full ? `<button class="btn" data-a="toast" data-t="Сообщим, если место освободится">Встать в лист ожидания</button>`
          : `<button class="btn" data-a="book" data-i="${i}">Записаться по абонементу</button>`}
      <p class="muted" style="font-size:13px;text-align:center;margin:12px 0 0">Отмена без списания — за 12 часов до начала</p>`;
  }
  const shift = (t) => { const [h, m] = t.split(":").map(Number); const x = h - 12; return x >= 0 ? `сегодня до ${String(x).padStart(2, "0")}:${String(m).padStart(2, "0")}` : `до ${x + 24}:${String(m).padStart(2, "0")} накануне`; };

  function daySheet(y, m, d, st) {
    const i = idxOf(y, m, d);
    const cd = cdOf(i);
    const ph = phaseOf(cd);
    const b = st.book[key(y, m, d)];
    const isToday = i === 0;
    return `<div class="grab"></div><button class="round glass sm x" data-a="close" aria-label="Закрыть">${IC.close}</button>
      <h3>${d} ${MONTHS_GEN[m]} · день цикла ${cd}</h3>
      <div class="sub">${PHASE[ph]}${i > 0 ? ' · прогноз' : ''} · ${LOAD[ph][0]}</div>
      <div class="dayrow" style="margin-top:16px"><div><div class="lbl">Самочувствие</div><div class="s">${isToday ? 'Отметьте, как вы сегодня' : i > 0 ? 'Можно отметить в этот день' : 'Не отмечено'}</div></div>${i <= 0 ? `<button class="plus" data-a="mood" aria-label="Отметить самочувствие">${IC.plus}</button>` : ''}</div>
      <div class="moods" data-part="moods" hidden>${['Бодро', 'Спокойно', 'Устала', 'Плохо спала', 'Нужен отдых'].map((x) => `<button aria-pressed="false" data-a="moodpick">${x}</button>`).join('')}</div>
      <div class="dayrow"><div><div class="lbl">${b ? `${b.n} · ${b.t}` : 'Записей нет'}</div><div class="s">${b ? 'Вы записаны' : `Подойдёт: ${LOAD[ph][1]}`}</div></div>${b ? '' : `<button class="link" data-a="nav" data-s="schedule">Расписание</button>`}</div>
      <p class="muted" style="font-size:13px;margin:10px 0 0">Подсказка по правилам студии, не медицинский совет · <button class="link" data-a="rules">как это работает</button></p>`;
  }
  const rulesSheet = () => `<div class="grab"></div><button class="round glass sm x" data-a="close" aria-label="Закрыть">${IC.close}</button>
      <h3>Как это работает</h3>
      <p style="margin:14px 0 0">Студия задаёт правила для сочетаний фазы и цели. Занятия, которые не подходят под ваши ограничения, в подсказку не попадают.</p>
      <p class="muted" style="margin:10px 0 18px;font-size:15px">Подбор можно выключить в настройках. Полный текст — в документе «Правила рекомендаций».</p>
      <button class="btn" data-a="close">Понятно</button>`;

  /* ---------- Просмотр истории ---------- */
  function viewerHtml(i, dir) {
    const s = STORIES[i];
    if (dir === 'L') {
      return `${pic(s.img, 'vph')}<div class="shade"></div>
      <div class="bars">${STORIES.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"><b></b></i>`).join('')}</div>
      <div class="vtop"><span class="who"><img src="../brand/verdance-mark-${document.body.dataset.palette === 'forest' ? 'white' : 'gold'}.svg" alt="">Verdance</span><button class="round glass-dark sm" data-a="vclose" aria-label="Закрыть историю">${IC.close}</button></div>
      <div class="zone l" data-a="vprev" aria-label="Предыдущая история"></div><div class="zone r" data-a="vnext" aria-label="Следующая история"></div>
      <div class="vtxt"><div class="eyebrow">${s.kicker}</div><h3>${s.title}</h3><p>${s.text}</p><button class="btn" data-a="vcta">${s.cta}</button></div>`;
    }
    return `<span class="photo vph" data-label="фото студии" style="background:${s.tone}"></span><div class="shade"></div>
      <div class="bars">${STORIES.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"><b></b></i>`).join('')}</div>
      <div class="vtop"><span>Verdance · ${s.cap}</span><button class="round glass-dark sm" data-a="vclose" aria-label="Закрыть историю">${IC.close}</button></div>
      <div class="zone l" data-a="vprev" aria-label="Предыдущая история"></div><div class="zone r" data-a="vnext" aria-label="Следующая история"></div>
      <div class="vtxt"><h3>${s.title}</h3><p>${s.text}</p><button class="btn" data-a="vcta">${s.cta}</button></div>`;
  }

  /* ---------- Состояние и отрисовка ---------- */
window.OriginalL={L,viewerHtml,statusBar,pic,tabbar,IC,STORIES,monthOverlay};})();
