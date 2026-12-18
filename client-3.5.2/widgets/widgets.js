const $=q=>document.querySelector(q),q=new URLSearchParams(location.search)
const marks={plus:'M4 12h16M12 4v16',water:'M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0C19 10 14 6 12 2ZM8 15q0 3 3 3',cal:'M3 6H21V21H3ZM7 3V8M17 3V8M3 11H21M8 15h1m5 0h1',star:'M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z',chat:'M4 17V6Q4 4 6 4H18Q21 4 21 7V15Q21 18 18 18H9L4 22ZM8 9H17M8 13H14',lock:'M5 10H19V21H5ZM8 10V7a4 4 0 1 1 8 0v3',arrow:'M6 18L18 6M6 6H18V18',clock:'M12 3a9 9 0 1 0 .1 0M12 7V12L16 14',back:'M14 5L7 12L14 19'}
const icon=(k)=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+marks[k]+'"/></svg>'
const B=(key,t,cl='',name='')=>'<button data-act="'+key+'" class="'+cl+'" '+(name?'aria-label="'+name+'"':'')+'>'+t+'</button>'
const names=['Ближайшая тренировка','Вода','Моя неделя','Клубная карта','Серия','Сегодня','Личный календарь','VÉRDANCE','Сон','Моя цель']
const sizes=['2×2','2×2','4×2','2×2','2×2','4×2','4×2','4×4','2×2','2×2']
const pages=[[0,1,2,3,4],[5,6,1,0],[7,4,3],[8,9,2,4,1]],titles=['Мой день','Календарь','Обзор','Ритм']
const papers=['Шёлк','Шалфей','Студия','Бордо','Графит'],styles=['white','emerald','glass','editorial'],styleNames=['White','Emerald','Liquid Glass','Editorial']
const preset=['editorial','emerald','white','emerald','glass','glass','white','emerald','glass','emerald'],photos=['barre','hall','hall-hammocks','reception','aerial','mat','hall','barre','hall','mat']
const initial=()=>({page:Math.max(0,Math.min(3,parseInt(q.get('page'))-1||0)),theme:styles.includes(q.get('theme'))?q.get('theme'):'mix',wall:papers[+q.get('wall')]?+q.get('wall'):0,mode:'normal',private:false,day:0,ml:750,goal:1800,portion:250,paused:false,visits:9,items:[['Пилатес','19:00','Анна'],null,['Стретчинг','10:30','Ксения'],null,null,['Пилатес','18:00','Анна'],null]})
let s=initial(),history=[],timer=0,last,first=0
const weekdays=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],litres=ml=>String(ml/1000).replace('.',',')
const current=()=>s.mode==='empty'?[]:s.items
const nearest=()=>current().find(Boolean)
const dayName=i=>i===0?'Сегодня':i===1?'Завтра':(i+7)+' декабря'
const when=()=>dayName(current().indexOf(nearest()))
const head=(t,k='arrow')=>'<div class="kicker">'+t+(s.mode==='logout'?icon(k):Buddy.art())+'</div>'
const ticks=(count,max)=>'<div class="ticks">'+Array.from({length:max},(_,j)=>'<i class="'+(j<count?'filled':'')+'"></i>').join('')+'</div>'
const amount=()=>'<div class="big">'+litres(s.ml)+'<span> / '+litres(s.goal)+' л</span></div>'
const addBtn=()=>B('add',icon('plus')+s.portion+' мл','plus')
const week=()=>'<div class="days">'+weekdays.map((k,i)=>B('date:'+i,'<small>'+k+'</small><b>'+(i+7)+'</b><i></i>',(s.day===i?'on ':'')+(current()[i]?'booked':''),k+', '+(i+7)+' декабря')).join('')+'</div>'
const nextLine=()=>nearest()?when()+' · '+nearest()[0]+' в '+nearest()[1]:'Выбрать занятие'
const wave=()=>'<svg class="wave" viewBox="0 0 180 180" preserveAspectRatio="none" style="transform:translateY('+(83-75*Math.min(1,s.ml/s.goal))+'%)"><g fill="currentColor"><path opacity=".25" d="M-40 7Q5 40 95 17T240 25V220H-40Z"/><path opacity=".38" stroke="white" d="M-40 26Q33 0 92 19T237 12V220H-40Z"/><path opacity=".2" d="M-40 35Q20 5 108 32T240 20V220H-40Z"/><circle cx="142" cy="27" r="4" fill="none" stroke="white" opacity=".5"/><circle cx="128" cy="39" r="2" fill="white" opacity=".46"/></g></svg>'
const bloom=()=>'<div class="bloom"><svg viewBox="0 0 100 100">'+Array.from({length:16},(_,i)=>'<ellipse cx="50" cy="17" rx="8" ry="14" transform="rotate('+22.5*i+' 50 50)" stroke="var(--accent)" stroke-width=".92" fill="none"/>').join('')+'</svg><div class="big">4</div></div>'
const fine='<svg class="fine" viewBox="0 0 160 200">'+Array.from({length:28},(_,i)=>'<ellipse cx="120" cy="110" rx="'+(32+i*2.7)+'" ry="'+(52+i*3.1)+'" transform="rotate('+(18+i*1.6)+' 120 110)" stroke="var(--accent)" stroke-width=".52" fill="none"/>').join('')+'</svg>'
function inside(i,skin){
 const next=nearest(),empty=s.mode==='empty'
 if(s.mode==='logout'||s.mode==='offline'){
 const out=s.mode==='logout'
 return head(i===0?"Занятие":names[i],out?'lock':'clock')+'<strong>'+(out?'Войдите в клуб':'Обновить')+'</strong><small>'+(out?'Открыть приложение':'Истекло в 09:30')+'</small>'
 }
 switch(i){
 case 8:return head('Сон','clock')+'<svg viewBox="0 0 90 55" height="45"><path fill="currentColor" d="M47 3a24 24 0 1 0 22 32A26 26 0 0 1 47 3"/><path fill="currentColor" d="M63 3l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/></svg><strong>'+(empty?'Записать сон':'7 ч 35 мин')+'</strong><small>Цель · 8 часов</small>'
 case 9:return fine+head('Моя цель','star')+'<strong>Регулярность</strong>'+ticks(empty?0:1,16)+'<small>'+(empty?'0':'1')+' из 16 занятий</small>'
 case 0:return head(next?when():'Занятия')+'<div><div class="time">'+(next?next[1]:'')+'</div><strong>'+(next?next[0]:'Выбрать')+'</strong></div>'
 case 1:return wave()+head('Вода','water')+amount()+addBtn()
 case 2:return head('7 — 13 декабря','cal')+week()+'<small>'+(current()[s.day]?current()[s.day][0]+' · '+current()[s.day][1]+' · '+current()[s.day][2]:'Записей нет · Расписание')+'</small>'
 case 3:return fine+'<img class="word" src="brand/verdance-wordmark-'+(skin==='white'?'deep':'white')+'.svg" alt="Vérdance">'+(empty?'<strong>Выбрать карту</strong>':'<div class="big">'+s.visits+'<span> / 12 занятий</span></div>'+ticks(s.visits,12)+'<small>До 31 декабря</small>')
 case 4:return head(s.paused?'На паузе':'Серия','star')+bloom()+'<div style="text-align:center">недели подряд</div>'
 case 5:return head("Сегодня · 7 декабря")+"<strong>"+(next&&when()==="Сегодня"?next[0]+" в "+next[1]:nextLine())+'</strong><div class="flex">'+amount()+addBtn()+'</div>'
 case 6:return s.private?head('Личный календарь')+'<strong>12-й день цикла</strong>'+ticks(12,28)+'<small>День 12 из 28 · Скрыть данные</small>':head('Личный календарь','lock')+'<strong>Только для вас</strong><small>Показать данные на рабочем столе</small>'
 case 7:return '<div class="flex"><img class="word" src="brand/verdance-wordmark-'+(skin==='white'?'deep':'white')+'.svg" alt="Vérdance"><small>7 — 13 декабря</small></div>'+week()+B('detail:0','<strong>'+nextLine()+'</strong>','panelRow')+'<div class="flex">'+B('detail:1','Вода'+amount())+addBtn()+'</div>'+B('detail:3',head(empty?'Выбрать карту':'Абонемент · '+s.visits+' из 12')+(empty?'':ticks(s.visits,12)),'panelRow')
 }
}
function tile(i){
 const skin=s.theme==='mix'?preset[i]:s.theme,large=sizes[i]!=='2×2'
 return '<section class="tile '+skin+(large?' wide':'')+(i===7?' tall':'')+(i===0?' lesson':'')+'" style="--photo:url(photos/'+photos[i]+'.jpg)">'+B('detail:'+i,'','hit',names[i])+inside(i,skin)+(i===3&&s.mode!=='logout'?Buddy.art():'')+'</section>'
}
function draw(){
 $('#grid').innerHTML=pages[s.page].map(tile).join('')
 $('#phone').className='wall'+s.wall
 $('#paper').textContent=papers[s.wall];$('#mode').value=s.mode
 $('#counter').textContent='0'+(s.page+1)+' / 04'
 $('#pager').innerHTML=titles.map((n,i)=>B('page:'+i,'',s.page===i?'active':'',n)).join('')
 $('#tabs').innerHTML=titles.map((n,i)=>B('page:'+i,n,s.page===i?'active':'')).join('')
 $('#skins').innerHTML=styles.map((k,i)=>B('theme:'+k,'<i class="'+k+'"></i>'+styleNames[i],s.theme===k?'active':'')).join('')
 $('#mix').className=s.theme==='mix'?'active':''
 $('#walls').innerHTML=papers.map((n,i)=>B('wall:'+i,'','wall'+i+(s.wall===i?' active':''),n)).join('')
 $('#dock').innerHTML=B('list','<img src="brand/verdance-mark-gold.svg" alt="">','','Виджеты')+B('detail:2',icon('cal'),'','Расписание')+B('detail:1',icon('water'),'','Вода')+B('chat',icon('chat'),'','Чат')
 document.querySelectorAll('#tabs button,#skins button,#walls button,#pager button,#mix').forEach(t=>t.setAttribute('aria-pressed',String(t.classList.contains('active'))))
}
const action=(k,t)=>B(k,t,'action'),line=(k,t,x='›')=>B(k,t+'<small>'+x+'</small>','row'),p=t=>'<p>'+t+'</p>'
let lastFocus
function display(title,html){
 if($('#shade').hidden)lastFocus=document.activeElement
 $('#toast').hidden=true
 $('#shade').hidden=false
 $('#sheet').innerHTML='<div class="flex"><h2>'+title+'</h2>'+B('close','×','close','Закрыть')+'</div>'+html
 $('#sheet').scrollTop=0;$('#sheet .close').focus({preventScroll:true})
 if($('#surface').getBoundingClientRect().top<-10)$('#surface').scrollIntoView()
}
function close(){$('#shade').hidden=true;$('#sheet').innerHTML='';if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})}
function message(t,undo=false){
 clearTimeout(timer);$('#toast').hidden=false;$('#toast').innerHTML=t+(undo?B('undo','Отменить'):B('dismiss','×','','Закрыть'))
 timer=setTimeout(()=>$('#toast').hidden=true,3500)
}
function detail(i){
 if(s.mode==='logout')return display('Вход в клуб',p('После выхода данные скрыты на всех виджетах.')+action('normal','Войти в демо'))
 if(s.mode==='offline')return display('Данные устарели',p('Последнее обновление в 09:00. Срок актуальности истёк в 09:30. До обновления действия приостановлены.')+action('normal','Обновить · демо'))
 const n=nearest(),d=current().indexOf(n),empty=s.mode==='empty'
 if(i>=8){location.href='../rhythm/?entry=progress&scene='+(i===8?'zsleep':'zgoal');return}
 if(i===0)return display(n?n[0]:'Ближайшее занятие',n?p(when()+' в '+n[1]+' · '+n[2]+' · Зал 1')+p('Запись подтверждена. Сведения актуальны до 10:00.')+action('chat','Написать тренеру')+B('cancel:'+d,'Отменить запись','link'):p('Пока нет записей.')+action('normal','Добавить пробные записи'))
 if(i===1)return display('Вода сегодня',p(litres(s.ml)+' из '+litres(s.goal)+' л · '+(s.ml>=s.goal?'Цель достигнута':'Осталось '+(s.goal-s.ml)+' мл'))+'<div class="buttons">'+[150,250,350,500].map(v=>B('pour:'+v,'+'+v+' мл')).join('')+'</div>'+p('Размер порции для быстрого добавления')+'<div class="buttons">'+[150,250,350].map(v=>B('portion:'+v,(v===s.portion?'✓ ':'')+v+' мл')).join('')+'</div>'+(history.length?B('undo','Отменить последнюю порцию','link'):''))
 if(i===2||i===7)return display('Моя неделя',weekdays.map((k,j)=>line('date:'+j,k+', '+(j+7)+' декабря',current()[j]?current()[j][0]+' · '+current()[j][1]:'Нет записи')).join(''))
 if(i===3)return display('Клубная карта',empty?p('Нет активного абонемента.')+action('normal','Активировать демо-карту'):p('Осталось '+s.visits+' из 12 занятий. Абонемент действует по 31 декабря включительно.')+ticks(s.visits,12)+action('detail:2','Мои записи'))
 if(i===4)return display('Серия · 4 недели',p(s.paused?'Серия защищена до 13 декабря.':'На этой неделе пройдена 1 тренировка из 2. Ещё одна — и цель выполнена.')+p('Пауза сохранит серию на неделю. Срок действия абонемента останется прежним.')+action('pause',s.paused?'Снять защиту':'Защитить серию на неделю'))
 if(i===6)return display('Личный календарь',p(s.private?'Сведения видны на рабочем столе этого устройства.':'Данные о цикле сможет увидеть любой, кто посмотрит на разблокированный телефон. Разрешение действует до выхода или обновления страницы.')+action('privacy',s.private?'Скрыть данные':'Разрешить показ в демо')+B('close',s.private?'Оставить как есть':'Оставить скрытым','link'))
 if(i===5)return display('Сегодня',line('detail:0',nextLine())+line('detail:1','Вода',litres(s.ml)+' л')+line('detail:4','Серия','4 недели'))
}
function pour(v){
 close();const prev=s.ml;history.push(v);s.ml+=v
 document.querySelectorAll('.big').forEach(e=>{if(e.innerHTML.includes(' л</span>'))e.outerHTML=amount()})
 document.querySelectorAll('.wave').forEach(e=>e.style.transform='translateY('+(83-75*Math.min(1,s.ml/s.goal))+'%)')
 message(prev<s.goal&&s.ml>=s.goal?'Цель достигнута':'Добавлено '+v+' мл',true)
}
function changePage(i){s.page=(i+4)%4;close();draw();$('#surface').scrollIntoView({block:'nearest'})}
function run(key){
 const [k,v]=key.split(':'),i=+v
 if(k==='detail')return detail(i)
 if(k==="list"){$("#surface").scrollIntoView({block:"nearest"});return display('Все виджеты',names.map((n,j)=>line('jump:'+j,n,sizes[j])).join(""))}
 if(k==='jump'){changePage(i>=8?3:i<=4?0:i===7?2:1);const el=$('#grid').children[pages[s.page].indexOf(i)];el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1600);return}
 if(k==='page')return changePage(i)
 if(k==='setup')return $('.panel').scrollIntoView()
 if(k==='close')return close()
 if(k==='dismiss')return $('#toast').hidden=true
 if(k==='add'||k==='pour')return pour(i||s.portion)
 if(k==='undo'){close();s.ml-=history.pop()||0;message('Последнее добавление отменено')}
 if(k==='portion'){s.portion=i;close();message('Быстрая порция · '+i+' мл')}
 if(k==='pause'){s.paused=!s.paused;close()}
 if(k==='privacy'){s.private=sessionStorage.getItem('client352.vd351.cycleOff')!=='1'&&!s.private;close()}
 if(k==='normal'){s.mode='normal';close()}
 if(k==='date'){
  s.day=i;draw();const x=current()[i]
  return display((i+7)+' декабря',x?p(x[0]+' · '+x[1]+' · '+x[2])+action('cancel:'+i,'Отменить запись'):p('На этот день записей нет.')+action(s.mode==='empty'?'normal':'book:'+i,s.mode==='empty'?'Активировать демо-карту':'Записаться на барре · 18:00'))
 }
 if(k==='book'){if(s.visits){s.items[i]=['Барре','18:00','Анна'];s.visits--;message('Запись подтверждена')}close()}
 if(k==='cancel')return display('Отменить запись?',p('Посещение вернётся на клубную карту.')+action('confirm:'+i,'Да, отменить')+B('close','Сохранить запись','link'))
 if(k==='confirm'){s.items[i]=null;s.visits++;close();message('Посещение возвращено')}
 if(k==='chat'){
  if(s.mode==='logout'||s.mode==='offline')return detail(0)
  return display('Сообщения',p('Пример перехода из виджета. Сообщения остаются в демо.')+line('ask','Что взять с собой на занятие?')+line('detail:2','Уточнить время записи'))
 }
 if(k==='ask')return display('Студия',p('Возьмите удобную форму и носки. Коврик и воду можно взять в студии.')+action('close','Понятно'))
 if(k==='theme')s.theme=v
 if(k==='wall')s.wall=i
 if(k==='reset'){s=initial();history=[];close();$('#toast').hidden=true}
 draw()
 if(['wall','theme','reset'].includes(k)&&matchMedia('(max-width:760px)').matches)$('#surface').scrollIntoView()
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)run(b.dataset.act);else if(e.target===$('#shade'))close()})
$('#mode').onchange=e=>{s.mode=e.target.value;s.private=false;close();$('#toast').hidden=true;draw();$('#surface').scrollIntoView({block:'nearest'})}
document.addEventListener('keydown',e=>{if(e.key==='Tab'&&!$('#shade').hidden){const nodes=[...$('#sheet').querySelectorAll('button')];if(document.activeElement===(e.shiftKey?nodes[0]:nodes.at(-1))){e.preventDefault();(e.shiftKey?nodes.at(-1):nodes[0]).focus()}return}if(e.key==='Escape')close();if(e.target.tagName==='SELECT'||!$('#shade').hidden)return;if(e.key==='ArrowRight')changePage(s.page+1);if(e.key==='ArrowLeft')changePage(s.page-1)})
$('#phone').addEventListener('touchstart',e=>{first=e.touches[0]},{passive:true})
$('#phone').addEventListener('touchend',e=>{if(!first||!$('#shade').hidden)return;const x=e.changedTouches[0].clientX-first.clientX,y=e.changedTouches[0].clientY-first.clientY;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.4){e.preventDefault();changePage(s.page+(x<0?1:-1))}first=null},{passive:false})
draw()
;(()=>{
 function sync(){
 let view={}
 try{view=Buddy.widget()}catch{}
 for(let tile of document.querySelectorAll('.tile')){
 tile.dataset.stage=String(view.stage||0)
 tile.dataset.character=view.character||''
 }
 }
 new MutationObserver(sync).observe(document.querySelector('#grid'),{childList:true})
 window.addEventListener('pageshow',sync);sync()
})()
