window.VerdanceNotices=c=>{
 const {user:u,screens:s,actions:a,title,btn,link,show,query}=c,G=window.noticeGroups,C=window.noticeCatalog;
 const lab=query.has('lab')&&parent!==window;
 const by=code=>C.find(x=>x.code===code),item=(code,time,day,read=false)=>({i:by(code).i,time,day,read});
 function init(){
  const data={enabled:true,device:lab,os:lab?'granted':'default',platform:'web',preview:false,ads:false,care:false,
    start:'22:00',end:'08:00',limit:3,lead:120,groups:{},events:{},times:{'wellbeing.water':'12:00','wellbeing.sleep':'21:30'},freq:{},sent:{},counts:{},
    history:[item('training.booked','10:40',0),item('messages.reply','09:12',0),item('membership.expiry','18:10',-1),item('news.event','15:12',-1,true),item('security.login','09:45',-1,true),item('progress.month','19:10',-2,true),item('streak.saved','17:00',-2,true),item('news.direction','11:30',-2,true)]};
  if(u.visits?.length===0||query.get('client')==='new'){data.history=[]}
  for(const g in G)data.groups[g]=u.noticeGroups351?.[g]??true;
  for(const x of C)data.events[x.code]=true;
  return data
 }
 let state='',group='training',chosen,scroll=0,peek,ask=false;
 const get=()=>u.inbox??=init(),personal=()=>u.consent&&u.enabled;
 c.event24=(name,body,kind,route,id)=>{
   const d=get(),g=kind==='club'?'training':'progress'
   if(!d.enabled||!d.groups[g])return
   d.history.unshift({local:{name:c.esc(name),body:c.esc(body),g,route,id},read:false,time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}),day:0})
 }
 const unread=()=>get().history.filter(r=>!r.read).length;
 c.noticeHint=()=>unread()?String(unread()):'';
 const flow=()=>c.phone.querySelector('.flow');
 c.afterNotice=p=>{if(p==='notifications'){flow().scrollTop=scroll;scroll=0}if(p==='welcome'){scroll=0;chosen=peek=null;state='';ask=false}};
 function refresh(){const y=flow()?.scrollTop||0;show(c.page,false);flow().scrollTop=y}
 const text=(x,detail=true)=>`<b>${x.name}</b>${detail?`<span>${x.body}</span>`:''}`;
 const row=(t,k,v='',sub='')=>`<button class="nr" data-a="${k}" data-val="${v}">${t}<small>${sub}</small></button>`;
 const header=t=>`<h2>${t}</h2>`;
 const toggle=(label,key,on)=>`<label class="nt">${label}<input type="checkbox" role="switch" data-setting="${key}" ${on?'checked':''}></label>`;
 const time=(label,key,value)=>`<label>${label}<input type="time" required data-setting="${key}" value="${value}"></label>`;
 const select=(label,key,value,opts)=>`<label>${label}<select data-setting="${key}">${Object.entries(opts).map(([v,t])=>`<option value="${v}" ${v==value?'selected':''}>${t}</option>`).join('')}</select></label>`;
 const clock=day=>['5 декабря','Вчера','Сегодня','Завтра','9 декабря'][day+2]||'';
 s.notifications=()=>{
  const d=get(),n=unread();
  let body=`<div class="nbar">${btn('Настройки','n-settings','link')}${n&&!state?btn('Прочитать все','n-all','link'):''}</div>`;
  if(state)body+='<p role="status">'+({offline:'Нет сети. Проверьте подключение и повторите попытку.',loading:'Загружаем уведомления…',error:'Не удалось получить историю.'})[state]+'</p>'+btn(state==='loading'?'Завершить загрузку':'Повторить','n-retry');
  else if(!d.history.length)body+='<p>Пока нет уведомлений. Здесь появятся новости о ваших занятиях и абонементах.</p>';
  else d.history.forEach((r,j)=>{
    const x=r.local||C[r.i];
    if(d.history[j-1]?.day!==r.day)body+=header(clock(r.day));
    body+=`<button class="ni ${r.read?'':'fresh'}" data-a="n-open" data-val="${j}"><small>${r.read?'':'<i aria-label="Не прочитано"></i>'}${G[x.g]} · ${r.time}</small>${text(x,d.preview)}</button>`
  });
  return title('Уведомления',body)
 };
 a['n-settings']=()=>{scroll=flow().scrollTop;show('noticeSettings')};
 a['n-all']=()=>{get().history.forEach(r=>r.read=true);refresh()};
 a['n-retry']=()=>{state='';refresh()};
 const osLabel={default:'Не запрошено',denied:'Заблокировано',granted:'Разрешено',unsupported:'Недоступно',install:'Нужна установка'};
 const bundles={
   club:['training','membership','messages','news','security'],
   rhythm:['progress','streak','wellbeing','personal']
 };
 s.noticeSettings=()=>{
   const d=get();
   const section=(key,name,detail)=>toggle('<span>'+name+'<small>'+detail+'</small></span>','bundle/'+key,bundles[key].every(g=>d.groups[g]));
   return title('Уведомления','<div class="simpleNotices">'+
    section('club','Студия и записи','Тренировки, абонемент, чат, новости и безопасность аккаунта')+
    section('rhythm','Мой ритм','Вода, сон, личный календарь, прогресс и серия занятий')+
    '</div>'+row('На этом устройстве','n-device','',d.device?osLabel[d.os]:d.os==='granted'?'Выключено':osLabel[d.os])+
    row('Личные напоминания','n-private','',d.care?'Разрешены':'Нет согласия'))
 };
 s.noticeGroup=s.noticeSettings;
 if(lab){
 s.noticeAdvanced=()=>{
  const d=get();
  return title('Настройки',toggle('Получать уведомления','enabled',d.enabled)+
   '<p>Выбор по разделам сохранится при выключении. Время московское.</p>'+row('Это устройство','n-device','',osLabel[d.os])+
   toggle('Показывать текст в центре','preview',d.preview)+
   '<div class="ni preview"><small>В приложении</small>'+text(C[0],d.preview)+'<small>На экране блокировки</small>Новое уведомление</div>'+
   header('Разделы')+Object.entries(G).map(([g,t])=>row(t,'n-group',g,!d.groups[g]?'Выкл.':g==='personal'&&!personal()||g==='wellbeing'&&!d.care?'Нет согласия':'Вкл.')).join('')+
   header('Тихие часы')+'<div class="ntimes">'+time('С','start',d.start)+time('До','end',d.end)+'</div><p>Одинаковое время отключает тишину. Отмена и перенос занятия, а также безопасность обходят тишину и лимит.</p>'+
   select('Не больше за день','limit',d.limit,{1:'1',2:'2',3:'3',4:'4',5:'5',6:'6',10:'10'})+
   header('Согласия')+toggle('Получать рекламу студии','ads',d.ads)+'<p>Предложения и акции. Можно отозвать в любой момент.</p>'+link('Приватность и календарь','privacy'))
 };
 a['n-group']=t=>{group=t.dataset.val;show('noticeEventGroup')};
 s.noticeEventGroup=()=>{
  const d=get(),groupItems=C.filter(x=>x.g===group&&x===by(x.code));
  return title(G[group],toggle('Весь раздел','groups/'+group,d.groups[group])+
   (!d.enabled?'<p>Уведомления выключены для всех разделов.</p>':'')+
   (group==='personal'?'<p>Только после входа. Без текста на экране блокировки, общей истории и счётчика.</p>'+(personal()?'':link('Разрешить личный календарь и показ на главной','privacy')):'')+
   (group==='wellbeing'?toggle('Разрешаю личные напоминания','care',d.care):'')+
   (group==='news'?toggle('Получать рекламу студии','ads',d.ads):'')+
   groupItems.map(x=>toggle(x.name,'events/'+x.code,d.events[x.code])+
    (x.code==='training.reminder'?select('За сколько минут','lead',d.lead,{30:'30 минут',60:'1 час',120:'2 часа',1440:'Сутки'}):'')+
    (['wellbeing','personal'].includes(group)?time('Время · МСК','times/'+x.code,d.times[x.code]||'12:00'):'')+
    select('Частота','freq/'+x.code,d.freq[x.code]||0,{0:'Каждое событие',1:'Не чаще раза в день',7:'Не чаще раза в неделю'})).join(''))
 };
 }

 a['n-private']=()=>show('noticePrivacy');
 s.noticePrivacy=()=>title('Разрешения',toggle('Напоминать о воде и сне','care',get().care)+
   '<p>Напоминания приходят при включённой группе «Мой ритм». Вода — в 12:00, сон — в 21:30 по Москве.</p>'+
   link('Приватность и календарь','privacy')+toggle('Получать рекламу студии','ads',get().ads));
 document.addEventListener('change',ev=>{
   const t=ev.target;if(!t.dataset.setting||!c.phone.contains(t))return;
   const d=get(),[key,k]=t.dataset.setting.split('/');
   if(!t.value||!t.checkValidity())return refresh();
   const v=t.type==='checkbox'?t.checked:t.tagName==='SELECT'?Number(t.value):t.value;
   if(key==='bundle'){for(const g of bundles[k])d.groups[g]=v;return}
   if(['care','ads'].includes(key))c.log24?.((key==='care'?'Личные напоминания':'Реклама')+(v?' включены':' отключены'));if(k)d[key][k]=v;else d[key]=v;
   if(['preview','ads','enabled'].includes(key)){refresh();flow().querySelector('[data-setting="'+key+'"]').focus({preventScroll:true})}
 });
 a['n-device']=()=>{ask=false;show('noticeDevice')};
 s.noticeDevice=()=>{
  const d=get(),ios=d.platform==='ios',native=d.platform==='native';
  let body=header(osLabel[d.os])+'<p>Демонстрация на этом устройстве. Системные разрешения не меняются.</p>';
  if(d.os==='install')body+='<p>На iPhone с iOS 16.4 или новее откройте меню «Поделиться», выберите «На экран Домой» и запустите приложение с иконки.</p>'+btn('Имитировать запуск с иконки','n-install');
  if(d.os==='unsupported')body+='<p>Этот браузер не поддерживает уведомления. История остаётся в профиле. Попробуйте обновить браузер.</p>';
  if(d.os==='denied')body+='<p>'+(ios?'На iPhone откройте Настройки → Уведомления → VÉRDANCE.':native?'На Android откройте Настройки → Приложения → VÉRDANCE → Уведомления. Проверьте категории.':'В браузере откройте разрешения сайта и разрешите уведомления. На Android проверьте также уведомления браузера и установленного приложения.')+'</p>'+btn('Я разрешила в настройках · демо','n-allow');
  if(d.platform==='android')body+='<p>В установленной PWA на Android проверьте доступ сайта в браузере и системные настройки уведомлений приложения.</p>';
  if(native)body+='<p>Приложение Android · RuStore. На Android 13 и новее нужно системное разрешение. Рекламные сообщения здесь отключены.</p>';
  if(d.os==='default')body+=ask?header('Разрешить уведомления VÉRDANCE?')+btn('Разрешить','n-allow')+btn('Не разрешать','n-deny','link'):'<p>Получайте сообщения о занятиях и изменениях. На заблокированном экране текст скрыт.</p>'+btn('Включить на устройстве','n-ask');
  if(d.os==='granted')body+=toggle('Подписка на этом устройстве','device',d.device)+btn('Имитировать отзыв разрешения','n-deny','link');
  return title('Это устройство',body)
 };
 for(const [k,v] of Object.entries({install:'default',allow:'granted',deny:'denied',ask:'default'}))a['n-'+k]=()=>{ask=k==='ask';get().os=v;get().device=v==='granted';refresh()};
 const allowed=x=>x.g!=='personal'||personal();
 const msg=(result)=>parent.postMessage({kind:'result',result},location.origin==='null'?'*':location.origin);
 function target(x){
  if(x.route==='slot'&&!c.st.data.sessions.has(x.id))return show('bookings');
  if(x.route==='slot'){c.session=x.id;return c.api.openSheet(c.phone,c.api.bookingSheet(x.id,c.st))}
  if(x.route==='care')return c.openCare(x.id)
  if(x.route)return show(x.route)
  if(!allowed(x))return show('privacy');
  if(x.code==='personal.feeling')return c.openCare('mood')
  if(['wellbeing.rest','wellbeing.recovery'].includes(x.code))return c.openCare('advice')
  chosen=x;
  if(x.g==='training'&&x.code!=='training.cancelled'){
    const data=c.st.data,id=x.code==='training.seat'?data.firstDateIds[3]:data.first;
    c.session=id;c.api.openSheet(c.phone,c.api.bookingSheet(id,c.st));return
  }
  if(x.g==='messages'){document.dispatchEvent(new Event('vc-open-notice'));return}
  if(x.code==='wellbeing.water'&&c.waterDiary)return c.waterDiary()
  if(x.g==='wellbeing'){return show('noticeSettings')}
  if(x.g==='personal')return show(({diary:'diary',feeling:'mood',reminder:'cycle'})[x.code.split('.')[1]]);
  if(x.g==='streak'&&['planned','protected','risk'].includes(x.code.split('.')[1]))return a['rr-pause']();
  if(['progress','streak'].includes(x.g)){
    show('progress');
    const idx=({'progress.goal':3,'progress.record':4,'progress.achievement':2})[x.code];
    if(idx!=null&&c.openCare)c.openCare(({2:'award:2',3:'week',4:'streak'})[idx]);
    return
  }
  if(x.g==='security')return show('devices');
  show('noticeEvent')
 }
 s.noticeEvent=()=>title(chosen.name,'<div class="ni"><small>'+G[chosen.g]+'</small><span>'+chosen.body+'</span></div>'+
  (chosen.g==='membership'?header('Групповые занятия')+'<p>Покупка от 18 ноября · данные на момент уведомления</p>'+'<button class="btn" data-shop="shop">Выбрать абонемент</button>'+link('Мои абонементы','purchases'):chosen.g==='training'?link('Расписание','schedule'):link('Связь со студией','studio')));
 
 a['n-open']=t=>{
   const r=get().history[t.dataset.val];r.read=true;refresh();scroll=flow().scrollTop;target(r.local||C[r.i])
 };
 a['n-banner']=()=>{
  if(!peek)return;
  const {x,r}=peek;peek=null;c.phone.querySelector('.nb')?.remove();
  if(r){r.read=true;refresh()}target(x)
 };
 function banner(x,r){
   peek={x,r};c.phone.insertAdjacentHTML('beforeend','<button class="nb" data-a="n-banner"><small>VÉRDANCE · Сейчас</small>Новое уведомление</button>')
 }
 function simulate(x){
  if(x.name==='До награды одно занятие'||x.code==='streak.protected'||x.code==='streak.risk')u.visits=u.visits.filter(v=>!v.sample);
  if(x.code==='streak.risk'){u.paused=false;u.protection=null}
  

  if(['streak.protected','streak.planned','streak.ended','streak.return'].includes(x.code)){
    u.protection=x.code==='streak.protected'?0:x.code==='streak.planned'?1:null;u.paused=u.protection===0
  }
  if(['progress.goal','progress.record','streak.saved'].includes(x.code)||x.name==='Первые десять'){
    if(!u.visits.some(v=>v.sample))u.visits.unshift({name:'Барре',iso:'2026-12-07',date:'7 декабря',minutes:50,sample:true})
  }
 }
 function deliver(x,time,day){
  const d=get(),{g,code}=x,urgent=g==='security'||['training.moved','training.cancelled'].includes(code);
  const ad=['news.offer','news.promotion'].includes(code);
  if(!d.enabled||!d.groups[g]||!d.events[code])return 'Выключено в настройках';
  if(!allowed(x))return 'Требуется согласие и включённый личный календарь';
  if(g==='wellbeing'&&!d.care)return 'Нет согласия на личные напоминания';
  if(ad&&(!d.ads||d.platform==='native'))return 'Нет согласия на рекламу или выбран RuStore';
  if(d.os!=='granted'||!d.device)return 'Устройство не подключено';
  if(code==='streak.risk'&&(u.paused||u.visits.some(v=>v.sample)))return 'Серия уже защищена или цель выполнена';
  if(['personal','wellbeing'].includes(g)&&time!==(d.times[code]||'12:00'))return 'Выбрано другое время · '+(d.times[code]||'12:00');
  if(code==='training.reminder'&&(day!==-Math.floor(d.lead/1440)||Number(time.slice(0,2))*60+Number(time.slice(3))!==(1140-d.lead+1440)%1440))return 'Не совпадает интервал до пилатеса 7 декабря в 19:00';
  const quiet=d.start<d.end?time>=d.start&&time<d.end:time>=d.start||time<d.end;
  if(!urgent&&d.start!==d.end&&quiet)return 'Тихие часы';
  if(!urgent&&(d.counts[day]||0)>=d.limit)return 'Дневной лимит исчерпан';
  const gap=d.freq[code]||(['personal','wellbeing'].includes(g)?1:0);
  if(gap&&Object.keys(d.sent[code]||{}).some(v=>Math.abs(day-v)<gap))return 'Ограничение частоты';
  (d.sent[code]??={})[day]=true;
  if(!urgent)d.counts[day]=(d.counts[day]||0)+1;
  let r;
  if(g!=='personal'){
   r={i:x.i,day,time,read:false};
   if(g==='messages')d.history=d.history.filter(h=>(h.local||C[h.i]).g!=='messages'||h.read);
   d.history.unshift(r);d.history.sort((a,b)=>b.day-a.day||b.time.localeCompare(a.time))
  }
  simulate(x);refresh();banner(x,r);return 'Показано в демо · '+(urgent?'срочное событие':(d.counts[day]+' из '+d.limit))
 }
 if(lab)window.addEventListener('message',ev=>{
   if(ev.source!==parent||ev.origin!==location.origin||ev.data?.kind!=='demo'||!c.phone||!c.user.visits)return;
   const {op,i,time,day}=ev.data,x=C[i],d=get();
   if(!Number.isInteger(i)||!x||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||![-1,0,1].includes(day))return;
   state=['offline','loading','error'].includes(op)?op:'';scroll=0;peek=null;
   if(op==='empty')d.history=[];
   if(op==='consent'){u.consent=u.enabled=d.care=d.ads=true;c.privacy();window.verdance34?.consent351(u.consent)}
   if(op==='revoke'){u.consent=u.enabled=d.care=d.ads=false;u.mood=u.diary=u.date='';c.privacy();window.verdance34?.consent351(u.consent)}
   if(op==='limit')d.counts[day]=d.limit;
   c.phone.querySelectorAll('dialog[open]').forEach(x=>x.close());c.restartCenter();
   if(op==='settings')show('noticeAdvanced');
   if(['default','denied','unsupported','install','android','native','granted'].includes(op)){
     d.platform=op==='install'?'ios':op==='native'?'native':op==='android'?'android':'web';ask=false;
     d.os=['android','native'].includes(op)?'default':op;d.device=d.os==='granted';show('noticeDevice')
   }
   if(op==='send'||op==='limit')return msg(deliver(x,time,day));
   if(op==='preview'){
    if(!allowed(x))return msg('Для личного примера включите демонстрационные согласия');
    simulate(x);banner(x);return msg('Образец без доставки · нажмите на уведомление')
   }
   msg('Сценарий открыт')
 });
 const quick=query.get('quick')||'bell';
 if(['bell','count'].includes(quick))new MutationObserver(()=>{
   const m=c.phone?.querySelector('.mast');if(!m||m.querySelector('[data-a=n-quick]'))return;
   const b=document.createElement('button');b.className='round glass-dark sm nq';b.dataset.a='n-quick';b.setAttribute('aria-label','Уведомления');
   b.innerHTML=quick==='bell'?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 10a7 7 0 0 1 14 0q0 5 2 7H3q2-2 2-7M10 20q2 2 4 0"/></svg>':String(unread());
   m.querySelector('button').before(b)
 }).observe(document.body,{subtree:true,childList:true});
 c.waterNotices=()=>{show('noticeSettings')};a['n-quick']=()=>show('notifications')
};
