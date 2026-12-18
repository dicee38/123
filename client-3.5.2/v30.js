(()=>{
const c=clubContext,ph=c.phone,$=s=>document.querySelector(s),esc=c.esc,query=new URLSearchParams(location.search),key='client352.verdance35demo'+(query.has('moment')?'_'+query.get('moment'):'')
const names=['Менструальная','Фолликулярная','Овуляторная','Лютеиновая'],colors=['#891f3b','#92ae86','#105845','#cd9387'],days=[3,10,14,24],topics=['Время для себя','В своём темпе','Энергия движения','Мягкий ритм']
const today='2026-12-07',dt=d=>typeof d==='number'?new Date(d):new Date(d+'T12:00Z'),iso=(d,n=0)=>new Date(+dt(d)+n*86400000).toISOString().slice(0,10),diff=(a,b)=>Math.round((dt(a)-dt(b))/86400000),date=d=>dt(d).toLocaleDateString('ru',{day:'numeric',month:'long',timeZone:'UTC'}),range=n=>Array.from({length:n},(_,i)=>i),avg=a=>Math.round(a.reduce((s,n)=>s+n,0)/a.length)
function seed(i){let start=iso(today,1-days[i]);return {style:{1:"Гамаки",2:"Барре",3:"Пилатес"},periods:[0,28,55,84,112].map((n,j)=>({start:iso(start,-n),end:i===0&&!j?'':iso(start,4-n)})),log:{[today]:{energy:[2,4,5,3][i],mood:['Усталость','Радость','Спокойствие','Спокойствие'][i]}},plan:{},mode:0,show:true,remind:true,i}}
let S;try{S=JSON.parse(sessionStorage.getItem(key))}catch{}
if(!S){S=example32(1);delete S.log[today];S.show=false}
const privacyKey351='client352.vd351.cycleOff'
function locked351(){try{return sessionStorage.getItem(privacyKey351)==='1'}catch{return true}}
function hide351(data){
 data.mode=8;data.show=false;data.remind=false;data.periods=[]
 delete data.style;delete data.i
}
function consent351(enabled){
 S.asked34=true
 if(enabled){
  sessionStorage.removeItem(privacyKey351)
  if(S.mode===8)S.mode=S.periods.length?0:2
 }else{
  sessionStorage.setItem(privacyKey351,'1')
  for(const name of Object.keys(sessionStorage).filter(k=>k.startsWith('client352.verdance35demo'))){
   try{const obj=JSON.parse(sessionStorage[name]);hide351(obj);sessionStorage[name]=JSON.stringify(obj)}catch{sessionStorage.removeItem(name)}
  }
  hide351(S);periodDraft=null;undoPeriod=null;changes=[];setup={};ui.close();ui.innerHTML=''
 }
 save()
}
let selected=today,month=today.slice(0,7),tab=0,offset=0
const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(S))}catch{}}
const info=d=>{
 if(S.mode||!S.periods.length)return null
 let a=S.periods,cycles=a.slice(1).map((x,i)=>diff(a[i].start,x.start)),length=cycles.length?avg(cycles):28
 let recent=a.find(x=>x.start<=d);if(!recent||diff(d,today)>65)return null
 let n=diff(d,recent.start),recorded=!!recent.end&&d<=recent.end||!recent.end&&d<=today,over=n>=length&&d<=today
 const completed=a.filter(x=>x.end),bleed=completed.length?avg(completed.map(x=>1+diff(x.end,x.start))):5
 let day=(over?n:n%length)+1,mid=length-14,idx=recorded?0:day<=bleed&&(!recent.end||n>=length)?0:day<mid-1?1:day<=mid+1?2:3
 let uncertain=cycles.length<2||length<21||length>40||cycles.length&&Math.max(...cycles)-Math.min(...cycles)>8||over
 return {day,length,bleed,mid,uncertain,idx:uncertain&&!recorded?-1:idx,recorded,start:iso(d,1-day),next:iso(recent.start,length),cycles}
}
const B=(k,t,cl='',attrs='')=>'<button type="button" class="'+cl+'" data-v="'+k+'" '+attrs+'>'+t+'</button>',row=(k,t,h='')=>B(k,'<span>'+t+'<small>'+h+'</small></span><i>›</i>','vr'),btn=(k,t)=>B(k,t,'vb'),sub=t=>'<div class="vs">'+t+'</div>',title=t=>'<h3>'+t+'</h3>',dot=i=>'<em style="background:'+colors[i]+'"></em>'
const modes=['Отслеживаю цикл','Нерегулярный цикл','Не знаю дату','Гормональная контрацепция','Беременность','После родов','Нет менструаций','Перименопауза','Отслеживание выключено']
const flower=(color)=>'<svg viewBox="-54 -54 108 108" width="100%" aria-hidden="true">'+range(9).map(i=>'<ellipse rx="15" ry="25" cy="-23" transform="rotate('+40*i+')" fill="none" stroke="'+color+'" stroke-width="1.1"/>').join('')+'</svg>'
function choices(){return names.map((x,i)=>B('phase:'+i,dot(i)+x+'<small>'+days[i]+' день</small>','choice '+(S.i===i&&!S.mode?'chosen':''))).join('')}
const side=document.createElement('aside');side.className='vdemo v3';document.body.append(side)
const ui=document.createElement('dialog');ui.className='v3 vsheet';document.body.append(ui)
function sheet(name,body){
 if(['Моя неделя','Мой день','Сколько вы спали?','Мои наблюдения','Перед первой записью','Вы записаны','Пожелание сохранено','Что для вас важно?','План на неделю','Подходит такой ритм?','Давайте начнём'].includes(name)){
 const copy={'Вы записаны':Buddy.live()?'Я вырос! Выбери, кем мне стать.':'Место за вами. До встречи в студии!','Мои наблюдения':'Посмотрим, что повторяется?','Моя неделя':'Отдых тоже часть пути.','Сколько вы спали?':'Можно указать примерное время.','План на неделю':'Выберите дни, а я помогу собрать план.','Перед первой записью':'Вы сами решаете, чем делиться.','Мой день':Buddy.current().line}
 body=Buddy.line(copy[name]||Buddy.current().line,'mini35')+body
 }
 ui.innerHTML='<header>'+title(name)+B('close','×','vx','aria-label="Закрыть"')+'</header>'+body;if(!ui.open)ui.showModal();ui.scrollTop=0}
