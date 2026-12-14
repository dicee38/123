const app=document.querySelector('#app'),qs=new URLSearchParams(location.search);
const TODAY='2026-12-07',ms=86400000;
function shift(date,n){return new Date(Date.parse(date+'T12:00Z')+n*ms).toISOString().slice(0,10)}
function fmt(d,opts={day:'numeric',month:'long'}){return new Intl.DateTimeFormat('ru',{...opts,timeZone:'UTC'}).format(new Date(d+'T12:00Z'))}
const photo=n=>`url(original/photos/${n}.jpg)`;
const stories=[
 ['Новый класс','Барре по субботам','Точная работа у станка под музыку. Первое занятие ведёт Анна.','barre','cover','Выбрать занятие','class'],
 ['Тренер недели','Движение с Анной','Анна ведёт пилатес и барре. Её занятия начинаются с дыхания и мягкой разминки.','mat','portrait','Занятия Анны','trainer'],
 ['В студии','Утро в зале','Свет, тишина и место для первого движения. Загляните в расписание студии.','hall','place','Посмотреть расписание','schedule'],
 ['Предложение студии','Неделя знакомства','Два занятия в течение недели. Подробности пробного абонемента — на ресепшене.',null,'letter','Условия предложения','offer'],
 ['Встреча сообщества','Воскресенье вместе','13 декабря после занятия встречаемся в студии за чаем. Начало в 12:00.','reception','event','Открыть день встречи','event']];
