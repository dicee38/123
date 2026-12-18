/* Verdance v5 · этап 1. Прототип трёх направлений. Без зависимостей и сети.
   Данные — выдуманные (имена тренеров, расписание, цикл). Дата прототипа — 7 декабря 2026. */
(() => {
  'use strict';

  /* ---------- Дата и цикл ---------- */
  const query = new URLSearchParams(location.search);
  let ordinary = query.get('privacy') !== 'personal';
  let cycleOffset=0,cycleDate='2026-12-07';
  const full=document.body.dataset.experience==='full';
  const example = query.get('example') || ''; document.documentElement.classList.toggle('ordinary', ordinary); document.documentElement.classList.toggle('long-example', example==='long');
  const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const WD = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const WD_LONG = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
  const TODAY = Date.UTC(2026, 11, 7);
  const DAY = 864e5;
  const CYCLE = 28;
  const idxOf = (y, m, d) => Math.round((Date.UTC(y, m, d) - TODAY) / DAY);
  const cdOf = (i) => (((i+cycleOffset) % CYCLE) + CYCLE) % CYCLE + 1;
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
    { cap:'Клуб', kicker:'Клубная карта',title:'Ваш абонемент', text:'В профиле можно посмотреть, сколько занятий осталось и до какого числа действует карта.',cta:'Открыть карту',img:'club' },
    { cap: 'Утро', kicker: 'Расписание', title: 'Утро в 8:00', text: 'С 14 декабря добавили утренний пилатес по будням. Успеть до работы — реально.', cta: 'Открыть расписание', tone: '#8E978A', sub: 'Пилатес по будням · с 14 декабря', img: 'mat' },
    { cap: 'Гамаки', kicker: 'Новый формат', title: 'Невесомость', text: 'Стретчинг в гамаках по вторникам и четвергам: вытяжение без нагрузки на спину.', cta: 'Открыть расписание', tone: '#A38F8B', sub: 'Гамаки · вторник и четверг', img: 'aerial' },
    { cap: 'Ринг', kicker: 'Студия', title: 'Ринг готов', text: 'Кикбоксинг в своём темпе: груши, перчатки и тренер рядом.', cta: 'Открыть расписание', tone: '#A0927F', sub: 'Кикбоксинг · с понедельника', img: 'ring' },
    { cap: 'В подарок', kicker: 'Подарок', title: 'Занятие в подарок', text: 'Подарите время для себя. Выберите сертификат студии на 5 000 ₽.', cta: 'Открыть сертификат', tone: '#9F9384', sub: 'Сертификаты на ресепшене', img: 'reception' },
    {cap:'Клуб', kicker:'VÉRDANCE Community', title:'Женский завтрак', text:'12 декабря в 11:00 встречаемся за общим столом в гостиной студии.', cta:'Посмотреть встречи', tone:'#584034', sub:'Встречи клуба', img:'reception'},
  ];
  const SLOTS = [
    { t: '08:30', n: 'Пилатес', who: 'Анна', room: 'Зал 1', left: 3, dur: 55, fit: true, img: 'mat' },
    { t: '12:00', n: 'Стретчинг', who: 'Ксения', room: 'Зал 2', left: 6, dur: 50, fit: true, img: 'hall-hammocks' },
    { t: '19:00', n: 'Пилатес', who: 'Анна', room: 'Зал 1', left: 2, dur: 55, fit: true, img: 'mat' },
    { t: '20:15', n: 'Гамаки', who: 'Вера', room: 'Зал 2', left: 4, dur: 60, fit: true, img: 'aerial' },
    { t: '21:00', n: 'Кикбоксинг', who: 'Мила', room: 'Ринг', left: 0, dur: 50, fit: false, img: 'boxing' },
  ];
  if (example==='long') SLOTS[1].n='Восстановительная тренировка для начинающих после перерыва';
  const SHEET_PHOTOS = { mat: ['mat', 'hall', 'reception'], 'hall-hammocks': ['hall-hammocks', 'hall', 'reception'], aerial: ['aerial', 'hall-hammocks', 'reception'], boxing: ['boxing', 'ring', 'reception'] };
  const pic = (img, extra = '') => img==='club' ? `<div class="forest">${art()}${emblem}</div>` : `<span class="photo img ${extra}" style="background-image:url(photos/${img}.jpg)"></span>`;
  // Локальные ключи ресурсов. Резерв студии подключать только после утверждения кадра.
  const allowed351=new Set(['mat','boxing','barre','hall-hammocks','aerial','hall','ring','reception'])
  const route351={'Пилатес':'mat','Стретчинг':'hall-hammocks','Барре':'barre','Кикбоксинг':'boxing'}
  const chain351=s=>[...new Set([s.img,s.directionPhoto||route351[s.n],s.approvedStudioPhoto].filter(x=>allowed351.has(x)))]
  function photo351(s,extra=''){
    const chain=chain351(s)
    return '<span class="photo img '+extra+'" data-media351="'+chain.join(',')+'" style="background-color:#154e41;background-image:'+(chain.length?'url(photos/'+chain[0]+'.jpg)':'url(brand/verdance-mark.svg);background-size:45%;background-repeat:no-repeat;background-position:center')+'"></span>'
  }
  const watched351=new WeakSet()
  new MutationObserver(()=>{
    for(const node of document.querySelectorAll('[data-media351]')){
      if(watched351.has(node))continue
      watched351.add(node)
      const list=node.dataset.media351.split(',').filter(Boolean)
      function load(){
        if(!node.isConnected)return
        const id=list.shift()
        if(!id){Object.assign(node.style,{backgroundImage:'url(brand/verdance-mark.svg)',backgroundSize:'45%',backgroundRepeat:'no-repeat',backgroundPosition:'center'});return}
        let img=new Image()
        img.onerror=load;img.onload=()=>{if(node.isConnected)node.style.backgroundImage='url(photos/'+id+'.jpg)'}
        img.src='photos/'+id+'.jpg'
      }
      load()
    }
  }).observe(document.documentElement,{subtree:true,childList:true})
  window.media351={chain:chain351,render:photo351}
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
    if (ordinary) return i === 0 ? ['today'] : i < 0 ? ['past'] : [];
    const c = [];
    if(i===0)c.push('today');
    if(cd<=5)c.push(i<=0?'period':'forecast');
    if (i >= 0 && cd >= 13 && cd <= 16) c.push('peak');
    if (i < 0) c.push('past');
    return c;
  }
  function dayCell(y, m, d, st, extra = '') {
    const c = dayClasses(y, m, d, st);
    const b = st.book[key(y, m, d)];
    const i = idxOf(y, m, d);
    const label = `${d} ${MONTHS_GEN[m]}${ordinary ? '' : ', день цикла ' + cdOf(i)}${b ? `, запись: ${b.n} ${b.t}` : ''}`;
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
        g += `<i data-y="${y}" data-m="${m}" data-d="${d}" class="${ordinary ? '' : c}">${d}</i>`;
      }
      h += `<div class="ym"><b>${MONTHS[m]}${m === 0 ? ' 2027' : ''}</b><div class="g">${g}</div></div>`;
    }
    return h;
  }
  const legend = () => ordinary ? '<div class="legend"><span><i class="studio"></i>студия</span><span><i class="personal"></i>личное</span><span><i class="event"></i>встреча</span></div>' : `<div class="legend"><span><i class="p"></i>месячные</span><span><i class="f"></i>прогноз</span><span><i class="k"></i>фаза «Пик»</span><span><i class="studio"></i>студия</span><span><i class="personal"></i>личное</span><span><i class="event"></i>встреча</span></div>`;
  const monthOverlay = () => `<div class="month" data-part="month">
      ${statusBar()}
      <div class="mhead"><button class="round glass" data-a="month-close" aria-label="Закрыть">${IC.close}</button>
        <div class="seg glass"><button aria-pressed="true" data-a="cal-mode" data-v="month">Месяц</button><button aria-pressed="false" data-a="cal-mode" data-v="year">Год</button></div>
        <button class="round glass" data-a="today" aria-label="К сегодня">${IC.cal}</button></div>
      <div class="mbody" data-part="mbody"></div>
      ${ordinary?'':'<button class="fab-edit" data-a="edit-dates">Изменить даты</button>'}
    </div>`;

  /* ---------- Общие куски ---------- */
  const tabbar = (active, dir) => {
    const items = [['home', 'Главная', IC.home], ['schedule','Расписание','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.2M4 12h.2M4 18h.2"/></svg>'],['cycle','Календарь',IC.cal], ['progress', 'Прогресс', IC.grow], ['profile', 'Профиль', IC.user]];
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
        <div class="hdr" style="height:58px"><img src="brand/verdance-wordmark-deep.svg" alt="Verdance"></div>
        ${storiesRow(st)}
        <div class="blk"><h2>Декабрь</h2><button class="link muted" data-a="month">Месяц</button></div>
        <div class="week" data-part="week">${weekHtml(st)}</div>
        <div class="hint"><span>День 1 · ${L.load}</span><span class="muted"><button class="link" data-a="rules">Как это работает</button></span></div>
        <div class="blk"><h2>Ближайшее</h2></div>
        <button class="next" data-a="slot" data-i="2"><span class="photo" data-label="фото студии"></span>
          <span class="row"><span><span class="nm">Пилатес</span><span class="mt" style="display:block">Сегодня, 19:00 · Анна</span></span><span class="muted">${booked ? 'Вы записаны' : PLACES(st.data.places(nearest))}</span></span></button>
      </div>${monthOverlay()}${tabbar('home')}${overlays()}`;
    },
    onboarding() {
      const days = Array.from({ length: 31 }, (_, k) => `<div>${k + 1}</div>`).join('');
      const months = ['сентября', 'октября', 'ноября', 'декабря'].map((m) => `<div>${m}</div>`).join('');
      return `${statusBar()}<div class="ob">
        <div class="ob-top"><button class="round glass sm" data-a="toast" data-t="Предыдущий вопрос" aria-label="Назад">${IC.back}</button><div class="progress" role="progressbar" aria-label="Вопрос 5 из 5" aria-valuemin="1" aria-valuemax="5" aria-valuenow="5"><b style="width:100%"></b></div><button class="skip" data-a="toast" data-t="Можно указать позже в профиле">Пропустить</button></div>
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
          <button class="next" data-a="slot" data-i="2"><span class="photo" data-label="фото студии"></span><span><span class="nm">Пилатес</span><span class="mt" style="display:block">Сегодня, 19:00 · ${booked ? 'вы записаны' : PLACES(st.data.places(nearest))}</span></span></button>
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
        <div class="slots">${SLOTS.map((s, i) => `<button class="sc-card" data-a="slot" data-i="${i}"><span class="photo" data-label="фото студии"></span><span><span class="tm" style="display:block">${s.t} <span class="muted">· ${s.dur} мин</span></span><span class="nm" style="display:block">${s.n}</span><span class="mt" style="display:block">${s.who} · ${st.mine.has(i) ? 'вы записаны' : PLACES(st.data.places(i))}</span></span></button>`).join('')}</div>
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
        <div class="ob-top"><button class="round glass sm" data-a="toast" data-t="Предыдущий вопрос" aria-label="Назад">${IC.back}</button><div class="progress" role="progressbar" aria-label="Вопрос 5 из 5" aria-valuemin="1" aria-valuemax="5" aria-valuenow="5"><b style="width:100%"></b></div><button class="skip" data-a="toast" data-t="Можно указать позже в профиле">Пропустить</button></div>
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
    cycle(st){return statusBar(false)+'<div class="screen" data-part="scroll" id="cycle30">'+window.v30.view()+'</div>'+tabbar('cycle')+overlays()},
    home(st) {
      const T = todayLoad();
      const noStories=full&&query.get('case')==='no-stories';
      const s = noStories?{title:'VÉRDANCE',kicker:'Ваша студия'}:STORIES[st.hero];
      const booked = st.mine.size>0;
      const session = st.data.nearest() || st.data.sessions.get(st.data.first);
      const nearest = session.id;
      return `${statusBar(true)}<div class="screen" data-part="scroll">
        <div class="cover" ${noStories?'':'data-a="story"'} data-i="${st.hero}" data-part="hero">
          ${noStories?'':pic(s.img, 'kb')}<div class="vig"></div>
          ${noStories?'':coverBars(st)}
          <div class="mast"><img src="brand/verdance-wordmark-white.svg" alt="Verdance"><button class="round glass-dark sm" data-a="toast" data-t="Обращения в студию — на этапе 2" aria-label="Написать в студию">${IC.chat}</button></div>
          <div class="issue">Неделя 50 · 7–13 декабря</div>
          <div class="cl"><div class="eyebrow">${s.kicker}</div><h2>${s.title}</h2></div>
        </div>
        <div class="leaf">
          <div class="wk-head"><span class="eyebrow">Эта неделя</span><div class="wk-actions"><button class="eyebrow" data-care="zplan">Мой план</button><button class="eyebrow" data-v="tomonth">Месяц</button></div></div>
          <div class="week" data-part="week">${weekHtml(st)}</div>
          <p class="hint" ${ordinary?"hidden":""}>${ordinary ? 'Ваша неделя в студии · <button class="link" data-a="nav" data-s="schedule">расписание</button>' : T.name + ': подойдёт ' + T.load + ' · <button class="link" data-a="rules">как это работает</button>'}</p>
<div id="r30"></div><div id="list262"></div>
          <div id="day24"></div>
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
          <div class="ob-top"><button class="round glass-dark sm" data-a="${full?'back':'toast'}" data-t="Предыдущий вопрос" aria-label="Назад">${IC.back}</button><div class="progress" role="progressbar" aria-label="Вопрос 5 из 5" aria-valuemin="1" aria-valuemax="5" aria-valuenow="5"><b style="width:100%"></b></div><button class="skip" data-a="${full?'skip-date':'toast'}" data-t="Можно указать позже в профиле">Пропустить</button></div>
          <div class="eyebrow step">Вопрос 5 из 5</div></div>
        <div class="ob-card">
          <div class="ob-q"><h1 class="ob-title">Когда начались последние месячные?</h1>
          <p class="ob-sub">Подскажем, какая нагрузка подойдёт в разные дни. Тренер увидит это только с вашего разрешения.</p></div>
          <div class="eyebrow strip-h">Ноябрь — декабрь</div>
          <div class="strip" data-center>${chips}</div>
          <div class="ob-fill"></div>
          <div style="text-align:center;padding:0 0 14px"><button class="link muted" data-a="${full?'skip-date':'toast'}" data-t="Хорошо, спросим через пару дней">Не помню точно</button></div>
          <div class="ob-cta"><button class="btn" data-a="${full?'finish-date':'toast'}" data-t="Дальше: сколько обычно длится цикл">Дальше</button></div>
        </div>
      </div>${overlays()}`;
    },
    schedule(st) {
      const fault=full?st.data.scheduleRead:'';
      if(['loading','error'].includes(fault))return statusBar()+'<div class="screen"><div class="sc-head"><h1>Расписание</h1></div><p role="status">'+(fault==='loading'?'Загружаем расписание…':'Не удалось загрузить расписание.')+'</p><button class="link" data-a="refresh-schedule">Обновить</button></div>'+tabbar('schedule')+overlays();
      const list=st.data.list(),lead=list.find(x=>st.mine.has(x.id)) || list[0];
      const row = (x, action='slot') => `<button class="lrow" data-a="${action}" data-i="${x.id}"><span class="tm">${x.t}</span><span><span class="nm">${x.n}</span><span class="mt">${x.who} · ${x.room} · ${st.mine.has(x.id)?'вы записаны':PLACES(st.data.places(x.id))}</span></span>${photo351(x,'th')}</button>`;
      const next = lead ? undefined : st.data.nextAvailable();
      return `${statusBar()}<div class="screen" data-part="scroll">
        <div class="sc-head"><div><div class="eyebrow">${st.data.header()}</div><h1>Расписание</h1></div><button class="round glass" data-a="filters" data-count="${Object.values(st.data.filters).filter(Boolean).length}" aria-label="Фильтры">${IC.filter}</button></div>
        <div class="schedule-tabs"><button data-panel="studio">Занятия</button><button data-panel="events">Встречи</button><button data-panel="diary">Личный дневник</button></div><div class="box262" hidden></div><div class="days" aria-label="Выбор дня">${st.data.dates.map((date,i)=>`<button data-a="dayfilter" data-date="${date}" aria-pressed="${date===st.data.date}">${st.data.short(date)}</button>`).join('')}</div>
        ${lead?`<button class="lead" data-a="slot" data-i="${lead.id}">${photo351(lead)}<span class="vig"></span><span class="lt"><span class="eyebrow">${lead.t} · ${lead.who} · ${st.mine.has(lead.id)?'вы записаны':PLACES(st.data.places(lead.id))}</span><span class="nm">${lead.n}</span></span></button><div class="slots">${list.filter(x=>x!==lead).map(x=>row(x)).join('')}</div>`:`<div class="slots empty-day"><h2>В этот день занятий нет</h2>${next ? `<div class="eyebrow">${st.data.label(next.date)}</div>${row(next,'next-slot')}` : 'В этом периоде подходящих занятий нет.'}</div>`}
      </div>${tabbar('schedule')}${overlays()}`;
    },
  };

  const membership = window.CLUB_FIXTURE;
  const accountLabel=p=>!p?'Нет активного абонемента':p.status==='refunded'?'Деньги возвращены':p.refundPending?'Возврат на рассмотрении':p.status==='frozen'?(p.was==='unlimited'?'Безлимит':'Осталось '+p.left+' из '+p.total):p.left===0?'Нет свободных посещений':p.starts>'2026-12-07'?'С '+new Date(p.starts).toLocaleDateString('ru-RU'):p.status==='unlimited'?'Без ограничения посещений':'Осталось '+p.left+(p.total==null?'':' из '+p.total);
  const availableVisits = st => st.data.balance();
  const art = () => `<svg class="threads" viewBox="0 0 390 470" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:44},(_,i)=>`<path d="M-25 ${170+i*5} C100 ${-60+i*12} 210 ${550-i*6} 430 ${20+i*4}"/>`).join('')}</svg>`;
  const emblem = '<img class="emblem" alt="" src="brand/verdance-mark-gold.svg">';
  L.profile = st => {const a=st.data.account,p=a.current;return `${statusBar(false)}<div class="screen member">${client.profileHead()}
   ${a.read!=='ready'?`<p role="status">${a.read==='loading'?'Загружаем карту…':'Не удалось загрузить карту.'}</p><button class="link" data-a="purchase-retry">Обновить</button>`:!p?(a.purchases.size?'<p>Выберите абонемент.</p>':'<p>Активного абонемента пока нет.</p>'):`<div class="pass">${art()}${emblem}<img class="word" src="brand/verdance-wordmark-white.svg" alt="Vérdance">${p.status==='unlimited'?'<span class="pass-kind eyebrow">Безлимит</span>':''}${p.name?'<div class="passname">'+p.name+'</div>':''}${(full?a.cardNumber:p.number)?'<div class="serial">№ '+(full?a.cardNumber:p.number)+'</div>':''}</div>
   <section class="balance"><div class="eyebrow">${p.title}${p.total==null?'':' · '+p.total+(p.total===1?' занятие':' занятий')}</div><h2>${accountLabel(p)}</h2><div class="ticks">${Array.from({length:p.total||0},(_,i)=>'<i class="'+(i<availableVisits(st)?'left':'')+'"></i>').join('')}</div>
   <div class="term">${''}${({refunded:'Покупка закрыта',expired:'Срок карты истёк',frozen:'Абонемент заморожен',exhausted:'Посещения закончились'})[p.status]||(p.starts>'2026-12-07'?'Начнётся '+new Date(p.starts).toLocaleDateString('ru-RU'):p.until?'Действует до '+p.until:'')}</div></section>`}
   <button class="btn" data-shop="shop">Купить абонемент</button>
   ${p?'<button class="manageShop" data-shop="manage">Управлять абонементом</button>':''}
   <button class="btn" data-a="nav" data-s="schedule">Выбрать занятие</button>
   ${full?client.profileRows(st):''}</div>${tabbar('profile')}${overlays()}`};
  const DIRS = { A, B, C, L };

  /* ---------- Листы ---------- */
  function bookingBlock(account,s) {
    if(account.read==='loading')return 'Загружаем абонементы…';
    if(account.read==='purchase-error')return 'Не удалось загрузить абонементы';
    const p=account.current;
    if(!p)return 'Нет активного абонемента';
    if(p.refundPending)return 'Идёт возврат абонемента';if(p.status==='refunded')return 'Абонемент возвращён';if(p.status==='frozen')return 'Абонемент заморожен';
    if(p.status==='expired')return 'Срок абонемента истёк';
    if(p.status==='exhausted'||p.left===0)return 'Посещения закончились';
    if(p.ends&&s.date>p.ends)return 'Абонемент истечёт до занятия';
    return 'Абонемент не подходит';
  }
  function moscowTime(timestamp) {
    return new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}).format(timestamp)+' мск';
  }
  function cancelTerms(s, unlimited) {
    const deadline=moscowTime(s.freeCancelUntil);
    return 'Обычная отмена до '+deadline+' включительно. Позже потребуется подтверждение. '+
      (unlimited?'Безлимит — отмена освободит место без списания.':'После отмены, в том числе поздней, посещение вернётся на абонемент.');
  }
  function bookingSheet(i, st) {
    const s = st.data.sessions.get(i);
    const mine = st.mine.has(i);
    const demo=document.body.dataset.experience==='full',account=st.data.account;
    const locked=demo&&!mine&&!s.cancelled&&!st.data.bookingOpen(s);
    if(demo&&!mine&&!locked)account.prepare(i);
    const full = st.data.places(i) <= 0 && !mine;
    const eligible=!mine&&!locked&&!full&&account.canBook(i);
    const details=eligible?cancelTerms(s,account.current.status==='unlimited'):mine||locked||full?'':account.read!=='ready'?'':'Проверьте абонементы в профиле или напишите в студию.';
    return `<div class="grab"></div><button class="round glass sm x" data-a="close" aria-label="Закрыть">${IC.close}</button>
      <div class="carousel">${st.dir === 'L' ? (SHEET_PHOTOS[s.img]||[s.img]).map((x,j)=>photo351(j?{...s,img:x}:s)).join('') : [0, 1, 2].map(() => '<span class="photo" data-label="фото студии"></span>').join('')}</div>
      <h3>${s.n}</h3><div class="sub">${st.data.label(s.date)}, ${s.t} · ${s.dur} мин</div>
      <div class="facts"><span>${document.body.dataset.experience==='full'&&s.who!=='Тренер уточняется'?'<button class="link" data-a="trainer" data-i="'+i+'">'+s.who+'</button>':s.who}</span><span>${s.room}</span><span>${PLACES(st.data.places(i))}</span></div>
      ${!eligible ? '' : `<div class="payline"><span>${accountLabel(st.data.account.current)}</span><span class="muted">${account.current.status==='unlimited'?'Без списания':'спишется 1'}</span></div>`}
      ${mine ? `<button class="btn done" data-a="cancel" data-i="${i}">Вы записаны · отменить</button>`
        : locked ? `<button class="btn" disabled>Запись откроется ${moscowTime(s.bookingOpensAt)}</button>`
        : full ? `<button class="btn" disabled>${s.cancelled?'Занятие отменено студией':'Свободных мест нет'}</button>`
          : !eligible ? `<p role="status">${bookingBlock(account,s)}</p>${account.read!=='ready'?'<button class="btn" data-a="reload-pass" data-i="'+i+'">Обновить</button>':'<button class="btn" data-shop="shop" data-slot="'+i+'">Выбрать абонемент</button>'}` : `<button class="btn" data-a="book"  data-i="${i}">Записаться по абонементу</button>`}
      ${mine?'<button class="careLine" data-a="move24" data-id="'+i+'">Перенести запись</button>':''}
      ${full&&!locked&&!s.cancelled?'<button class="careLine" data-a="wait24" data-id="'+i+'">'+(window.clubContext?.user.waitlist?.includes(i)?'Покинуть лист ожидания':'Встать в лист ожидания')+'</button>'+(window.clubContext?.user.waitlist?.includes(i)?'<button class="careLine" data-a="release24" data-id="'+i+'">Освободить место · демо</button>':''):''}
      <button class="careLine" data-care="talkslot:${s.id}">Написать тренеру · ${s.who}</button>
      ${details?`<p class="muted" style="font-size:13px;text-align:center;margin:12px 0 0">${details}</p>`:''}`;
  }
  const shift = (t) => { const [h, m] = t.split(":").map(Number); const x = h - 12; return x >= 0 ? `сегодня до ${String(x).padStart(2, "0")}:${String(m).padStart(2, "0")}` : `до ${x + 24}:${String(m).padStart(2, "0")} накануне`; };

  function daySheet(y, m, d, st) {
    const i = idxOf(y, m, d);
    const cd = cdOf(i);
    const ph = phaseOf(cd);
    const b = st.book[key(y, m, d)];
    const todayRows = st.data.onDay(new Date(Date.UTC(y,m,d)).toISOString().slice(0,10));
    const list=todayRows.map(v=>full?'<button class="link" data-a="slot" data-i="'+v.id+'">'+v.n+' · '+v.t+'</button>':v.n+' · '+v.t).join('<br>');
    if (ordinary) return `<div class="grab"></div><button class="round glass sm x" data-a="close" aria-label="Закрыть">${IC.close}</button><h3>${d} ${MONTHS_GEN[m]}</h3><div class="dayrow"><div>${list || 'Записей нет'}</div><button class="link" data-a="day-schedule" data-date="${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}">Расписание</button></div>`;
    const isToday = i === 0;
    return `<div class="grab"></div><button class="round glass sm x" data-a="close" aria-label="Закрыть">${IC.close}</button>
      <h3>${d} ${MONTHS_GEN[m]} · день цикла ${cd}</h3>
      <div class="sub">${PHASE[ph]}${i > 0 ? ' · прогноз' : ''} · ${LOAD[ph][0]}</div>
      <div class="dayrow" style="margin-top:16px"><div><div class="lbl">Самочувствие</div><div class="s">${isToday ? 'Отметьте, как вы сегодня' : i > 0 ? 'Можно отметить в этот день' : 'Не отмечено'}</div></div>${i <= 0 ? `<button class="plus" data-a="mood" aria-label="Отметить самочувствие">${IC.plus}</button>` : ''}</div>
      <div class="moods" data-part="moods" hidden>${['Бодро', 'Спокойно', 'Устала', 'Плохо спала', 'Нужен отдых'].map((x) => `<button aria-pressed="false" data-a="moodpick">${x}</button>`).join('')}</div>
      <div class="dayrow"><div><div class="lbl">${list || 'Записей нет'}</div><div class="s">${b ? 'Вы записаны' : `Подойдёт: ${LOAD[ph][1]}`}</div></div>${b ? '' : `<button class="link" data-a="nav" data-s="schedule">Расписание</button>`}</div>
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
      <div class="vtop"><span class="who"><img src="brand/verdance-mark-${document.body.dataset.palette === 'forest' ? 'white' : 'gold'}.svg" alt="">Verdance</span><button class="round glass-dark sm" data-a="vclose" aria-label="Закрыть историю">${IC.close}</button></div>
      <div class="zone l" data-a="vprev" aria-label="Предыдущая история"></div><div class="zone r" data-a="vnext" aria-label="Следующая история"></div>
      <div class="vtxt"><div class="eyebrow">${s.kicker}</div><h3>${s.title}</h3><p>${i===1&&full?(PHONES[0]?._st.data.account.current?accountLabel(PHONES[0]._st.data.account.current):'Сведения о выбранной покупке доступны в профиле.'):s.text}</p><button class="btn" data-a="vcta">${s.cta}</button></div>`;
    }
    return `<span class="photo vph" data-label="фото студии" style="background:${s.tone}"></span><div class="shade"></div>
      <div class="bars">${STORIES.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"><b></b></i>`).join('')}</div>
      <div class="vtop"><span>Verdance · ${s.cap}</span><button class="round glass-dark sm" data-a="vclose" aria-label="Закрыть историю">${IC.close}</button></div>
      <div class="zone l" data-a="vprev" aria-label="Предыдущая история"></div><div class="zone r" data-a="vnext" aria-label="Следующая история"></div>
      <div class="vtxt"><h3>${s.title}</h3><p>${i===1&&full?(PHONES[0]?._st.data.account.current?accountLabel(PHONES[0]._st.data.account.current):'Сведения о выбранной покупке доступны в профиле.'):s.text}</p><button class="btn" data-a="vcta">${s.cta}</button></div>`;
  }

  /* ---------- Состояние и отрисовка ---------- */
  const PHONES = [];
  function newState(dir) {
    const data=createSchedule(SLOTS,membership,example);
    if(full){data.scheduleRead=({ 'schedule-loading':'loading','schedule-error':'error'})[query.get('case')];if(query.get('case')==='hidden-coach')for(const s of data.sessions.values())s.who='Тренер уточняется'}
    data.account=createDemoAccount(data,query.get('purchase'),query.get('client')==='new');
    return {dir,screen:'home',data,mine:data.bookings,get book(){return data.calendar()}, seen: new Set(dir === 'A' ? [4] : dir === 'C' ? [3, 4] : []), hero: 0, story: -1, calMode: 'month', obOpt: 0, obDay: 7, fitOnly: false };
  }
  function pinHeader(ph){
    const hero=ph.querySelector('.cover'),scroll=hero?.parentElement;
    if(!hero || !hero.querySelector('.mast'))return;
    const top=document.createElement('header');
    top.className='glassTop';
    top.append(hero.querySelector('.mast'),hero.querySelector('.issue'));
    ph.prepend(top);
    const bars=hero.querySelector('.bars'),sheet=scroll.querySelector('.leaf');
    const clamp=n=>Math.min(1,Math.max(0,n));
    const live=true
    if(live)top.classList.add('liveB')
    const update=()=>{
      if(live){
        const gap=sheet.offsetTop-scroll.scrollTop
        const base=top.offsetHeight+34*Number(top.style.getPropertyValue('--compact'))
        const c=clamp((base+48-gap)/82)
        const f=clamp((base-34-gap)/78)
        const mix=f*f*(3-2*f)
        top.style.setProperty('--compact',c)
        top.style.setProperty('--mix',mix)
        top.classList.toggle('onPaper',mix>=.24)
        hero.style.opacity=1-mix
        hero.inert=f>0
        if(bars)bars.style.opacity=1-c
        return
      }
      const gap=sheet.getBoundingClientRect().top-scroll.getBoundingClientRect().top;
      const end=top.offsetHeight+34*Number(top.style.getPropertyValue('--compact'));
      sheet.style.clipPath=gap<end-34?'inset('+(end-34-gap)+'px 0 -200px)':'';const c=clamp((end+48-gap)/82);
      const f=clamp((end-gap)/34);
      top.style.setProperty('--compact',c);
      hero.style.setProperty('--frost',f*f*(3-2*f));
      if(bars)bars.style.opacity=1-c;
      hero.inert=f>=.98;
    };
    scroll.addEventListener('scroll',update,{passive:true});
    const ro=new ResizeObserver(()=>{if(!ph.contains(top))ro.disconnect();else update()});
    ro.observe(hero);ro.observe(sheet);update();
  }
  function render(ph) {
    const st = ph._st;
    ph.className = `phone dir-${st.dir}`;
    ph.innerHTML = st.screen==='flow' ? client.view(st) : DIRS[st.dir][st.screen](st);
    if(st.screen==='home'&&st.dir==='L')pinHeader(ph);window.v30?.paint();
    ph.querySelectorAll('[data-wheel]').forEach(initWheel);
    ph.querySelectorAll('[data-center]').forEach((el) => {
      const s = el.querySelector('[aria-pressed="true"]');
      el.scrollLeft = s ? s.offsetLeft - (el.clientWidth - s.offsetWidth) / 2 : el.scrollWidth;
    });
  }
  const part = (ph, n) => ph.querySelector(`[data-part="${n}"]`);
  function openSheet(ph, html) {
    if(!part(ph,'sheet').classList.contains('open')) ph._origin=document.activeElement;
    part(ph, 'sheet-body').innerHTML = html;
    const panel=part(ph,'sheet-body');panel.setAttribute('aria-label',panel.querySelector('h3')?.textContent||'Подробности');
    const ov = part(ph, 'sheet');
    ov.classList.add('open');requestAnimationFrame(() => {if(!ov.isConnected||!ov.classList.contains('open'))return;ov.querySelector('button,select,input')?.focus({preventScroll:true})});
  }
  const closeSheet = ph => {const layer=part(ph,'sheet');if(!layer?.classList.contains('open'))return;layer.classList.remove('open');ph._origin?.focus({preventScroll:true})};
  function toast(ph, t) {
    const el = part(ph, 'toast');
    if (!el) return;
    el.textContent = t;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2000);
  }
  function fillMonth(ph) {
    const st = ph._st;
    const body = part(ph, 'mbody');
    if (!body) return;
    body.innerHTML = st.calMode === 'month'
      ? `${legend()}<div class="mtitle">Декабрь 2026</div><div class="mgrid">${monthGrid(2026, 11, st)}</div><div class="mtitle">Январь 2027</div><div class="mgrid">${monthGrid(2027, 0, st)}</div>`
      : `${legend()}<div class="year">${yearHtml()}</div>`;
    part(ph, 'month').querySelectorAll('[data-a="cal-mode"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === st.calMode)));
  }
  function openStory(ph, i) {
    const st = ph._st;
    st.story = i;
    st.seen.add(i);
    const v = part(ph, 'viewer');
    v.innerHTML = viewerHtml(i, st.dir);
    v.classList.add('open');
    const cur = v.querySelector('.bars i.cur b');
    cur?.addEventListener('animationend', () => {if(cur.isConnected&&st.story===i)step(ph,1)});
  }
  function closeStory(ph) {
    const st = ph._st;
    if(st.story>=0)st.hero=st.story;st.story = -1;
    part(ph, 'viewer').classList.remove('open');
    if(st.screen==='home'){const y=part(ph,'scroll').scrollTop;render(ph);part(ph,'scroll').scrollTop=y;return}
    const row = ph.querySelector('.stories');
    if (row) row.outerHTML = storiesRow(st);
  }
  function step(ph, dlt) {
    const st = ph._st;
    if (st.story < 0) return;
    const n = st.story + dlt;
    if (n < 0) return;
    if (n >= STORIES.length) return closeStory(ph);
    openStory(ph, n);
  }
  function rerenderWeek(ph) {
    const w = part(ph, 'week');
    if (w) w.innerHTML = weekHtml(ph._st);
  }
  function changeBooking(ph,i,add) {
    const st=ph._st, slot=st.data.sessions.get(i);
    if(!st.data.change(i,add))return;
    const offset=part(ph,'scroll')?.scrollTop || 0;
    render(ph);
    if(part(ph,'scroll')) part(ph,'scroll').scrollTop=offset;
    toast(ph,add?'Вы записаны · '+slot.n:'Запись отменена · посещение возвращено');
  }
  function cancelSheet(id,st) {const slot=st.data.sessions.get(id);
    return `<div class="grab"></div><h3>Отменить запись?</h3><p>${slot.n} · ${slot.t}. Одно посещение вернётся на карту.</p><button class="btn" data-a="close">Сохранить запись</button><button class="btn done" data-a="cancel-confirm" data-i="${id}">Подтвердить отмену</button>`;
  }
  /* Барабан */
  function initWheel(col) {
    const items = [...col.children];
    const set = () => {
      const k = Math.round(col.scrollTop / 44);
      items.forEach((el, j) => el.classList.toggle('sel', j === k));
    };
    col.scrollTop = Number(col.dataset.init || 0) * 44;
    set();
    col.addEventListener('scroll', set, { passive: true });
  }

  /* Делегирование кликов */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-a]');
    const ph = e.target.closest('.phone');
    if (!t || !ph) return;
    const st = ph._st;
    const a = t.dataset.a;
    e.stopPropagation();
    if(client?.act(ph,t,a)){e.preventDefault();return;}
    switch (a) {
      case 'story': openStory(ph, Number(t.dataset.i)); break;
      case 'vnext': step(ph, 1); break;
      case 'vprev': step(ph, -1); break;
      case 'vclose': closeStory(ph); break;
      case 'vcta': if(st.story===6){closeStory(ph);window.clubContext.openCare('zevents');break} if(st.story===5){closeStory(ph);window.clubContext.shop("gift");break} st.screen=st.story===1?'profile':'schedule'; closeStory(ph);render(ph);break;
      case 'purchase-retry': st.data.account.read='ready';render(ph);break;
      case 'refresh-schedule':st.data.scheduleRead='ready';render(ph);break;
      case 'edit-dates': openSheet(ph,'<h3>Изменить даты</h3><label>Дата начала <input type="date" id="cycle-date" value="'+cycleDate+'" max="2026-12-07"></label><button class="btn" data-a="save-cycle">Сохранить</button>');break;
      case 'save-cycle': {const field=ph.querySelector('#cycle-date');if(!field.value||!field.reportValidity())break;cycleDate=field.value;cycleOffset=Math.round((Date.parse('2026-12-07T12:00Z')-Date.parse(field.value+'T12:00Z'))/86400000);render(ph);fillMonth(ph);part(ph,'month').classList.add('open');break;}
      case 'month': fillMonth(ph); part(ph, 'month').classList.add('open'); break;
      case 'month-close': part(ph, 'month').classList.remove('open'); break;
      case 'cal-mode': st.calMode = t.dataset.v; fillMonth(ph); break;
      case 'today': st.calMode = 'month'; fillMonth(ph); part(ph, 'mbody').scrollTop = 0; break;
      case 'day': openSheet(ph, daySheet(+t.dataset.y, +t.dataset.m, +t.dataset.d, st)); break;
      case 'mood': { const m = part(ph, 'moods'); m.hidden = !m.hidden; break; }
      case 'moodpick': t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true')); break;
      case 'rules': openSheet(ph, rulesSheet()); break;
      case 'next-slot': {
        const session = st.data.nextAvailable();
        if (!session || session.id !== t.dataset.i) { render(ph); break; }
        document.documentElement.classList.remove('component-only');
        openSheet(ph, bookingSheet(session.id, st));
        break;
      }
      case 'slot': openSheet(ph, bookingSheet(t.dataset.i, st)); break;
      case 'book': changeBooking(ph,t.dataset.i,true); break;
      case 'cancel': openSheet(ph,cancelSheet(t.dataset.i,st)); break;
      case 'cancel-confirm': changeBooking(ph,t.dataset.i,false); break;
      case 'quickbook': changeBooking(ph,t.dataset.i,true); break;
      case 'close': closeSheet(ph); break;
      case 'nav': {
        const s = t.dataset.s;
        if (s === 'profile'||s === 'home' || s === 'schedule') { st.screen = s; render(ph); } else toast(ph, `${s === 'progress' ? 'Прогресс' : 'Профиль'} — на этапе 2`);
        break;
      }
      case 'day-schedule': if(st.data.dates.includes(t.dataset.date))st.data.date=t.dataset.date;st.screen='schedule';render(ph);break;
      case 'dayfilter': {if(st.data.date===t.dataset.date)break;const x=ph.querySelector('.days').scrollLeft;st.data.date=t.dataset.date;render(ph);ph.querySelector('.days').scrollLeft=x;ph.querySelector('.days [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'});break;}
      case 'filters': {
        const d=st.data, draft={...d.filters}, slots=[...d.sessions.values()];
        const groups=[['n','Направление'],['who','Тренер'],['room','Зал']];
        const fields=groups.map(([key,title])=>{
          const values=[...new Set(slots.map(x=>x[key]))];
          return `<fieldset class="fg ${key}"><legend>${title}</legend><div>`+values.map(v=>{
            const img=key==='n'?'<img alt="" src="photos/'+slots.find(x=>x.n===v).img+'.jpg">':'';
            return `<button data-a="pick-filter" data-key="${key}" data-val="${v}">${img}<span>${v}</span></button>`
          }).join('')+'</div></fieldset>'
        }).join('');
        openSheet(ph,`<div class="grab"></div><div class="fh"><h3>Фильтры</h3><button data-a="close" class="round glass" aria-label="Закрыть">${IC.close}</button></div><div class="choices">${fields}</div><div class="ff"><div role="status"></div><div><button data-a="clear-filter">Сбросить</button><button class="btn" data-a="commit-filter">Показать</button></div></div>`);
        const panel=part(ph,'sheet-body');panel.scrollTop=0;
        function sync(){
          panel.querySelectorAll('[data-key]').forEach(x=>x.setAttribute('aria-pressed',draft[x.dataset.key]===x.dataset.val));
          const model=Object.assign(Object.create(d),{filters:draft}),n=model.list().length;
          const next=n?null:model.nextAvailable();
          panel.querySelector('[role=status]').textContent=d.label(d.date)+' · '+(n?n+' '+(n===1?'занятие':n<5?'занятия':'занятий'):next?'Ближайшее — '+d.label(next.date):'Нет совпадений');
          panel.querySelector('[data-a=clear-filter]').disabled=!Object.values(draft).some(Boolean);
        }
        panel.querySelectorAll('[data-key]').forEach(x=>x.onclick=()=>{const {key,val}=x.dataset;draft[key]=draft[key]===val?'':val;sync()});
        panel.querySelector('[data-a=clear-filter]').onclick=()=>{for(const k in draft)delete draft[k];sync()};
        panel.querySelector('[data-a=commit-filter]').onclick=()=>{
          d.filters=Object.fromEntries(Object.entries(draft).filter(([,v])=>v));render(ph);
          ph.querySelector('.days [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'});
          ph.querySelector('[data-a=filters]').focus({preventScroll:true});
        };
        sync();break;
      }
      case 'fitonly': st.fitOnly = !st.fitOnly; render(ph); break;
      case 'obopt': st.obOpt = Number(t.dataset.i); render(ph); break;
      case 'obday': st.obDay = Number(t.dataset.d); render(ph); break;
      case 'toast': toast(ph, t.dataset.t); break;
      default: break;
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    PHONES.forEach((ph) => { closeSheet(ph); if (ph._st.story >= 0) closeStory(ph); part(ph, 'month')?.classList.remove('open'); });
  });

  /* «Живая» витрина в B: истории в шапке сменяются сами */
  function heroTick() {
    PHONES.forEach((ph) => {
      const st = ph._st;
      if(full&&query.get('case')==='no-stories')return;
      if ((st.dir !== 'B' && st.dir !== 'L') || st.screen !== 'home' || st.story >= 0) return;
      if (part(ph, 'sheet')?.classList.contains('open') || part(ph, 'month')?.classList.contains('open')) return;
      st.hero = (st.hero + 1) % STORIES.length;
      const s = STORIES[st.hero];
      const h = part(ph, 'hero');
      if (!h || h.parentElement.scrollTop>0) {st.hero=(st.hero+STORIES.length-1)%STORIES.length;return;}
      h.dataset.i = st.hero;h.setAttribute('aria-label',s.title);
      if (st.dir === 'L') {
        h.querySelector('.photo, .forest').outerHTML = pic(s.img,'kb');
        h.querySelector('.cl .eyebrow').textContent = s.kicker;
      } else {
        h.querySelector('.photo').style.background = s.tone;
        h.querySelector('p').textContent = s.sub;
      }
      h.querySelector('h2').textContent = s.title;
      h.querySelectorAll('.bars i').forEach((b, k) => b.classList.toggle('on', k === st.hero));
    });
  }

  /* ---------- Страница ---------- */
  function mount(el, dir, screen) {
    const ph = document.createElement('div');
    ph._st = newState(dir);
    ph._st.screen = screen;ph._st.hero=Math.min(STORIES.length-1, Math.max(0, parseInt(params.get('hero'),10)||0));
    el.appendChild(ph);
    render(ph);
    PHONES.push(ph);
    return ph;
  }
  function fit() {
    document.querySelectorAll('.stage').forEach((s) => {
      const ph = s.firstElementChild;
      if (ph) ph.style.transform = `scale(${s.clientWidth / 390})`;
    });
  }

  const params = new URLSearchParams(location.search);
  document.addEventListener('keydown',e=>{const panel=document.querySelector('.ov.open .sheet');if(panel&&e.key==='Tab'){const nodes=[...panel.querySelectorAll('button:not(:disabled),input,select,summary')].filter(n=>n.getClientRects().length);if(nodes.length&&document.activeElement===nodes[e.shiftKey?0:nodes.length-1]){e.preventDefault();nodes[e.shiftKey?nodes.length-1:0].focus()}}
    if(['Enter',' '].includes(e.key)&&e.target.matches('.cover,.viewer .zone')){e.preventDefault();e.target.click()}
  });
  const access=()=>document.querySelectorAll('.cover[data-a],.viewer .zone').forEach(e=>{e.tabIndex=0;e.setAttribute('role','button');if(e.classList.contains('cover'))e.setAttribute('aria-label',e.querySelector('h2')?.textContent||'Открыть историю')});
  new MutationObserver(access).observe(document.body,{childList:true,subtree:true});
  const screen = ['home', 'profile', 'schedule', 'onboarding'].includes(params.get('screen')) ? params.get('screen') : 'home';
  const client = full ? createDemoClient({query,render,tabbar,statusBar,overlays,openSheet,closeSheet,bookingSheet,changeBooking,cancelTerms,art,emblem,pic,
    phaseAt(i){return phaseOf(cdOf(i))},personal(on,date){ordinary=!on;if(!on){cycleDate='2026-12-07';cycleOffset=0}if(date)cycleDate=date;if(date)cycleOffset=Math.round((Date.parse('2026-12-07T12:00Z')-Date.parse(date+'T12:00Z'))/86400000);document.documentElement.classList.toggle('ordinary',ordinary)}
  }) : null;
  const phone = mount(document.body, 'L', screen);
  document.addEventListener('demo-privacy',e=>{ordinary=!(e.detail?.consent&&e.detail?.enabled&&e.detail?.ready);document.documentElement.classList.toggle('ordinary',ordinary);phone._st.data.personalization={ordinary};render(phone)});
  if(full)client.start(phone);
  const state = params.get('state');
  const click = selector => phone.querySelector(selector)?.click();
  if (params.get('date') && phone._st.data.dates.includes(params.get('date'))){phone._st.data.date=params.get('date');render(phone)}
  if (params.get('sample') === 'empty-day') document.documentElement.classList.add('component-only');
  if (screen === 'schedule' && params.has('coach')) {
    const coach = params.get('coach');
    if ([...phone._st.data.sessions.values()].some(slot => slot.who === coach)) {
      phone._st.data.filters.who = coach;
      render(phone);
    }
  }
  if (state==='filters') click('[data-a="filters"]');
  if (ordinary) document.documentElement.classList.add('ordinary');
  if(true)document.documentElement.classList.add('compact-proposal');
  if (state === 'story') click('[data-a="story"]');
  if (state === 'sheet' || state === 'cancel') click('.lead');
  if (state === 'cancel') click('[data-a="cancel"]');
  if (state === 'open' || state === 'full') click('[data-a="slot"][data-i="'+phone._st.data.firstDateIds[state==='full'?4:1]+'"]');
  if (state === 'year') {click('[data-a="month"]');click('[data-a="cal-mode"][data-v="year"]')}
  if (state === 'month') click('[data-a="month"]');
  if (state === 'day') click('.week [data-d="7"]');
  if(full){

    if(state==='trainer')click('[data-a=trainer]');
    if(state==='confirm')click('[data-a=book]');
    if(state==='conditions')phone.querySelector('details')?.setAttribute('open','');
    if(state==='cancelled'){const id=params.get('session'),s=phone._st.data.sessions.get(id);if(s){s.cancelled=true;s.capacity=0;openSheet(phone,bookingSheet(id,phone._st))}}
    if(['a','b'].includes(params.get('contrast')))document.body.dataset.contrast=params.get('contrast');
  }
  if (params.has('shot')) document.documentElement.classList.add('still');
  else if(false&&!params.has('fixed')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    setInterval(()=>{if(!document.hidden&&!held&&!document.querySelector('dialog[open],.vc'))heroTick()},5000);
  let held=false,since=0,skipUntil=0;
  function playState(){
    document.querySelectorAll('.viewer.open .bars i.cur b,.cover .kb').forEach(el=>el.style.animationPlayState=held||document.hidden?'paused':'running')
  }
  document.addEventListener('visibilitychange',playState)
  document.addEventListener('pointerdown',e=>{if(e.target.closest('.viewer.open,.cover')){held=true;since=performance.now();playState()}},true)
  window.addEventListener('blur',release);
  function release(e){if(!held)return;held=false;if(e.type==='pointerup'&&performance.now()-since>320)skipUntil=performance.now()+240;playState()}
  for(const name of ['pointerup','pointercancel'])window.addEventListener(name,release,true)
  document.addEventListener('click',e=>{if(performance.now()<skipUntil&&e.target.closest('.viewer .zone,.cover')){e.preventDefault();e.stopImmediatePropagation()}},true)
})();