ui.onclick=e=>{if(e.target===ui&&e.clientY<ui.getBoundingClientRect().top)ui.close()}
function phasePick(){sheet('Фаза для примера',sub('Демо · 7 декабря')+choices()+'<p>При смене примера история, план и отметки дневника 3.5 заменятся учебными данными. Записи в студии сохранятся.</p>')}
const all=()=>[...c.st.data.sessions.values()],mine=s=>c.st.mine.has(s.id),available=s=>s&&!mine(s)&&!s.cancelled&&c.st.data.places(s.id)>0&&c.st.data.bookingOpen(s)&&!(s.date===today&&s.t<'09:41')
const level=s=>({'Пилатес':2,'Стретчинг':1,'Гамаки':3,'Кикбоксинг':4,'Барре':3})[s.n]||2
const phases31=[
['С началом месячных начинается новый цикл. В первые дни могут беспокоить спазмы или усталость.','Если тянет живот, можно отдохнуть. Если хочется движения, начните с мягкой разминки.','Сегодня — по силам'],
['После месячных в яичнике созревает фолликул. Уровень эстрогена обычно растёт, а ощущения у всех разные.','Если вы хорошо себя чувствуете, попробуйте привычную нагрузку. Начните спокойно и оцените силы на разминке.','В привычном ритме'],
['Примерно в эти дни возможен выход яйцеклетки из фолликула. Календарь не может определить точную дату.','Выберите занятие по самочувствию. Даже при высокой энергии не обязательно увеличивать нагрузку.','Движение в радость'],
['После овуляции меняется уровень прогестерона. Перед месячными иногда меняются сон, настроение и запас сил.','Оставьте время на восстановление. Если привычный темп комфортен, сохраняйте его.','Время для баланса']]
const tone=['','Мягкая','Умеренная','Активная','Интенсивная']
const fmt31=d=>dt(d).toLocaleDateString('ru',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).replaceAll('.','')
const rows31=d=>bridge30().records.filter(x=>x.day===7+diff(d,today))
const booked31=d=>c.st.data.onDay(d).filter(x=>!x.cancelled)
const target31=()=>S.count||Math.min(4,Math.max(1,+c.user.frequency||2))
function check31(d){
 const log=S.log[d]||{},strength=+log.energy,poor=log.mood==='Плохо',severe=Object.values(log.symptoms||{}).some(v=>v>=3)
 const short=d===today&&bridge30().sleep<360
 const tired=log.mood==='Усталость'||log.mood==='Устала'||strength&&strength<3||Object.values(log.symptoms||{}).some(v=>v>1)||short
 const done=rows31(d).filter(r=>r.past&&r.kind==='studio').length
 return {stop:poor||severe,low:!!tired,done,strength,short}
}
function coach31(d,include=true){
 let {stop,low,done,strength,short}=check31(d),i=info(d)?.idx??-1,s=booked31(d)[0]
 if(stop)return 'Сделайте паузу. При сильных или необычных симптомах обратитесь за медицинской помощью.'+(s?' Запись сохранена.':'')
 if(low)return (short?'Вы спали меньше шести часов. ':'По вашей отметке лучше снизить темп. ')+(done?'Тренировка уже была, можно отдохнуть.':s?'Обсудите облегчённый вариант с тренером или отдохните.':'Можно отдохнуть или выбрать мягкую растяжку.')
 if(done)return 'Вы уже занимались сегодня. '+(s?'Вечером есть ещё одна запись. Оцените силы до занятия, при усталости выберите отдых.':'Можно отдохнуть и выбрать занятие на другой день.')
 if(!strength)return 'Как вы себя чувствуете? Отметьте запас сил, чтобы уточнить подбор.'
 if(strength===3)return 'Начните с разминки. Если хочется двигаться спокойнее, выберите комфортный темп.'
 return include&&i>=0?phases31[i][1]:'Энергия '+strength+' из 5. Сохраните привычный темп, если вам комфортно.'
}
function feasible(s){
 if(!s||!available(s)||S.skip?.includes(s.id)||s.date===today&&s.t<='09:41')return false
 let h=check31(s.date)
 if(h.stop||h.done||h.low&&level(s)>1||S.soft&&level(s)>2)return false
 return !rows31(s.date).some(x=>x.kind!=='studio'&&x.time&&Math.abs(mins(x.time)-mins(s.t))<65)
}
function mins(t){return Number(t.slice(0,2))*60+Number(t.slice(3))}
function score31(s){
 let f=S.favorite===s.n?6:0,t=S.evening&&s.t>='17'?4:0,i=info(s.date)?.idx,preference=S.style?.[i],effort=check31(s.date).strength
 return (S.log[today]?.feedback==='Тяжело'&&level(s)===1?6:0)+f+t+(s.who===S.teacher?5:0)+(preference===s.n&&effort!==3?8:0)+(level(s)===(effort>=4?3:2)?4:0)+(S.aim==='Гибкость'&&s.n==='Стретчинг'?4:S.aim==='Сила'&&['Барре','Пилатес'].includes(s.n)?4:0)
}
function week31(o){
 let ds=c.st.data.dates.slice(o,o+7),list=ds.map(d=>{
 let sessions=booked31(d),reason=S.plan[d],saved=c.st.data.sessions.get(reason),done=check31(d).done
 return {d,sessions,done,rest:reason==='rest',invalid:saved&&!sessions.length&&!feasible(saved),pick:!sessions.length&&feasible(saved)?saved:null,manual:!!saved}
 })
 let left=target31()-list.reduce((v,r)=>v+r.sessions.length+r.done+Number(!!r.pick),0)
 let used=c.st.data.dates.slice(0,14).filter(d=>booked31(d).length||S.plan[d]&&S.plan[d]!=='rest'||check31(d).done)
 for(let j=0;j<left;j++){
 let free=list.filter(x=>!x.rest&&!x.done&&!x.sessions.length&&!x.manual&&!x.pick)
 let choices=all().filter(s=>free.some(r=>r.d===s.date)&&feasible(s))
 const rate=s=>score31(s)+(s.date===today&&check31(today).low?8:0)+(list.some(x=>x.pick?.n===s.n||x.sessions.some(y=>y.n===s.n))?0:3)+(s.date===today&&check31(today).strength>=3?5:0)+Math.min(3,...used.map(d=>Math.abs(diff(d,s.date))))*4
 let best=choices.sort((a,b)=>rate(b)-rate(a))[0]
 if(!best)break
 list.find(x=>x.d===best.date).pick=best;used.push(best.date)
 }
 return list
}
function why31(s){
 let why=[]
 if(S.show&&S.style?.[info(s.date)?.idx]===s.n&&check31(s.date).strength!==3)why.push('ваш выбор для этой фазы')
 if(S.favorite===s.n)why.push('любимое направление')
 if(S.teacher===s.who)why.push('ваш тренер')
 if(S.evening&&s.t>='17')why.push('удобный вечер')
 if(S.aim==='Гибкость'&&s.n==='Стретчинг'||S.aim==='Сила'&&['Барре','Пилатес'].includes(s.n))why.push('под цель «'+S.aim+'»')
 return why.join(' · ')||tone[level(s)]+' нагрузка · '+s.dur+' мин'
}
function session31(s,label=''){
 const yes=mine(s)
 return B('slot:'+s.id,'<img alt="" src="photos/'+s.img+'.jpg"><span><small>'+fmt31(s.date)+' · '+s.t+'</small><strong>'+s.n+'</strong><small>'+s.who+' · '+s.dur+' мин</small></span><b>'+(label||(yes?'Записаны':'Записаться'))+' ›</b>','item31 '+(yes?'taken':''))
}
function upcoming31(){
 let w=week31(0),next=week31(7),r=w.concat(next).find(x=>x.pick)
 return r?'<div class="more31">'+sub(w.includes(r)?'Свободное место на этой неделе':'На следующей неделе')+session31(r.pick)+'<small>'+why31(r.pick)+'</small></div>':''
}
function quick31(){return quick33()}
function oldQuick31(){
 let r=S.log[today]?.energy
 return '<div class="ask31"><div class="vflex"><b>Сколько сил сегодня?</b>'+B('log:'+today,'Дневник ›','vlink')+'</div><div class="energy31">'+['Мало','Обычно','Много'].map((a,j)=>B('energy:'+j,a,r&&(r<=2?0:r==3?1:2)===j?'picked31':'','aria-pressed="'+!!(r&&(r<=2?0:r==3?1:2)===j)+'"')).join('')+'</div></div>'
}
function suggest(d){return home34()}
function mini31(p){
 let n=p.length
 return '<span class="mini31"><svg viewBox="0 0 100 100">'+range(n).map(j=>'<circle cx="50" cy="7" r="'+(j===p.day-1?6:3.5)+'" fill="'+(colors[info(iso(p.start,j))?.idx]||'#ddd')+'" opacity="'+(j>=p.day?.46:1)+'" transform="rotate('+j*360/n+' 50 50)"/>').join('')+'</svg><strong>'+p.day+'</strong>день</span>'
}
function focus31(d,include=true){
 let a=check31(d),pick=week31(0)[0].pick,s=booked31(d)[0]||pick
 if(!s||a.low||a.stop||a.done||!a.strength)return coach31(d,include)
 let lead=mine(s)?'У вас запись':('При таком запасе сил '+(level(s)>2?'можно попробовать активное занятие':level(s)===1?'можно выбрать мягкую нагрузку':'подойдёт умеренный темп'))
 if(!mine(s)&&include&&S.style?.[info(d)?.idx]===s.n&&a.strength!==3)return s.n+' в '+s.t+' — ваш выбор для этой фазы. '+(level(s)>2?'Начните с разминки и оцените, комфортен ли темп.':'Сохраняйте привычный темп, пока вам комфортно.')
 return lead+' — '+s.n.toLowerCase()+' в '+s.t+'. '+(mine(s)?'Заранее сообщите тренеру, если хочется снизить нагрузку.':level(s)>2?'Начните с разминки и оцените, комфортно ли вам.':'Если почувствуете усталость, сделайте паузу.')
}
function strip31(){
 let slot=booked31(today)[0]||week31(0)[0].pick;let p=info(today),i=p?.idx??-1,active=S.periods.some(x=>!x.end)
 return (i>=0?B('dial31',mini31(p)+'<span>'+sub((p.recorded?'По отметке':'Прогноз')+' · '+date(today))+title(names[i]+' фаза')+'<small>'+(p.uncertain?'Уточняем прогноз':'Месячные ≈ '+date(p.next))+'</small></span><i>›</i>','head31')+'<p>'+phases31[i][0]+'</p>':title(!S.mode?'Собираем историю':modes[S.mode])+'<p>Пока без прогноза. Отмечайте самочувствие и выбирайте занятия в удобном темпе.</p>')+
 '<div class="vflex">'+B('demo','Сменить фазу · демо ⌄','vlink')+(S.mode===8?B('settings','Включить цикл','vlink'):B('period',active?'Месячные закончились?':'Отметить месячные','pill31'))+'</div>'+
 '<section class="advice31">'+sub('Сегодня · '+date(today))+title(check31(today).low||check31(today).stop?'Время отдохнуть':i>=0?phases31[i][2]:'Как вы сегодня?')+'<p aria-live="polite">'+focus31(today)+'</p>'+quick31()+(slot?B('slot:'+slot.id,(mine(slot)?'Моя запись':'Записаться')+' · '+slot.n+' в '+slot.t+' ›','go31'):B('week:0','Смотреть план недели ›','go31'))+'</section>'
}
function program31(){
 let w=week31(offset),ds=w.map(x=>x.d),taken=w.reduce((n,x)=>n+x.sessions.length,0),done=w.reduce((n,x)=>n+x.done,0),suggested=w.filter(r=>r.pick).length
 let phases=[...new Set(ds.map(d=>info(d)?.idx).filter(i=>i>=0))]
 let start=phases[0],end=phases.at(-1),transition=ds.find(d=>info(d)?.idx===end)
 let hint=phases.length?(start===end?'Ориентировочно вся неделя — '+names[start].toLowerCase()+' фаза.':'Примерно '+date(transition)+' может начаться '+names[end].toLowerCase()+' фаза.'):''
 let summary=done+taken>=target31()?'Записей уже достаточно для цели. Дополнительные занятия не нужны.':suggested?'Выберите занятие ниже. Место закрепится после подтверждения.':'Подходящих свободных занятий нет. Измените условия или посмотрите расписание.'
 return '<section id="week31"><div class="vflex">'+title('Тренировки')+B('prefs','Настроить ›','vlink')+'</div><div class="vseg">'+[0,7].map(o=>B('week:'+o,(o?'Следующая':'Эта')+' · '+(7+o)+'–'+(13+o)+' дек',o===offset?'on':'')).join('')+'</div>'+
 '<b>Цель на неделю — '+target31()+'</b><small>'+[done?'Завершено '+done:'',taken?'Записей '+taken:'',suggested?'Предложений '+suggested:''].filter(Boolean).join(' · ')+'</small><p>'+summary+'</p>'+
 w.map(r=>r.sessions.map(s=>session31(s)).join('')+(r.pick?session31(r.pick)+'<div class="vflex"><small>'+(r.manual?'В плане · ':'')+why31(r.pick)+'</small>'+B('replace:'+r.d,'Заменить','vlink')+'</div>':r.invalid?row('replace:'+r.d,fmt31(r.d)+' · выбрать замену','Сохранённое занятие больше не подходит'):'')).join('')+
 (hint?'<p>'+hint+' В день тренировки сверьтесь с самочувствием.</p>':'')+btn('plan','Все 7 дней и отдых')+B('week:'+(offset?0:7),offset?'← Эта неделя':'Следующая неделя →','vlink')+'</section>'
}
function detail31(d){
 let p=info(d),i=p?.idx??-1
 return (i>=0?title(names[i]+' фаза')+'<p>'+(p.recorded?'По отметке':'Прогноз')+' · день '+p.day+'. '+phases31[i][0]+'</p>':'')+
 (window.care33?.meetings351(d)||[]).map(e=>row('meeting351:'+e.id,e.title,e.time)).join('')+booked31(d).map(s=>session31(s)).join('')+(S.plan[d]&&!booked31(d).length?row('week:'+(diff(d,today)>=7?7:0),'Мой план',c.st.data.sessions.get(S.plan[d])?.n||'Отдых'):'')+(d<=today?row('log:'+d,'Запись в дневнике',summary(d)):'')+
 (d>=today&&c.st.data.dates.includes(d)?row('schedule:'+d,'Расписание на день'):'')+(d<=today&&S.mode!==8?row('pDate:'+d,containing(d)>=0?'Изменить месячные':'Отметить месячные'):'')
}
function prefs31(){
 let i=info(today)?.idx??-1
 sheet('Мои тренировки',sub('Сколько раз в неделю?')+'<div class="vpills">'+[1,2,3,4].map(n=>B('count:'+n,n,target31()===n?'on':'')).join('')+sub('Что важнее?')+'<div class="vpills">'+['Регулярность','Сила','Гибкость'].map(t=>B('aim:'+t,t,(S.aim||'Регулярность')===t?'on':'')).join('')+
 row('field:favorite','Направление',S.favorite||'Любое')+row('field:teacher','Тренер',S.teacher||'Любой')+(i>=0?row('field:style','В этой фазе я предпочитаю',S.style?.[i]||'Без предпочтений'):'')+row('toggle:evening','Предпочитаю вечер',S.evening?'Да':'Нет')+row('toggle:soft','Без активных тренировок',S.soft?'Да':'Нет')+'<small>Изменения применяются к подсказкам сразу. Существующие записи сохраняются.</small>'+btn('applied','Посмотреть подбор'))
}