const classes=[
 ['visit','2026-12-05','10:00','Барре','Анна','barre',0],['am',TODAY,'08:30','Пилатес','Анна','mat',0],['noon',TODAY,'12:00','Стретчинг','Ксения','hall',1],['own',TODAY,'19:00','Пилатес','Анна','mat',3],['ring',TODAY,'21:00','Кикбоксинг','Мила','ring',0],
 ['wed','2026-12-09','09:00','Барре','Анна','barre',4],['air','2026-12-09','18:30','Гамаки','Вера','aerial',2],['thu','2026-12-10','12:00','Стретчинг','Ксения','hall',2],['sat','2026-12-12','11:00','Барре','Анна','barre',3],['sun','2026-12-13','10:30','Пилатес','Анна','mat',2]
].map(([id,date,time,title,coach,img,capacity])=>({id,date,time,title,coach,img,capacity}));
const desc={Пилатес:['Умеренная','Контроль движения, устойчивость и дыхание. Возьмите носки и удобную одежду.'],Барре:['Средняя','Упражнения у станка на баланс и силу. Подойдут носки с нескользящей подошвой.'],Стретчинг:['Мягкая','Мягкая работа с подвижностью. Возьмите тёплый верх для завершения занятия.'],Гамаки:['Средняя','Упражнения с поддержкой гамака. Выберите одежду с закрытыми плечами.'],Кикбоксинг:['Высокая','Работа в парах и на мешке. Понадобятся кроссовки и вода.']};
const weeks=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
const icons=['M3 11 12 4l9 7v9h-6v-6H9v6H3z','M4 6h16v15H4z M8 3v6m8-6v6M4 11h16','M4 19l5-7 4 3 6-10','M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-8 9q1-7 8-7t8 7'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function btn(a,label,cls='',extra=''){return `<button type="button" class="${cls}" data-a="${a}" ${extra}>${label}</button>`}
function head(text){return `<span class="title smhead ${[...text].every(c=>uiSet.has(c))?'ui':'display'}">${esc(text)}</span>`}
const uiSet=new Set(UI_CHARS);
let state,timer,toastTimer,focusReturn;
function init(scenario){clearTimeout(timer);clearTimeout(toastTimer);
 state={page:'home',modal:'',calendar:'month',selected:TODAY,month:TODAY.slice(0,7),day:TODAY,book:new Set(['own']),visited:new Set(['visit']),sold:new Set(),passes:[4,2],pass:0,consent:false,personal:false,start:null,end:null,history:[],moods:{},seen:new Set(),story:0,pause:false,trainer:'',kind:'',selectedClass:'own',pic:0,step:0,answers:{},scenario,compact:false,large:qs.get('large')==='1',lite:qs.get('lite')==='1',stage:'',noPhoto:false,noStories:false,newbie:false,race:false};
 if(['empty','new','nopass'].includes(scenario))state.book.clear();
 if(scenario==='new'){state.newbie=true;state.visited.clear()}
 if(scenario==='nopass')state.passes=[0,0];
 if(scenario==='nostories')state.noStories=true;
 if(scenario==='text'){state.noPhoto=true;state.story=3}
 if(scenario==='personal'||scenario==='nodata'){state.consent=state.personal=true;if(scenario==='personal'){state.start='2026-12-05';state.end='2026-12-07'}}
 if(scenario==='schedule'||scenario==='race'||scenario==='nopass')state.page='schedule';
 if(scenario==='race')state.race=true;
 if(scenario==='onboard')state.page='onboard';
 if(scenario==='month'||scenario==='year'){state.page='cal';state.calendar=scenario}
 if(scenario==='class'){state.page='schedule';state.modal='class'}
 if(scenario==='day')state.modal='day';
 if(scenario==='blankday'){state.page='schedule';state.day=shift(TODAY,1)}
 if(scenario==='loading'){state.page='loading';timer=setTimeout(()=>{if(state.page==='loading'){state.page='home';render()}},1800)}
 render();
 if(scenario==='compact')requestAnimationFrame(()=>{const sc=document.querySelector('#scroll');if(sc)sc.scrollTop=230});
}
const S=()=>state;
const isPersonal=()=>S().consent&&S().personal;
const booked=c=>S().book.has(c.id),visited=c=>S().visited.has(c.id);
const past=c=>c.date<TODAY||c.date===TODAY&&c.time<'10:00';
const seats=c=>Math.max(0,c.capacity-(booked(c)?1:0)-(S().sold.has(c.id)?1:0));
const nextBooking=()=>classes.find(c=>booked(c)&&!past(c));
const selectedClass=()=>classes.find(c=>c.id===S().selectedClass);
function slots(d){return classes.filter(c=>c.date===d&&(!S().trainer||c.coach===S().trainer)&&(!S().kind||c.title===S().kind))}
function nextDay(){return classes.find(c=>c.date>S().day&&slots(c.date).includes(c)&&!past(c)&&seats(c)>0&&!booked(c))?.date}
function cycle(d){if(!isPersonal()||!S().start)return null;const ref=[...S().history.map(r=>r[0]),S().start].filter(lo=>lo<=d).sort().at(-1);if(!ref)return null;const n=Math.round((Date.parse(d)-Date.parse(ref))/ms);if(n<0)return null;return n%28+1}
function dayCell(d){const n=cycle(d),mine=classes.some(c=>c.date===d&&booked(c)),done=classes.some(c=>c.date===d&&visited(c)),event=d==='2026-12-13';const actual=isPersonal()&&[...S().history,[S().start,S().end||S().start]].some(([lo,hi])=>lo&&d>=lo&&d<=hi),forecast=n&&n<=5&&Date.parse(d)-Date.parse(S().start)>=28*ms;
 const label=[fmt(d),d===TODAY?'сегодня':'',mine?'есть запись':'',done?'посещение':'',event?'встреча студии':'',n?`${n}-й день цикла`:'',actual?'отмечено начало':'',forecast?'примерный прогноз':''].filter(Boolean).join(', ');
 return btn('date',`<span>${Number(d.slice(-2))}</span>${mine||done||event?'<i></i>':''}`,`date ${d===TODAY?'today':''} ${S().selected===d?'selected':''} ${actual?'actual':''} ${forecast?'predicted':''} ${done?'pastvisit':''}`,`data-d="${d}" aria-label="${label}"`)}
const wd=()=>weeks.map(c=>`<div class="weekday">${c}</div>`).join('');
function grid(m){const first=m+'-01',off=(new Date(first+'T12:00Z').getUTCDay()+6)%7;let h=wd()+'<span></span>'.repeat(off);for(let d=first;d.startsWith(m);d=shift(d,1))h+=dayCell(d);return `<div class="grid">${h}</div>`}
function miniMonth(m){let h='<i></i>'.repeat((new Date(m+'-01T12:00Z').getUTCDay()+6)%7);for(let d=m+'-01';d.startsWith(m);d=shift(d,1)){let cls='';if(classes.some(c=>c.date===d&&(booked(c)||visited(c)))||d==='2026-12-13')cls+=' active';if(isPersonal()&&S().start&&d>=S().start&&d<=(S().end||S().start))cls+=' marked';else if(cycle(d)&&cycle(d)<=5&&Date.parse(d)-Date.parse(S().start)>=28*ms)cls+=' predicted';h+='<i class="'+cls+'"></i>'}return '<span aria-hidden="true" class="mini">'+h+'</span>'}
function nav(){return `<nav class="nav" aria-label="Разделы">${['home','schedule','progress','profile'].map((a,i)=>btn('nav',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${icons[i]}"/></svg>${['Главная','Расписание','Прогресс','Профиль'][i]}`,'',`data-to="${a}" ${S().page===a?'aria-current="page"':''}`)).join('')}</nav>`}
function image(c){return `<img src="original/photos/${c.img}.jpg" alt="" onerror="this.style.visibility='hidden'">`}
function bars(){return `<div class="bars">${stories.map((_,i)=>`<i class="${S().seen.has(i)?'seen':''} ${i===S().story?'on':''}"></i>`).join('')}</div>`}
function home(){const st=S(),t=stories[st.story],b=nextBooking();return `<div id="scroll" class="withnav"><div id="compact" class="compact" hidden><div class="between"><img src="original/brand/verdance-wordmark-white.svg" alt="VÉRDANCE">${btn('month','Календарь')}</div></div>${st.noStories?`<div class="plain quiet"><img width="140" src="original/brand/verdance-wordmark-white.svg" alt="VÉRDANCE"></div>`:`<button class="hero" data-a="story" aria-label="Открыть историю: ${t[1]}" style="${t[3]&&!st.noPhoto?`background-image:${photo(t[3])}`:''}">${bars()}<img class="mast" src="original/brand/verdance-wordmark-white.svg" alt="VÉRDANCE"><span class="issue cap">Неделя 50 · 7–13 декабря</span><span class="copy"><span class="cap">${t[0]}</span><span class="title">${t[1]}</span></span></button>`}
 <section class="${st.noStories?'plain':'leaf'}"><div class="between"><b class="cap">Эта неделя</b>${btn('month','Месяц','link')}</div><div class="week">${wd()+Array.from({length:7},(_,i)=>dayCell(shift(TODAY,i))).join('')}</div>
 <p class="note">${isPersonal()?(st.start?`${cycle(TODAY)||'—'}-й день цикла · ${recommend(TODAY)}`:'Личный календарь · добавьте дату начала'):b?'Ваша ближайшая запись':st.newbie?'Начните с занятия в студии':'На этой неделе есть свободные места'}</p>
 ${b?btn('slot',image(b)+`<span>${head(b.title)}<small>${fmt(b.date)} · ${b.time} · ${b.coach}</small></span>`,'next',`data-id="${b.id}"`):btn('schedule',st.newbie?'Выбрать первое занятие':'Посмотреть расписание','primary wide')}
 ${isPersonal()?btn('personal','Настройки календаря','link'):''}<section class="weekAhead rule"><span class="cap">Позже на неделе</span>${btn('slot',image(classes.find(c=>c.id==='sat'))+'<span>'+head('Барре')+'<small>Суббота · 11:00 · Анна</small></span>','next','data-id="sat"')}</section></section></div>${nav()}`}
function recommend(d){const mood=S().moods[d];return mood==='Нужен отдых'?'Можно выбрать мягкое занятие':mood==='Бодро'?'Выберите привычную нагрузку':'Выберите комфортный для вас темп'}
function agenda(m){const rows=classes.filter(c=>c.date.startsWith(m)&&(booked(c)||visited(c)));return '<section class="agenda"><span class="cap">В этом месяце</span>'+rows.map(c=>btn('slot','<time>'+fmt(c.date,{day:'numeric',month:'short'})+'</time><span>'+head(c.title)+'<small>'+c.time+' · '+(visited(c)?'Посещение':'Вы записаны')+'</small></span>','row','data-id="'+c.id+'"')).join('')+(m==='2026-12'?btn('date','13 декабря · Встреча сообщества','choice','data-d="2026-12-13"'):'')+(!rows.length&&m!=='2026-12'?'<p>Записей пока нет.</p>':'')+'</section>'}
function calendar(){const m=S().month,y=m.slice(0,4);return `<header class="top between">${btn('home','‹ Главная')}<div class="switch">${['month','year'].map((k,i)=>btn('calmode',['Месяц','Год'][i],'',`data-k="${k}" aria-pressed="${k===S().calendar}"`)).join('')}</div></header><main class="inner" id="cal-scroll"><div class="calblock"><div class="between">${btn('period','‹','','data-n="-1" aria-label="Предыдущий период"')}<h2>${S().calendar==='year'?y:fmt(m+'-01',{month:'long',year:'numeric'})}</h2>${btn('period','›','','data-n="1" aria-label="Следующий период"')}</div>
 <p class="legend">Контур — сегодня · точка — запись или встреча · квадрат — посещение${isPersonal()?' · заливка — отмеченная дата · пунктир — примерный прогноз':''}</p>
 ${S().calendar==='month'?grid(m):`<div class="months">${Array.from({length:12},(_,i)=>{const a=y+'-'+String(i+1).padStart(2,'0');const n=classes.filter(c=>c.date.startsWith(a)&&(booked(c)||visited(c))).length;return btn('gotoMonth',fmt(a+'-01',{month:'long'})+miniMonth(a)+`<small>${n?n+' зан.':'—'}</small>`,'',`data-m="${a}"`)}).join('')}</div>`}
 ${isPersonal()&&!S().start?'<p>Дата начала пока не указана.</p>':''}${S().calendar==='month'?agenda(m):''}</div></main><footer class="bottom between">${btn('today','Сегодня','link')}${btn('personal',isPersonal()?'Личные настройки':'Личный календарь','secondary')}</footer>`}
function schedule(){const st=S(),list=slots(st.day),lead=list.find(booked)||list.find(c=>!past(c)&&seats(c)>0)||list[0],nd=nextDay();let days=Array.from({length:7},(_,i)=>shift(TODAY,i));if(!days.includes(st.day))days.push(st.day);
 const tag=c=>booked(c)?'Вы записаны':past(c)?'Завершено':seats(c)===0?'Мест нет':seats(c)===1?'Последнее место':seats(c)+' места';
 return `<main id="scroll" class="withnav"><section class="pad"><div class="between"><div><div class="cap">${fmt(st.day,{weekday:'long',day:'numeric',month:'long'})}</div><h1>Расписание</h1></div>${btn('filters','Фильтры','link')}</div><div class="days">${days.map(d=>btn('scheduleDate',d===TODAY?'Сегодня':fmt(d,{weekday:'short',day:'numeric'}),'',`aria-pressed="${d===st.day}" data-d="${d}"`)).join('')}</div>${st.kind||st.trainer?btn('clearFilters',[st.kind,st.trainer,'Сбросить ×'].filter(Boolean).join(' · '),'link'):''}
 ${lead?`<button class="feature" data-a="slot" data-id="${lead.id}" style="background-image:${photo(lead.img)}"><span class="copy"><span class="cap">${lead.time} · ${lead.coach} · ${tag(lead)}</span><span class="title">${lead.title}</span></span></button>${list.filter(c=>c!==lead).map(c=>btn('slot',`<time>${c.time}</time><span>${head(c.title)}<small>${c.coach} · ${tag(c)}</small></span>${image(c)}`,'row',`data-id="${c.id}"`)).join('')}`:`<div class="empty"><h2>В этот день занятий нет</h2>${nd?`<p>Ближайшие свободные места — ${fmt(nd)}.</p>`+btn('scheduleDate','Перейти на '+fmt(nd),'primary',`data-d="${nd}"`):'<p>В выбранном периоде свободных занятий нет.</p>'+btn('clearFilters','Сбросить фильтры','link')}</div>`}</section></main>${nav()}`}
function modal(){const st=S(),m=st.modal;if(!m)return '';let title='',body='';
function act(a,t){return btn(a,t,'primary wide')}
if(['class','choose','confirm','success','cancel','cancelled','lost','nopass','prep'].includes(m)){const c=selectedClass(),detail=desc[c.title],when=fmt(c.date)+' · '+c.time;
title=({class:c.title,choose:'Выберите абонемент',confirm:'Подтвердите запись',success:'Вы записаны',cancel:'Отменить запись?',cancelled:'Запись отменена',lost:'Место уже занято',nopass:'Нужен абонемент',prep:'Как подготовиться'})[m];
if(m==='class'){const pictures=[c.img,c.img==='hall'?'mat':'hall','reception'];body=`<div class="gallery" aria-label="Фото ${st.pic+1} из 3" style="background-image:${photo(pictures[st.pic])}">${btn('pic','‹','','data-n="-1" aria-label="Предыдущее фото"')}${btn('pic','›','','data-n="1" aria-label="Следующее фото"')}</div><div class="facts">${[['Когда',when],['Тренер',c.coach],['Занятие','55 минут · Зал 1'],['Нагрузка',detail[0]]].map(([k,v])=>`<div><small>${k}</small>${v}</div>`).join('')}</div><p>${detail[1]}</p><small>${booked(c)?'Вы записаны':past(c)?'Занятие завершено':seats(c)?`Свободных мест: ${seats(c)}`:'Все места заняты'} · 1 посещение по абонементу</small>`;
body+=`<p class="note">Без списания при отмене минимум за 12 часов. Срок — ${deadline(c)}.</p>`;body+=booked(c)?act('prep','Подготовка и как пройти')+btn('cancel','Отменить запись','secondary wide'):past(c)?btn('close','Закрыть','secondary wide'):!seats(c)?act('other','Найти другое занятие'):act('choose','Записаться по абонементу')}
if(m==='prep')body=`<p>${detail[1]}</p><p>Зал 1, вход через ресепшен. Приходите за 10 минут. Начало в ${c.time}.</p>${act('class','Вернуться к записи')}`;
if(m==='choose')body=st.passes.map((n,i)=>btn('pickpass',`<b>${['Студия · 8 занятий','Пробный · 2 занятия'][i]}</b><small>　Осталось ${n}</small>`,'choice',`data-i="${i}" ${n?'':'disabled'}`)).join('');
if(m==='confirm')body=`<p>${c.title} · ${when}<br>${c.coach} · Зал 1</p><p>Спишется 1 посещение. Останется ${st.passes[st.pass]-1}.</p>${act('book','Подтвердить запись')}`;
if(m==='success')body=`<p>${c.title} · ${when}. Занятие появилось в вашем календаре.</p>${act('opendate','Открыть день')}${btn('prep','Как подготовиться','link wide')}`;
if(m==='cancel')body=`<p>${c.title} · ${when}.</p><p>${late(c)?'Срок бесплатной отмены прошёл. Посещение не вернётся.':'Посещение вернётся на абонемент.'}</p>${act('keep','Сохранить запись')}${btn('cancelconfirm','Подтвердить отмену','secondary wide')}`;
if(m==='cancelled')body=`<p>${c.title} · ${when}. ${late(c)?'Посещение списано по условиям отмены.':'Посещение возвращено.'}</p>${act('close','Готово')}`;
if(m==='lost')body=`<p>Пока вы подтверждали запись, последнее место забрали. Посещение осталось на абонементе.</p>${act('other','Вернуться к расписанию')}`;
if(m==='nopass')body='<p>Для записи нужен действующий абонемент. Его можно оформить на ресепшене студии.</p>'+act('other','К расписанию');
}
if(m==='day'){const d=st.selected,cs=classes.filter(c=>c.date===d&&(booked(c)||visited(c)));title=fmt(d);body=cs.map(c=>btn('slot',`<span>${head(c.title)}<small>${c.time} · ${visited(c)?'Посещение':'Вы записаны'}</small></span>`,'row',`data-id="${c.id}"`)).join('')+(d==='2026-12-13'?'<p>12:00 · Встреча сообщества</p>':'')+(!cs.length?'<p>На этот день записей нет.</p>':'')+btn('daySchedule','Расписание дня','secondary wide');
if(isPersonal()){body+=`<p class="rule">${cycle(d)?`День цикла ${cycle(d)} · ${recommend(d)}`:'Для этой даты данных пока нет.'}</p>${d<=TODAY?btn('mood',st.moods[d]?'Самочувствие · '+st.moods[d]:'Отметить самочувствие','link wide'):''}${btn('editdate','Изменить дату начала','link wide')}`}}
if(m==='personal'){title='Личный календарь';body=`<p>В личном режиме календарь объединяет занятия, отмеченные даты и дневник. Вы управляете тем, что появляется на главной.</p>${st.consent?btn('enable',st.personal?'Скрыть на главной и в календаре':'Включить личный режим','primary wide')+btn('revoke','Отозвать согласие','link wide'):act('consent','Посмотреть условия')}${isPersonal()?btn('editdate','Указать дату начала','secondary wide'):''}`}
if(m==='consent'){title='Согласие на данные здоровья';body='<p>Демонстрационный экран согласия. Данные этого примера остаются в текущем сеансе. Можно пользоваться расписанием без персонализации.</p><label><input id="agree" type="checkbox"> Я даю отдельное согласие</label>'+btn('agree','Сохранить согласие','primary wide','disabled')+btn('close','Позже','link wide')}
if(m==='editdate'){title='Дата начала';body=`<label class="field">Первый день последней менструации<input id="dateInput" type="date" max="${TODAY}" value="${st.start||''}"></label><label class="field">Последний отмеченный день (необязательно)<input id="dateEnd" type="date" max="${TODAY}" value="${st.end||''}"></label>${act('saveDate','Сохранить')}`}
if(m==='mood'){title='Самочувствие';body=['Бодро','Спокойно','Нужен отдых'].map(v=>btn('pickMood',v,'choice',`data-v="${v}"`)).join('')}
if(m==='filters'){title='Фильтры расписания';body=[['coach','Тренер','trainer',classes.map(c=>c.coach)],['kind','Направление','kind',classes.map(c=>c.title)]].map(([id,l,k,vals])=>`<label class="field">${l}<select id="${id}"><option value="">Все</option>${[...new Set(vals)].map(v=>`<option ${st[k]===v?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')+act('apply','Показать занятия')}
if(m==='offer'){title='Неделя знакомства';body='<p>Два занятия в течение недели по пробному абонементу. Выбор направления — вместе с администратором на ресепшене.</p>'+act('schedule','Выбрать занятие')}
return `<div class="overlay"><section role="dialog" aria-modal="true" aria-labelledby="modalName" class="sheet"><div class="between"><h2 id="modalName">${title}</h2>${btn('close','×','close','aria-label="Закрыть"')}</div>${body}</section></div>`}
function deadline(c){const t=new Date(c.date+'T'+c.time+':00Z');t.setUTCHours(t.getUTCHours()-12);return `${fmt(t.toISOString().slice(0,10))}, ${t.toISOString().slice(11,16)}`}
function late(c){return Date.parse(c.date+'T'+c.time+'Z')-Date.parse(TODAY+'T10:00Z')<12*3600000}
const steps=['Добро пожаловать','Зачем вы приходите?','Ваш опыт','Ваша неделя','Своя программа','Согласие на данные здоровья','Когда начались месячные?','Всё готово'];
function onboarding(){const s=S(),i=s.step,opts=[[],['Двигаться регулярно','Стать сильнее','Восстанавливаться'],['Начинаю','Уже занимаюсь','Возвращаюсь'],['1 раз в неделю','2 раза в неделю','3 раза в неделю']];let body='';
if(i===0)body='<p>Познакомьтесь со студией и выберите подходящий ритм занятий.</p>';
if(i>0&&i<4)body=opts[i].map(v=>btn('answer',v,'choice',`data-v="${v}" aria-pressed="${s.answers[i]===v}"`)).join('');
if(i===4)body='<p>Личный календарь помогает видеть занятия рядом с записями дневника. Его можно включить отдельно или продолжить только с расписанием.</p>';
if(i===5)body='<p>Внутренний пример отдельного согласия на обработку сведений о здоровье.</p><label><input id="obAgree" type="checkbox"> Я даю согласие</label>';
if(i===6&&isPersonal())body=`<p>Выберите первый день последней менструации</p><label class="field">Дата начала<input type="date" id="obDate" max="${TODAY}" value="${s.start||''}"></label>`;
if(i===7)body=`<p>${s.answers[1]||'Двигаться регулярно'} · ${s.answers[3]||'В своём темпе'}.</p><p>Подберите первое занятие в расписании студии.</p>`;
return `<main id="scroll"><div class="obphoto" style="background-image:${photo(i<4?'hall':'barre')}"></div><section class="obmain"><div class="between"><span class="cap">Знакомство · ${i+1} / 8</span>${i?btn('obback','Назад','link'):''}</div><h1>${steps[i]}</h1>${body}${btn('obnext',i===7?'Перейти на главную':i===4?'Настроить календарь':i===5?'Сохранить согласие':'Продолжить','primary wide',((i>0&&i<4&&!s.answers[i])||i===5)?'disabled':'')}${i===4||i===5||i===6?btn('obskip','Пропустить','link wide'):''}</section></main>`}
function story(){const s=S(),[category,title,text,img,layout,cta]=stories[s.story];return `<section class="story ${layout}" style="${img&&!s.noPhoto?`background-image:${photo(img)}`:''}">${bars()}<div class="controls"><img width="112" src="original/brand/verdance-wordmark-white.svg" alt="VÉRDANCE">${btn('pause',s.pause?'Продолжить':'Пауза')}${btn('endStory','×','','aria-label="Закрыть историю"')}</div><div class="storytext"><div class="cap">${category}</div><h1>${title}</h1><p>${text}</p>${btn('storyCta',cta,'primary')}<div class="between">${btn('storyPrev','‹ Назад')}${btn('storyNext','Далее ›')}</div></div></section>`}
function simple(){const s=S();if(s.page==='loading')return '<main aria-busy="true" aria-label="Загрузка главной"><div class="skeleton"></div><div class="skeleton"></div></main>';if(s.page==='progress')return `<main id="scroll" class="pad withnav"><h1>Прогресс</h1><p>Посещений в декабре · ${s.visited.size}</p>${[...s.visited].map(id=>{const c=classes.find(x=>x.id===id);return btn('slot',`${fmt(c.date)} · ${c.title}`,'row',`data-id="${id}"`)}).join('')}</main>${nav()}`;return `<main id="scroll" class="pad withnav"><h1>Профиль</h1><p>Мои абонементы</p><div class="rule pad">${s.passes.reduce((a,b)=>a+b,0)} посещений доступно</div>${btn('personal','Личный календарь','choice')}${btn('onboard','Пройти знакомство','choice')}</main>${nav()}`}
function render(){const s=S(),oldScroll=document.querySelector('#scroll')?.scrollTop||0,prev=app.dataset.page;app.dataset.page=s.page;document.documentElement.style.fontSize=s.large?'20px':'';app.classList.toggle('lite',s.lite);
app.innerHTML=(s.page==='home'?home():s.page==='schedule'?schedule():s.page==='cal'?calendar():s.page==='story'?story():s.page==='onboard'?onboarding():simple())+modal();
if(prev===s.page&&oldScroll&&document.querySelector('#scroll'))document.querySelector('#scroll').scrollTop=oldScroll;
if(s.modal){[...app.children].filter(e=>!e.classList.contains('overlay')).forEach(e=>e.inert=true);document.querySelector('.sheet .close')?.focus({preventScroll:true})}
if(s.page==='story')scheduleStory();
}
function toast(t){clearTimeout(toastTimer);document.querySelector('.notify')?.remove();const el=document.createElement('div');el.className='notify';el.setAttribute('role','status');el.textContent=t;app.append(el);toastTimer=setTimeout(()=>el.remove(),2800)}
function freezeStory(){const s=S();if(s.until)s.remaining=Math.max(100,s.until-performance.now());s.until=0;clearTimeout(timer)}
function scheduleStory(){clearTimeout(timer);const s=S();if(!s.pause&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const delay=s.remaining||8500;s.until=performance.now()+delay;timer=setTimeout(()=>advance(1),delay)}}
function advance(n){let s=S();s.remaining=8500;s.seen.add(s.story);if(s.story===4&&n>0){s.page='home';s.story=0}else s.story=Math.max(0,s.story+n);render()}
function act(a,el){const s=S(),d=el?.dataset||{};
if(!s.modal&&el){focusReturn={a,id:d.id,date:d.d}}
switch(a){
case 'nav':s.page=d.to;s.modal='';break;
case 'home':case 'schedule':case 'onboard':s.page=a;s.modal='';if(a==='onboard')s.step=0;break;
case 'month':s.page='cal';s.calendar='month';s.month=s.selected.slice(0,7);break;
case 'calmode':s.calendar=d.k;break;
case 'gotoMonth':s.month=d.m;s.calendar='month';break;
case 'period':{const t=new Date(s.month+'-01T12:00Z');t.setUTCMonth(t.getUTCMonth()+Number(d.n)*(s.calendar==='year'?12:1));s.month=t.toISOString().slice(0,7);break}
case 'today':s.month=TODAY.slice(0,7);s.selected=TODAY;s.calendar='month';break;
case 'date':s.selected=d.d;s.modal='day';break;
case 'personal':case 'consent':case 'filters':case 'cancel':case 'prep':case 'class':s.modal=a;break;
case 'editdate':case 'mood':if(isPersonal())s.modal=a;break;
case 'agree':if(!document.querySelector('#agree')?.checked)return;s.consent=true;s.modal='personal';break;
case 'enable':if(!s.consent)return;s.personal=!s.personal;s.modal='';break;
case 'revoke':s.consent=s.personal=false;s.start=s.end=null;s.history=[];s.moods={};s.modal='';break;
case 'saveDate':{const v=document.querySelector('#dateInput');if(!v.value||!v.reportValidity())return toast('Выберите дату не позднее сегодняшней');const end=document.querySelector('#dateEnd');if(end.value&&(end.value<v.value||!end.reportValidity()))return toast('Проверьте последнюю дату');const ranges=[...s.history,[s.start,s.end||s.start]].filter(([lo])=>lo&&lo!==v.value);ranges.push([v.value,end.value||v.value]);ranges.sort((a,b)=>a[0].localeCompare(b[0]));[s.start,s.end]=ranges.pop();s.history=ranges;s.modal='';break}
case 'pickMood':s.moods[s.selected]=d.v;s.modal='day';break;
case 'slot':s.selectedClass=d.id;s.pic=0;s.modal='class';break;
case 'pic':s.pic=(s.pic+Number(d.n)+3)%3;break;
case 'choose':s.modal=s.passes.some(n=>n>0)?'choose':'nopass';break;
case 'pickpass':s.pass=Number(d.i);s.modal='confirm';break;
case 'book':{const c=selectedClass();if(booked(c)){s.modal='success';break}if(s.race&&seats(c)===1){s.sold.add(c.id);s.race=false}if(!seats(c)){s.modal='lost';break}if(!s.passes[s.pass]){s.modal='nopass';break}s.book.add(c.id);s.passes[s.pass]--;s.usedPass??={};s.usedPass[c.id]=s.pass;s.modal='success';break}
case 'keep':s.modal='class';break;
case 'cancelconfirm':{const c=selectedClass();if(s.book.delete(c.id)&&!late(c))s.passes[s.usedPass?.[c.id]||0]++;s.modal='cancelled';break}
case 'opendate':s.selected=selectedClass().date;s.month=s.selected.slice(0,7);s.page='cal';s.calendar='month';s.modal='day';break;
case 'other':s.page='schedule';s.modal='';break;
case 'daySchedule':s.day=s.selected;s.page='schedule';s.modal='';break;
case 'scheduleDate':s.day=d.d;break;
case 'apply':s.trainer=document.querySelector('#coach').value;s.kind=document.querySelector('#kind').value;s.modal='';break;
case 'clearFilters':s.kind=s.trainer='';break;
case 'story':s.remaining=8500;s.page='story';s.seen.add(s.story);s.pause=false;break;
case 'endStory':clearTimeout(timer);s.page='home';break;
case 'storyNext':case 'storyPrev':return advance(a==='storyNext'?1:-1);
case 'pause':if(!s.pause)freezeStory();s.pause=!s.pause;break;
case 'storyCta':{clearTimeout(timer);const route=stories[s.story][6];s.page='schedule';s.trainer=s.kind='';if(route==='class'){s.day='2026-12-12';s.selectedClass='sat';s.pic=0;s.modal='class'}if(route==='trainer')s.trainer='Анна';if(route==='offer'){s.page='home';s.modal='offer'}if(route==='event'){s.page='home';s.selected='2026-12-13';s.modal='day'}break}
case 'answer':s.answers[s.step]=d.v;break;
case 'obnext':if(s.step===5){if(!document.querySelector('#obAgree').checked)return;s.consent=true;s.personal=false;s.stage='obToggle';return obToggle()}if(s.step===6){const f=document.querySelector('#obDate');if(!f?.value||!f.reportValidity())return toast('Выберите дату или пропустите вопрос');s.start=f.value}if(s.step===7)s.page='home';else s.step++;break;
case 'obback':s.step=Math.max(0,s.step-1);if(s.step===6&&!isPersonal())s.step=4;break;
case 'obskip':s.step=7;break;
case 'openObDate':if(!s.consent)return;s.personal=true;s.stage='';s.step=6;break;
case 'skipObDate':s.personal=false;s.stage='';s.step=7;break;
case 'close':s.modal='';break;
default:return}
render();if(a==='close'&&focusReturn){const target=[...app.querySelectorAll('[data-a]')].find(e=>e.dataset.a===focusReturn.a&&(!focusReturn.id||e.dataset.id===focusReturn.id)&&(!focusReturn.date||e.dataset.d===focusReturn.date));target?.focus({preventScroll:true})}}
function obToggle(){app.innerHTML=`<main class="pad"><div class="cap">Настройки</div><h1>Личный календарь</h1><p>Показывать отмеченные даты рядом с тренировками на главной?</p>${btn('openObDate','Включить и выбрать дату','primary wide')}${btn('skipObDate','Оставить закрытым','secondary wide')}</main>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled)act(b.dataset.a,b);else if(e.target.classList.contains('overlay'))act('close')});
document.addEventListener('change',e=>{if(e.target.id==='agree')document.querySelector('[data-a=agree]').disabled=!e.target.checked;if(e.target.id==='obAgree')document.querySelector('[data-a=obnext]').disabled=!e.target.checked});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(S().modal)act('close');else if(S().page==='story')act('endStory');else if(S().page==='cal')act('home')}if(e.key==='Tab'&&S().modal){const list=[...document.querySelectorAll('.sheet button:not(:disabled),.sheet input,.sheet select')];if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0]?.focus()}}});
document.addEventListener('scroll',e=>{if(e.target.id==='scroll'&&S().page==='home'){const c=document.querySelector('#compact');if(c)c.hidden=e.target.scrollTop<65}},true);
let holding=false;document.addEventListener('pointerdown',e=>{if(S().page==='story'&&!e.target.closest('button')){holding=true;if(!S().pause)freezeStory()}});
for(const event of ['pointerup','pointercancel'])document.addEventListener(event,()=>{if(holding){holding=false;if(S().page==='story')scheduleStory()}});
init(qs.get('s')||'home');


