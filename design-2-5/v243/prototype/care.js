(()=>{
const c=window.clubContext, ph=c.phone, u=c.user, esc=c.esc, query=new URLSearchParams(location.search)
const D=document.createElement('dialog');D.className='care24';ph.append(D)
const $=q=>D.querySelector(q),vis=()=>c.completed(),data=()=>c.st.data,booked=()=>data().dates.flatMap(d=>data().onDay(d)),slots=()=>[...data().sessions.values()]
const iso=d=>new Date(Date.UTC(2026,11,d)).toISOString().slice(0,10)
const date=d=>new Date(d+'T12:00Z').toLocaleDateString('ru-RU',{day:'numeric',month:'long',timeZone:'UTC'})
const clock=()=>new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})
const image={Пилатес:'mat',Стретчинг:'hall-hammocks',Барре:'barre',Гамаки:'aerial',Кикбоксинг:'boxing'}
const icons={back:'M15 5l-7 7 7 7',more:'M9 5l7 7-7 7',close:'M5 5l14 14M19 5L5 19',chat:'M4 19V6Q4 3 7 3H17Q21 3 21 7V14Q21 17 18 17H9L4 21Z M8 8H16M8 12H13',plus:'M4 12H20M12 4V20',up:'M12 20V4m-7 7 7-7 7 7',check:'M4 12l5 5L20 6',heart:'M12 21L3 12C-2 5 7 -1 12 6C17 -1 26 5 21 12Z',lock:'M6 10V7a6 6 0 0 1 12 0v3M4 10h16v11H4zM12 14v3',star:'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z'}
const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const B=(k,t,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-care="'+k+'" '+attrs+'>'+t+'</button>'
const call=(k,t)=>B(k,t,'prime'),line=(k,t,h='',pic='')=>B(k,pic+'<span>'+t+(h?'<small>'+h+'</small>':'')+'</span>'+icon('more'),'li24')
const tag=t=>'<div class="tag24">'+t+'</div>',title=t=>'<h2>'+t+'</h2>',p=t=>'<p>'+t+'</p>',h=t=>'<h3>'+t+'</h3>'
const opt=(k,t,b)=>B(k,t,'opt'+(b?' sel':''),'aria-pressed="'+!!b+'"')
const list=(a,k,val)=>'<div class="opts">'+a.map((t,i)=>opt(k+':'+i,t,Array.isArray(val)?val.includes(i):i===val)).join('')+'</div>'
const head=(t,action='')=>'<header>'+B('back',icon('back'),'circ','aria-label="Назад"')+'<b>'+t+'</b>'+(action||B('close',icon('close'),'circ','aria-label="Закрыть"'))+'</header>'
const pic=v=>'<img class="thumb" src="../photos/'+v+'.jpg" alt="">'
const session=(s,k='slot')=>line(k+':'+s.id,s.n,date(s.date)+' · '+s.t+' · '+s.who,pic(s.img))
const labels=['Отлично','Хорошо','Обычно','Устала','Плохо']
const face=i=>'<svg width="38" height="38" viewBox="0 0 44 44" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.7"><circle cx="22" cy="22" r="19"/><path d="'+['M11 18q4-6 8 0M25 18q4-6 8 0M13 25Q22 40 31 25Z','M15 16v3M29 16v3M13 25q9 12 18 0','M15 16v3M29 16v3M16 28h12','M11 17q4 5 8 0M25 17q4 5 8 0M17 29q5-4 10 0','M12 19l6-3M26 16l6 3M14 30q8-11 16 0'][i]+'"/></svg>'
const faces=()=>'<div class="faces">'+labels.map((l,i)=>B('feel:'+i,face(i)+'<small>'+l+'</small>',i===state.mood?'picked':'','aria-pressed="'+(i===state.mood)+'"')).join('')+'</div>'
let stack=[],state={},draft={},chosen='',month=11,day=7,period=4,after=0,active='',replyTo='',origin,focusEl
const init=()=>{state={drinks:(!u.visits?.length||query.get('client')==='new')?[]:[['08:15',250],['09:40',250],['11:20',250]],goal:1800,portion:250,mood:null,why:[],limits:[],post:{},messages:{},shares:{},drafts:{},seen:{},notes:{},facing:0};draft={};active='';replyTo=''}
init()
const sumWater=()=>state.drinks.reduce((s,d)=>s+d[1],0)
const liters=x=>String(x/1000).replace('.',',')
function aqua(big=false){
 const n=sumWater(),g=state.goal,r=g?Math.min(1,n/g):.5
 return '<div class="aqua24 '+(big?'deep24':'')+'" style="--level:'+Math.round(r*77+10)+'%"><svg aria-hidden="true" viewBox="0 0 360 200" preserveAspectRatio="none"><path fill="#fff" opacity=".23" d="M0 26Q60 -10 170 17T360 10V200H0Z"/><path fill="#86c6a9" opacity=".44" stroke="#e1fff5" d="M0 14Q70 42 160 19T360 28V200H0Z"/><path fill="#115245" opacity=".45" d="M0 29Q90 5 170 30T360 14V200H0Z"/><g stroke="white" fill="#ffffff38" opacity=".5"><circle cx="221" cy="39" r="4"/><circle cx="211" cy="51" r="2"/><circle cx="193" cy="27" r="6"/></g></svg>'+
 B('water','<span>Вода сегодня</span><strong aria-live="polite">'+liters(n)+'<small>'+(g?' / '+liters(g):'')+' л</small></strong>'+(big?'<span>'+(g?(n>=g?'Цель достигнута':'Осталось '+(g-n)+' мл'):'Без цели')+'</span>':''),'waterOpen')+
 B('pour:'+state.portion,'+ '+state.portion+' мл','pour24')+'</div>'
}
function homeWater(){
 const el=ph.querySelector('#day24');if(!el)return
 const k=vis().filter(x=>x.iso>=iso(7)).length,g=u.frequency
 const next=data().nearest(),who=people.findIndex(x=>x[0]===next?.who)
 el.innerHTML=aqua()+B('week','Цель недели <i>'+Array.from({length:g},(_,j)=>'<b class="'+(j<k?'done':'')+'"></b>').join('')+'</i>'+k+' из '+g+icon('more'),'goal24')+
 B('mood','Как вы сегодня? '+icon('more'),'ask24')+(state.mood===null?faces():B('advice','Посмотреть рекомендации','advice24'))+(next&&who>0&&c.st.mine.size?B('talkslot:'+next.id,avatar(who)+'<span>Написать тренеру<small>'+esc(next.who)+' · '+esc(next.n)+'</small></span>'+icon('chat'),'coachToday'):'')
}
function waterView(screen){
 const bars=[...(state.waterPast??(u.visits?.length?[1250,1700,1450,1900,1550,1750]:[0,0,0,0,0,0])),sumWater()]
 screen('Дневник воды', (state.waterDay?tag('Демо · '+date(iso(7+state.waterDay))):'')+aqua(true)+h('Добавить воду')+'<div class="sizes24">'+[150,250,350,500].map(n=>B('pour:'+n,n+' мл','opt')).join('')+'</div><div class="own24"><input type="number" step="1" min="1" max="2000" inputmode="numeric" id="ownWater" placeholder="Другой объём, мл" aria-label="Объём в миллилитрах">'+B('pour:0','Добавить','opt sel')+'</div>'+
 h('Последние 7 дней')+'<div class="waterbars">'+bars.map((n,j)=>'<div><small>'+liters(n)+'</small><i style="height:'+Math.round(70*n/Math.max(1,...bars))+'px"></i>'+['Вт','Ср','Чт','Пт','Сб','Вс','Пн'][(j+(state.waterDay||0))%7]+'</div>').join('')+'</div>'+
 line('waterprefs','Моя цель и порция',(state.goal?liters(state.goal)+' л':'Без цели')+' · '+state.portion+' мл')+line('wateralert','Напоминания','Мой ритм')+line('waterNext','Начать следующий день · демо','Только для дневника воды')+
 h('Сегодня')+(state.drinks.length?state.drinks.map(([t,n],j)=>'<div class="drink24">'+t+'<b>'+n+' мл</b>'+B('erase:'+j,'Удалить')+'</div>').reverse().join(''):p('Пока нет записей.')))
}

function inline(){homeWater()
 const e=ph.querySelector('#careInline');if(!e)return
 e.innerHTML=aqua()+'<div class="bar24">'+B('mood',state.mood===null?'Как вы сегодня?':'Сегодня · '+labels[state.mood],'question')+B('inbox',icon('chat'),'talkico','aria-label="Сообщения"')+'</div>'+(state.mood===null?faces():'')+'<div class="pairs">'+B('advice','Рекомендации '+icon('more'))+B('limits','Ограничения '+icon('more'))+'</div>'
}
new MutationObserver(()=>{if(ph.querySelector('#careInline:empty,#day24:empty'))inline()}).observe(ph,{subtree:true,childList:true})
function close(){D.close();stack=[];inline();if(focusEl?.isConnected)focusEl.focus({preventScroll:true})}
function go(k,replace=false){
 if(!D.open){focusEl=document.activeElement;ph.append(D);D.showModal();stack=[]}
 if(stack.length)stack.at(-1).scroll=$('main')?.scrollTop||0
 if(replace)stack.pop()
 stack.push({k,scroll:0});draw()
}
function back(){if(stack.length<2)return close();stack.pop();draw()}
function draw(keep=false){
 const entry=stack.at(-1), [page,id]=entry.k.split(':'),y=keep?($('main')?.scrollTop||0):entry.scroll
 const v=vis(),n=v.length,k=v.filter(x=>x.iso>=iso(7)).length,g=u.frequency,t=v.reduce((s,x)=>s+x.minutes,0)
 const weeks=Array.from({length:5},(_,i)=>v.filter(x=>x.iso>=iso(7-i*7)&&x.iso<=iso(13-i*7)))
 let streak=0;for(let i=k>=g?0:1;i<5&&weeks[i].length>=(i?2:g);i++)streak++
 let content='',bar='',foot='',style=''
 const screen=(label,body,cta='')=>{bar=head(label);content=body;foot=cta}
 const row=(x,i)=>line('visit:'+v.indexOf(x),x.name,x.date+' · '+x.minutes+' мин'+(state.post[x.iso+x.name]?' · Оценено':''),pic(image[x.name]||'barre'))
 const rec=()=>slots().filter(s=>s.date>=iso(7)&&data().bookingOpen(s)&&data().places(s.id)>0&&!data().bookings.has(s.id)&&!s.cancelled&&(s.date!==iso(7)||s.t>'12:00')&&s.fit&&data().account.canBook(s.id))
 const awardData=[['Первый шаг',1,n,'Первое занятие в студии'],['В ритме',4,Math.max(streak,n>=9?4:0),'Недели подряд с выполненной целью'],['Десятка',10,n,'Десять завершённых занятий'],['Новые грани',3,new Set(v.map(x=>x.name)).size,'Разные направления'],['10 часов',600,t,'Минуты в студии'],['Четверть сотни',25,n,'Завершённые занятия'],['Долгий путь',50,n,'Завершённые занятия'],['100 часов',6000,t,'Минуты в студии'],['Сотня',100,n,'Завершённые занятия']]
 const medal=(i,big=false)=>{
 const [name,max,num]=awardData[i],won=num>=max
 return '<div class="medal m'+i%3+(won?'':' muted')+(big?' big':'')+'"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor"><circle cx="80" cy="80" r="74"/><circle cx="80" cy="80" r="69" stroke-dasharray="1 3"/>'+Array.from({length:10+i*2},(_,j)=>'<ellipse cx="80" cy="53" rx="'+(9+i%3*3)+'" ry="33" transform="rotate('+j*360/(10+i*2)+' 80 80)"/>').join('')+'<circle cx="80" cy="80" r="27" fill="var(--em)"/></svg>'+(i===0?'<img src="../v5.1/original/brand/verdance-mark-gold.svg" alt="">':'<b>'+[1,4,10,3,10,25,50,100,100][i]+'</b>')+'</div>'
 }
 if(page==='week'){
 const plans=booked().filter(s=>s.date<=iso(13))
 screen('Цель недели',tag('7 — 13 декабря')+title(k>=g?'Цель достигнута':k+' из '+g+' за неделю')+'<div class="lineprog">'+Array.from({length:g},(_,i)=>'<i class="'+(i<k?'filled':'')+'"></i>').join('')+'</div>'+p('Засчитываем только посещения. В планах на эту неделю ещё '+plans.length+'.')+h('Выполнено')+(weeks[0].map(row).join('')||p('На этой неделе ещё нет посещений.'))+h('Ваши планы')+(plans.map(s=>session(s)).join('')||p('Нет предстоящих записей.'))+line('goal','Изменить цель',g+' в неделю'),call('schedule','Выбрать занятие'))
 }else if(page==='goal'){
 style='sheet24';screen('Мой ритм',title('Сколько раз в неделю?')+list(['1 раз','2 раза','3 раза','4 раза'],'target',g-1)+p('Изменится цель этой недели. Прошлые достижения сохранятся.'))
 }else if(page==='visits'){
 const ds=month===11?7:-23,vd=v.filter(x=>+x.iso.slice(5,7)===month+1),f=month===11?1:6
 screen('Посещения','<div class="switch24">'+[10,11].map(m=>opt('month:'+m,m===10?'Ноябрь':'Декабрь',m===month)).join('')+'</div>'+title(vd.length+' '+(vd.length===3?'посещения':'занятий'))+'<div class="cal24">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>'<small>'+x+'</small>').join('')+'<i></i>'.repeat(f)+Array.from({length:month===11?31:30},(_,i)=>B('day:'+(i+1),i+1,'d24 '+(vd.some(x=>+x.iso.slice(-2)===i+1)?'marked ':'')+(day===i+1?'selday':''),month===11&&i>=7?'disabled':'')).join('')+'</div>'+h(day+(month===11?' декабря':' ноября'))+(vd.filter(x=>+x.iso.slice(-2)===day).map(row).join('')||p('В этот день посещений нет.'))+line('history','Вся история',n+' занятий'))
 }else if(page==='history')screen('История',title('Мои занятия')+v.map(row).join(''))
 else if(page==='visit'){
 const x=v[id];after=+id
 screen('Посещение','<div class="land" style="background-image:url(../photos/'+image[x.name]+'.jpg)"></div>'+tag(x.date+' · '+x.minutes+' мин')+title(x.name)+p(state.post[x.iso+x.name]||'Оцените нагрузку для себя. Ответ останется в вашем дневнике.')+line('dialog:'+(x.name==='Стретчинг'?2:1),'Написать тренеру'),call('post','Как прошло занятие?'))
 }else if(page==='time'){
 const groups=period===4?weeks.slice(0,4).reverse():Array.from({length:7},(_,i)=>v.filter(x=>x.iso===iso(i+1)))
 const sum=arr=>arr.reduce((s,x)=>s+x.minutes,0),total=sum(groups.flat()),max=Math.max(1,...groups.map(sum))
 screen('Время в студии','<div class="switch24">'+opt('period:7','7 дней',period===7)+opt('period:4','4 недели',period===4)+'</div>'+title(Math.floor(total/60)+' ч '+total%60+' мин')+tag('До 7 декабря включительно')+'<div class="chart24">'+groups.map((arr,i)=>B('bar:'+i,'<b>'+sum(arr)+'</b><i style="height:'+Math.max(3,sum(arr)*137/max)+'px"></i><small>'+(period===4?['16 ноя','23 ноя','30 ноя','7 дек'][i]:i+1)+'</small>')).join('')+'</div>'+h('По направлениям')+[...new Set(groups.flat().map(x=>x.name))].map(x=>'<div class="pair24"><span>'+x+'</span><b>'+sum(groups.flat().filter(a=>a.name===x))+' мин</b></div>').join('')+(id!==undefined?h('За выбранный период')+(groups[+id].map(row).join('')||p('Нет посещений.')):'')+line('history','История за всё время',t+' минут'))
 }else if(page==='streak'){
 screen('Серия',tag('Ваш ритм')+title(streak+' нед. подряд')+p('Личный рекорд — '+Math.max(streak,n>=9?4:0)+' нед. Каждая выполненная недельная цель продлевает серию.')+'<div class="weeks24">'+weeks.map((a,i)=>'<div><b>'+date(iso(7-i*7))+'</b><span>'+a.length+' из '+(i?2:g)+'</span>'+(a.length>=(i?2:g)?icon('check'):'<small>'+(i===0&&u.protection===0?'Защита':'В процессе')+'</small>')+'</div>').join('')+line('week','Цель недели',k+' из '+g),call('pause',u.protection!=null?'Управлять паузой':'Защитить серию'))
 }else if(page==='collection'){
 screen('Достижения',title('Мои награды')+p('Открыто '+awardData.filter(a=>a[2]>=a[1]).length+' из '+awardData.length)+'<div class="shelf">'+awardData.map(([a,b,d],i)=>B('award:'+i,medal(i)+a+'<small>'+Math.min(d,b)+' / '+b+'</small>')).join('')+'</div>')
 }else if(page==='award'){
 const [a,b,d,l]=awardData[id],won=d>=b
 style='celebrate'+(won?' won':'')
 screen('Награда','<div class="showcase">'+tag(won?'Награда получена':'Ваша следующая цель')+medal(+id,true)+title(a)+p(l)+'<div class="track"><i style="width:'+Math.min(100,d/b*100)+'%"></i></div>'+p(Math.min(d,b)+' из '+b+(+id===2&&!won&&d===9?' · Ещё одно занятие':''))+'</div>',call(won?'shareaward:'+id:'schedule',won?'Поделиться наградой':'Выбрать занятие')+(won&&+id===2?B('post','Как прошло занятие?','plain'):'')+B('collection','Все награды','plain'))
 }else renderCare(page,id,screen,rec)
 function renderCare(page,id,screen,rec){
 const safe=state.mood===4||state.why.includes(3),tired=state.mood===3
 const current=booked().find(s=>s.id===chosen)||booked()[0]
 if(page==='water')waterView(screen)
 else if(page==='waterprefs')screen('Настройки воды',title('Моя цель')+p('Выберите удобный ориентир на день. Значение в демо — пример, а не медицинская рекомендация.')+'<div class="opts">'+[0,1200,1500,1800,2000,2200,2500].map(n=>opt('liters:'+n,n?liters(n)+' л':'Без цели',state.goal===n)).join('')+'</div>'+h('Быстрое добавление')+'<div class="opts">'+[150,200,250,300,350,500].map(n=>opt('portion:'+n,n+' мл',state.portion===n)).join('')+'</div>',call('back','Готово'))
 else if(page==='coachview'){
 const s=data().sessions.get(id),share=state.shares[id]
 screen('Глазами тренера',tag('Демо · '+s.who)+title(s.n)+p(date(s.date)+' · '+s.t+' · '+s.room)+h('Пожелания клиентки')+(share&&data().bookings.has(id)?'<div class="summary24">'+esc(share.summary)+'</div>'+p('Доступ до окончания этого занятия.'):p('Нет доступных комментариев.'))+p('В этом примере тренер видит только отмеченные вами пожелания для конкретной записи.'),call('back','Вернуться к доступу'))
 }else if(page==='mood'){
 screen('Самочувствие',tag('Сегодня · 7 декабря')+title('Как вы сегодня?')+faces()+(state.mood>=3?h('Что чувствуете?')+list(['Мало сна','Усталость в мышцах','Напряжение','Боль или дискомфорт','Мало энергии'],'why',state.why):'')+p('Ответ только для вас. Измените его в любой момент. В демо используйте вымышленные данные.')+line('limits','Особенности тренировок',state.limits.length?'Отмечено зон — '+state.limits.length:'Указать ограничения')+line('post','После занятия','Оценить нагрузку')+line('journal','Мой дневник')+(state.mood!=null?B('clearfeel','Удалить отметку','plain'):''),call('advice',state.mood===null?'Пропустить':'Посмотреть рекомендации'))
 }else if(page==='journal'){
 screen('Дневник',title('7 декабря')+p(state.mood===null?'Самочувствие не отмечено':labels[state.mood])+Object.entries(state.post).map(([k,v])=>line('history',esc(k.slice(10)),esc(v))).join('')+'<label>Для себя<textarea id="journal" maxlength="400" placeholder="Что хочется запомнить?">'+esc(state.notes[7]||'')+'</textarea></label>'+p('Эта запись не попадёт в чат.'),call('note','Сохранить'))
 }else if(page==='advice'){
 const restricted=state.limits.length
 screen('Рекомендации',tag('На сегодня')+title(safe?'Сначала самочувствие':restricted?'Уточните нагрузку':tired?'Время передохнуть':'В вашем ритме')+p(safe?'При боли или плохом самочувствии отложите нагрузку. При новой или сильной боли обратитесь за медицинской оценкой.':restricted?'Вы отметили ограничения. Уточните у тренера варианты адаптации до занятия. Мы не можем оценить безопасность упражнения.':tired?'Вы отметили усталость. Можно отдохнуть и вернуться к планам позже.':'Ваша цель — '+g+' в неделю. '+(k>=g?'Цель уже достигнута.':'Сейчас выполнено '+k+' из '+g+'.'))+
 '<details><summary>Почему именно так?</summary>'+p('Учитываем отметку за сегодня, ограничения, цель и подтверждённые посещения. Медицинскую оценку не проводим. Ближайшие варианты зависят от расписания и мест.')+'</details>'+
 (safe||tired?line('pause','Защита серии','Спланировать отдых'):'')+
 (current?h('Ваша запись')+session(current)+(restricted?line('consent:'+current.id,'Поделиться с тренером','Только для этой тренировки'):line('talkslot:'+current.id,'Уточнить у тренера',current.who)):'')+
 (!safe&&!restricted&&!tired&&rec().length?h('Свободные места')+rec().slice(0,3).map(s=>session(s)).join(''):'')+line('mood','Изменить самочувствие')+line('limits','Мои ограничения'),current?call('talkslot:'+current.id,'Написать · '+current.who):call('inbox','Написать тренеру'))
 }else if(page==='limits'){
 screen('Особенности тренировок',title('Мои ограничения')+p('Отметьте область и движения, которые вы хотите исключить. Информация видна только вам, пока вы сами не выберете, что передать.')+state.limits.map((x,i)=>line('edit:'+i,esc(x.zone),esc(x.text))).join('')+B('map',icon('plus')+' Добавить область','add24')+p('Демо · используйте только вымышленные данные.')+(current&&state.limits.length?line('consent:'+current.id,'Сообщить тренеру',current.who+' · '+current.n+' · '+current.t):'')+Object.values(state.shares).map(x=>line('consent:'+x.id,'Настроить доступ',x.who+' · '+date(x.date))).join(''),call('advice','Рекомендации'))
 }else if(page==='map'){
 screen('Карта тела',title('Что учесть?')+'<div class="switch24">'+opt('side:0','Спереди',state.facing===0)+opt('side:1','Сзади',state.facing===1)+'</div>'+anatomy()+p('Выберите область на схеме или из списка.')+'<div class="opts">'+zones.map((x,i)=>opt('zone:'+i,x,draft.zone===x)).join('')+'</div>',B('edit',draft.zone?'Продолжить · '+draft.zone:'Выберите область','prime',draft.zone?'':'disabled'))
 }else if(page==='edit'){
 screen('Особенности тренировок',title(esc(draft.zone))+h('Что исключить?')+list(moves,'move',draft.moves)+h('На какой срок?')+list(terms,'term',draft.term)+'<label>Пожелание тренеру · по желанию<textarea maxlength="180" id="comment" placeholder="Например, без глубоких выпадов">'+esc(draft.note||'')+'</textarea></label>'+p('Отметка не отправляется автоматически. Чтобы изменить доступ, откройте нужную тренировку.')+(draft.index!=null?B('remove','Удалить ограничение','plain'):''),call('savezone','Сохранить для себя'))
 }else if(page==='consent'){
 let s=data().sessions.get(id),shared=state.shares[id],available=state.limits.filter(x=>x.term===2||s.date<=(x.term===0?iso(7):iso(13)))
 screen('Доступ тренера',title(shared?'Доступ открыт':'Что передать?')+session(s)+p('Получатель — '+s.who+'. Только для этой записи, до конца занятия или отмены. Тренер не увидит дневник, самочувствие и данные цикла.')+(shared?'<div class="summary24">'+esc(shared.summary)+'</div>'+p('Отзыв закроет доступ в демо. Уже прочитанное нельзя отменить.'):available.length?available.map((x,i)=>'<label class="permission"><input type="checkbox" value="'+i+'"><span>'+esc(x.zone)+'<small>'+esc(x.text)+'</small></span></label>').join(''):p('Нет действующих ограничений для этой даты.'))+line('coachview:'+id,'Что увидит тренер?')+line('talkslot:'+id,'Написать тренеру'),shared?call('revoke:'+id,'Отозвать доступ'):available.length?call('permit:'+id,'Разрешить для этого занятия'):call('limits','Указать ограничения'))
 }else if(page==='post'){
 const x=v[after]||v[0]
 if(!x)return screen('После занятия',title('Пока нет посещений')+p('После первой тренировки здесь можно будет оценить нагрузку.'),call('schedule','Расписание'))
 screen('После занятия',tag(x.name+' · '+x.date)+title('Как всё прошло?')+h('Нагрузка')+list(loads,'load',draft.load)+h('Самочувствие')+list(effects,'effect',draft.effect)+p(draft.effect===3?'При боли прекратите нагрузку и обратитесь за медицинской оценкой.':'Ответ сохранится только в дневнике. Вы сами решаете, что написать тренеру.')+line('dialog:'+(x.name==='Стретчинг'?2:1),'Написать тренеру'),call('feedback','Сохранить в дневнике'))
 }else if(page==='inbox'){
 screen('VÉRDANCE',title('Сообщения')+p('Студия и ваши тренеры')+people.map(([name,role],i)=>{
 const last=state.messages[i]?.at(-1)
 return B(i?'dialog:'+i:'studio',avatar(i)+'<span><b>'+name+'</b><small>'+role+'</small><em>'+esc(last?.text||greetings[i])+'</em></span><aside>'+(last?.time||['09:28','09:12','Вчера','Сб','Пт'][i])+((state.seen[i]===false||(!state.seen[i]&&i===1))?'<i></i>':'')+'</aside>','conversation')
 }).join('')+p('Демочат · ответы имитируются. Данные не отправляются в студию.'))
 }else if(page==='dialog'){
 const i=+id,person=people[i];state.seen[i]=true
 style='thread24';bar='<header>'+B('back',icon('back'),'circ','aria-label="Назад"')+B('trainer:'+i,avatar(i)+'<span>'+person[0]+'<small>'+person[1]+'</small></span>','tname')+B('inbox',icon('chat'),'circ','aria-label="Все диалоги"')+'</header>'
 active=id
 const s=selected(i),share=s&&state.shares[s.id]
 const arr=state.messages[i]??=[{text:greetings[i],time:'09:12'}]
 content=tag('Сегодня · демочат')+(s?session(s):'')+(share?line('consent:'+s.id,'Открыт доступ к пожеланиям','Посмотреть или отозвать'):'')+arr.map((x,j)=>'<div class="bubble24 '+(x.mine?'out24':'')+'">'+(x.quote?'<blockquote>'+esc(x.quote)+'</blockquote>':'')+(x.img?B('zoom:'+j,'<img src="'+x.img+'" alt="Вложение">'):'')+esc(x.text)+'<time>'+x.time+(x.mine?' ✓✓':'')+'</time>'+B('quote:'+j,'Ответить','reply24')+(x.rec?session(data().sessions.get(x.rec)):'')+'</div>').join('')+(state.pending===i?'<small>Печатает…</small>':'')
 foot=(replyTo?B('unquote',esc(replyTo.slice(0,42))+' ×','replytag'):'')+'<div class="chips24">'+(s&&data().bookings.has(s.id)?B('consent:'+s.id,'Доступ тренера'):'')+B('quick:0','Уточнить нагрузку')+B('quick:1','Выбрать занятие')+B('studio','Администратор')+'</div><div class="compose24">'+B('attach',icon('plus'),'circ','aria-label="Фото"')+'<input id="file24" type="file" accept="image/jpeg,image/png,image/webp" hidden><textarea rows="1" id="message24" maxlength="1500" placeholder="Сообщение" aria-label="Сообщение">'+esc(state.drafts[i]||'')+'</textarea>'+B('send',icon('up'),'circ','aria-label="Отправить"')+'</div>'
 }else if(page==='trainer'){
 screen('Тренер','<div class="land" style="background-image:url(../photos/'+people[id][2]+'.jpg)"></div>'+title(people[id][0])+tag(people[id][1])+p('Отвечает в рабочее время · 09:00–19:00 мск. Для срочных вопросов по записи обратитесь в студию.')+h('Ближайшие занятия')+slots().filter(s=>s.who===people[id][0]&&s.date>=iso(7)).slice(0,3).map(s=>session(s)).join(''),call('dialog:'+id,'Написать'))
 }else if(page==='zoom')screen('Фото','<img style="width:100%" src="'+state.messages[active][id].img+'">')
 }
 D.className='care24 '+style;D.innerHTML=bar+'<main>'+content+'</main>'+(foot?'<footer>'+foot+'</footer>':'')
 const m=$('main');m.scrollTop=page==='dialog'?m.scrollHeight:y
 if(page==='dialog')$('#file24').onchange=e=>{const f=e.target.files[0];if(f&&['image/jpeg','image/webp','image/png'].includes(f.type)&&f.size<=10485760)send('',URL.createObjectURL(f));else hint('Выберите JPG, PNG или WebP до 10 МБ')}
}
const moves=['Прыжки','Глубокие приседания','Упор на руки','Скручивания','Подъём тяжестей','Бег']
const terms=['На сегодня','До 13 декабря','До удаления'],loads=['Легко','Комфортно','Тяжело','Слишком тяжело'],effects=['Больше энергии','Приятная усталость','Сильная усталость','Дискомфорт']
const zones=['Шея','Плечи','Спина','Локти','Поясница','Запястья','Таз','Правое колено','Левое колено','Голеностоп']
const people=[['Студия','Администратор','reception'],['Анна','Пилатес','mat'],['Ксения','Стретчинг','hall-hammocks'],['Вера','Гамаки','aerial'],['Мила','Кикбоксинг','boxing']]
const greetings=['Приходите за 15 минут до занятия.','Анна, добрый день! Увидимся сегодня на пилатесе. Есть пожелания по нагрузке?','Как вы себя чувствуете после занятия?','Если вы впервые в гамаках, приходите чуть раньше. Покажу, как всё устроено.','На первое занятие возьмите удобную форму.']
const avatar=i=>'<span class="ava ava'+i+'">'+(i?people[i][0][0]:'<img src="../v5.1/original/brand/verdance-mark-white.svg" alt="">')+'</span>'
function selected(i){let s=data().sessions.get(chosen);return s?.who===people[i][0]?s:booked().find(x=>x.who===people[i][0])}
function anatomy(){
const back=state.facing,points=[[150,52],[119,75],[150,97],[104,124],[150,144],[92,174],[135,180],[back?174:126,258],[back?126:174,258],[173,334]]
const half='M150 12C135 11 130 25 139 42L141 52Q138 59 119 63C107 66 108 90 104 117Q97 136 92 166L85 179L86 194Q89 202 94 189L100 177L99 168Q110 149 113 128L123 94Q135 128 123 149Q108 180 119 222L120 250Q112 279 123 312L123 334L116 350Q113 356 132 353L134 336Q129 318 137 291L136 258L146 213L150 188'
return '<div class="bodymap"><svg viewBox="0 0 300 368" aria-label="Схема тела"><defs><linearGradient id="tint"><stop stop-color="#ddd4c6"/><stop offset="1" stop-color="#faf5ec"/></linearGradient></defs>'+['','translate(300 0) scale(-1 1)'].map(tr=>'<g transform="'+tr+'"><path d="'+half+'" fill="url(#tint)" stroke="#a79782" stroke-width=".8"/><path d="'+(back?'M119 77Q147 83 145 106 M122 169Q144 150 149 180 M149 56V144':'M117 68L145 76 M125 148Q137 152 142 164 M141 43Q150 51 150 48')+'" fill="none" stroke="#ad9d8b" stroke-width=".8"/></g>').join('')+'</svg>'+points.map(([x,y],i)=>{
 const right=i===7||i===8?((i===7)===!!back):i%2===0
 if(!back&&[2,4].includes(i))return '';return B('zone:'+i,'<b>'+zones[i]+'</b><i></i>','hot '+(right?'east ':'west ')+(draft.zone===zones[i]?'chosen':''),'style="top:'+((y-1)/368*100)+'%;--x:'+x/3+'%"')
}).join('')+'</div>'
}
function hint(text){let n=document.createElement('div');n.className='toast24';n.setAttribute('role','status');n.textContent=text;D.append(n);setTimeout(()=>n.remove(),2400)}
function send(text,img){
 const i=+active,thread=state.messages[i];if(!text.trim()&&!img)return
 const q=replyTo;replyTo='';state.drafts[i]='';thread.push({mine:true,text:text.trim(),time:clock(),img,quote:q})
 state.pending=i;draw()
 setTimeout(()=>{
 if(state.messages[i]!==thread)return
 const rec=slots().find(x=>x.who===people[i][0]&&data().bookingOpen(x)&&data().places(x.id)>0&&!data().bookings.has(x.id)&&x.date>iso(7))
 const suggest=!/боль|болит|болят|травм/i.test(text)&&/выбр|подоб|подб|пореком|распис|когда/i.test(text)
 const message=img?'Фото получено. Что хотите уточнить?':suggest&&rec?'Вот ближайший вариант со свободным местом. Перед записью уточним нагрузку.':/боль|болит|болят|травм/i.test(text)?'При боли отложите тренировку и обратитесь к специалисту. После консультации обсудим ограничения.':'Спасибо, что написали! Давайте обсудим пожелания до начала занятия. Если нужна адаптация, расскажите, каких движений хотите избегать.'
 thread.push({text:message,time:clock(),rec:suggest&&rec?rec.id:null});if(state.pending===i)state.pending=null
 state.seen[i]=false;if(!D.open||stack.at(-1)?.k!=='dialog:'+i)c.event24('Тренер ответил','Открыть диалог','club','care','dialog:'+i)
 if(!D.open)return
 if(stack.at(-1).k==='dialog:'+i){const typing=document.activeElement===$('#message24');draw();if(typing)$('#message24').focus({preventScroll:true})}
 else if(stack.at(-1).k==='inbox')draw(true)
 },1150)
}
function convo(id){chosen=id;const s=data().sessions.get(id),i=people.findIndex(x=>x[0]===s?.who);if(i<1)return act('studio');go('dialog:'+i)}
function act(key){
 const [a,v]=key.split(':'),i=+v
 if(a==='waterNext'){state.waterPast=[...(state.waterPast??(u.visits?.length?[1250,1700,1450,1900,1550,1750]:[0,0,0,0,0,0])),sumWater()].slice(-6);state.drinks=[];state.waterDay=(state.waterDay||0)+1;inline();return draw()}
 if(a==='wateralert'){close();return c.waterNotices()}
 if(['pour','erase','liters','portion'].includes(a)){
 if(a==='pour'){const prev=sumWater(),n=i||Number($('#ownWater').value);if(!Number.isInteger(n)||n<1||n>2000)return hint('Введите от 1 до 2 000 мл');state.drinks.push([clock(),n]);if(prev<state.goal&&sumWater()>=state.goal&&u.inbox?.care)c.event24('Цель дня достигнута','Открыть дневник','rhythm','care','water')}
 if(a==='erase')state.drinks.splice(i,1)
 if(a==='liters')state.goal=i
 if(a==='portion')state.portion=i
 inline();if(D.open)draw(true);return}
 if(a==='water'&&D.open&&stack.at(-1)?.k==='water')return go('waterprefs')
 if(a==='back')return back()
 if(a==='close')return close()
 if(a==='studio'){close();window.studioChat(origin);return}
 if(a==='slot'||a==='schedule'||a==='pause'){
 close()
 if(a==='pause'){c.show('progress',false);ph.querySelector('[data-a=rr-pause]').click();return}
 if(v){data().date=data().sessions.get(v).date;data().filters={}}
 c.show('schedule')
 if(v){ph.querySelector('.days [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});ph.querySelector('[data-i="'+v+'"][data-a=slot]')?.click()}
 return}
 if(a==='feel'){state.mood=i;state.why=[];inline();if(stack.at(-1)?.k==='mood')draw(true);else go(i>=3?'mood':'advice');return}
 if(a==='clearfeel'){state.mood=null;state.why=[];inline();return draw()}
 if(a==='why'||a==='move'){const arr=a==='why'?state.why:draft.moves;arr.includes(i)?arr.splice(arr.indexOf(i),1):arr.push(i);return draw(true)}
 if(a==='target'){u.frequency=i+1;if(c.page==='progress'){D.close();c.show('progress',false);ph.append(D);D.showModal()}back();return}
 if(a==='month'){month=i;day=i===10?29:7;return draw()}
 if(a==='day'){day=i;return draw(true)}
 if(a==='period'){period=i;return go('time',true)}
 if(a==='bar'){go('time:'+v,true);$('main').scrollTop=$('main').scrollHeight;return}
 if(a==='map')draft={moves:[],term:0,note:''}
 if(a==='side'){state.facing=i;return draw(true)}
 if(a==='zone'){if([2,4].includes(i))state.facing=1;draft.zone=zones[i];return draw(true)}
 if(a==='term'||a==='effect'||a==='load'){draft[a]=i;return draw(true)}
 if(a==='edit'&&v!==undefined)draft={...state.limits[i],moves:[...state.limits[i].moves],index:i}
 if(a==='remove'||a==='savezone'){
 const text=[...draft.moves.map(m=>moves[m]),draft.note?.trim()].filter(Boolean).join(' · ')
 if(!text&&a==='savezone')return hint('Выберите движение или добавьте пожелание')
 if(a==='remove')state.limits.splice(draft.index,1)
 else state.limits[draft.index??state.limits.length]={...draft,text}
 state.shares={};while(['map','edit'].includes(stack.at(-1)?.k.split(':')[0]))stack.pop()
 if(stack.at(-1)?.k==='limits')draw();else go('limits')
 hint(a==='remove'?'Ограничение удалено':'Сохранено только для вас');return}
 if(a==='post'){draft={};if(stack.at(-1)?.k.split(':')[0]!=='visit')after=0}
 if(a==='feedback'){
 if(draft.effect==null||draft.load==null)return hint('Выберите два ответа')
 const x=vis()[after]||vis()[0];state.post[x.iso+x.name]=loads[draft.load]+' · '+effects[draft.effect]
 if(draft.effect===3){state.mood=4;inline()}
 return go('journal',true)}
 if(a==='note'){state.notes[7]=$('#journal').value;return hint('Запись сохранена для вас')}
 if(a==='pre'){chosen=v;return go('limits')}
 if(a==='talkslot')return convo(v)
 if(a==='revoke'){c.revoke24(v);draw();hint('Доступ закрыт');return}
 if(a==='permit'){
 const checked=[...D.querySelectorAll('.permission input:checked')];if(!checked.length)return hint('Отметьте, чем хотите поделиться')
 const s=data().sessions.get(v);if(!data().bookings.has(v))return hint('Запись больше не активна')
 c.log24('Доступ предоставлен · '+s.who);state.shares[v]={...s,summary:checked.map(x=>x.parentNode.innerText).join(' · ')}
 convo(v);return}
 if(a==='attach')return $('#file24').click()
 if(a==='quote'||a==='unquote'){replyTo=a==='quote'?state.messages[active][i].text:'';draw();$('#message24').focus();return}
 if(a==='send')return send($('#message24').value)
 if(a==='quick'&&i&&(state.mood===4||state.why.includes(3)))return hint('При боли отложите нагрузку и обсудите её со специалистом.')
 if(a==='quick')return send(i?'Поможете подобрать занятие?':'Можно уточнить нагрузку перед занятием?')
 if(a==='dialog'||a==='inbox'){replyTo='';chosen=''}
 if(a==='shareaward'){
 const text='Моя награда в VÉRDANCE — '+$('.showcase h2').textContent
 if(navigator.share)navigator.share({text}).catch(()=>{})
 else navigator.clipboard.writeText(text).then(()=>hint('Текст награды скопирован')).catch(()=>hint(text));return}
 go(key)
}
D.oninput=e=>{if(e.target.id==='comment')draft.note=e.target.value;if(e.target.id==='message24')state.drafts[active]=e.target.value}
D.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();back()}if(e.key==='Enter'&&e.target.id==='message24'&&!e.shiftKey&&!e.isComposing){e.preventDefault();act('send')}}
D.oncancel=e=>{e.preventDefault();back()}
D.onclick=e=>{if(e.target===D)close()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,.visit22');if(!b)return
 let k=b.dataset.care
 if(b.dataset.a==='rr-info')k=['award:0','award:1','award:2','week','streak','time'][b.dataset.index]
 if(b.closest('.rr')&&b.dataset.route==='visits')k=b.closest('.numbers')?'visits':'history'
 if(b.matches('.visit22'))k='visit:'+[...ph.querySelectorAll('.visit22')].indexOf(b)
 if(b.dataset.route==='mood')k='mood'
 if(b.dataset.route==='recommend')k='advice'
 if(b.dataset.a==='rr-demo'&&!vis().some(x=>x.sample)&&vis().length===9)setTimeout(()=>{if(c.page==='progress'&&!D.open&&vis().some(x=>x.sample))go('award:2')},80)
 if(b.dataset.a==='refund-final')c.revoke24(c.session)
 if(!k)return
 e.preventDefault();e.stopImmediatePropagation();act(k)
},true)
window.openMessages=t=>{origin=t;chosen='';go('inbox')}
document.addEventListener('vc-reset',()=>{if(D.open)close();for(const arr of Object.values(state.messages))for(const m of arr)if(m.img)URL.revokeObjectURL(m.img);chosen='';after=0;init()})
window.visualViewport?.addEventListener('resize',()=>{D.style.setProperty('--vheight',visualViewport.height+'px');if(D.open&&$('#message24'))$('main').scrollTop=$('main').scrollHeight})
inline()
c.openCare=k=>act(k)
c.shares24=()=>Object.entries(state.shares)
c.revoke24=id=>{if(state.shares[id]){c.log24('Доступ отозван · '+state.shares[id].who);delete state.shares[id]}}
c.waterDiary=()=>go('water')
const initial=query.get('view')
if(['water','mood','limits','map','inbox','collection','week','time','advice','post','visits','streak','award:2','dialog:1'].includes(initial))act(initial)
})()