function ring(p){
 let n=p.length,xy=(i,r=134)=>[154+r*Math.sin(2*Math.PI*i/n),154-r*Math.cos(2*Math.PI*i/n)]
 return '<div class="vring"><svg id="dial" viewBox="0 0 308 308" role="slider" tabindex="0" aria-label="День цикла" aria-valuenow="'+p.day+'" aria-valuemin="1" aria-valuemax="'+n+'">'+range(n).map(j=>{
 let d=iso(p.start,j),v=info(d),color=colors[v?.idx]||'#ddd',[x,y]=xy(j),arc=xy(j-.45),end=xy(j+.45),[a,b]=xy(j,111)
 return '<path d="M'+arc+' A134 134 0 0 1 '+end+'" stroke="'+color+'" stroke-width="20" stroke-linecap="butt" fill="none" opacity="'+(d>today?.38:1)+'"/>'+(S.log[d]||c.st.data.onDay(d).length?'<circle cx="'+a+'" cy="'+b+'" r="3" fill="#6a1428"/>':'')+(d===selected||d===today?'<circle cx="'+x+'" cy="'+y+'" r="'+(d===selected?13:5)+'" fill="'+(d===selected?color:'white')+'" stroke="white" stroke-width="3"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="'+(d===selected?'white':color)+'"/>':'')
 }).join('')+'</svg><div class="vcenter">'+sub(date(selected))+'<b>'+p.day+'</b>день цикла<strong>'+names[p.idx]+'</strong><small>'+(p.recorded?'по отметке':'предполагаемая фаза')+'</small></div></div>'
}
function grid(m,mini=false){
 let first=m+'-01',base=(dt(first).getUTCDay()+6)%7,total=dt(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate()
 return '<div class="vgrid '+(mini?'mini':'')+'">'+(mini?'':['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>'<small>'+x+'</small>').join(''))+'<span></span>'.repeat(base)+range(total).map(j=>{
 let d=iso(first,j),p=info(d),col=colors[p?.idx],mark=S.log[d]||c.st.data.onDay(d).length||S.plan[d]
 let a='style="--tone:'+(col||'#fff')+'" class="'+(p?.recorded?'fact ':col?'est ':'')+(mark?'mark ':'')+(d===selected?'current':'')+'"'
 return mini?'<span '+a+'>'+(j+1)+'</span>':'<button data-v="date:'+d+'" '+a+' aria-label="'+date(d)+'">'+(j+1)+'</button>'
 }).join('')+'</div>'
}
function calendar(){
 let yr=month.slice(0,4),mn=dt(month+'-01').toLocaleString('ru',{month:'long',year:'numeric'}),p=info(today)
 return '<div class="vflex">'+B('move:-1','‹','vx','aria-label="Назад"')+title(tab===1?mn:yr)+B('move:1','›','vx','aria-label="Вперёд"')+'</div>'+(tab===1?grid(month):'<div class="vyear">'+range(12).map(j=>{let m=yr+'-'+String(j+1).padStart(2,'0');return B('month:'+m,dt(m+'-01').toLocaleString('ru',{month:'long'})+grid(m,true))}).join('')+'</div>')+(p&&p.idx>=0?'<div class="legend">'+names.map((x,i)=>'<span>'+dot(i)+x+'</span>').join('')+'</div><small>Плотный цвет — отметки месячных, светлый — прогноз. Точка — дневник или план.</small>':'')
}
function view(){
 if(S.new34&&!S.asked34)return '<div class="v3 main30"><h1>Календарь</h1>'+title('Учитывать цикл?')+'<p>Даты помогут замечать закономерности и планировать занятия. Вы можете вести календарь без них.</p>'+btn('cycleYes34','Настроить цикл')+row('cycleNo34','Пока без цикла')+'</div>'

 let p=info(selected),i=p?.idx??-1,cur=info(today),active=S.periods.some(x=>!x.end),entries=c.st.data.onDay(selected)
 return '<div class="v3 main30"><div class="vflex"><h1>Календарь</h1>'+B('settings','<svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8h7m4 0h7M3 16h11m4 0h3"/><circle cx="12" cy="8" r="2"/><circle cx="16" cy="16" r="2"/></svg>','vx','aria-label="Настройки календаря"')+'</div><div class="vseg">'+['Сегодня','Месяц','Наблюдения'].map((x,i)=>B(i===2?'trends':'tab:'+i,x,tab===i?'on':'')).join('')+'</div>'+
 (tab?calendar()+row(tab===1?'tab:2':'tab:1',tab===1?'Весь год':'Назад к месяцу'):(strip31()+reviewCTA()+guide32()+program31()))+
Buddy.line('Посмотрим, как меняется ваш ритм?','mini35')+row('report34','Итоги недели')+row('prep','Перед тренировкой','Выбрать пожелание тренеру')+row('library','Библиотека','Цикл, движение и восстановление')+row('guide','Настроить с нуля','Знакомство с календарём')+row('stats','История дневника','Ваши отметки')+(S.mode===8?'':row('pHistory','История месячных','Добавить или исправить даты'))+row('widgets','Виджеты и напоминания')+row('settings','Настройки и приватность')+
 '<p>Учебные данные · 7 декабря 2026 года. Календарь не подтверждает овуляцию и не подходит для контрацепции.</p></div>'
}

function summary(d){let r=S.log[d]||{};return [tone34(r.energy),d===today?sleepLabel33()+' сна':r.sleep&&r.sleep+' ч сна',d===today?bridge30().water+' мл':r.water&&r.water+' мл',r.note&&'Заметка'].filter(Boolean).join(' · ')||'Добавить отметку'}
function paint(){if(S.shared)for(let id of Object.keys(S.shared))if(!c.st.mine.has(id)){delete S.shared[id];save()}
 let h=$('#r30')
 if(h)h.innerHTML=bridge30().selected===7?suggest(today):''
 side.innerHTML='<img src="brand/verdance-wordmark-white.svg" alt="VÉRDANCE">'+sub('Студия · Прототип 3.5')+'<h1>Мой ритм</h1><p>Начните с одного ответа. На главной откройте «Мой день», чтобы сделать отметку или найти занятие.</p>'+choices()+'<div class="vflex">'+B('home','Главная','vlink')+B('cycle','Календарь','vlink')+B('week:0','Мой план','vlink')+'</div><div class="hub32">'+[['check33','Как я сегодня'],['daily33','Мой день'],['shortcuts33','Все действия'],['guide','Настройка цикла'],['trends','Наблюдения'],['ahead:0','Прогноз'],['prep','Перед занятием'],['library','Библиотека'],['review32','Мой план']].map(([a,t])=>B(a,t)).join('')+'</div><small>7 декабря 2026 · Вымышленные данные<br>Примеры меняют дни цикла, самочувствие и предпочтения. Данные учебные.</small>'
}
function redraw(keep=false){sync33();let y=$('#cycle30')?.scrollTop||0;ui.close();c.api.render(ph);if(keep&&$('#cycle30'))$('#cycle30').scrollTop=y;save()}
function cycle(){ui.close();c.show('cycle',false)}
let draft={},day,editing
const field=(label,k,v='',type='text',extra='')=>'<label>'+label+'<input '+extra+' type="'+type+'" id="v_'+k+'" value="'+esc(String(v??''))+'"></label>'
const value=k=>$('#v_'+k).value
function journal(d){
 if(d>today){run('schedule:'+d);return}
 day=d;draft=JSON.parse(JSON.stringify(S.drafts34?.[d]||S.log[d]||{}));draft.symptoms??={};if(d===today&&S.note34!=null)draft.note=S.note34
 let inputs=(k,a)=>'<div class="vpills">'+a.map(x=>B('pick:'+k+':'+x,x,draft[k]==x?'on':'' )).join('')+'</div>'
 sheet(date(d),sub('Личный дневник · только для вас')+title('Как вы сегодня?')+inputs('mood',['Радость','Спокойствие','Тревожность','Усталость','Раздражение','Грусть','Плохо'])+title('Сколько у вас сил?')+'<div class="vpills">'+tones34.map((v,i)=>B('pick:energy:'+[2,3,5][i],v,tone34(draft.energy)===v?'on':'')).join('')+'</div>'+'<details><summary>Симптомы и выделения</summary>'+'<small>Нажимайте, чтобы менять интенсивность от 1 до 3 или снять отметку.</small><div class="vpills">'+['Боль внизу живота','Головная боль','Боль в пояснице','Вздутие','Грудь чувствительна','Отёки','Тошнота','Аппетит','Кожа','Бессонница'].map(x=>B('sym:'+x,x+(draft.symptoms[x]?' · '+draft.symptoms[x]:''),draft.symptoms[x]?'on':'')).join('')+'</div>'+field('Другой симптом','other',draft.other)+title('Выделения')+inputs('flow',['Нет','Мажущие','Лёгкие','Средние','Обильные'])+'</details>'+(d===today?row('care:zsleep','Сон',Math.round(bridge30().sleep/6)/10+' ч · сохранить и открыть')+row('care:water','Вода',bridge30().water+' мл · сохранить и открыть'):field('Сон, ч','sleep',draft.sleep,'number','min="0" max="24" step="0.5"')+field('Вода, мл','water',draft.water,'number','min="0"'))+
 '<details><summary>Ещё отметки</summary>'+field('Активность','activity',draft.activity)+field('Температура, °C','temp',draft.temp,'number','step="0.1"')+field('Вес, кг','weight',draft.weight,'number','step="0.1" min="0"')+'</details><label>Личная заметка<textarea id="v_note" placeholder="Что хочется запомнить?">'+esc(draft.note||'')+'</textarea></label>'+btn('save','Сохранить')+(S.log[d]?row('delete','Удалить отметки дневника'):'')+'<small>Демо в текущей вкладке. Не вводите реальные сведения.</small>')
}
function write(){for(let el of ui.querySelectorAll('input,textarea')){if(!el.reportValidity())return false;draft[el.id.slice(2)]=el.value}S.log[day]=draft;if(S.drafts34)delete S.drafts34[day];if(day===today)delete S.note34;save();return true}
let periodDraft,undoPeriod
const currentPeriod=()=>S.periods.findIndex(r=>!r.end)
const containing=d=>S.periods.findIndex(r=>r.start<=d&&d<=(r.end||today))
const pretty=d=>date(d)+(d.slice(0,4)!==today.slice(0,4)?' '+d.slice(0,4):'')
const dropIcon='<svg width="22" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0c0-5-5-9-7-13Z"/><path d="M8 15q0 3 3 4"/></svg>'
function historyP(){if(S.mode===8)return settings()
 sheet('Месячные',btn('pNew','Добавить прошлые даты')+S.periods.map((r,j)=>row('pEdit:'+j,pretty(r.start)+(r.end?' — '+pretty(r.end):' · ещё идут'),'Изменить даты')).join('')+row('period','К сегодняшнему дню'))
}
function openP(){
 if(S.mode===8)return settings()
 let j=currentPeriod(),r=S.periods[j],endToday=S.periods.findIndex(x=>x.end===today)
 if(endToday>=0)return sheet('Месячные',title('Сегодня уже отмечено')+row('pEdit:'+endToday,'Исправить даты','Последний день — '+date(today))+row('pHistory','История месячных'))
 let yesterday=iso(today,-1)
 sheet('Месячные','<div class="pTop">'+dropIcon+sub(r?'Начались '+pretty(r.start):'Сегодня · '+date(today))+'</div>'+title(r?'Когда был последний день?':'Когда начались месячные?')+
 (r?'<p>Отметьте последний день с выделениями. Если сегодня их уже нет, выберите вчера.</p>':'<p>Достаточно отметить первый день. Окончание можно добавить позже.</p>')+
 btn('pQuick:'+today,(r?'Закончились':'Начались')+' сегодня · '+date(today))+
 (containing(yesterday)<0&&!r||r&&r.start<=yesterday?B('pQuick:'+yesterday,'Вчера · '+date(yesterday),'pAlt'):'')+
 row('pOther','Выбрать дату в календаре')+(r?row('pEdit:'+j,'Исправить начало',pretty(r.start)):'')+row('pHistory','История месячных','Добавить или исправить прошлые даты'))
}
function beginP(j=-1,d='',key='start'){
 let r=S.periods[j]||{start:d,end:''}
 periodDraft={...r,j,key,m:(r[key]||d||today).slice(0,7)}
 drawP()
}
function drawP(){
 let {start,end,j,key,m}=periodDraft,first=m+'-01',n=new Date(Date.UTC(+m.slice(0,4),+m.slice(5),0)).getUTCDate()
 let next=m>=today.slice(0,7)
 let cells='<span></span>'.repeat((dt(first).getUTCDay()+6)%7)+range(n).map(k=>{
 let d=iso(first,k),busy=S.periods.some((r,i)=>i!==j&&d>=r.start&&d<=(r.end||today)),disabled=d>today||busy||key==='end'&&d<start
 return B('pDay:'+d,k+1,(d===start||d===end?'pEdge':start&&d>start&&d<=end?'pSpan':'')+(d===today?' pNow':''),'aria-label="'+pretty(d)+'" '+(disabled?'disabled':''))
 }).join('')
 sheet(j<0?'Добавить месячные':'Даты месячных','<div class="pFields">'+B('pField:start','Начало<b>'+(start?pretty(start):'Выберите')+'</b>',key==='start'?'pActive':'')+B('pField:end','Окончание<b>'+(end?pretty(end):'Ещё идут')+'</b>',key==='end'?'pActive':'',start?'':'disabled')+'</div><p>'+(key==='start'?'Выберите первый день месячных.':'Выберите последний день или оставьте «Ещё идут».')+'</p><div class="vflex">'+B('pMove:-1','‹','vx','aria-label="Предыдущий месяц"')+title(dt(first).toLocaleString('ru',{month:'long',year:'numeric'}))+B('pMove:1','›','vx','aria-label="Следующий месяц" '+(next?'disabled':''))+'</div><div class="pDays">'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>'<small>'+x+'</small>').join('')+cells+'</div>'+
 (end?B('pOpen','Ещё идут · убрать дату окончания','vlink'):'')+'<p id="perror" role="alert"></p>'+B('pSave','Сохранить','vb',start?'':'disabled')+(j>=0?B('pRemove','Удалить эту отметку','vlink'):'')+row('pHistory','К истории'))
}
function applyP(j,start,end,remove=false){
 if(!remove&&(!start||start>today||end&&(end<start||end>today)||S.periods.some((r,i)=>i!==j&&start<=(r.end||today)&&(end||today)>=r.start))){
 let err=$('#perror')
 if(err)err.textContent='Даты пересекаются с другой отметкой. Проверьте начало и укажите последний день.'
 else historyP()
 return
 }
 undoPeriod={periods:S.periods.slice(),mode:S.mode}
 const before=week31(0).concat(week31(7))
 if(remove)S.periods.splice(j,1)
 else S.periods[j<0?S.periods.length:j]={start,end}
 S.periods.sort((a,b)=>b.start.localeCompare(a.start))
 if(S.mode===2&&S.periods.length)S.mode=0
 changes=[];selected=today;redraw(true);diffPlan(before,'period')
 sheet('Месячные','<div class="pTop">'+dropIcon+sub(remove?'Удалено':'Сохранено')+'</div>'+title(remove?'Отметка удалена':end?pretty(start)+' — '+pretty(end):'Начались '+pretty(start))+
 (!remove&&!end?'<p>Когда месячные закончатся, здесь можно будет отметить последний день.</p>':'')+btn('close','Готово')+'<div class="vflex">'+B('pUndo','Отменить действие','vlink')+(!remove?B('pEdit:'+S.periods.findIndex(r=>r.start===start),'Изменить даты','vlink'):'')+'</div>')
}
function periodAction(a,x){
 let j=currentPeriod(),r=S.periods[j],f=periodDraft
 switch(a){
 case 'pHistory':return historyP()
 case 'pQuick':return applyP(j,r?r.start:x,r?x:'')
 case 'pOther':return beginP(j,'',r?'end':'start')
 case 'pNew':return beginP()
 case 'pEdit':return beginP(+x)
 case 'pDate':return beginP(containing(x),x,containing(x)<0?'end':'start')
 case 'pField':f.key=x;f.m=(f[x]||f.start||today).slice(0,7);break
 case 'pDay':f[f.key]=x;if(f.key==='start'){if(f.end<x)f.end='';f.key='end'}break
 case 'pMove':f.m=isoDate(+f.m.slice(0,4),+f.m.slice(5)-1+(+x));break
 case 'pOpen':f.end='';f.key='end';break
 case 'pSave':return applyP(f.j,f.start,f.end)
 case 'pRemove':return sheet('Удалить отметку?',title(pretty(S.periods[f.j].start))+btn('pConfirm','Удалить')+row('pBack','Оставить'))
 case 'pConfirm':return applyP(f.j,'','',true)
 case 'pBack':break
 case 'pUndo':if(undoPeriod){Object.assign(S,undoPeriod);undoPeriod=null;changes=[];redraw(true)}return
 }
 drawP()
}
function plan(){
 let w=week31(offset)
 sheet('План на неделю','<div class="vseg">'+[0,7].map(o=>B('planweek:'+o,(o?'Следующая':'Эта')+' · '+(7+o)+'–'+(13+o),o===offset?'on':'')).join('')+'</div><small>Выберите день, чтобы изменить план. Запись подтверждается отдельно.</small>'+w.map(r=>row('replace:'+r.d,fmt31(r.d),[r.done?'Тренировка завершена':'',...r.sessions.map(s=>'Запись · '+s.n+' '+s.t),r.pick?(r.manual?'В плане':'Предложение')+' · '+r.pick.n+' '+r.pick.t:r.invalid?'Нужна замена':r.rest?'Отдых':r.done||r.sessions.length?'':'Свободный день'].filter(Boolean).join(' · '))).join('')+(w.some(r=>r.pick)?btn('reviewWeek34','Выбрать занятия для записи'):'')+row('keep','Сохранить без записи'))
}
function dial31(){
 let p=info(selected)
 sheet('Мой цикл',(p?.idx>=0?ring(p):'')+'<small>Проведите по кольцу, чтобы выбрать день. Светлые участки — прогноз, точки — записи.</small><div id="day31">'+detail31(selected)+'</div>'+row('pHistory','Исправить даты месячных'))
}

