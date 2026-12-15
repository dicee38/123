const $=s=>document.querySelector(s), view=$('#view'),nav=$('nav'),dlg=$('dialog')
const paths={home:'M3 10 12 3 21 10V20Q21 21 20 21H15V14H9V21H4Q3 21 3 20Z',calendar:'M4 5H20Q21 5 21 7V19Q21 21 19 21H5Q3 21 3 19V7Q3 5 4 5M3 10H21M7 3V7M17 3V7M8 15H9M14 15H15',people:'M14 21V19Q14 15 8 15T2 19V21M12 8A4 4 0 1 1 4 8A4 4 0 1 1 12 8M16 5Q22 8 16 12M17 15Q22 16 22 21',chat:'M5 19 3 22 3.5 16Q2 14 2 11Q2 3 12 3T22 11Q22 20 12 20Q8 20 5 19M8 10H16M8 14H13',user:'M17 8A5 5 0 1 1 7 8A5 5 0 1 1 17 8M3 22Q3 16 12 16T21 22',bell:'M4 17Q7 14 6 10Q6 4 12 4T18 10Q17 14 20 17ZM10 20Q12 23 14 20M12 2V4',next:'M9 5 16 12 9 19',back:'M15 5 8 12 15 19',arrow:'M4 12H20M13 5 20 12 13 19',check:'M5 12 10 17 19 7',close:'M6 6 18 18M6 18 18 6',send:'M12 20V4M5 11 12 4 19 11'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55"><path d="'+paths[k]+'"/></svg>'
const btn=(a,t,c='',label='')=>'<button data-a="'+a+'" class="'+c+'" '+(label?'aria-label="'+label+'"':'')+'>'+t+'</button>'
const round=(a,k,l,c='')=>btn(a,icon(k),'round '+c,l)
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const names=['Алиса Белова','Мария Орлова','Вера Ильина','Дарья Соколова','Елена Левина','Полина Ким','Анна Морозова','Софья Миронова','Кира Ветрова','Ольга Волкова','Юлия Светлова','Лиза Макарова']
const ava=i=>'<span class="avatar c'+i%4+'">'+names[i].split(' ').map(x=>x[0]).join('')+'</span>'
const week=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье']
const types=[['Барре','barre','Зал 1'],['Пилатес','mat','Зал 2'],['Стретчинг','hall','Зал 1'],['Аэройога','aerial','Зал 3']]
const classes=[[7,0,10,8],[7,1,13,6],[7,2,18,9],[8,2,11,7],[8,1,17,5],[9,0,10,10],[9,3,13,6],[11,1,12,8],[11,0,16,6],[12,2,10,9],[12,0,15,7],[13,3,11,6]].map(([d,t,h,n],id)=>({d,t,h,n,id,name:types[t][0],img:types[t][1],hall:types[t][2],ids:Array.from({length:n},(_,i)=>(i+id*3)%names.length)}))
const wishes={0:'Сегодня хочу заниматься в спокойном темпе, без прыжков.',2:'Впервые на барре. Покажите, пожалуйста, как правильно встать у станка.'}
const fresh=()=>({plans:{},events:[],tasks:[],theme:0,widget:0,custom:[],available:{},swap:{},off:{},running:null,notes:{},feedback:{},log:[],paid:{},marks:{},done:{},read:{},seen:false,messages:{12:['Кто сможет подменить меня в четверг?'],13:['Зал 1 готов к занятию.'],0:['Доброе утро! На барре нужны специальные носки?'],2:['Добрый день! Я приду за десять минут до начала.'],4:['Спасибо за занятие!']}})
const reviewOnly=new URLSearchParams(location.search).has('review')
let state=fresh()
try{if(!reviewOnly)state=JSON.parse(sessionStorage.getItem('coach13'))||fresh()}catch{}
function save(){if(reviewOnly)return;try{sessionStorage.setItem('coach13',JSON.stringify({...state,reveal:false,accessEnded}))}catch{}}
let day=7,route='home',id=0,mode=0,historyStack=[],timer,focusId=0
const unread=i=>[0,2,12].includes(i)&&!state.read[i]
const rows=d=>owned().filter(s=>s.d===d),time=s=>s.h+':00',period=s=>time(s)+' – '+s.h+':55',headline=d=>week[d-7]+' · '+d+' декабря'
const mark=(s,i)=>state.marks[s.id+'-'+i]||'',count=s=>s.ids.filter(i=>present(s,i)).length
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').className='show';timer=setTimeout(()=>$('#toast').className='',2100)}
function pop(html){dlg.innerHTML='<div class="between"><span class="eyebrow">VÉRDANCE · COACH</span>'+round('close','close','Закрыть')+'</div>'+html;dlg.showModal();dlg.scrollTop=0}
const header=(title,desc='Vérdance Coach')=>'<div class="head"><div class="eyebrow">'+desc+'</div><h1>'+title+'</h1></div>'
const bar=t=>'<div class="between">'+round('back','back','Назад')+'<b>'+t+'</b><span style="width:41px"></span></div>'
const section=(title,side='')=>'<div class="between section"><h2>'+title+'</h2>'+side+'</div>'
const row=(a,t,sub,left='',tail=icon('next'))=>btn(a,left+'<span class="grow"><b>'+t+'</b><small>'+sub+'</small></span>'+tail,'row')
const pic=s=>'<img alt="" src="../photos/'+s.img+'.jpg">'
function calendar(){return '<div class="between"><span class="eyebrow">'+headline(day)+'</span>'+btn('schedule','Расписание '+icon('next'),'link')+'</div><div class="week">'+week.map((v,j)=>btn('d:'+ (j+7),['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][j]+'<b>'+(j+7)+'</b><i></i>',(day===j+7?'active ':'')+(!j?'today ':'')+(!rows(j+7).length?'free':''),v+' '+(j+7)+' декабря')).join('')+'</div>'}
function classRow(s){return row('lesson:'+s.id,s.name,s.hall+' · '+(state.done[s.id]?'Пришли '+count(s)+' из '+s.n:s.n+' из 10 мест'),'<time>'+time(s)+'</time>'+pic(s),icon(state.done[s.id]?'check':'next'))}
const free='<div class="empty"><h3>Выходной</h3>На этот день занятий нет</div>'
function conversation(i){let a=state.messages[i],last=a.at(-1);return row('chat:'+i,names[i],esc((typeof last==='string'?last:'Вы · '+last.text).slice(0,36)),ava(i),unread(i)?'<b class="tag">●</b>':icon('next'))}
function chat(i){return '<div class="chat"><div class="flex">'+round('back','back','Назад')+ava(i)+'<b>'+names[i]+'</b></div><div class="chatlog"><small>Сегодня · 7 декабря</small>'+(state.messages[i]||[]).map(m=>'<div class="bubble '+(typeof m==='string'?'':'mine')+'">'+esc(typeof m==='string'?m:m.text)+'<small>'+(m.time||'09:22')+'</small></div>').join('')+'</div><div class="quick">'+link('reply','Быстрый ответ')+link('share','Поделиться занятием')+'</div><form class="flex send"><input aria-label="Сообщение" maxlength="800" placeholder="Сообщение…" autocomplete="off"><button class="round" aria-label="Отправить">'+icon('send')+'</button></form></div>'}
const keys=['home','schedule','clients','messages','profile']
const clients=q=>names.slice(0,12).map((n,i)=>n.toLowerCase().includes(q.toLowerCase())?row('person:'+i,n,owned().filter(s=>s.ids.includes(i)).length+' зан. на неделе',ava(i)):'').join('')||'<p class="empty">Никого не нашли</p>'
names.push('Команда студии','Администратор')
classes.push({id:12,d:10,t:1,h:14,n:6,ids:[3,4,5,6,7,8],name:'Пилатес',hall:'Зал 2',img:'mat'})
const owned=()=>classes.filter(s=>s.id===12?state.swap[12]==='in':state.swap[s.id]!=='out')
const present=(s,i)=>['y','late'].includes(mark(s,i))
const done=s=>!!state.done[s.id],live=s=>state.running?.id===s.id,upcoming=()=>rows(7).find(live)||rows(7).find(s=>!done(s))
const rub=n=>n.toLocaleString('ru-RU')+' ₽',sum=a=>a.reduce((x,y)=>x+y,0),money=s=>1100+100*count(s),earned=()=>sum(owned().filter(done).map(money))
const caption=s=>s.name+' · '+s.d+' декабря · '+time(s)
const stat=(a,b)=>'<div class="between stat"><span>'+a+'</span><b>'+b+'</b></div>'
const primary=(a,t)=>btn(a,t,'primary'),second=(a,t)=>btn(a,t,'secondary'),link=(a,t)=>btn(a,t,'link'),hint=t=>'<div class="hint">'+t+'</div>'
const tabs=(prefix,labels,selected)=>'<div class="tabs">'+labels.map((v,i)=>btn(prefix+':'+i,v,i===selected?'active':'')).join('')+'</div>'
const backtitle=t=>bar('VÉRDANCE Coach')+'<h1 class="section">'+t+'</h1>'
const goal=i=>['Освоить базовую технику','Укрепить мышцы спины','Развить гибкость','Тренироваться регулярно'][i%4]
const statusName={y:'Пришла',n:'Не пришла',late:'Опоздала',desk:'В студии'}
let scopeVersion=0, accessEnded=!!state.accessEnded;state.reveal=false
const activeClass=s=>!accessEnded&&s.d===7&&!done(s)&&!state.correct?.[s.id]
const clock=()=>{let left=Math.max(0,3300-Math.floor((Date.now()-state.running.start)/1000));return [Math.floor(left/60),left%60].map(x=>String(x).padStart(2,'0')).join(':')}
setInterval(()=>{if(state.running){document.querySelectorAll('.clock').forEach(e=>e.textContent=clock());let m=$('.clock')?.closest('.green')?.querySelector('.meter i');if(m)m.style.width=Math.max(0,100-(Date.now()-state.running.start)/33000)+'%'}},1000)
const ticking=()=>'<span class="clock">'+clock()+'</span>'
function group(s){
 let active=live(s)
 return btn('lesson:'+s.id,'<div class="between"><div class="eyebrow">'+time(s)+' · '+s.hall+'</div>'+icon('arrow')+'</div><h2>'+s.name+' · '+(active?count(s)+' из '+s.n+' в зале':s.n+' из 10')+'</h2><div class="between"><div class="flex"><div class="stack">'+s.ids.slice(0,3).map(ava).join('')+'</div>+'+(s.n-3)+'</div><span>'+(active?'Осталось '+ticking():s.id===0?'2 пожелания · 2 впервые':'Состав группы')+'</span></div>','green')
}
function home(){
 let s=upcoming(),list=rows(day),next=day===7?s:list.find(x=>!done(x))
 let top='<div class="top">'+round('alerts','bell','Уведомления',state.seen?'':'dot')+'<div class="brand"><img src="../v5.1/original/brand/verdance-wordmark-white.svg" alt="Vérdance"><span>COACH</span></div>'+btn('profile','АК','round','Профиль')+'</div>'
 let title=s?live(s)?'Идёт занятие':s.id===0?'Через 19 минут':'Далее сегодня':'Все занятия проведены'
 let feature='<div class="hero" style="--photo:url(../photos/'+(s?s.img:'hall')+'.jpg)">'+btn(s?'lesson:'+s.id:'pay','<div class="eyebrow">'+title+'</div><div class="between"><div><h1>'+(s?s.name:'Итоги дня')+'</h1><div class="meta">'+(s?period(s)+'　·　'+s.hall:countDay()+' посещений · '+rub(earned()))+'</div></div><span class="round">'+icon('arrow')+'</span></div>','feature')+'</div>'
 let rest=list.filter(x=>x!==next&&!done(x)),past=list.filter(done)
 let content=(!list.length?free:next?group(next):btn('pay','<div class="eyebrow">Предварительно за день</div><h2>'+rub(earned())+'</h2>Посмотреть расчёт →','green'))+(rest.length?section('Далее','<small>'+rest.length+(rest.length===1?' занятие':' занятия')+'</small>')+rest.map(classRow).join(''):'')+(past.length?section('Проведено')+past.map(classRow).join(''):'')
 return '<div class="page home">'+top+feature+'<div class="sheet">'+calendar()+content+extraDay(day)+shortcuts()+section('Сообщения',link('messages','Все'))+conversation(0)+row('pay','Мой заработок','Расчёт за неделю',icon('calendar'))+'</div></div>'
}
function countDay(){return sum(rows(7).filter(done).map(count))}
function prep(s){
 return '<div class="brief">'+stat('Участницы',s.n+' из 10')+stat('Впервые на занятии',s.id===0?'2':'0')+stat('Инвентарь',['Станок, мяч','Коврики, кольца','Коврики, блоки','Гамаки'][s.t])+'</div>'+(!s.id&&activeClass(s)?second('wishes','Пожелания к занятию · 2'):'')
}
const actions=(...a)=>'<div class="actions">'+a.join('')+'</div>'
function lesson(s){
 let complete=done(s),today=s.d===7,active=live(s)
 let head=bar(s.d+' декабря')+(active?'<div class="green section"><div class="eyebrow">'+s.name+' · Осталось</div><div class="between"><h1>'+ticking()+'</h1>'+link('admin','Администратор')+'</div><div class="meter"><i></i></div></div>':'<img class="cover photo'+s.t+'" src="../photos/'+s.img+'.jpg">'+header(s.name,period(s)+' · '+s.hall))
 let middle=complete?'<div class="green"><div class="eyebrow">Занятие завершено</div><h2>'+count(s)+' из '+s.n+' пришли</h2>Предварительно · '+rub(money(s))+'</div>'+actions(second('undo','Исправить'),primary('review','Рекомендации')):active?(!s.id&&activeClass(s)?second('wishes','Пожелания · 2'):''):prep(s)+(today?actions(second('group','Написать группе'),primary('start','Начать занятие')):actions(second('group','Написать группе'),primary('request',state.swap[id]?'Замена запрошена':'Найти замену')))
 let groupHead=section('Группа',today?'<small>Пришли '+count(s)+' из '+s.n+'</small>':'<small>'+s.n+' записано</small>')
 let tools=today&&!complete?'<div class="between tools">'+link('qr','Сканировать QR')+link('all','Отметить всех')+'</div>':''
 let people=s.ids.map(i=>'<div class="row">'+btn('person:'+i,ava(i)+'<span class="grow">'+names[i]+'<small>'+(statusName[mark(s,i)]||(!id&&!accessEnded&&wishes[i]?'Есть пожелание':i===1&&!id?'В студии':'Записана'))+'</small></span>','person')+(complete?icon(present(s,i)?'check':'close'):today?btn('mark:'+i,icon(mark(s,i)==='n'?'close':'check'),'mark '+(present(s,i)?'y':mark(s,i)),'Присутствие '+names[i]):icon('next'))+'</div>').join('')
 return head+middle+(!complete?planLink(s):'')+groupHead+tools+people+(active?actions(second('group','Сообщение'),primary('finish','Завершить')):complete?section('Далее')+primary('home','Вернуться на главную'):today?actions(second('admin','Администратор'),primary('start','Начать занятие')):'')
}
let personTab=0,chatTab=0,sched=0,statsTab=0,chatDraft={},recipient=0
function person(i){
 let s=classes[id],from=historyStack.at(-1)?.route==='lesson',k='notes:'+i
 let bio='<div class="bio">'+ava(i)+'<h2>'+names[i]+'</h2><small>'+(!i||i===2?'Первое занятие по барре':'Вместе с сентября')+'</small></div>'
 let controls=from&&s.d===7&&!done(s)?'<div class="between tools"><b>'+s.name+'</b><small>'+(statusName[mark(s,i)]||'Записана')+'</small></div>'+tabs('att',['Пришла','Опоздала','Не пришла'],['y','late','n'].indexOf(mark(s,i))):''
 let wish=from&&id===0&&activeClass(s)&&wishes[i]?hint('<small>Только для этого занятия</small><p>'+wishes[i]+'</p>'):''
 let details=personTab===0?controls+wish+section('Цель')+'<p>'+goal(i)+'</p>'+section('Рабочая заметка')+hint(esc(state.notes[i]||'Пока нет заметок'))+link(k,state.notes[i]?'Изменить заметку':'Добавить заметку'):personTab===1?owned().filter(x=>x.ids.includes(i)).map(x=>row('lesson:'+x.id,x.name,x.d+' декабря · '+time(x),pic(x))).join(''):Object.values(state.feedback).filter(x=>x.i===i).map(x=>hint(esc(x.text))).join('')||hint('Пока нет рекомендаций')
 return bar('Карточка клиентки')+bio+primary('chat:'+i,'Написать сообщение')+tabs('bio',['Обзор','Занятия','Советы'],personTab)+details
}
function schedule(){
 let weekly=week.map((d,i)=>section(d,'<small>'+(i+7)+' декабря</small>')+(rows(i+7).map(classRow).join('')||free)).join('')
 let plan=mode?weekly:calendar()+(rows(day).map(classRow).join('')||free)
 let avail='<p class="sub">Отметь, когда готова взять занятия. Уже назначенные тренировки останутся в графике.</p>'+week.map((d,i)=>row('hours:'+(7+i),d+', '+(7+i),state.available[7+i]||(i===3?'Выходной':'09:00 — 20:00'))).join('')
 let offers=state.swap[12]==='in'?hint('Замена подтверждена · 10 декабря, 14:00')+classRow(classes[12]):'<div class="green"><div class="eyebrow">Предложение · 10 декабря</div><h2>Пилатес · 14:00</h2>Вместо Ксении · Зал 2'+actions(second('take','Принять замену'))+'</div>'
 let swaps=offers+section('Мои заявки')+classes.filter(s=>s.id!==12&&state.swap[s.id]).map(s=>row('decision:'+s.id,caption(s),state.swap[s.id]==='out'?'Передано Ксении':'Ожидает подтверждения')).join('')+hint('Запросить замену можно в карточке будущего занятия. До подтверждения оно остаётся в расписании.')
 return header('Расписание','7 — 13 декабря')+tabs('sched',['Занятия','Доступность','Замены'],sched)+(sched===0?'<div class="between"><span class="eyebrow">Декабрь 2026</span>'+link('mode',mode?'По дням':'На неделю')+'</div>'+plan+(mode?state.events.map((e,j)=>e.ok?eventRow(e,j):'').join(''):extraDay(day))+link('events','Встречи и персональные занятия →'):sched===1?avail:swaps)
}
function pay(){
 let past=owned().filter(done),remaining=owned().filter(s=>!done(s)),expected=sum(remaining.map(s=>1100+s.n*100))
 return backtitle('Мой заработок')+'<div class="green section"><div class="eyebrow">7–13 декабря · Прогноз</div><h1>'+rub(earned()+expected)+'</h1>С учётом текущих записей</div>'+stat('Ожидает подтверждения',rub(earned()))+stat('Будущие занятия',rub(expected))+section('Проведённые занятия')+(past.map(s=>row('calc:'+s.id,s.name+' · '+time(s),count(s)+' из '+s.n+' пришли',pic(s),rub(money(s)))).join('')||hint('Заверши первое занятие, чтобы увидеть расчёт.'))+section('За 1–6 декабря')+stat('Начислено',rub(9300))+stat('Из них за замены',rub(1600))+stat('Корректировка',rub(100))+stat('Выплачено 7 декабря',rub(9400))+hint('Демо-расчёт · 1 100 ₽ за занятие и 100 ₽ за каждую пришедшую участницу. Ставки и суммы вымышлены.')
}
function stats(){
 const past=owned().filter(done),n=countDay(),prev=[0,5,89][statsTab],visits=n+[0,38,676][statsTab],amount=earned()+[0,9400,165000][statsTab],total=past.length+prev,fill=total?Math.round(visits/total*10):0
 return backtitle('Статистика')+tabs('period',['Неделя','Месяц','Год'],statsTab)+'<div class="green"><div class="eyebrow">Заполняемость групп</div><h1>'+fill+'%</h1><div class="meter"><i style="width:'+fill+'%"></i></div>'+visits+' посещений</div>'+stat('Проведено занятий',total)+stat('Посещений',visits)+stat('Уникальных клиенток',new Set(past.flatMap(s=>s.ids.filter(j=>present(s,j)))).size+[0,24,112][statsTab])+stat('За проведённые занятия',rub(amount))+section('Моя неделя')+week.map((d,j)=>stat(d,rows(j+7).filter(done).length+' из '+rows(j+7).length)).join('')+section('Достижения')+hint(total?'Первое занятие проведено ✓':'Заверши занятие, чтобы получить первую отметку.')
}
function profile(){return header('Профиль')+'<div class="flex identity"><span class="avatar">АК</span><div><h3>Анна Крылова</h3><small>Барре, пилатес и стретчинг</small></div></div>'+btn('pay','<div class="between"><span class="eyebrow">За неделю · предварительно</span>'+icon('arrow')+'</div><h1>'+rub(earned())+'</h1>Мой заработок','green')+row('tools','Инструменты','Программы, встречи и виджеты',icon('kit'))+row('stats','Статистика','Занятия и достижения',icon('calendar'))+row('availability','Мой график','Доступность и замены',icon('user'))+row('alerts','Уведомления','Работа, общение, студия',icon('bell'))+row('settings','Настройки','Уведомления и часы связи',icon('chat'))+row('docs','Документы','Материалы студии')+row('reset','Сбросить демо','Вернуть исходные данные')+hint('VÉRDANCE Coach · 1.3<br>Все данные вымышлены. Изменения хранятся в этой вкладке.')+second('logout','Выйти')}
const groups=['Работа','Общение','Студия']
function messages(){return header('Сообщения')+tabs('chats',['Клиентки','Команда','Студия'],chatTab)+(chatTab?conversation(chatTab+11):btn('broadcast','Написать группе','secondary')+Object.keys(state.messages).map(Number).filter(x=>x<12).sort((a,b)=>Number(unread(b))-Number(unread(a))).map(conversation).join(''))}
function settings(){return backtitle('Настройки')+section('Уведомления')+groups.map((g,i)=>row('toggle:'+i,g,['Занятия и замены','Рабочие сообщения','Начисления и объявления'][i],'','<span class="switch '+(state.off[i]?'':'on')+'"></span>')).join('')+section('Часы связи')+row('contact','Отвечаю на сообщения',state.contact||'09:00 — 20:00')+hint('В демо настройки действуют на индикаторы внутри приложения. Системные push не отправляются.')}
function notifications(){return backtitle('Уведомления')+link('settings','Настроить уведомления')+state.log.map(x=>row(x.a,x.t,x.sub)).join('')+row('offers','Предложили замену','Пилатес · 10 декабря',icon('calendar'))+row('lesson:0','Состав группы обновлён','Барре · 10:00 · 8 участниц')+row('chat:0','Алиса Белова','Сообщение · 09:22')}
function log(a,t,sub,k=0){state.log.unshift({a,t,sub});if(!state.off[k])state.seen=false}
function review(s){return backtitle('Обратная связь')+hint(caption(s)+'<br>Рекомендации увидит только выбранная участница.')+(s.ids.filter(j=>present(s,j)).map(j=>row('feedback:'+j,names[j],state.feedback[id+'-'+j]?'Отправлено':'Дать рекомендацию',ava(j))).join('')||'<p>Нет отметок о присутствии</p>')+actions(primary('home','Готово'))}
// В демо изменение назначения закрывает открытый контекст без ожидания сети.
function applyScopeResponse(version,allowed){
 if(version!==scopeVersion||accessEnded)return false
 if(!allowed)endAccess('revoked')
 return true
}
function endAccess(reason){
 scopeVersion++
 accessEnded=true
 dlg.close();dlg.replaceChildren()
 if(reason==='replacement'){
   state.swap[0]='out';state.running=null;state.interval=null
   route='schedule';historyStack=[];sched=0
 }
 save();render($('.page')?.scrollTop||0)
}
function render(y=0){
 if(route!=='widgets')state.reveal=false
nav.hidden=['chat','out'].includes(route)
let tab=studioViews[route]?(route==='events'?'schedule':'profile'):({lesson:'schedule',person:'clients',review:'schedule',pay:'profile',stats:'profile',settings:'profile',alerts:'home'}[route]||route)
nav.innerHTML=keys.map((k,i)=>btn(k,icon(['home','calendar','people','chat','user'][i])+['Сегодня','Расписание','Клиентки','Сообщения','Профиль'][i],(k===tab?'active ':'')+(i===3&&!state.off[1]&&[0,2,12].some(unread)?'dot':''))).join('')
let html=studioViews[route]?.()||''
if(route==='schedule')html=schedule()
if(route==='lesson')html=lesson(classes[id])
if(route==='clients')html=header('Клиентки','Мои группы · 7–13 декабря')+'<input type="search" placeholder="Поиск по имени" aria-label="Поиск по имени"><div id="results">'+clients('')+'</div>'
if(route==='messages')html=messages()
if(route==='profile')html=profile()
if(route==='pay')html=pay()
if(route==='person')html=person(focusId)
if(route==='settings')html=settings()
if(route==='alerts')html=notifications()
if(route==='stats')html=stats()
if(route==='review')html=review(classes[id])
if(route==='profile')html=profile()
if(route==='out')html=header('Добро пожаловать','Vérdance Coach')+'<img class="cover" src="../photos/hall.jpg">'+btn('login','Войти в демо','primary')
view.innerHTML=route==='home'?home():route==='chat'?chat(focusId):'<div class="page">'+html+'</div>'
if(route==='chat'){$('.chatlog').scrollTop=99999;$('.send input').value=chatDraft[focusId]||'';return}
let page=$('.page')
if(route==='home'){
 const hero=$('.hero'),top=$('.top'),sheet=$('.sheet')
 const sync=()=>{let gap=sheet.offsetTop-page.scrollTop;top.classList.toggle('light',gap<90);hero.style.opacity=Math.max(0,Math.min(1,(gap-28)/80));hero.inert=gap<90}
 page.onscroll=sync;page.scrollTop=y;sync()
}else page.scrollTop=y
}
function go(k){historyStack.push({route,id,focusId,y:$('.page')?.scrollTop||0});route=k}
function back(){let p=historyStack.pop();route=p?.route||'home';id=p?.id||0;focusId=p?.focusId||0;render(p?.y||0)}
function send(i,t){(state.messages[i]??=[]).push({text:t,time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})});save()}
document.oninput=e=>{if(e.target.matches('.send input'))chatDraft[focusId]=e.target.value;if(e.target.type==='search')$('#results').innerHTML=clients(e.target.value)}
document.onsubmit=e=>{e.preventDefault();let t=$('.send input').value.trim();if(t){send(focusId,t);delete chatDraft[focusId];render();$('.send input').focus()}}
function confirmBox(title,explain,a,t){pop('<h2>'+title+'</h2><p>'+explain+'</p>'+primary(a,t)+second('close','Отмена'))}
const options=(a,arr)=>arr.map((t,i)=>row(a+':'+i,t,'')).join('')
const hours=['09:00 — 20:00','08:00 — 14:00','14:00 — 21:00','Готова взять замену','Выходной','Отпуск']
const reasons=['По личным причинам','Изменился график','По состоянию здоровья']
const quick=['До встречи в студии!','Да, конечно. Буду ждать вас в зале.','Можно заниматься в носках с нескользящей подошвой.']
const praise=['Отличная техника!','Сегодня движения стали увереннее.','Здорово, что занимаешься регулярно!']
function compose(title,desc,a,t,value=''){pop('<h2>'+title+'</h2><p>'+desc+'</p><textarea maxlength="700" rows="4" placeholder="Напиши здесь…">'+esc(value)+'</textarea><small role="alert"></small>'+primary(a,t))}
function swapDetail(j){const s=classes[j];pop('<h2>'+s.name+'</h2>'+hint(caption(s))+(state.swap[j]==='out'?'<p>Занятие передано Ксении. Список группы больше недоступен.</p>':'<p>Ксения готова подменить тебя. Заявка ожидает решения администратора.</p>'+primary('approve:'+j,'Демо · подтвердить за администратора')+second('cancelreq:'+j,'Отозвать заявку')))}
document.onclick=e=>{
 if(!e.target.isConnected)return
 let b=e.target.closest('[data-a]');if(!b)return
 let [a,v]=b.dataset.a.split(':'),i=+v,s=classes[id],y=$('.page')?.scrollTop||0
 let text=$('dialog textarea')?.value.trim()
 if(text===''&&['put','deliver','broadcastok'].includes(a)){$('dialog [role=alert]').textContent='Введите текст';return}
 if(studioAction(a,i,v,y))return
 if(dlg.open)dlg.close()
 const jump=k=>{go(k);render()}
 const update=(msg,position=y)=>{save();render(position);if(msg)toast(msg)}
 if(keys.includes(a)){route=a;historyStack=[];if(a==='home')day=7;if(a==='schedule')mode=sched=0;if(a==='messages')chatTab=0;return render()}
 if(a==='close')return
 if(a==='back')return back()
 if(a==='d'){day=i;return render(y)}
 if(a==='mode'){mode=+!mode;return render()}
 if(a==='sched'){sched=i;return render()}
 if(a==='chats'){chatTab=i;return render()}
 if(a==='period'){statsTab=i;return render()}
 if(a==='bio'){personTab=i;return render()}
 if(a==='lesson'){if(!owned().includes(classes[i]))return swapDetail(i);go('lesson');id=i;return render()}
 if(a==='person'){go('person');focusId=i;personTab=0;return render()}
 if(a==='chat'||a==='admin'){go('chat');focusId=a==='admin'?13:i;state.read[focusId]=true;save();return render()}
 if(a==='alerts'){state.seen=true;save();return jump('alerts')}
 if(['pay','stats','settings','review'].includes(a))return jump(a)
 if(a==='availability'||a==='offers'){sched=a==='availability'?1:2;return jump('schedule')}
 if(a==='wishes'&&!id&&activeClass(s))return pop('<h2>Пожелания</h2><small>Только для барре · 7 декабря, 10:00</small>'+[0,2].map(j=>'<div class="hint"><b>'+names[j]+'</b><p>'+wishes[j]+'</p>'+link('person:'+j,'Открыть карточку')+'</div>').join(''))
 if(a==='notes')return compose('Рабочая заметка','Только для тебя. Не указывай медицинские или личные данные.','put:'+i,'Сохранить',state.notes[i])
 if(a==='put'){state.notes[i]=text;return update('Заметка сохранена')}
 if(a==='start'){
  if(state.running)return confirmBox('Уже идёт занятие','Сначала заверши текущее занятие.','lesson:'+state.running.id,'Вернуться в зал')
  state.running={id,start:Date.now()};day=7;return update('Занятие началось',0)
 }
 if(a==='qr')return pop('<h2>Регистрация по QR</h2><div class="scan">'+icon('user')+'</div><p>Демо без камеры. Выбери карту, которую поднесли к сканеру.</p>'+s.ids.map(j=>row('scan:'+j,names[j],'Карта № 001 0'+(27+j),ava(j))).join(''))
 if(a==='all')return confirmBox('Все пришли?','Участницы без отметки будут отмечены как присутствующие.','allok','Подтвердить')
 if(a==='allok'){s.ids.forEach(j=>{if(!mark(s,j))state.marks[id+'-'+j]='y'});return update('Отметки обновлены')}
 if(a==='mark'||a==='scan'||a==='att'){
  let j=a==='att'?focusId:i
  if(a==='scan'&&present(s,j))return toast('Уже отмечена')
  state.marks[id+'-'+j]=a==='att'?['y','late','n'][i]:a==='mark'&&present(s,j)?'':'y'
  return update(a==='scan'?names[j]+' · пришла':'')
 }
 if(a==='finish')return confirmBox('Завершить занятие?','Пришли '+count(s)+' из '+s.n+'. Остальные будут отмечены как отсутствующие. Предварительно '+rub(money(s))+'.','done','Завершить')
 if(a==='done'&&live(s)){if(state.interval?.lesson===id)state.interval=null;s.ids.forEach(j=>{if(!mark(s,j))state.marks[id+'-'+j]='n'});state.done[id]=true;state.running=null;state.log=state.log.filter(x=>x.lessonKey!==id);log('pay','Занятие проведено',caption(s)+' · '+rub(money(s)),2);state.log[0].lessonKey=id;return update('Посещаемость сохранена',0)}
 if(a==='undo'){
  if(state.running)return toast('Сначала заверши текущее занятие')
  state.correct??={};state.correct[id]=true;state.done[id]=false;state.running={id,start:Date.now()-3300000};return update('Исправь отметки и заверши снова',0)
 }
 if(a==='feedback'){
  if(state.feedback[id+'-'+i])return pop('<h2>'+names[i]+'</h2>'+hint(esc(state.feedback[id+'-'+i].text))+primary('chat:'+i,'Перейти в чат'))
  recipient=i;return pop('<h2>'+names[i]+'</h2>'+options('praise',praise)+second('praise:3','Свой текст'))
 }
 if(a==='praise')return compose('Рекомендация',names[recipient]+' · Сообщение в личный чат','deliver','Отправить',praise[i])
 if(a==='deliver'){state.feedback[id+'-'+recipient]={i:recipient,text};send(recipient,text);return update('Рекомендация отправлена')}
 if(a==='broadcast')return pop('<h2>Выбери группу</h2>'+owned().filter(x=>!done(x)).map(x=>row('group:'+x.id,caption(x),x.n+' участниц')).join(''))
 if(a==='group'){let j=v==null?id:i;return compose(classes[j].name,'Каждая участница получит сообщение отдельно. Получателей '+classes[j].n+'.','broadcastok:'+j,'Отправить группе')}
 if(a==='broadcastok'){classes[i].ids.forEach(j=>send(j,text));return update('Отправлено лично · '+classes[i].n)}
 if(a==='reply')return pop('<h2>Быстрый ответ</h2>'+options('insert',quick))
 if(a==='share')return pop('<h2>Поделиться занятием</h2>'+owned().filter(x=>!done(x)&&(focusId>=12||x.ids.includes(focusId))).map(x=>row('insertclass:'+x.id,caption(x),x.hall)).join('')+second('close','Закрыть'))
 if(a==='insert'||a==='insertclass'){let field=$('.send input');field.value+=a==='insert'?quick[i]:caption(classes[i])+' · '+classes[i].hall;chatDraft[focusId]=field.value;field.focus();return}
 if(a==='hours'||a==='contact')return pop('<h2>'+(a==='contact'?'Часы связи':week[i-7])+'</h2>'+options(a==='hours'?'hours'+i:'office',a==='hours'?hours:hours.slice(0,3)))
 if(a.startsWith('hours')){state.available[a.slice(5)]=hours[i];return update('Доступность сохранена')}
 if(a==='office'){state.contact=hours[i];return update('Время сохранено')}
 if(a==='request')return state.swap[id]?swapDetail(id):pop('<h2>Причина замены</h2>'+options('reason',reasons))
 if(a==='reason')return confirmBox('Запросить замену?',caption(s)+' · '+reasons[i],'submitreq','Отправить заявку')
 if(a==='submitreq'){state.swap[id]='pending';log('decision:'+id,'Заявка на замену',caption(s));return update('Заявка отправлена')}
 if(a==='decision')return swapDetail(i)
 if(a==='cancelreq'){delete state.swap[i];state.log=state.log.filter(x=>x.a!=='decision:'+i);return update('Заявка отозвана')}
 if(a==='approve'){if(state.interval?.lesson===i)state.interval=null;state.swap[i]='out';log('offers','Замена подтверждена',caption(classes[i]));historyStack=[];route='schedule';sched=2;return update('Группа передана Ксении',0)}
 if(a==='take')return confirmBox('Принять замену?',caption(classes[12])+' · Зал 2. В демо администратор подтвердит сразу.','takeok','Принять')
 if(a==='takeok'){if(conflict(10,14))return toast('В это время есть занятие');state.swap[12]='in';day=10;mode=sched=0;log('lesson:12','Добавлено занятие',caption(classes[12]));return update('Добавлено в расписание',0)}
 if(a==='calc')return pop('<h2>'+classes[i].name+'</h2>'+stat('За занятие',rub(1100))+stat(count(classes[i])+' × 100 ₽',rub(100*count(classes[i])))+stat('Итого',rub(money(classes[i])))+primary('lesson:'+i,'К занятию'))
 if(a==='toggle'){state.off[i]=!state.off[i];return update()}
 if(a==='docs')return pop('<h2>Материалы студии</h2>'+hint('Перед занятием проверь зал, инвентарь и состав группы. Уточни пожелания участниц лично.')+hint('При расхождении отметок обратись к администратору. Не передавай сведения о здоровье в общих чатах.')+primary('admin','Написать администратору'))
 if(a==='reset'||a==='logout')return confirmBox(a==='reset'?'Сбросить демо?':'Выйти из Coach?','Отметки и переписка вернутся к исходному состоянию.',a==='reset'?'login':'out','Подтвердить')
 if(a==='out'||a==='login'){resetStudio();scopeVersion++;accessEnded=false;focusId=personTab=chatTab=sched=statsTab=recipient=mode=0
 dlg.replaceChildren();clearTimeout(timer);$('#toast').replaceChildren();$('#toast').className=''
 state=fresh();chatDraft={};day=7;historyStack=[];route=a==='out'?'out':'home';id=0;try{if(!reviewOnly)sessionStorage.removeItem('coach13')}catch{};return render()}
}
function boot(){const entry=new URLSearchParams(location.search).get('screen')
if([...keys,...Object.keys(studioViews),'lesson','pay','stats','settings','alerts'].includes(entry)){route=entry;if(!keys.includes(entry))historyStack.push({route:'home',id:0,focusId:0,y:0})}
if(entry==='swaps'){route='schedule';sched=2}
render()
}
