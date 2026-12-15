window.Club23=c=>{
 const {user:u,actions:a,screens:s,esc:e,title,btn,show,link}=c;
 const paths={
 settings:'M3 7h5m5 0h8M3 17h10m5 0h3 M13 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0 M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
 bookings:'M3 8h18M7 2v4m10-4v4M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M8 14l3 3 5-6',
 purchases:'M3 6h18v13H3z M3 10h18M6 15h4',
 history:'M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l3 2',
 identity:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21q0-7 8-7t8 7',
 notifications:'M5 10a7 7 0 0 1 14 0q0 5 2 7H3q2-2 2-7M10 20q2 2 4 0',
 privacy:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 studio:'M3 5h18v13H9l-5 4v-4H3zM7 10h10M7 14h6',
 pause:'M12 2Q16 5 21 5v6q0 7-9 11Q3 18 3 11V5Q8 5 12 2ZM10 9v5m4-5v5',
 check:'M4 12l5 5L20 6'
 };
 const icon=k=>'<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
 const row=(id,label,hint='')=>'<button class="item23" data-a="route" data-route="'+id+'">'+(paths[id]?icon(id):'')+'<span>'+label+'</span>'+(hint?'<small>'+e(hint)+'</small>':'')+'</button>';
 const group=t=>'<div class="eyebrow label23">'+t+'</div>';
 const format=d=>new Date(d+'T12:00Z').toLocaleDateString('ru',{day:'numeric',month:'long',timeZone:'UTC'});
 const blocks=['7–13 декабря','14–20 декабря'],starts=['14 декабря','21 декабря'];
 let pick=0,mode='';
 const historyRows=()=> c.completed().map(v=>'<div class="res23"><img alt="" src="../photos/'+({'Барре':'barre','Пилатес':'mat','Стретчинг':'hall-hammocks'}[v.name]||'hall')+'.jpg"><span><strong>'+e(v.name)+'</strong>'+e(v.date)+(v.minutes?' · '+v.minutes+' мин':'')+'</span></div>').join('')||'<p>Пока нет посещений.</p>';
 s.visits=()=>title('Посещения',historyRows());
 s.history=()=>{const ac=c.st.data.account,old=[...ac.archived,...[...ac.purchases.values()].filter(p=>['expired','exhausted'].includes(p.status))];const receipts=[...ac.purchases.values()].filter(p=>p.cost).reverse().map(p=>'<p>'+e(p.label)+' · '+p.cost.toLocaleString('ru-RU')+' ₽<br>'+ (p.status==='refunded'?'Возвращено':p.refundPending?'Возврат на рассмотрении':p.starts>'2026-12-07'?'Начало '+new Date(p.starts).toLocaleDateString('ru-RU'):'Оплачено 7 декабря')+'</p>').join('');return title('История',(receipts?group('Новые покупки')+receipts:'')+group('Завершённые абонементы')+(old.map(v=>'<div class="res23">'+icon('purchases')+'<span><strong>'+e(v.title)+'</strong>'+e(v.until||'Срок не указан')+'</span></div>').join('')||'<p>Завершённых абонементов пока нет.</p>')+group('Посещения')+historyRows())};
 const saved=()=>u.protection!=null;
 function start(){u.protection=u.paused?0:null}
 function head(){return '<div class="head23"><h1>Профиль</h1><button aria-label="Настройки" data-a="route" data-route="settings">'+icon('settings')+'</button></div>'}
 function rows(st){
 const d=st.data,p=d.account.current,first=d.nearest();
 return '<div class="menu23">'+row('bookings','Мои записи',first?format(first.date)+' · '+first.t:'Нет записей')+row('purchases','Абонементы',d.account.purchases.size>1?'Выбрать карту':'')+row('history','История посещений и покупок')+
 (p?'<details><summary>Как списываются занятия</summary><p>'+(p.status==='unlimited'?'По безлимитному абонементу число посещений не ограничено.':'При записи списывается одно занятие. Срок отмены с возвратом указан в карточке тренировки.')+'</p></details>':'')+
 '<button class="item23" data-care="zevents">'+icon('bookings')+'<span>Мои встречи</span></button>'+row('team','Тренеры')+row('house','О студии')+group('Мой аккаунт')+row('identity','Личные данные')+'<button class="item23" data-care="zhealth">Особенности тела</button><button class="item23" data-care="mood">Самочувствие</button>'+row('notifications','Уведомления',c.noticeHint())+row('privacy','Приватность и календарь')+row('settings','Все настройки')+row('studio','Сообщения')+link('Выйти из аккаунта','logout')+'</div>';
 }
 s.bookings=()=>{
 const d=c.st.data,arr=d.dates.flatMap(x=>d.onDay(x));
 return title('Мои записи',(arr.map(v=>'<button class="res23" data-a="rr-slot" data-id="'+e(v.id)+'"><img alt="" src="../photos/'+e(v.img)+'.jpg"><span><strong>'+e(v.n)+'</strong>'+format(v.date)+' · '+v.t+'<br>'+e(v.who)+' · '+e(v.room)+'</span></button>').join('')||'<p>У вас пока нет записей.</p>')+btn('Выбрать занятие','rr-schedule'))};
 a['rr-schedule']=()=>show('schedule');
 a['rr-slot']=t=>{const d=c.st.data;d.date=d.sessions.get(t.dataset.id).date;d.filters={};show('schedule');c.phone.querySelector('[data-a=slot][data-i="'+t.dataset.id+'"]')?.click()};
 s.weekly=()=>title('Цель недели',c.form('<label>Занятий в неделю<select id="weekly">'+[1,2,3,4].map(n=>'<option '+(u.frequency===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>','Сохранить','weekly-save'));
 a['weekly-save']=()=>{u.frequency=Number(c.val('weekly'));c.back()};
 s.settings=()=>title('Настройки','<div class="menu23">'+row('identity','Личные данные')+'<button class="item23" data-care="zhealth">Особенности тела</button><button class="item23" data-care="mood">Самочувствие</button>'+row('weekly','Цель недели',String(u.frequency))+row('notifications','Уведомления',c.noticeHint())+row('privacy','Приватность и календарь')+group('Доступ и данные')+row('permissions','Разрешения и доступ тренеров')+row('devices','Устройства и вход')+row('documents','Документы и согласия')+row('export','Скачать мои данные')+group('Помощь')+row('studio','Сообщения')+link('Выйти из аккаунта','logout')+link('Удалить аккаунт','delete')+'</div>');
 s.identity=()=>title('Личные данные','<div class="menu23">'+group('Имя на карте')+'<div class="name23">'+e(u.name||'Имя не указано')+'</div>'+link('Изменить имя','edit-name')+group('Контакты')+'<p>'+e(u.phone||'Телефон не указан')+'</p><p>'+e(u.email||'Почта не указана')+'</p>'+link('Изменить контакты','contacts')+'</div>');
 a['write-name']=()=>{let n=c.val('new-name').trim();if(!n)return c.note('Введите имя.');u.name=n;for(let p of c.st.data.account.purchases.values())p.name=e(n);c.back()};
 a['choose-pass']=t=>{let ac=c.st.data.account;if(ac.purchases.has(t.dataset.id))ac.selected=t.dataset.id;show('profile',false)};
 s.purchases=()=>{let ac=c.st.data.account;let list=[...ac.purchases.values()].filter(p=>!['refunded','expired','exhausted'].includes(p.status));return title('Абонементы',(list.map(p=>'<button data-a="choose-pass" class="pass23" data-id="'+p.id+'" aria-pressed="'+(p===ac.current)+'"><strong>'+e(p.label||p.title)+'</strong><span>'+(p.starts>'2026-12-07'?'С '+new Date(p.starts).toLocaleDateString('ru-RU'):p.status==='unlimited'?'Безлимит':p.status==='frozen'?'Заморожен':p.left!=null?'Осталось '+p.left+(p.total?' из '+p.total:''):'')+'</span><span>До '+e(p.until||'уточнения срока')+'</span>'+(p===ac.current?icon('check'):'')+'</button>').join('')||'<p>Нет активных абонементов.</p>')+'<button class="btn" data-shop="shop">Купить абонемент</button>'+(ac.current?'<button class="manageShop" data-shop="manage">Управлять абонементом</button>':'')+row('history','История покупок и посещений'))};
 c.protection=()=>'<button class="guard23 '+(saved()?'active':'')+'" data-a="rr-pause">'+icon('pause')+'<span><b>'+(saved()?(u.protection?'Пауза запланирована':'Серия защищена'):'Защита серии')+'</b><small>'+(saved()?blocks[u.protection]:'Можно пропустить неделю')+'</small></span><em>'+(saved()?'Управлять':'На паузу')+'</em></button>';
 a['rr-pause']=()=>{mode='';pick=saved()?u.protection:0;show('pause')};
 a['rr-week']=t=>{pick=Number(t.dataset.week);show('pause',false);c.phone.querySelector('[data-week="'+pick+'"]').focus({preventScroll:true})};
 a['rr-save']=()=>{u.protection=pick;u.paused=pick===0;mode='done';show('pause',false)};
 a['rr-undo']=()=>{mode='undo';show('pause',false)};
 a['rr-keep']=()=>{mode='';show('pause',false)};
 a['rr-remove']=()=>{u.protection=null;u.paused=false;mode='';c.back()};
 s.pause=()=>{
 const week=saved()?u.protection:pick,undo=mode==='undo',active=saved();
 const hero='<div class="relief23">'+icon('pause')+'<div><div class="eyebrow">'+(active?'Неделя под защитой':'Защита серии')+'</div><strong>'+blocks[week]+'</strong></div></div>';
 const options=blocks.map((x,i)=>'<button data-a="rr-week" data-week="'+i+'" class="week23" aria-pressed="'+(pick===i)+'"><span>'+(i?'Следующая неделя':'Эта неделя')+'<small>'+x+'</small></span><i></i></button>').join('');
 const message=undo?'Если за '+blocks[week]+' не выполнить цель, серия прервётся.':active?'Можно пропустить неделю без потери серии. Если выполните цель, неделя пойдёт в зачёт.':'Если не успеете выполнить цель, серия сохранится. Если выполните, она вырастет как обычно.';
 return title(undo?'Снять защиту?':active?(week?'Пауза запланирована':'Серия защищена'):'Пауза серии','<div class="plan23">'+hero+'<p>'+message+'</p>'+(!active?options:'')+(!undo?'<div class="info23">Обычный отсчёт возобновится <b>'+starts[week]+'</b>. '+(week?'Цель этой недели остаётся в силе.':'')+'</div>':'')+'<div class="fine23">Пауза касается только серии. Записи и срок абонемента остаются прежними.</div>'+(undo?btn('Оставить защиту','rr-keep')+btn('Снять защиту','rr-remove','link'):active?btn('К прогрессу','back')+btn('Снять защиту','rr-undo','link'):btn('Защитить неделю','rr-save'))+'</div>')
 };
 return {rows,head,start};
};