const reminders=['Самочувствие','Начало цикла','Тренировки','Вода','Сон']
function settings(){
 sheet('Настройки',sub('Режим календаря')+modes.map((x,i)=>row('mode:'+i,x+(i===S.mode?' ✓':''))).join('')+(!S.mode?row('show','Фаза на главной',S.show?'Видна':'Скрыта'):'')+row('soft','Только мягкие занятия',S.soft?'Да':'Нет')+row('evening','Предпочитаю вечер',S.evening?'Да':'Нет')+row('fav','Любимое направление',S.favorite||'Любое')+row('export','Скачать историю 3.5','Даты и дневник · JSON')+row('clear','Очистить календарь 3.5')+row('demo','Примеры четырёх фаз')+'<p>История хранится в сессии этой вкладки. Подключение Apple Health, Health Connect, синхронизация и биометрия в макете недоступны.</p>')
}

let feeling='',changes=[],prepId='',wish='',setup={},forecastOffset=0
function example32(i){
 const s=seed(i)
 for(let j=1;j<=4;j++){
  const n=diff(s.periods[j-1].start,s.periods[j].start)
  for(let k=0;k<n;k++){
   let d=iso(s.periods[j].start,k),energy=Math.max(1,Math.min(5,Math.round(3.5+1.15*Math.sin((k-4)*Math.PI/14)+.65*Math.cos(k*3+j))))
   s.log[d]={energy,sleep:(6.2+energy*.4+(j%2)*.3).toFixed(1),activity:k%3===1?(k%2?'Пилатес':'Стретчинг'):''}
  }
 }
 return s
}
function samples(d){
 let p=info(d)
 if(!p||p.idx<0||p.cycles.length<3||diff(today,S.periods[0].start)>=p.length)return []
 return S.periods.slice(1).map((x,j)=>{let t=iso(x.start,p.day-1);return t<S.periods[j].start&&S.log[t]?.energy?{...S.log[t],d:t}:null}).filter(Boolean)
}
const mean=a=>(a.reduce((s,n)=>s+Number(n),0)/a.length).toFixed(1).replace('.',',')
function outlook(d){
 const a=samples(d),v=+mean(a.map(x=>x.energy)).replace(',','.')
 return a.length<3?['Мало данных',0]:[v<2.8?'Поменьше сил':v<3.8?'Обычный ритм':'Больше сил',v]
}
function graph(o){
 return '<div class="bars32">'+c.st.data.dates.slice(o,o+7).map(d=>{
 let [label,v]=outlook(d)
 return B('read32:'+d,'<i><u style="height:'+v*20+'%"></u></i><b>'+fmt31(d).split(' ')[0]+'</b>'+Number(d.slice(-2)),d===today?'now32':'','aria-label="'+date(d)+' · '+label+'"')
 }).join('')+'</div>'
}
function forecast(){
 let o=forecastOffset,a=c.st.data.dates.slice(o,o+7)
 sheet('Запас сил','<div class="vseg">'+[0,7].map(i=>B('ahead:'+i,i?'14–20 декабря':'7–13 декабря',o===i?'on':'')).join('')+'</div>'+graph(o)+'<p>Средняя энергия в такой же день прошлых циклов. Это ориентир, ощущения могут отличаться. Нужны отметки хотя бы за три цикла.</p>'+a.map(d=>row('read32:'+d,fmt31(d)+' · '+outlook(d)[0],booked31(d)[0]?.n||'Посмотреть день')).join('')+btn('week:'+o,'Тренировки на неделю'))
}
function readDay(d){
 let a=samples(d),[name,v]=outlook(d),r=week31(diff(d,today)>=7?7:0).find(x=>x.d===d),s=r.sessions[0]||r.pick
 sheet(date(d),sub('По прошлым отметкам')+title(name)+(v?'<p>В среднем '+mean(a.map(x=>x.energy))+' из 5. '+(v<2.8?'Оставьте время на отдых, если устанете.':'Перед занятием проверьте, как чувствуете себя сейчас.')+'</p>'+a.map(x=>row('log:'+x.d,date(x.d),x.energy+' из 5')).join(''):'<p>Для этого дня пока нет трёх сопоставимых отметок.</p>')+(s?session31(s):row('schedule:'+d,'Расписание'))+row('ahead:'+forecastOffset,'Назад к прогнозу'))
}
function patterns34(){
 let periods=S.periods.filter(r=>diff(today,r.start)<=90).slice(0,3)
 let r=periods.map(r=>[S.log[r.start],S.log[iso(r.start,1)]].filter(x=>x?.energy)).filter(a=>a.length)
 if(r.length<3||S.mode===8)return ''
 let n=r.filter(a=>a.some(x=>x.energy<3)).length
 return title('Первые два дня')+'<p>В '+n+' из 3 циклов вы отмечали мало сил в начале месячных. Это наблюдение по вашим записям, а не прогноз.</p>'
}
function trends(){
 let a=Object.keys(S.log).filter(d=>d<today&&diff(today,d)<=90).map(d=>S.log[d]),sleep=a.filter(x=>+x.sleep),move=a.filter(x=>x.activity),ener=a.filter(x=>x.energy),pairs=samples(today)
 sheet('Мои наблюдения',sub('Последние 90 дней')+patterns34()+title('Как менялся ритм')+'<div class="numbers32">'+[['Энергия',ener,'energy',' / 5'],['Сон',sleep,'sleep',' ч'],['Активность',move,null,' дн.']].map(([t,list,k,u])=>'<span>'+t+'<strong>'+(list.length?(k?mean(list.map(x=>x[k])):list.length)+u:'—')+'</strong></span>').join('')+'</div>'+
 (pairs.length>=3?title('В этот день цикла')+'<p>В '+pairs.length+' прошлых циклах средняя энергия в этот день составила '+mean(pairs.map(x=>x.energy))+' из 5. '+(S.log[today]?.energy?'Сегодня вы отметили '+S.log[today].energy+' из 5.':'')+'</p>':'<p>Для сравнения нужно отмечать энергию в одинаковый день минимум трёх циклов.</p>')+
 ['Пилатес','Стретчинг'].map(n=>{let group=move.filter(x=>x.activity===n&&x.sleep&&x.energy);return group.length>=3?title(n)+'<p>В дни занятий со сведениями о сне и энергии ('+group.length+') вы спали в среднем '+mean(group.map(x=>x.sleep))+' ч и отмечали '+mean(group.map(x=>x.energy))+' из 5 по энергии.</p>':''}).join('')+
 '<small>Сравнение отметок дневника не устанавливает причину изменений. В примерах используются вымышленные записи.</small>'+row('ahead:0','Посмотреть неделю')+row('stats','История дневника'))
}
function guide32(){
 return '<section class="week32"><div class="vflex">'+title('Запас сил')+B('ahead:0','Прогноз ›','vlink')+'</div>'+ (c.st.data.dates.slice(0,7).some(d=>samples(d).length>=3)?graph(0)+'<small>7–13 декабря · по прошлым циклам. Нажмите на день для подробностей.</small>':'<p>Отмечайте энергию в дневнике. Для прогноза нужны данные за три цикла.</p>')+row('trends','Мои наблюдения','Энергия, сон и активность')+'</section>'
}
function diffPlan(before,reason){
 let rows=week31(0).concat(week31(7))
 changes=[]
 for(let r of rows){
 let old=before.find(t=>t.d===r.d)
 if(!old)continue
 if(r.sessions.length){
 if(r.d===today&&(check31(today).low||check31(today).stop))changes.push({d:r.d,current:r.sessions[0],book:true})
 continue
 }
 if(r.rest)continue
 let current=old.pick||c.st.data.sessions.get(S.plan[r.d])
 let alt=r.pick
 if(r.manual&&current){
 let saved=S.plan[r.d];delete S.plan[r.d];alt=week31(diff(r.d,today)>=7?7:0).find(t=>t.d===r.d)?.pick;S.plan[r.d]=saved
 }
 if(current?.id!==alt?.id&&(current||alt))changes.push({d:r.d,current,alt,manual:r.manual})
 }
 if(changes.length){save();paint();if($('.advice31'))$('.advice31').insertAdjacentHTML('afterend',reviewCTA())}
}
function reviewCTA(){return changes.length?B('review32','План изменился · сравнить ›','review32'):''}
const desc=s=>s?s.n+' · '+s.t:'Без тренировки'
function review32(){
 sheet('Пересмотр плана',changes.length?'<p>Вы изменили отметки. Подбор обновился, подтверждённые записи сохранены.</p>'+changes.map((r,j)=>sub(date(r.d))+(r.book?session31(r.current)+row('prep','Обсудить нагрузку'):title(desc(r.alt))+'<p>До изменения — '+desc(r.current)+'. '+(r.alt?why31(r.alt):'Можно оставить день свободным.')+'</p>'+B('swap32:'+j,r.alt?'Добавить в план':'Оставить для отдыха','vlink'))).join('')+btn('dismiss32','Оставить сохранённый план'):'<p>План актуален. Каждая запись подтверждается отдельно.</p>'+btn('week:0','Открыть неделю'))
}
function prepList(){
 let a=c.st.data.dates.flatMap(booked31)
 sheet('Перед тренировкой','<p>Выберите свою запись. Тренеру можно показать только выбранное пожелание.</p>'+a.map(s=>row('ready:'+s.id,s.n+' · '+s.t,date(s.date)+' · '+s.who)).join('')+(!a.length?btn('week:0','Подобрать занятие'):''))
}
const wishes=['Хочу привычную нагрузку','Хочу облегчённый вариант','Пожалуйста, без прыжков','Хочу обсудить нагрузку до занятия']
function prepare(){
 let s=c.st.data.sessions.get(prepId)
 if(!s||!mine(s))return prepList()
 sheet(s.n+' · '+s.t,sub(date(s.date)+' · '+s.who)+(s.date===today&&label33()?'<p>'+label33()+'. Этот ответ видите только вы.</p>':'')+title('Как хотите заниматься?')+wishes.map(t=>row('wish:'+wishes.indexOf(t),t+(t===wish?' ✓':''))).join('')+
 (wish?btn('preview32','Проверить перед отправкой'):'')+(S.shared?.[prepId]?row('revoke32','Отозвать пожелание',S.shared[prepId]):'')+'<p>Цикл, заметки и симптомы останутся в дневнике. Демо без отправки.</p>')
}
const articles=[
 ['Цикл и движение','barre','День цикла даёт контекст. Не существует универсального календаря нагрузки для всех.','Сверьтесь со своим состоянием на разминке. При усталости можно снизить темп или перенести занятие.','Цикл сам по себе не подтверждает овуляцию.'],
 ['Если тянет живот','mat','Во время месячных у некоторых женщин возникают спазмы. Спокойная прогулка может быть комфортна, если хочется двигаться.','Не тренируйтесь через боль. Вы можете сообщить тренеру, что хотите занятие без прыжков.','Сильная, новая или усиливающаяся боль требует медицинской оценки.'],
 ['Сон и восстановление','hall','Одна короткая ночь не описывает всё ваше состояние. Сравните сон и энергию за несколько недель.','Если вы сонливы или трудно сосредоточиться, отложите сложные упражнения.','Если проблемы со сном регулярно мешают обычной жизни, обсудите их со специалистом.'],
 ['Как читать прогноз','aerial','День 1 — первый день месячных. Дата следующего цикла приблизительна и меняется вместе с историей.','В прогнозе энергии сравниваются ваши отметки за тот же день в предыдущих циклах.','Календарные оценки не подходят для контрацепции. При нерегулярных циклах можно отключить прогноз.']
]
function library(){
 sheet('Библиотека',sub('Женское здоровье · 4 материала')+articles.map(([n,img],j)=>B('article:'+j,'<img alt="" src="photos/'+img+'.jpg"><span>'+n+'<small>1 мин чтения</small></span><i>›</i>','article32')).join('')+'<p>Демонстрационные материалы. До выпуска нужна медицинская редактура.</p>')
}
function onboarding(step){
 if(!step){setup={mode:2,show:false,count:target31()};sheet('Давайте начнём',sub('01 / 03 · Конфиденциальность')+title('Календарь на ваших условиях')+'<p>Выберите режим. Можно планировать тренировки и без дат цикла. Все примеры остаются в этой вкладке.</p>'+row('start32:0','Вести календарь цикла','Отмечать даты и самочувствие')+row('start32:1','Цикл нерегулярный','Без прогноза фаз')+row('start32:8','Только тренировки','Без отслеживания цикла')+'<small>Используйте вымышленные данные. Новая настройка заменит учебный дневник и план после подтверждения.</small>');return}
 if(step===1)sheet('Первая отметка',sub('02 / 03 · Даты')+field('Когда начались последние месячные?','first',setup.start||iso(today,-9),'date','max="'+today+'"')+field('Последний день · если закончились','last',setup.end??iso(today,-5),'date','max="'+today+'"')+'<p id="verr"></p>'+btn('first32','Продолжить')+row('unknown32','Не помню даты')+row('guide','Назад'))
 else sheet('Моя неделя',sub('03 / 03 · Цель')+title('Сколько занятий планировать?')+'<div class="vpills">'+[1,2,3,4].map(n=>B('goal32:'+n,n,setup.count===n?'on':'')).join('')+'</div>'+(setup.mode===0?row('private32','Показывать фазу на главной',setup.show?'Да':'Нет'):'')+'<p>Сохранение начнёт новый учебный дневник. Бронирования останутся на месте.</p>'+btn('finish32','Начать с чистого листа')+row('guide','Сменить режим'))
}


