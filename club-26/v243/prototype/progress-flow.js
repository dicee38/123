window.VerdanceProgress=function(c){
  const {screens,actions,user,title,btn,link,field,form,val,show,note,esc}=c;
  screens.progress=()=>{
    if(c.issue==='progress-error')return title('Прогресс','<p role="status">Не удалось загрузить посещения.</p>'+btn('Попробовать снова','retry-progress'));
    if(c.issue==='no-data')return title('Прогресс','<p>Данные о тренировках пока недоступны.</p>'+btn('Обновить','retry-progress'));
    const today=c.st.data.dates[0],goal=user.frequency;
    const visits=c.completed();
    const count=visits.length;
    const weeks=new Map();
    for(const v of visits){
      const week=Math.ceil((Date.parse(today)-Date.parse(v.iso))/604800000);
      weeks.set(week,(weeks.get(week)||0)+1);
    }
    let seq=0,record=0;
    for(let i=Math.max(0,...weeks.keys());i>=0;i--){
      if((weeks.get(i)||0)>=(i?2:goal))seq++;
      else if(i>0)seq=0;
      record=Math.max(record,seq);
    }
    const on=visits.some(v=>v.sample),n=count,k=weeks.get(0)||0,t=visits.reduce((a,v)=>a+v.minutes,0);
    const protectedWeek=user.protection===0 && k<goal;
    const pct=Math.min(100,Math.round(k*100/goal)),ten=n>=10,steady=record>=4;
    actions['rr-demo']=()=>{
      if(on)user.visits=user.visits.filter(v=>!v.sample);
      else user.visits.unshift({name:'Барре',iso:today,date:'7 декабря',minutes:50,sample:true});
      show('progress',false)
    };
    if(count){
      const flower='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor">'+Array.from({length:8},(_,i)=>'<ellipse cx="24" cy="14" rx="6" ry="12" transform="rotate('+45*i+' 24 24)"/>').join('')+'</svg>';
      const coin=(cls,art)=>'<span class="coin '+cls+'">'+art+'</span>';
      const medals=[coin('','<img alt="" src="../v5.1/original/brand/verdance-mark-gold.svg">'),coin(steady?'red':'lock',flower),coin(ten?'won':'lock','<svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><path d="M24 1 Q26 22 47 24 Q26 26 24 47 Q22 26 1 24 Q22 22 24 1Z"/><circle cx="24" cy="24" r="15"/><path d="M9 9L39 39M9 39L39 9"/></svg>')];
      const info=[['Первый шаг','Первое посещение студии.'],['В ритме','Четыре недели подряд с выполненной целью.'],['Десятка',ten?'Вы посетили десять тренировок!':'Осталось посещений до десятого — '+(10-n)+'.'],['Цель недели','Цель на 7–13 декабря — '+goal+'. Записи на будущие занятия не учитываются.'],['Личный рекорд','Самая длинная серия в неделях — '+record+'. '+(protectedWeek?'На этой неделе серия защищена. Для роста серии выполните цель.':'В зачёт идут недели, когда вы выполнили цель.')],['Время в студии',t+' минут на '+n+' тренировках за всё время.']];
      actions['rr-info']=el=>{const i=+el.dataset.index,d=c.phone.querySelector('.rr dialog');d.innerHTML=(medals[i]||'')+'<h3>'+info[i][0]+'</h3><div>'+info[i][1]+'</div><form method="dialog"><button type="button" class="btn" data-a="rr-close">Понятно</button></form>';d.showModal()};
      actions['rr-close']=()=>c.phone.querySelector('.rr dialog').close();
      const action=i=>' data-a="rr-info" data-index="'+i+'"';
      return title('Прогресс',`<section class="rr"><button class="simulate" data-a="rr-demo">${on?'Сбросить демо':'+ Визит · демо'}</button>
      <button class="goal"${action(3)}><div><small>7 — 13 декабря</small><strong>${k>=goal?'Цель недели<br>достигнута':'Цель<br>недели'}</strong><em aria-live="polite">${k} из ${goal} тренировок</em></div><div class="dial"><svg viewBox="0 0 110 110" fill="none" stroke-width="6"><circle cx="55" cy="55" r="49" stroke="#fff4"/><circle cx="55" cy="55" r="49" pathLength="100" stroke="#f4cf97" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="${100-pct}" style="--old:${on?100-Math.round((k-1)*100/goal):100}"/></svg><b>${pct}%</b></div></button>
      <div class="numbers"><button data-a="route" data-route="visits"><b>${n}</b><span>Посещения</span></button><button${action(5)}><b>${Math.floor(t/60)}:${('0'+t%60).slice(-2)}</b><span>Часы и минуты</span></button><button${action(4)}><b>${seq} нед.</b><span>Серия</span></button></div>
      <div id="careInline"></div>${c.protection()}<header><h3>Достижения</h3><button data-care="collection">Все награды</button></header>
      <div class="awards">${medals.map((m,i)=>'<button'+action(i)+'>'+m+info[i][0]+'<em>'+['1 визит','4 недели',n+' из 10'][i]+'</em></button>').join('')}</div>
      <button class="record"${action(2)}><em>${n} / 10</em><strong>${ten?'Десятка открыта':'До «Десятки»'}</strong><div class="sub">${ten?'10 тренировок в студии':n===9?'Осталась одна тренировка':'Осталось посещений — '+(10-n)}</div><div class="strip">${Array.from({length:10},(_,i)=>'<i class="'+(i<n?'hit':'')+'"></i>').join('')}</div></button>
      <header><h3>Посещения</h3><button data-a="route" data-route="visits">Вся история</button></header>${visits.slice(0,3).map(v=>'<div class="visit22"><img alt="" src="../photos/'+({'Барре':'barre','Пилатес':'mat','Стретчинг':'hall-hammocks'}[v.name])+'.jpg"><div><b>'+esc(v.name)+'</b><small>'+esc(v.date)+' · '+v.minutes+' мин</small></div></div>').join('')}
      <dialog></dialog></section>`+btn('Календарь занятий','progress-month','btn cal22')+ (user.consent&&user.enabled?link('Личный дневник','diary')+link('Самочувствие','mood')+link('Рекомендации','recommend'):''));
    }
    return title('Прогресс','<div id="careInline"></div>'+btn('+ Визит · демо','rr-demo','link')+c.protection()+(count?'<p class="meta22">Посещения студии</p><p class="flow-value">'+count+' тренировки</p>':'<p>Здесь появятся завершённые тренировки.</p>')+
      '<p>'+esc(user.goal||'Цель пока не выбрана')+' · '+user.frequency+' занятия в неделю</p>'+
      (count?'<p>'+(user.paused?'Серия на паузе':'Текущая серия · 1 неделя')+'</p>'+link(user.paused?'Возобновить серию':'Пауза серии','pause'):'')+
      link('История посещений','visits')+btn('Календарь занятий','progress-month','row22')+
      (user.consent&&user.enabled?link('Личный дневник','diary')+link('Самочувствие','mood')+link('Рекомендации','recommend'):''));
  };
  actions['retry-progress']=()=>{c.issue='';show('progress',false)};
  actions['progress-month']=()=>{show('home');c.phone.querySelector('[data-a=month]').click()};
  screens.visits=()=>title('Посещения',(user.visits||[]).map(v=>'<p>'+esc(v.date)+' · '+esc(v.name)+'</p>').join('')||'<p>Завершённых тренировок пока нет.</p>');
  screens.pause=()=>title(user.paused?'Возобновить серию?':'Пауза серии','<p>'+(user.paused?'Продолжить отсчёт по вашей недельной цели.':'Приостановить отсчёт на выбранную неделю.')+'</p>'+btn(user.paused?'Возобновить':'На паузу','toggle-pause')+btn('Назад','back','link'));
  actions['toggle-pause']=()=>{user.paused=!user.paused;show('progress')};
  function personalPage(name,body){return user.consent&&user.enabled?title(name,body):title('Личный раздел закрыт','<p>Вы можете изменить выбор в настройках приватности.</p>'+link('Настройки приватности','privacy'))}
  screens.cycle=()=>personalPage('Данные цикла','<p>'+esc(user.date||'Дата начала пока не указана')+'</p>'+btn('Открыть личный календарь','progress-month'));
  screens.diary=()=>personalPage('Личный дневник',form(field('Запись за день','diary','text',user.diary,'maxlength="500"'),'Сохранить','diary-save')+link('Самочувствие','mood'));
  screens.mood=()=>personalPage('Самочувствие',form('<label>Сегодня<select id="mood">'+['Хорошо','Спокойно','Устала'].map(v=>'<option '+(user.mood===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>','Сохранить','mood-save'));
  actions['diary-save']=()=>{if(user.enabled&&user.consent)user.diary=val('diary');note('Запись сохранена.')};
  actions['mood-save']=()=>{if(user.enabled&&user.consent)user.mood=val('mood');note('Сохранено.')};
  screens.recommend=()=>personalPage('Рекомендации','<p>Для вашей цели сейчас нет новых рекомендаций.</p>'+link('Посмотреть расписание','schedule'));
};