const helloKey='client352.hello35',fresh33=()=>!sessionStorage.getItem(helloKey)
function mark33(){sessionStorage.setItem(helloKey,'yes')}
function sync33(){
 let r=S.log[today]||{}
 c.user.frequency=S.count||c.user.frequency
 c.user.goal=S.aim||c.user.goal
 window.care33?.sync(r,S)
}
function today33(){return S.log[today]??={}}
function label33(){
 let r=S.log[today]||{}
 return [tone34(r.energy),r.mood].filter(Boolean).join(' · ')
}
function quick33(){
 return '<div class="vflex miniCheck33">'+B('check33',label33()||'Отметить самочувствие','vlink')+B('journal33','Дневник ›','vlink')+'</div>'
}
function greet33(first=false){
 let r=S.log[today]||{}
 sheet(first?'Доброе утро':'Самочувствие',
 Buddy.line(Buddy.current().voice+' '+Buddy.current().line,'welcome35')+
 title('Сколько у вас сил?')+'<p>Подберём комфортный темп на сегодня. Один ответ для всего приложения.</p>'+
 '<div class="answer33">'+['Хочу отдохнуть','В обычном ритме','Много энергии'].map((t,j)=>B('answer33:'+j,'<span>'+t+'</span><i>'+(r.energy&&(r.energy<3?0:r.energy>3?2:1)===j?'✓':'›')+'</i>')).join('')+'</div>'+
 '<div class="vflex">'+B('skip33','Пропустить','vlink')+B('schedule:'+today,'К расписанию ›','vlink')+'</div><small>Демо · отметки остаются в этой вкладке.</small>')
}
function save33(){
 mark33();save();sync33()
 const scroll=ph.querySelector('[data-part=scroll],.flow'),y=scroll?.scrollTop||0
 redraw();const after=ph.querySelector('[data-part=scroll],.flow');if(after)after.scrollTop=y
}
function daily33(){
 const r=S.log[today]||{},s=booked31(today)[0],next=week31(0).concat(week31(7)).find(d=>d.pick)?.pick,h=check31(today)
 let hint=s?'Вы уже записаны':h.stop||h.low?'День в своём темпе':next?'Подойдёт вам':'Ваш план'
 let body= s?session31(s,'Моя запись')+row('ready:'+s.id,S.shared?.[s.id]?'Пожелание сохранено':'Подготовиться',S.shared?.[s.id]?'Изменить или отозвать':'Пожелание тренеру'):h.stop||h.low?row('week:0','Подобрать другой день','Без изменений в ваших записях'):next?session31(next)+B('week:0','Посмотреть другие дни ›','vlink'):row('week:0','План на две недели')
 sheet('Мой день',sub('7 декабря · '+(label33()||'понедельник'))+title(hint)+'<p>'+focus31(today,S.show)+'</p>'+body+
 fast34()+(undo34?B('undoEnergy34','Отменить последнее изменение самочувствия','vlink'):'')+
 row('check33',label33()?'Изменить самочувствие':'Как вы сегодня?')+row('report34','Итоги недели')+row('shortcuts33','Ещё возможности'))
}
function sleepLabel33(){let n=bridge30().sleep;return Math.floor(n/60)+' ч '+n%60+' мин'}
function tools33(){
 sheet('Быстрые действия',sub('Сегодня')+row('daily33','Мой день',summary(today))+row('check33','Самочувствие',label33())+row('journal33','Дневник','Заметка, настроение и симптомы')+row('water33','Вода',bridge30().water+' мл')+row('sleep33','Сон',sleepLabel33())+
 sub('В студии')+row('schedule:'+today,'Выбрать занятие')+row('week:0','Мой план на две недели')+row('prep','Пожелание тренеру')+row('inbox33','Сообщения')+sub('Для меня')+row('cycle','Календарь')+row('prefs','Цели и предпочтения')+row('settings','Приватность и цикл')+row('library','Библиотека'))
}
function note33(){
 let r=S.log[today]||{}
 sheet('Дневник',sub('7 декабря · только для вас')+row('check33','Самочувствие',label33()||'Отметить')+'<label>Что хочется запомнить?<textarea id="note33" placeholder="Например, после занятия стало легче">'+esc(S.note34??S.drafts34?.[today]?.note??r.note??'')+'</textarea></label>'+btn('saveNote33','Сохранить')+row('full33','Настроение и симптомы','Открыть подробную запись')+row('stats','Прошлые записи'))
}
function handle33(a,x){
 switch(a){
 case 'answer33':return answer34(+x)
 case 'skip33':S.skipped34=true;mark33();save();refresh33();if(back34)resume34();else ui.close();break
 case 'check33':back34=$('#note33')?'note':ui.open?'daily':'home';greet33();break
 case 'daily33':daily33();break
 case 'shortcuts33':tools33();break
 case 'journal33':return34=ui.open?'day':'home';note33();break
 case 'full33':saveDraft34();journal(today);$('#v_note').value=S.note34??$('#v_note').value;saveDraft34();break
 case 'saveNote33':today33().note=$('#note33').value;if(S.drafts34?.[today])S.drafts34[today].note=today33().note;delete S.note34;save33();if(return34==='day')daily33();else ui.close();break
 case 'drink33':{let first=!S.waterAsked34;S.waterAsked34=true;c.openCare('pour:250');save33();daily33();ui.querySelector('.tools33').insertAdjacentHTML('beforebegin',B('undo33','Добавлено 250 мл · Отменить','vlink')+(first?row('water34','Задать личную цель по воде','По желанию'):''));break}
 case 'undo33':c.openCare('erase:'+(S.drinks33.length-1));save33();daily33();break
 case 'water33':case 'inbox33':ui.close();c.openCare(a.slice(0,-2));break
 case 'sleep33':return34=ui.open?'day':'home';sheet('Сколько вы спали?',sub('Прошлая ночь · '+sleepLabel33())+'<div class="vpills">'+[5,6,7,8,9].map(n=>B('slept33:'+n,n+' ч')).join('')+'</div>'+row('sleepEdit33','Указать точное время','Засыпание, пробуждение и качество'));break
 case 'sleepEdit33':ui.close();c.openCare('zeditsleep');break
 case 'slept33':care33.sleep(+x);save33();if(return34==='day')daily33();break
 }
}
function refresh33(){
 let h=$('#r30');if(h&&bridge30().selected===7)h.innerHTML=suggest(today)
 if($('#cycle30'))$('#cycle30').innerHTML=view()
}
window.day33={open:a=>run(a),label:label33,refresh:refresh33,hydrate:sync33,persist:(drinks,sleep)=>{S.drinks33=drinks;S.sleep33=sleep;save()},first:()=>verdance34.first()}

function run(action,b){
 if(locked351()&&/^(mode:(?!8)|show$|phase:|demo$|cycleYes34|period$|p[A-Z])/.test(action)){ui.close();return c.show('privacy')}
 let [a,x,y]=action.split(':'),p=info(selected),idx=p?.idx??-1
 if(['energy','save','datesave','drop','delete'].includes(a)){
 let prior=week31(0).concat(week31(7));changes=[]
 queueMicrotask(()=>{if(!ui.open)diffPlan(prior,a)})
}
if(['phase','erase','mode','keep','choose','rest','auto','slot','finish32'].includes(a))changes=[]
if(a==='sym'||a==='pick')queueMicrotask(saveDraft34)
if(['drink33','sleep33','journal33','period'].includes(a)){S.uses34??={};S.uses34[a]=(S.uses34[a]||0)+1;save()}
if(a==='check33'&&!ui.open)back34='home';if(a.endsWith('35'))return buddyAction35(a,x)
if(a.endsWith('34'))return action34(a,x,action)
if(/^p[A-Z]/.test(a))return periodAction(a,x)
if(a.endsWith('33'))return handle33(a,x)
if(a==='schedule')mark33()
switch(a){
 case 'guide':onboarding(0);break
 case 'start32':setup.mode=+x;onboarding(+x===8?2:1);break
 case 'first32':{
 let start=value('first'),end=value('last')
 if(S.periods.some(r=>r.start!==start&&r.start<=(end||today)&&start<=(r.end||today))){$('#verr').textContent='Эти дни уже отмечены. Исправить их можно в истории месячных.';break}
 if(!start||start>today||end&&(end<start||end>today)){$('#verr').textContent='Проверьте начало и конец периода';break}
 Object.assign(setup,{start,end});onboarding(2);break}
 case 'unknown32':setup.mode=2;onboarding(2);break
 case 'goal32':setup.count=+x;onboarding(2);break
 case 'private32':setup.show=!setup.show;onboarding(2);break
 case 'finish32':S={...S,...setup,asked34:true,periods:setup.start?[{start:setup.start,end:setup.end},...S.periods.filter(r=>r.start!==setup.start)].sort((a,b)=>b.start.localeCompare(a.start)):S.periods};selected=today;offset=tab=0;save();cycle();break
 case 'library':library();break
 case 'article':{let [n,img,...texts]=articles[+x];sheet(n,'<img class="cover32" src="photos/'+img+'.jpg" alt="">'+texts.map(t=>'<p>'+t+'</p>').join('')+'<small>Материал для макета · медицинская проверка впереди</small>'+row('library','К библиотеке'));break}
 case 'ahead':forecastOffset=+x;forecast();break
 case 'read32':readDay(x);break
 case 'trends':trends();break
 case 'review32':review32();break
 case 'dismiss32':changes=[];redraw(true);break
 case 'swap32':{let t=changes[+x];if(!booked31(t.d).length&&(!t.alt||feasible(t.alt)))S.plan[t.d]=t.alt?.id||'rest';changes.splice(+x,1);redraw(true);review32();break}
 case 'prep':prepList();break
 case 'feeling':feeling=x;wish='';prepare();break
 case 'ready':c.api.closeSheet(ph);feeling='';prepId=action.slice(6);wish='';prepare();break
 case 'wish':wish=wishes[+x];prepare();break
 case 'preview32':{let slot=c.st.data.sessions.get(prepId);if(!mine(slot))return prepList();sheet('Что увидит тренер',sub(slot.who+' · '+date(slot.date)+' · '+slot.t)+title('«'+wish+'»')+'<p>Только для этой тренировки. Дневник и календарь не передаются.</p>'+btn('share32','Разрешить показ · демо')+row('ready:'+prepId,'Изменить'));break}
 case 'share32':if(!c.st.mine.has(prepId))return prepList();S.shared??={};S.shared[prepId]=wish;save();sheet('Пожелание сохранено','<p>В примере доступ действует для выбранной записи. Реальной отправки нет.</p>'+row('revoke32','Отозвать пожелание'));break
 case 'revoke32':delete S.shared[prepId];save();wish='';prepare();break
 case 'close':if($('#note33')&&return34==='day'){return34='';daily33()}else if($('#v_note')&&return34==='day')note33();else if(back34&&ui.querySelector('.answer33'))resume34();else ui.close();break
 case 'demo':phasePick();break
 case 'phase':S={...example32(+x),events34:S.events34,character34:S.character34};selected=today;month='2026-12';offset=0;tab=0;save();ui.close();if(c.st.screen==='home')c.show('home');else cycle();break
 case 'home':ui.close();c.show('home');break
 case 'tomonth':selected=today;month=today.slice(0,7);tab=1;cycle();break
 case 'cycle':selected=today;tab=0;cycle();break
 case 'tab':tab=+x;if(!tab)selected=today;month=selected.slice(0,7);redraw();break
 case 'move':month=isoDate(+month.slice(0,4),+month.slice(5)-1+(tab===2?12:1)*+x);redraw();break
 case 'month':month=x;tab=1;redraw();break
 case 'date':selected=x;month=x.slice(0,7);redraw();sheet(date(x),detail31(x)+row('tab:0','Сегодня'));break
 case 'dial31':selected=today;dial31();break
 case 'energy':{const r=S.log[today]??={};r.energy=[2,3,5][+x];save();let scroll=ph.querySelector('[data-part=scroll]'),y=scroll?.scrollTop||0;redraw();ph.querySelector('[data-part=scroll]').scrollTop=y;break}
 case 'prefs':if(S.follow34)S.reviewed34=true;prefs31();break
 case 'applied':case 'week':offset=x?+x:offset;tab=0;selected=today;cycle();$('#week31')?.scrollIntoView();break
 case 'count':S.count=+x;save();prefs31();break
 case 'aim':S.aim=x;save();prefs31();break
 case 'toggle':S[x]=!S[x];save();prefs31();break
 case 'field':sheet('Что вам ближе?',['',...new Set(all().map(s=>x==='teacher'?s.who:s.n))].map(v=>row('set:'+x+':'+v,v||'Без предпочтений')).join(''));break
 case 'set':if(x==='style'){S.style??={};S.style[info(today).idx]=y}else S[x]=y;save();prefs31();break
 case 'planweek':offset=+x;plan();break
 case 'log':return34='';journal(x);break
 case 'sym':{let n=draft.symptoms[x]=(draft.symptoms[x]+1||1)%4;b.textContent=x+(n?' · '+n:'');b.classList.toggle('on',!!n);break}
 case 'pick':draft[x]=y;for(let el of b.parentNode.children)el.classList.toggle('on',el===b);break
 case 'save':if(write()){undo34=null;redraw(true);if(return34==='day')daily33();return34=''}break
 case 'care':if(write()){redraw(true);c.openCare(x)}break
 case 'delete':sheet('Удалить отметки?',title(date(day))+btn('delete34','Удалить за этот день')+row('log:'+day,'Оставить'));break
 case 'period':openP();break
 case 'about':sheet(names[idx]+' фаза','<p>'+['Первый день месячных считается началом цикла. Если хочется, выберите лёгкое движение или отдых.','В первой части цикла развивается фолликул. Ориентируйтесь на свои силы и привычный уровень нагрузки.','Это оценка по предыдущим циклам. Календарь не может подтвердить овуляцию.','Период после овуляции до начала следующей менструации. Отмечайте настроение и сон, чтобы замечать личные изменения.'][idx]+'</p>'+row('log:'+today,'Как я сегодня?')+row('plan','Подобрать занятия'));break
 case 'why':sheet('Почему так?',title(summary(today))+(S.log[today]?.feedback==='Тяжело'?'<p>Вы отметили, что было тяжело. Даём приоритет более мягким занятиям.</p>':'')+'<p>'+coach31(today,S.show)+'</p><p>Сначала учитываем выполненные занятия, записи и ваш запас сил. На свободные дни подбираем места с учётом любимых занятий, тренера и времени. Сама фаза не определяет нагрузку.</p>'+row('log:'+today,'Уточнить самочувствие')+row('prefs','Настроить подбор')+row('week:0','Тренировки на две недели'));break
 case 'schedule':ui.close();if(c.st.data.dates.includes(x)){c.st.data.date=x;c.show('schedule')}else sheet(date(x),'<p>На эту дату расписание ещё не опубликовано.</p>');break
 case 'meeting351':ui.close();window.care33.open351(+x);break;
 case 'slot':{ui.close();let id=action.slice(5);c.api.openSheet(ph,c.api.bookingSheet(id,c.st));break}
 case 'plan':plan();break
 case 'replace':{
 let booked=booked31(x)
 sheet(date(x),booked.map(s=>session31(s,'Моя запись')).join('')+(booked.length?'<p>Изменить или отменить запись можно в её карточке.</p>':(check31(x).stop||check31(x).done?'<p>Предлагаем отдохнуть. Дополнительную тренировку не подбираем.</p>':all().filter(s=>s.date===x&&feasible(s)).map(s=>row('choose:'+s.id,s.n,s.t+' · '+s.who+' · в план')).join('')||'<p>Нет подходящих свободных мест.</p>')+row('rest:'+x,'Оставить для отдыха')+row('auto:'+x,'Вернуть автоматический подбор'))+row('schedule:'+x,'Расписание на день')+row('plan','К неделе'));break}
 case 'choose':case 'rest':case 'auto':{
 let d=a==='choose'?action.slice(7,17):x
 if(a==='auto')delete S.plan[d];else S.plan[d]=a==='rest'?'rest':action.slice(7)
 redraw(true);plan();break}
 case 'keep':for(let r of week31(offset))if(r.pick)S.plan[r.d]=r.pick.id;redraw(true);sheet('План сохранён','<p>Предложения отмечены в календаре. Места не заняты. Для записи выберите занятие и подтвердите её.</p>'+btn('applied','Посмотреть занятия'));break
 case 'stats':{
 let v=info(today),series=v?.cycles||[],logs=Object.values(S.log).filter(x=>x.energy)
 sheet('Мой ритм',sub('По вашим отметкам')+(series.length?title('В среднем '+avg(series)+' дн.')+'<p>Длина цикла от '+Math.min(...series)+' до '+Math.max(...series)+' дней · месячные в среднем '+v.bleed+' дн.</p>'+series.map((n,i)=>'<div class="stat">'+date(S.periods[i+1].start)+'<i style="width:'+Math.min(58,n*1.6)+'%"></i>'+n+'</div>').join(''):'<p>Для сравнения нужны даты нескольких циклов.</p>')+title('Самочувствие')+'<p>'+(logs.length?'Дней с отметкой энергии — '+logs.length+'. В среднем '+(logs.reduce((s,x)=>s+Number(x.energy),0)/logs.length).toFixed(1)+' из 5.':'Добавьте первую отметку энергии.')+'</p>'+Object.keys(S.log).sort().reverse().map(d=>row('log:'+d,date(d),summary(d))).join('')+row('pHistory','История месячных'));break}
 case 'widgets':location.href='widgets/';break;case 'legacyWidgets':sheet('Виджеты',sub('Примеры · без установки')+'<div class="vw">'+['Мой цикл','Сегодня','Моя неделя','Забота о себе','Мой ритм','Приватный'].map((t,j)=>'<div>'+t+'<strong>'+[(S.show&&info(today)?.idx>=0?info(today).day+' день':'Скрыто'),S.log[today]?.mood||'Как вы?',c.st.data.dates.slice(0,7).reduce((n,d)=>n+c.st.data.onDay(d).length,0)+' занятий',bridge30().water+' мл',c.st.data.nearest()?.n||'Отдых',flower('#fff')][j]+'</strong></div>').join('')+'</div>'+title('Напоминания')+reminders.map((t,j)=>row('notify:'+j,t,(S['n'+j]??(j!==1))?'Включено':'Выключено')).join('')+'<p>Пример на экране блокировки — «Загляните в свой день». Уведомления не отправляются.</p>');break
 case 'notify':S['n'+x]=!(S['n'+x]??(+x!==1));save();run('widgets');break
 case 'settings':settings();break
 case 'mode':S.mode=+x;S.show=false;redraw();settings();break
 case 'show':case 'soft':case 'evening':S[a]=!S[a];redraw();settings();break
 case 'fav':sheet('Направление',['',...new Set(all().map(s=>s.n))].map(n=>row('prefer:'+n,n||'Любое')).join(''));break
 case 'prefer':S.favorite=x;redraw();settings();break
 case 'export':{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));a.download='rhythm.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);break}
 case 'clear':sheet('Очистить историю?','<p>Удалятся даты, личные отметки и план календаря 3.5. Бронирования и данные раздела «Прогресс» сохранятся.</p>'+btn('erase','Удалить'));break
 case 'erase':S={log:{},periods:[],plan:{},mode:2};redraw();break
 }
}
function isoDate(y,m){return new Date(Date.UTC(y,m,1)).toISOString().slice(0,7)}
document.addEventListener('click',e=>{let b=e.target.closest('[data-v]');if(!b)return;e.stopImmediatePropagation();run(b.dataset.v,b)},true)
let drag
function track(e){
 if(!drag)return
 let {r,p}=drag,x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2
 let j=(Math.round(Math.atan2(x,-y)*p.length/2/Math.PI)+p.length)%p.length,d=iso(p.start,j)
 if(selected!==d&&info(d)?.idx>=0&&$('#dial')){selected=d;$('#dial').parentElement.outerHTML=ring(info(d));$('#day31').innerHTML=detail31(d)}
}
document.addEventListener('pointerdown',e=>{if(e.target.closest('#dial')){drag={r:$('#dial').getBoundingClientRect(),p:info(selected)};track(e)}})
document.addEventListener('pointermove',track)
for(let t of ['pointerup','pointercancel'])document.addEventListener(t,()=>drag=null)
document.addEventListener('keydown',e=>{if(e.target.id==='dial'&&['ArrowLeft','ArrowRight'].includes(e.key)){let nextD=iso(selected,e.key==='ArrowRight'?1:-1);if(!(info(nextD)?.idx>=0))return;selected=nextD;dial31();$('#dial')?.focus()}})
document.addEventListener('vc-reset',()=>{Buddy.reset();sessionStorage.removeItem(privacyKey351);prepId=wish=feeling='';setup={};previous35='';draft35=null;for(let k of Object.keys(sessionStorage))if(k.startsWith('client352.verdance35demo')||k.startsWith('client352.verdance243.order.')||k==='client352.verdance35notes')sessionStorage.removeItem(k);sessionStorage.removeItem(helloKey);undo34=undoPeriod=undefined;selected34.clear();back34=return34='';draft={};periodDraft=null;ui.innerHTML='';changes=[];S={mode:8,log:{},plan:{},periods:[]};ui.close()})
window.v30={view,paint,run}
document.addEventListener('click',e=>{
 let item=e.target.closest('[data-care]')
 if(!item||!['zcycle','zdiary262'].includes(item.dataset.care))return
 e.stopImmediatePropagation()
 document.querySelectorAll('dialog[open]').forEach(x=>x.close())
 if(item.dataset.care==='zcycle')cycle();else journal(today)
},true)

let selected34=new Set(),back34='',return34='',scene34=query.get('moment')||'',undo34
const tones34=['Хочу отдохнуть','В обычном ритме','Много энергии']
const tone34=v=>v?tones34[v<3?0:v>3?2:1]:''
const events34=['registration','purchase','booking']
function milestone34(id){Buddy.grow(id);
 if(!events34.includes(id))return
 S.events34??=[]
 if(S.events34.includes(id))return
 S.events34.push(id);save()
 window.dispatchEvent(new CustomEvent('verdance:growth',{detail:{id}}))
}
let draft35,previous35
function garden35(id){
 const t=draft35=Buddy.find(id||Buddy.current().id)
 const locked=!Buddy.live(), isStart=t===Buddy.list[0]
 sheet('Мой спутник','<div class="garden35">'+Buddy.art(t)+sub(t.mood)+title(t.name)+'<p>'+t.line+'</p></div>'+
 '<div class="steps35">'+Buddy.labels.map((v,i)=>'<span class="'+(Buddy.done(i)?'yes35':'')+'">'+(Buddy.done(i)?'✓ ':'')+v+'</span>').join('')+'</div>'+
 (locked?'<small>После регистрации, покупки и первой записи можно выбрать спутника. Сейчас доступна примерка.</small>':'<small>Все три шага пройдены. Выберите, кем станет Росточек.</small>')+
 '<div class="family35">'+Buddy.list.map(x=>B('try35:'+x.id,Buddy.art(x)+x.name,'','aria-pressed="'+(x===t)+'"')).join('')+'</div>'+
 btn('accept35',isStart?'Вернуться · '+Buddy.list[0].name:locked?'Примерить · '+t.name:'Выбрать · '+t.name)+row('wall35','На виджетах','Открыть примеры')+row('lab35','Все сценарии 3.5'))
}
function buddyAction35(a,x){
 if(a==='unlock35'){c.api.closeSheet(ph);previous35='';garden35()}
 if(a==='garden35'){previous35=ui.open?ui.innerHTML:'';garden35()}
 if(a==='try35')garden35(x)
 if(a==='accept35'){
 Buddy.choose(draft35.id)
 if(previous35){ui.innerHTML=previous35;previous35="";ui.scrollTop=0;ui.querySelectorAll('.talk35').forEach(el=>{el.outerHTML=Buddy.line(Buddy.current().line,el.classList[1])})}
 else ui.close()
 refresh33();document.querySelectorAll('.friendProgress35').forEach(e=>e.innerHTML=Buddy.line(Buddy.live()?'Выбрать спутника':'Мой рост · '+Buddy.stage()+' из 3','mini35'))
 }
 if(a==='wall35'){location.href='widgets/?try='+encodeURIComponent(draft35.id)}
 if(a==='lab35')location.href='review.html'
}

function guide34(){
 const s=booked31(today)[0],r=check31(today),log=S.log[today]||{},next=week31(0).concat(week31(7)).find(x=>x.pick)?.pick
 let g={id:'day',heading:'Ваш день',copy:focus31(today,S.show),slot:s||(!r.stop&&!r.low?next:null),action:'',label:''}
 if(S.hide34)return {...g,id:'private',heading:'Сегодня в студии',copy:'Личные подсказки скрыты.',slot:null,action:'schedule:'+today,label:'Открыть расписание'}
 if(scene34==='evening')return {...g,id:'evening',heading:'Итоги дня',copy:summary(today)+(log.feedback?' · Нагрузка — '+log.feedback:''),slot:null,action:'journal33',label:'Записать в дневник'}
 if((scene34==='after'||r.done)&&!r.stop)return {...g,id:'after',heading:log.feedback?'Спасибо за отметку':'Как прошло занятие?',copy:log.feedback?'Нагрузка · '+log.feedback+'. Учтём это в подборе.':'Какой была нагрузка сегодня?',slot:null,action:log.feedback?'report34':'',label:'Итоги недели'}
 if(!log.energy&&!S.follow34&&!S.skipped34&&!r.stop&&!s)return {...g,id:'morning',heading:'Сколько у вас сил?',copy:'Подберём комфортный темп на сегодня.',slot:null,action:'check33',label:'Ответить'}
 if(r.stop||r.low)return {...g,id:'rest',heading:'Можно отдохнуть',action:s&&!r.stop?'ready:'+s.id:'week:0',label:s&&!r.stop?'Пожелание тренеру':'Посмотреть другие дни'}
 if(s)return {...g,id:'before',heading:scene34==='before'?'До занятия 1 ч 20 мин':'Вы уже записаны',copy:'Как хотите заниматься? Можно заранее передать тренеру пожелание.',action:'ready:'+s.id,label:'Выбрать нагрузку'}
 if((S.follow34||Date.now()-(S.created34||Date.now())>=604800000)&&!S.reviewed34)return {...g,id:'review',heading:'Как вам такой ритм?',copy:'План на неделю — '+target31()+' зан. Хотите изменить частоту?',action:'review34',label:'Оценить неделю'}
 return {...g,heading:S.show&&info(today)?.idx>=0?phases31[info(today).idx][2]:next?'Подойдёт вам':'Ваш день'}
}
window.verdance34={consent351,
 growth:milestone34,
 water(i){S.water34=i;save()},
 companion:()=>({...Buddy.widget(),canChoose:Buddy.live()}),
 widget:Buddy.widget,
 prompt:()=>({...guide34(),slot:undefined}),
 registered(){Buddy.reset();S={created34:Date.now(),mode:8,plan:{},periods:[],log:{},new34:true};milestone34('registration');sessionStorage.removeItem(helloKey)},
 first(){if(S.new34&&!S.goalAsked34){mark33();return goal34()}if(fresh33()){mark33();greet33(true)}},
 limits(){return S.limits34},limited(){S.limits34=true;save()}
}
function goal34(){sheet('Что для вас важно?',sub('Моя цель')+['Регулярность','Сила','Гибкость'].map(t=>row('goal34:'+t,t)).join('')+row('goal34','Пропустить'))}
function feedback34(){return '<div class="vpills">'+['Легко','Комфортно','Тяжело'].map(t=>B('feedback34:'+t,t)).join('')+'</div>'}
function home34(){
 let g=guide34(),i=S.show&&!S.hide34?info(today)?.idx??-1:-1
 let ref=i>=0?dot(i)+(info(today).recorded?'':'Прогноз · ')+names[i]+' фаза · день '+info(today).day:'Мой календарь'
 return '<div class="v3 vpick"><div class="vflex">'+B('cycle',ref+' ›','vphase')+B('hide34',S.hide34?'Показать':'Скрыть','vlink')+'</div>'+title(g.heading)+(S.hide34?'<p>'+g.copy+'</p>':Buddy.line(g.copy,'tip35'))+(g.slot?session31(g.slot):'')+(g.action?btn(g.action,g.label):g.id==='after'?feedback34():'')+(S.hide34?'':('<div class="vflex">'+B('daily33','Мой день ›','vlink')+B('why','Почему так?','vlink')+'</div>'+fast34()+row('plan','Составить мою неделю','Выбрать дни и занятия')+reviewCTA()))+'</div>'
}
function fast34(){
 let a=[['drink33','Вода +250 мл',bridge30().water+' мл сегодня'],['sleep33','Сон',sleepLabel33()],['journal33','Дневник',S.note34!=null?'Черновик':S.log[today]?.note?'Изменить':'Добавить'],[S.mode===8?'settings':'period','Месячные',S.mode===8?'Настроить':currentPeriod()>=0?'Закончились?':'Отметить']]
 return '<div class="tools33">'+a.sort((x,y)=>(S.uses34?.[y[0]]||0)-(S.uses34?.[x[0]]||0)).map(([k,t,d])=>B(k,t+'<small>'+d+'</small>')).join('')+'</div>'
}
function report34(){
 let w=week31(0),days=w.filter(x=>x.d<=today),done=w.reduce((n,x)=>n+x.done,0),taken=w.reduce((n,x)=>n+x.sessions.length,0)
 let marked=days.filter(x=>S.log[x.d]?.energy).length
 sheet('Моя неделя',sub('7–13 декабря')+title(done+' из '+target31()+' тренировок')+'<p>Впереди по записи · '+taken+'. Дней с отметкой самочувствия · '+marked+'.</p><p>'+(done+taken>=target31()?'Записей достаточно для цели. Оставьте время на восстановление.':'Можно выбрать ещё '+(target31()-done-taken)+' зан. в удобные дни.')+'</p>'+row('plan','Посмотреть план')+row('trends','Мои наблюдения')+row('review34','Подходит ли такой ритм?'))
}
function reviewWeek34(){
 let list=week31(offset).filter(r=>r.pick),a=c.st.data.account,p=a.current,chosen=list.filter(r=>selected34.has(r.pick.id)),un=p?.status==='unlimited'
 let ok=!!p&&chosen.length&&(un||p.left>=chosen.length)&&chosen.every(r=>a.canBook(r.pick.id)&&feasible(r.pick))&&!c.issue
 sheet('Запись на неделю',sub(offset?'14–20 декабря':'7–13 декабря')+list.map(({pick:s})=>B('select34:'+s.id,'<span>'+fmt31(s.date)+' · '+s.t+'<small>'+s.n+' · '+s.who+'</small></span><i>'+(selected34.has(s.id)?'✓':'○')+'</i>','vr pick34','aria-pressed="'+selected34.has(s.id)+'"')).join('')+
 (p?row('pass34',esc(p.title),un?'Безлимит':'Осталось посещений · '+p.left):row('profile34','Выбрать абонемент'))+
 (ok?'<p>'+(un?'Без списания посещений':'Спишется '+chosen.length+' · останется '+(p.left-chosen.length))+'</p>'+btn('commit34','Подтвердить запись · '+chosen.length):'<p>'+(chosen.length?'Проверьте абонемент, остаток и доступность мест. Записи пока не изменены.':'Отметьте подходящие занятия.')+'</p>')+row('plan','Изменить дни'))
}
function commit34(){
 let a=c.st.data.account,ids=week31(offset).filter(r=>r.pick&&selected34.has(r.pick.id)).map(r=>r.pick.id)
 if(!ids.length||ids.length!==selected34.size||c.issue||!ids.every(id=>a.canBook(id)&&feasible(c.st.data.sessions.get(id)))||a.current.status!=='unlimited'&&a.current.left<ids.length)return reviewWeek34()
 let added=[]
 for(let id of ids){if(!a.change(id,true)){added.forEach(i=>a.change(i,false));return reviewWeek34()}added.push(id)}
 milestone34('booking');selected34.clear();redraw(true)
 sheet('Вы записаны',added.map(i=>session31(c.st.data.sessions.get(i),'Моя запись')).join('')+row('ready:'+ids[0],'Пожелание тренеру')+btn('close','Готово'))
}
function saveDraft34(){
 if(!ui.open)return
 if($('#note33'))S.note34=$('#note33').value
 if($('#v_note')){for(let el of ui.querySelectorAll('input,textarea'))draft[el.id.slice(2)]=el.value;S.drafts34??={};S.drafts34[day]=structuredClone(draft);if(day===today)S.note34=draft.note}
 save()
}
ui.addEventListener('input',saveDraft34)
function resume34(){
 let f=back34;back34=''
 if(f==='note')return note33()
 if(f==='daily')return daily33()
 if(f==='home')return ui.close()
 return daily33()
}
function answer34(n){
 let r=today33()
 if(n===2&&(r.mood==='Плохо'||r.mood==='Усталость'||check31(today).stop))return sheet('Как вы сейчас?',title('Много энергии')+'<p>В дневнике есть отметка о плохом самочувствии или усталости. Оставить обе отметки? При подборе учтём симптомы.</p>'+btn('both34','Оставить обе')+row('fullToday34','Уточнить в дневнике'))
 applyEnergy34(n)
}
function applyEnergy34(n){
 const prior=week31(0).concat(week31(7));undo34={...today33()};today33().energy=[2,3,5][n];changes=[];save33();diffPlan(prior,'energy');resume34()
}
function action34(a,x,raw){
 switch(a){
 case 'both34':return applyEnergy34(2)
 case 'fullToday34':back34='';return journal(today)
 case 'undoEnergy34':if(undo34){if(undo34.energy)today33().energy=undo34.energy;else delete today33().energy;changes=[];undo34=null;save33();daily33()}return
 case 'hide34':S.hide34=!S.hide34;save();return refresh33()
 case 'feedback34':today33().feedback=x;save33();return
 case 'goal34':S.goalAsked34=true;if(x)S.aim=x;save33();return greet33(true)
 case 'review34':return sheet('Подходит такой ритм?',title(target31()+' зан. в неделю')+row('same34','Да, оставить')+row('prefs','Изменить план'))
 case 'same34':S.reviewed34=true;save33();return
 case 'report34':return report34()
 case 'select34':{let id=raw.slice(9);selected34.has(id)?selected34.delete(id):selected34.add(id);return reviewWeek34()}
 case 'reviewWeek34':selected34=new Set(week31(offset).filter(r=>r.pick).map(r=>r.pick.id));return reviewWeek34()
 case 'commit34':if(!S.limits34)return sheet('Перед первой записью',title('Есть ограничения движений?')+'<p>Можно добавить их для себя. Тренер увидит только то, что вы отдельно разрешите.</p>'+row('limits34','Добавить ограничение')+btn('continue34','Продолжить запись'));return commit34()
 case 'limits34':ui.close();return c.openCare('zhealth')
 case 'continue34':S.limits34=true;save();return reviewWeek34()
 case 'profile34':ui.close();return c.show('profile')
 case 'pass34':return sheet('Абонемент',[...c.st.data.account.purchases.values()].map(p=>row('use34:'+p.id,esc(p.title),p.status==='unlimited'?'Безлимит':'Остаток · '+p.left)).join('')+row('backWeek34','Назад'))
 case 'use34':c.st.data.account.selected=raw.slice(6);return reviewWeek34()
 case 'backWeek34':return reviewWeek34()
 case 'delete34':undo34=null;delete S.log[day];if(S.drafts34)delete S.drafts34[day];if(day===today)delete S.note34;redraw(true);return
 case 'water34':ui.close();return c.openCare('waterprefs')
 case 'cycleYes34':S.asked34=true;save();return onboarding(0)
 case 'cycleNo34':S.asked34=true;S.mode=8;save33();return
 }
}

S.created34??=Date.now();if(query.get('demo')==='new'){Buddy.reset();S={created34:Date.now(),new34:true,mode:8,log:{},plan:{},periods:[]};milestone34('registration')}
if(scene34==='before'&&!booked31(today).length){let s=all().find(s=>s.date===today&&feasible(s)&&c.st.data.account.canBook(s.id));if(s)c.st.data.change(s.id,true)}
if(scene34==='review')S.follow34=true
if(query.has('phase')&&days[query.get('phase')])S={...example32(+query.get('phase')),events34:S.events34,character34:S.character34}
if(locked351())hide351(S);sync33();save();if(query.get('screen')==='cycle')cycle();else paint();if(query.get('week')==='2')run('week:7')
if(['guide','trends','ahead:0','prep','library','energy:0','plan','period'].includes(query.get('demo')))run(query.get('demo'))
if(query.get('demo')==='phases')phasePick();else if(query.get('demo')==='journal')run('journal33');else if(query.get('demo')==='garden')run('garden35');else if(query.get('demo')==='new')goal34();else if(query.get('demo')==='report')report34();else if(query.get('demo')==='day')daily33()
else if(query.get('demo')==='actions')tools33()
else if(!scene34&&c.st.screen==='home'&&!query.get('demo'))day33.first();else if(query.get('demo')==='first'){mark33();greet33(true)}
})()

// 3.5.2. Не смещать лист после касания. При клавиатурном переходе
// открыть всю рамку выбранного действия ниже закреплённой шапки.
;(()=>{
 let keyboard=false
 document.addEventListener('keydown',e=>{if(e.key==='Tab')keyboard=true},true)
 document.addEventListener('pointerdown',()=>{keyboard=false},true)
 document.addEventListener('focusin',e=>{
  const target=e.target, sheet=target.closest('dialog.vsheet[open]')
  if(!keyboard||!sheet||target.closest('header'))return
  requestAnimationFrame(()=>{
   if(target!==document.activeElement||!sheet.open||!target.matches(':focus-visible'))return
   const box=sheet.getBoundingClientRect(),r=target.getBoundingClientRect()
   const top=(sheet.querySelector('header')?.getBoundingClientRect().bottom||box.top)+6
   const bottom=Math.min(innerHeight,box.bottom)-6
   const delta=r.top<top?r.top-top:r.bottom>bottom?Math.min(r.top-top,r.bottom-bottom):0
   if(delta)sheet.scrollBy({top:delta,behavior:'instant'})
  })
 },true)
})()
