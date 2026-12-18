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
const pic=v=>'<img class="thumb" src="photos/'+v+'.jpg" alt="">'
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
 (next&&who>0&&c.st.mine.size?B('talkslot:'+next.id,avatar(who)+'<span>Написать тренеру<small>'+esc(next.who)+' · '+esc(next.n)+'</small></span>'+icon('chat'),'coachToday'):'')+row26('zdiary262','Личный дневник','Сон и самочувствие')+meet26(0)
}
function waterView(screen){
 const bars=[...(state.waterPast??(u.visits?.length?[1250,1700,1450,1900,1550,1750]:[0,0,0,0,0,0])),sumWater()]
 screen('Дневник воды', (state.waterDay?tag('Демо · '+date(iso(7+state.waterDay))):'')+aqua(true)+h('Добавить воду')+'<div class="sizes24">'+[150,250,350,500].map(n=>B('pour:'+n,n+' мл','opt')).join('')+'</div><div class="own24"><input type="number" step="1" min="1" max="2000" inputmode="numeric" id="ownWater" placeholder="Другой объём, мл" aria-label="Объём в миллилитрах">'+B('pour:0','Добавить','opt sel')+'</div>'+
 h('Последние 7 дней')+p('В среднем '+Math.round(bars.reduce((s,n)=>s+n,0)/7)+' мл в день'+(state.goal?' · Цель выполнена '+bars.filter(n=>n>=state.goal).length+' из 7 дней':''))+'<div class="waterbars">'+bars.map((n,j)=>'<div><small>'+liters(n)+'</small><i style="height:'+Math.round(70*n/Math.max(1,...bars))+'px"></i>'+['Вт','Ср','Чт','Пт','Сб','Вс','Пн'][(j+(state.waterDay||0))%7]+'</div>').join('')+'</div>'+
 line('waterprefs','Моя цель и порция',(state.goal?liters(state.goal)+' л':'Без цели')+' · '+state.portion+' мл')+line('wateralert','Напоминания','Мой ритм')+line('waterNext','Начать следующий день · демо','Только для дневника воды')+
 h('Сегодня')+(state.drinks.length?state.drinks.map(([t,n],j)=>'<div class="drink24">'+t+'<b>'+n+' мл</b>'+B('erase:'+j,'Удалить')+'</div>').reverse().join(''):p('Пока нет записей.')))
}

const row26=(a,t,d='')=>B(a,'<span>'+t+(d?'<small>'+d+'</small>':'')+'</span>'+icon('more'),'v26row')
const note26=t=>'<p class="v26note">'+t+'</p>'
const hero26=(a,over,t,sub,cls='',extra='')=>B(a,extra+'<small>'+over+'</small><strong>'+t+'</strong><span>'+sub+icon('more')+'</span>','v26hero '+cls)
const lines26='<svg class="spark" viewBox="0 0 160 160" fill="none" stroke="#f8d8a2" stroke-width=".7">'+Array.from({length:22},(_,j)=>'<ellipse cx="80" cy="80" rx="33" ry="76" transform="rotate('+j*8.18+' 80 80)"/>').join('')+'</svg>'
const field26=(k,t,v,type='text',more='')=>'<label class="f26">'+t+'<input id="'+k+'" type="'+type+'" value="'+esc(String(v))+'" '+more+'></label>'
const check26=(k,t,on)=>'<label class="f26"><input type="checkbox" id="'+k+'" '+(on?'checked':'')+'>'+t+'</label>'
const select26=(k,t,items,val)=>'<label class="f26">'+t+'<select id="'+k+'">'+items.map(n=>'<option '+(n==val?'selected':'')+'>'+esc(String(n))+'</option>').join('')+'</select></label>'
const val26=k=>$('#'+k).value.trim(),checked26=k=>$('#'+k).checked
const duration26=n=>Math.floor(n/60)+' ч '+String(n%60).padStart(2,'0')+' мин'
const mins26=t=>Number(t.slice(0,2))*60+Number(t.slice(3))
const diff26=(a,b)=>(mins26(b)-mins26(a)+1440)%1440
const goals26=['Регулярность','Сила','Гибкость','Выносливость','Восстановление','Осанка','Больше движения','Своя цель']
const kinds26=['Прогулка','Дома','Бег','Отдых','Своя активность']
const types26=['Травма','Заболевание','Особое состояние','Личная особенность','Рекомендация специалиста']
const events26=[{name:'Женский завтрак',day:12,time:'11:00',place:'Гостиная студии',cost:2500,free:4,desc:'Завтрак за общим столом, знакомство с участницами клуба и беседа с Анной о привычках, которые помогают оставаться в движении. В стоимость входят завтрак и напитки.'},{name:'Знакомство с клубом',day:12,time:'16:00',place:'Зал 1',cost:0,free:7,desc:'Знакомимся с тренерами и направлениями. Можно задать вопросы о первой тренировке и осмотреть залы.'},{name:'Утро с тренером',day:19,time:'10:00',place:'Зал 2',cost:1200,free:0,desc:'Небольшой мастер-класс с Ксенией. Если место освободится, вы сможете подтвердить участие.'}]
const fresh26=()=>({weeks:8,from:iso(7),checks:[],sleep:{start:'23:40',end:'07:15',quality:'Хорошо',nap:0,goal:8,alert:false},personal:[],day:7,items:[{d:8,time:'17:30',name:'Прогулка',kind:'Прогулка',minutes:40,remind:false}],orders:[null,'paid'],prefs:['Спокойно','Обычно','Поактивнее','Обычно'],useCycle:false})
let z=fresh26()
document.addEventListener('vc-reset',()=>{z=fresh26()})
const sleepM=()=>diff26(z.sleep.start,z.sleep.end)+z.sleep.nap
const sleepCard=()=>hero26('zsleep','Сон сегодня',duration26(sleepM()),z.sleep.start+' — '+z.sleep.end+' · '+z.sleep.quality,'night')
const meet26=i=>{const e=events26[i];return hero26('zevent:'+i,'VÉRDANCE Community',e.name,e.day+' декабря · '+e.time+' · '+(z.orders[i]==='paid'?'Билет':e.free===0?'Лист ожидания':e.cost?e.cost+' ₽':'Бесплатно'),'meet '+(i===1?'alt':i===2?'third':''))}
const count26=()=>vis().filter(x=>x.iso>=z.from).length+z.items.filter(x=>x.done&&iso(x.d)>=z.from&&x.kind!=='Отдых').length
const progress26=()=>{let m=z.weeks*u.frequency,n=count26();return hero26('zgoal','Моя цель · '+z.weeks+' нед.',esc(u.goal||'Выберите цель'),n+' из '+m+' занятий · '+Math.min(100,Math.round(n*100/m))+'%','',lines26).replace('</strong>','</strong><i class="v26track"><i style="width:'+Math.min(100,n*100/m)+'%"></i></i>')}
ph.addEventListener("input",e=>{if(e.target.id==="note262")u._pending262=true})
const lab='b'
document.documentElement.dataset.lab=lab
let selected262=lab==='a'?0:7,diaryDay=7
const bookKey='client352.verdance35notes'
let book={},drafts={},editing={},removing=null,notice='',volatile=false
if(lab==='b')try{
 const saved=sessionStorage.getItem(bookKey)
 if(saved&&query.get('client')==='new')sessionStorage.removeItem(bookKey)
 else if(saved){
 const t=JSON.parse(saved)
 if(!t||Array.isArray(t)||typeof t!=='object'||!Object.entries(t).every(([d,list])=>/^[1-7]$/.test(d)&&Array.isArray(list)&&list.every(n=>typeof n?.text==='string'&&n.text.length<=1000&&typeof n.time==='string')))throw Error()
 book=t;z.diaryEnabled=true}
}catch{volatile=true}
function persistBook(){
 try{sessionStorage.setItem(bookKey,JSON.stringify(book));volatile=false}
 catch{volatile=true;try{sessionStorage.removeItem(bookKey)}catch{}}
}
function clearBook(){
 book={};drafts={};editing={};removing=null;notice='';u._pending262=false;z.diaryEnabled=false;state.notes={};u.diary=''
 try{sessionStorage.removeItem(bookKey)}catch{}
}
document.addEventListener('vc-reset',clearBook);c.clearBook=clearBook
ph.addEventListener('input',e=>{
 if(lab==='b'&&e.target.id==='note262'){
 drafts[diaryDay]=e.target.value;notice=''
 ph.querySelector('.save262 small').textContent=e.target.value.length+' / 1000'
 }
})
function notesUI(){
 const d=diaryDay, list=book[d]||[], edit=editing[d]!=null
 return '<section class="bookB"><label>'+(edit?'Редактирование записи':'Новая запись')+
 '<textarea id="note262" maxlength="1000" placeholder="Как прошёл день? Что хочется запомнить?">'+esc(drafts[d]||'')+'</textarea></label>'+
 '<div class="save262"><small role="status">'+(notice||((drafts[d]||'').length+' / 1000'))+'</small>'+(edit?'<button data-book="cancel">Отмена</button>':'')+B('zsave262',edit?'Сохранить':'Добавить запись')+'</div>'+
 (volatile?'<small>Хранилище недоступно. Записи исчезнут при обновлении страницы.</small>':'')+
 list.map((r,i)=>'<div class="paperB"><time>'+esc(r.time)+'</time><p>'+esc(r.text)+'</p><div>'+
 (removing===i?'Удалить запись? <button data-book="keep">Нет</button><button data-book="remove" data-n="'+i+'">Удалить</button>':
 '<button data-book="edit" data-n="'+i+'">Изменить</button><button data-book="ask" data-n="'+i+'">Удалить</button>')+'</div></div>').join('')+
 '<small>Демо · Записи доступны в этой вкладке. Тренеру они не отправляются.</small></section>'
}
function addNoteB(t,d=diaryDay,quick=false){
 if(!diaryOk()||!t.trim()||t.length>1000)return
 const list=book[d]??=[]
 const i=editing[d]
 if(quick){if(i!=null)editing[d]++;list.unshift({text:t.trim(),time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})});removing=null;persistBook();return}
 if(i!=null)list[i].text=t.trim()
 else list.unshift({text:t.trim(),time:new Date().toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})})
 delete drafts[d];delete editing[d];removing=null;notice='Сохранено';persistBook()
}
ph.addEventListener('click',e=>{
 const btn=e.target.closest('[data-book]')
 if(!btn||lab!=='b'||!diaryOk())return
 const d=diaryDay,i=+btn.dataset.n,a=btn.dataset.book
 notice='';removing=null
 if(a==='ask')removing=i
 if(a==='remove'){
 book[d].splice(i,1)
 if(editing[d]===i){delete editing[d];delete drafts[d]}else if(editing[d]>i)editing[d]--
 persistBook();notice='Запись удалена'
 }
 if(a==='edit'){
 if(drafts[d]?.trim()&&!confirm('Заменить несохранённый текст выбранной записью?'))return
 editing[d]=i;drafts[d]=book[d][i].text
 }
 if(a==='cancel'){delete drafts[d];delete editing[d]}
 panel262(ph.querySelector('.schedule-tabs'),'diary')
 if(a==='edit'){const t=ph.querySelector('#note262');t.focus();t.scrollIntoView({block:'center'})}
})

const diaryOk=()=>lab==='b'?z.diaryEnabled===true:z.diaryEnabled===true||!!(u.enabled&&u.consent&&!z.diaryOff)
const ds262=d=>Math.round((Date.parse(d)-Date.parse(iso(7)))/86400000)+7
const markers262={studio:'Студия',personal:'Личное',event:'Встреча'}
function records262(){
 const rows=[]
 for(const x of booked())rows.push({kind:'studio',day:ds262(x.date),time:x.t,title:x.n,detail:x.who,img:x.img,attrs:'data-a="slot" data-i="'+x.id+'"'})
 for(const x of vis())rows.push({kind:'studio',day:ds262(x.iso),time:'',title:x.name,detail:'Завершено',img:image[x.name]||'mat',attrs:'data-care="visits"',past:true})
 z.items.forEach((x,j)=>rows.push({kind:'personal',day:x.d,time:x.time,title:x.name,detail:x.done?'Выполнено':x.minutes+' мин',attrs:'data-care="zitem:'+j+'"'}))
 events26.forEach((x,j)=>{if(z.orders[j]==='paid')rows.push({kind:'event',day:x.day,time:x.time,title:x.name,detail:'Билет',img:j===0?'reception':'hall',attrs:'data-care="zevent:'+j+'"'})})
 return rows.sort((a,b)=>a.day-b.day||a.time.localeCompare(b.time))
}
function dateKey262(b){return ds262(new Date(Date.UTC(+b.dataset.y,+b.dataset.m,+b.dataset.d)).toISOString().slice(0,10))}
const captions={studio:'Студия',personal:'Личное',event:'Встреча'}
const shortday=d=>d===7?'Сегодня':d===8?'Завтра':date(iso(d))
function entry(r,layout){
 const attrs=r.attrs.replace('data-a="slot" data-i="','data-care="slot:')
 const picture=r.img?'<img alt="" src="photos/'+r.img+'.jpg">':'<span class="walk"><svg width="35" height="35" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.25"><path d="M8 32Q12 17 30 9M12 24Q7 8 34 6Q33 32 12 27"/></svg></span>'
 const when=[layout==='focus'?shortday(r.day):'',r.time,r.detail].filter(Boolean).join(' · ')
 if(layout==='timed')return '<button class="timed" '+attrs+'><time>'+ (r.time||'✓')+'</time><i class="'+r.kind+'"></i><span><b>'+esc(r.title)+'</b><small>'+esc(r.detail)+' · '+captions[r.kind]+'</small></span>'+icon('more')+'</button>'
 return '<button '+attrs+' class="focus">'+picture+'<span><b>'+esc(r.title)+'</b><small>'+esc(when)+'</small></span>'+icon('more')+'</button>'
}
function daily(d){
 const visible=records262().filter(r=>r.day===d)
 return visible.map(r=>entry(r,'timed')).join('')||'<p class="emptyLab">На этот день планов пока нет</p>'
}
function chooseDay(d){
 if(lab==='a'){go('zdaylab:'+d);return}
 selected262=d;refresh262();window.v30?.paint()
}
function agenda(wrap,rows){
 const day=selected262||7
 const future=rows.filter(x=>x.day>=7&&!x.past)
 const headed='<div class="agendahead"><b>'+shortday(day)+'</b>'+B('zadd262:'+day,'Добавить '+icon('plus'))+'</div>'
 if(lab==='a'){
 wrap.innerHTML=future.length?entry(future[0],'focus'):B('zplan','Запланировать занятие','link262')
 }else if(lab==='b'){
 wrap.innerHTML=headed+daily(day)
 }else{
 const pages=Array.from(new Set([day,...future.map(x=>x.day)])).sort((a,b)=>a-b)
 wrap.innerHTML='<div class="rail">'+pages.map(d=>{
 const items=rows.filter(r=>r.day===d&&!r.past)
 const img=items.find(r=>r.img)?.img||'hall'
 return '<button data-care="zdaylab:'+d+'" data-card="'+d+'" style="background-image:linear-gradient(95deg,#180e0bd6,#13040730),url(photos/'+img+'.jpg)"><small>'+shortday(d)+' '+icon('more')+'</small><b>'+esc(items[0]?.title||'Свободный день')+'</b><span>'+esc(items.length?[items[0].time,items[0].detail].join(' · '):'Добавить в план')+(items.length>1?' &nbsp; +'+(items.length-1):'')+'</span></button>'
 }).join('')+'</div>'
 const rail=wrap.firstChild
 const active=rail.querySelector('[data-card="'+day+'"]')
 rail.scrollLeft=active.offsetLeft-20
 rail.onscroll=()=>{const nearest=[...rail.children].reduce((a,b)=>Math.abs(a.offsetLeft-rail.scrollLeft)<Math.abs(b.offsetLeft-rail.scrollLeft)?a:b);selected262=+nearest.dataset.card;ph.querySelectorAll('.week .day').forEach(cell=>cell.setAttribute('aria-pressed',String(dateKey262(cell)===selected262)))}
 }
}

window.bridge30=()=>({water:sumWater(),sleep:sleepM(),selected:selected262,records:records262(),book})
function refresh262(){
 const rows=records262(),wrap=ph.querySelector('#list262')
 for(const cell of ph.querySelectorAll('.day[data-a=day],.ym i[data-d]')){
  const n=dateKey262(cell),kinds=[...new Set(rows.filter(r=>r.day===n).map(x=>x.kind))]
  if(cell.closest('.ym')){cell.classList.toggle('has262',!!kinds.length);continue}
  cell.querySelector('.bk')?.remove()
  let marks=cell.querySelector('.marks262')
  if(!marks){marks=document.createElement('span');marks.className='marks262';cell.append(marks)}
  marks.innerHTML=kinds.map(k=>'<i class="'+k+'"></i>').join('')
  cell.dataset.original??=cell.getAttribute('aria-label').split(', запись:')[0]
  cell.setAttribute('aria-label',[cell.dataset.original,...kinds.map(k=>markers262[k])].join(', '))
  if(cell.closest('.week'))cell.setAttribute('aria-pressed',String(selected262===n))
 }
 if(wrap)agenda(wrap,rows)
 const tabs=ph.querySelector('.schedule-tabs')
 if(tabs&&tabs.dataset.mode){
const prev=ph.querySelector('#note262')?.value
panel262(tabs,tabs.dataset.mode)
if(prev!=null&&ph.querySelector('#note262')&&u._pending262)ph.querySelector('#note262').value=prev
}
}
function panel262(tabs,mode){
 const diary=tabs.querySelector('[data-panel=diary]')
 if(lab==='c'&&!diary.querySelector('svg'))diary.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="17" height="17" stroke-width="1.5"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 3v18m3-13h6m-6 4h5"/></svg>Дневник'

 const scr=tabs.parentElement
 tabs.dataset.mode=mode
 tabs.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.panel===mode)))
 const box=scr.querySelector('.box262')
 for(const child of scr.children)if(!child.matches('.sc-head,.schedule-tabs,.box262'))child.classList.toggle('hide262',mode!=='studio')
 scr.querySelector('.sc-head button').classList.toggle('hide262',mode!=='studio')
 box.hidden=mode==='studio'
 if(mode==='events')box.innerHTML=events26.map((e,j)=>meet26(j)).join('')
 if(mode==='studio')box.innerHTML=''
 if(mode!=='diary')return
 const dateMenu=Array.from({length:7},(_,j)=>'<button data-dd="'+(j+1)+'" aria-pressed="'+(diaryDay===j+1)+'"><small>'+['Вт','Ср','Чт','Пт','Сб','Вс','Пн'][j]+'</small><b>'+(j+1)+'</b><i class="'+(diaryOk()&&getNote262(j+1)?'ink262':'')+'"></i></button>').join('')
 const enabled=diaryOk()
 box.innerHTML='<div class="week262">'+dateMenu+'</div><h2>'+date(iso(diaryDay))+'</h2>'+
 (enabled?lab==='b'?notesUI():'<label>Запись для себя<textarea maxlength="400" placeholder="Что хочется запомнить?" id="note262">'+esc(getNote262(diaryDay))+'</textarea></label><div class="save262"><small role="status">Видно только вам</small>'+B('zsave262','Сохранить')+'</div>':
 '<p>Чтобы вести записи, включите личный дневник. Заметки останутся доступны только вам.</p>'+B('zprivacy262',lab==='b'?'Начать вести дневник':'Настроить доступ','link262'))+
 (diaryDay===7?row26('mood','Самочувствие',state.mood===null?'Как вы сегодня?':labels[state.mood])+row26('zsleep','Сон',duration26(sleepM()))+row26('water','Вода',liters(sumWater())+' л'):'')+
 row26('zplan','Календарь тренировок','Личные планы и занятия')+row26('zhealth','Особенности тела')+row26('zcycle','Личный календарь')+(enabled?B('zclear262','Очистить и выключить дневник','link262'):'')
}
function getNote262(d){if(lab==='b')return book[d]?.[0]?.text||'';return d===7?u.diary||'':state.notes[d]||''}
function write262(d,t){state.notes[d]=t;if(d===7)u.diary=t}
document.addEventListener('click',ev=>{
 const btn=ev.target.closest('button');if(!btn||!ph.contains(btn))return
 const tabs=ph.querySelector('.schedule-tabs')
 if(btn.dataset.panel==='diary'&&window.day33){ev.stopImmediatePropagation();day33.open('journal33');return}
 if(btn.dataset.panel||btn.dataset.dd){
 notice='';removing=null;u._pending262=false;if(btn.dataset.dd)diaryDay=+btn.dataset.dd
 panel262(tabs,btn.dataset.panel||'diary')
 }else if(btn.matches('.week [data-a=day]')){
 const n=dateKey262(btn);chooseDay(n)
 }else if(btn.matches('.mgrid [data-a=day]')){
 const n=dateKey262(btn);ph.querySelector('[data-part=month]').classList.remove('open')
 go('zdaylab:'+n)
 }else return
 ev.preventDefault();ev.stopImmediatePropagation()
},true)
let initPanel=true
function calendarMount262(){
 const t=ph.querySelector('.schedule-tabs')
 if(t&&!t.dataset.mode){const start=initPanel?query.get('tab'):'';initPanel=false;panel262(t,['diary','events'].includes(start)?start:'studio')}
 if(ph.querySelector('.day[data-a=day]:not([data-original]),.ym i[data-d]:not([data-seen])')){
 ph.querySelectorAll('.ym i[data-d]').forEach(x=>x.dataset.seen='1');refresh262()
 }
}
new MutationObserver(calendarMount262).observe(ph,{subtree:true,childList:true})
document.addEventListener('vc-reset',()=>{selected262=lab==='a'?0:7;diaryDay=7})
calendarMount262()

function update26(){
const r=ph.querySelector('.flow .rr');if(!r)return
let a=r.querySelector('.overview26'),b=r.querySelector('.hist26')
if(!a){a=document.createElement('div');a.className='overview26';r.querySelector('.goal').after(a)}
if(!b){b=document.createElement('div');b.className='hist26';b.dataset.section=2;r.querySelector('.awards').after(b)}
const render=(el,html)=>{if(el._html26!==html){el._html26=html;el.innerHTML=html}}
render(a,row26('zgoal',esc(u.goal||'Моя цель'),count26()+' из '+u.frequency*z.weeks+' занятий за '+z.weeks+' нед.')+B('zplan','Мой план','plan26link'))
render(b,row26('zplan','Мой календарь','Студия и личные планы')+row26('zjournal','Мои результаты','Цели, самостоятельные занятия и встречи')+row26('zevents','Мои встречи','VÉRDANCE Community'))
}
new MutationObserver(update26).observe(ph,{subtree:true,childList:true})
update26()
function download26(d,time,name,minutes,alert){
const t=iso(d).replaceAll('-','')+'T'+time.replace(':','')+'00'
const file=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Verdance//RU','BEGIN:VEVENT','UID:'+t+'-'+encodeURIComponent(name)+'@verdance.demo','DTSTAMP:20261207T090000Z','DTSTART;TZID=Europe/Moscow:'+t,'DURATION:PT'+minutes+'M','SUMMARY:'+name.replace(/[,;\\]/g,' '),...(alert?['BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:VÉRDANCE','TRIGGER:-PT30M','END:VALARM']:[]),'END:VEVENT','END:VCALENDAR']
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file.join('\r\n')+'\r\n'],{type:'text/calendar'}));a.download='verdance-'+d+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const phases26=['restore','rise','peak','balance'],phaseNames26=['Восстановление','Подъём','Пик','Баланс']
const personal26=()=>u.enabled&&u.consent&&z.useCycle
const phase26=d=>phases26.indexOf(c.api.phaseAt(d-7))
const dayEvents26=d=>events26.filter((e,i)=>e.day===d&&z.orders[i]==='paid')
function view26(page,id,screen,rec){
const i=+id, sl=z.sleep, e=events26[i],ss=booked(), k=z.day, days=data().dates.map((d,i)=>date(d)),m=u.frequency*z.weeks,n=count26()
const status=z.orders[i],on=personal26()
const inputDate=(key,name,d)=>field26(key,name,iso(d),'date','min="2026-12-01" max="'+data().dates.at(-1)+'"')
if(page==='zdaylab'){
 const inRange=i>=7&&i<=41
 screen('Планы на день',title(date(iso(i)))+daily(i)+(inRange?B('zadd262:'+i,icon('plus')+' Личная активность','add24'):''),inRange?call('zbook262:'+i,'Посмотреть расписание'):'')
}
if(page==='zconsent262')screen('Личный дневник',title('Только для вас')+p(lab==='b'?'Записи сохранятся после обновления страницы в этой вкладке. Тренер их не увидит. В демо используйте вымышленные данные.':'В этом демо заметки хранятся до перезагрузки. Их не увидят тренеры. Используйте вымышленные данные.')+check26('allowDiary','Разрешаю хранить мои записи в этом демо',false),call('zaccept262','Включить дневник'))
if(page==='zclear262')screen('Личный дневник',title('Очистить дневник?')+p('Заметки за все дни будут удалены, дневник выключится.')+B('back','Оставить записи','plain'),call('zoff262','Удалить и выключить'))
if(page==='zgoal')screen('Моя цель',progress26().replace('data-care="zgoal"','data-care="zeditgoal"')+p('С '+date(z.from)+' · '+u.frequency+' в неделю. '+(n>=m?'План выполнен!':'Осталось '+(m-n)+' занятий.'))+note26('Считаем посещения студии и выполненные личные занятия. Свой результат вы оцениваете сами.')+line('zeditgoal','Настроить цель')+line('week','Цель недели','Только посещения студии')+line('zsuggest','Подобрать занятия')+h('Как меняется результат?')+field26('checkin','Моя отметка','', 'text','placeholder="Например, легче держать баланс" maxlength="90"')+B('zcheck',icon('plus')+'Добавить отметку','add24')+z.checks.map(x=>p('7 декабря · '+esc(x))).join(''),call('zplan','Открыть план'))
if(page==='zeditgoal')screen('Настройка цели',title('К чему идём?')+select26('purpose','Моя цель',goals26,goals26.includes(u.goal)?u.goal:'Своя цель')+field26('custom','Свой вариант · для «Своя цель»',goals26.includes(u.goal)?'':u.goal||'','text','maxlength=46')+'<div class="duo26">'+select26('freq','Раз в неделю',[1,2,3,4],u.frequency)+select26('span','Недель',[2,4,6,8,12],z.weeks)+'</div>'+p('План начнётся 7 декабря. Уже полученные награды сохранятся.'),call('zsavegoal','Сохранить цель'))
if(page==='zsleep'){
 const arr=[410,445,390,490,480,425,sleepM()]
 screen('Дневник сна',sleepCard().replace('data-care="zsleep"','data-care="zeditsleep"')+line('zeditsleep','Изменить запись','Цель · '+sl.goal+' ч'+(sl.nap?' · Днём '+sl.nap+' мин':''))+h('За семь дней')+p('В среднем '+duration26(Math.round(arr.reduce((a,b)=>a+b)/7)))+'<div class="bars26">'+arr.map((t,j)=>'<div>'+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'<i style="height:'+Math.round(t*108/Math.max(...arr))+'px"></i>'+['Вт','Ср','Чт','Пт','Сб','Вс','Пн'][j]+'</div>').join('')+'</div>'+line('zsleepalert','Напомнить об отдыхе',sl.alert?'В 21:30 · демо':'Выключено')+h('История')+arr.map((t,j)=>p((j+1)+' декабря · '+duration26(t))).reverse().join(''),call('zeditsleep','Записать сон'))
}
if(page==='zeditsleep')screen('Сон',tag('Ночь на 7 декабря')+title('Как вы спали?')+'<div class="duo26">'+field26('bed','Легла',sl.start,'time')+field26('rise','Проснулась',sl.end,'time')+'</div>'+select26('nap','Дневной сон, мин',[0,15,20,30,45,60,90,120],sl.nap)+select26('quality','Качество сна',['Отлично','Хорошо','Обычно','Плохо'],sl.quality)+select26('sleepgoal','Моя цель, ч',[5,6,7,8,9,10,11,12],sl.goal)+p('Демо · используйте вымышленные данные.'),call('zsavesleep','Сохранить'))
if(page==='zhealth')screen('Забота',title('Особенности тела')+note26('Видно только вам. В демо используйте вымышленные данные. Тренеру можно отдельно отправить пожелание к занятию.')+line('limits','Ограничения движений','Карта тела и упражнения')+z.personal.map((x,j)=>line('zdetail:'+j,x.type,esc(x.text)+' · '+(x.end&&x.end<iso(7)?'Завершено':x.end?'до '+date(x.end):'Бессрочно'))).join('')+B('zdetail',icon('plus')+'Добавить особенность','add24')+line('zpre','Что увидит тренер?','Доступ для конкретной записи'))
if(page==='zdetail'){
 let obj=z.personal[i]||{}
 screen('Мои особенности',title('Личная запись')+select26('type','Категория',types26,obj.type)+field26('details','Что важно учесть?',obj.text||'','text','maxlength=100 placeholder="Вымышленный пример"')+field26('end','До какого дня · необязательно',obj.end||'','date')+p('Запись останется в личном дневнике.')+(obj.type?B('zremove:'+i,'Удалить','plain'):''),call('zsavehealth:'+(id??''),'Сохранить для себя'))
}
if(page==='zpre')screen('Перед тренировкой',title('Пожелания тренеру')+p('Выберите занятие. Пожелание получит только назначенный тренер на время этой записи.')+ss.map(x=>line('zwish:'+x.id,x.n+' · '+x.who,date(x.date)+' · '+x.t+(state.shares[x.id]?' · Доступ открыт':''),pic(x.img))).join('')+(!ss.length?p('Пока нет записей.'): '')+line('limits','Управлять ограничениями'),call('schedule','Расписание'))
if(page==='zwish'){
 const x=data().sessions.get(id),share=state.shares[id]
 if(!x||!data().bookings.has(id))return screen('Запись',p('Запись больше не активна.'))
 screen('Перед занятием',tag(date(x.date)+' · '+x.t)+title(x.n+' · '+x.who)+(share?note26(esc(share.summary)):select26('load','Что передать?',['Сегодня хочется полегче','Всё отлично','Есть дискомфорт, хочу обсудить','Хочу уточнить нагрузку'])+field26('extra','Пожелание · по желанию','','text','maxlength=90')+check26('permit26','Разрешаю передать это пожелание тренеру '+x.who+' для данного занятия',false))+p('Сон, цикл, диагнозы и записи дневника останутся закрыты.')+line('coachview:'+id,'Что увидит тренер?')+line('consent:'+id,'Доступ к ограничениям')+line('talkslot:'+id,'Написать тренеру'),share?call('revoke:'+id,'Отозвать доступ'):call('zsend:'+id,'Передать пожелание'))
}
if(page==='zcycle')screen('Личный календарь',title('Мой ритм')+p('Включайте по желанию. Даты и фазы в демо примерные. Вы сами выбираете комфортный темп для каждого периода.')+check26('cyConsent','Разрешаю использовать даты в этом прототипе',u.consent)+check26('cyUse','Показывать личный календарь и учитывать мои предпочтения',on)+field26('cyDay','Первый день последней менструации',u.date||iso(7),'date','max="2026-12-07"')+phaseNames26.map((t,j)=>select26('ph'+j,t,['Спокойно','Обычно','Поактивнее','День отдыха'],z.prefs[j])).join('')+p('Можно выключить оба переключателя в любой момент. Данные не передаются тренеру.'),call('zsavecycle','Сохранить и посмотреть план'))
if(page==='zplan'){
 const start=7+Math.floor((k-7)/7)*7, d=iso(k),mine=ss.filter(x=>x.date===d)
 const local=z.items.map((x,j)=>({x,j})).filter(o=>o.x.d===k).sort((a,b)=>a.x.time.localeCompare(b.x.time))
 const week=Array.from({length:7},(_,j)=>start+j)
 screen('Мой план','<div class="date261">'+title(date(d))+'<div>'+B('zprev',icon('back'),'circ','aria-label="Предыдущая неделя" '+(start===7?'disabled':''))+B('znext',icon('more'),'circ','aria-label="Следующая неделя" '+(start>=35?'disabled':''))+'</div></div><div class="days26">'+week.map((a,j)=>B('zday:'+a,'<small>'+['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][j]+'</small>'+Number(iso(a).slice(-2))+'<i class="'+(ss.some(x=>x.date===iso(a))||z.items.some(x=>x.d===a)||dayEvents26(a).length?'dot':'')+'"></i>',a===k?'yes':'')).join('')+'</div>'+'<div class="planhead"><h3>Мой день</h3>'+B('zitem','Добавить '+icon('plus'),'addplain')+'</div>' +(k===7?line('visits','Пилатес','Завершено · 55 мин'):'')+mine.map(x=>'<div class="slot261">'+session(x)+B('zexport:'+x.id,'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="4"/><path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5"/></svg>','circ','aria-label="Добавить в календарь телефона" title="Добавить в календарь телефона"')+'</div>').join('')+dayEvents26(k).map(x=>line('zevent:'+events26.indexOf(x),x.name,x.time+' · Билет')).join('')+local.map(({x,j})=>line('zitem:'+j,esc(x.name),x.time+' · '+(x.done?'Выполнено':x.minutes+' мин · Личное'))).join('')+(k!==7&&!mine.length&&!local.length&&!dayEvents26(k).length?p('Этот день свободен.'): '')+line('zcycle',on?phaseNames26[phase26(k)]+' · '+z.prefs[phase26(k)]:'Настроить по циклу',on?'Примерный прогноз · Мой выбор':'По желанию')+line('zopen','Расписание на '+date(d))+line('zevents','Встречи клуба'),call('zsuggest','Подобрать занятия'))
}
if(page==='zitem'){
 const x=z.items[i]||{}
 screen('Мой план',title(x.name?'Изменить план':'Личная активность')+select26('kind','Тип активности',kinds26,x.kind)+field26('activity','Название · по желанию',x.name||'','text','maxlength=44')+select26('when','День',days,date(iso(x.d||k)))+'<div class="duo26">'+field26('time26','Начало',x.time||'10:00','time')+field26('dur','Минут',x.minutes||30,'number','min=1 max=720')+'</div>'+check26('alarm','Напомнить за 30 минут при экспорте в календарь',x.remind)+(x.name?B('zlocal:'+i,'Скачать для календаря (.ics)','plain')+B('zremoveitem:'+i,'Удалить','plain'):''),call('zsaveitem:'+(id??''),'Сохранить')+(x.d===7?B('zdone:'+i,x.done?'Снять отметку':'Отметить выполненной','plain'):''))
}
if(page==='zsuggest'){
 const soft=state.mood===3||sl.quality==='Плохо'||sleepM()<sl.goal*60-60, stop=state.mood===4||state.why.includes(3)||state.limits.length>0
 const preferred=({Гибкость:'Стретчинг',Восстановление:'Стретчинг',Сила:'Барре',Осанка:'Пилатес',Выносливость:'Кикбоксинг'})[u.goal]
 const candidates=rec().filter(s=>!ss.some(x=>x.date===s.date)&&!z.items.some(x=>iso(x.d)===s.date&&x.kind==='Отдых'))
 const proposed=[]
 for(const d of data().dates.slice(0,14)){
 const tempo=on?z.prefs[phase26((Date.parse(d)-Date.parse(iso(7)))/86400000+7)]:'Обычно'
 if(tempo==='День отдыха')continue
 const slot=candidates.filter(s=>s.date===d).sort((a,b)=>Number(b.n===preferred)-Number(a.n===preferred)).find(x=>soft||tempo==='Спокойно'?['Стретчинг','Пилатес'].includes(x.n):tempo==='Поактивнее'?['Барре','Кикбоксинг'].includes(x.n):true)
 if(slot)proposed.push(slot)
 }
 screen('Планирование',tag('Ближайшие 14 дней')+title('В вашем ритме')+p(esc(u.goal||'Моя цель')+' · '+u.frequency+' в неделю. '+(on?'Учитываем выбранный темп по фазам. ':'')+'Пропускаем дни с записями и запланированным отдыхом.')+note26(stop?'Сначала обсудите ограничения с тренером. Подбор приостановлен.':(soft?'С учётом сна и самочувствия показываем пилатес и стретчинг. ':'')+'Это варианты для выбора. Уточните нагрузку у тренера. Запись только после подтверждения.')+(stop?line('inbox','Написать тренеру'):proposed.slice(0,u.frequency).map(x=>session(x)).join('')||p('Подходящих свободных занятий пока нет.'))+line('zcycle','Предпочтения по циклу',on?'Включены':'Выключены')+line('zgoal','Моя цель')+line('mood','Самочувствие'),call('zplan','Мой план'))
}
if(page==='zjournal')screen('История',title('Мои результаты')+progress26()+z.checks.map(x=>p('7 декабря · '+esc(x))).join('')+h('Личная активность')+(z.items.filter(x=>x.done).map(x=>p(esc(x.name)+' · '+x.minutes+' мин')).join('')||p('Выполненные занятия появятся здесь.'))+line('history','Посещения студии')+line('zevents','Мои встречи',z.orders.filter(x=>x==='paid').length+' билетов')+line('zsleep','Дневник сна'))
if(page==='zevents')screen('Сообщество',tag('VÉRDANCE Community')+title('Встречи клуба')+events26.map((x,j)=>meet26(j)).join('')+h('Мои встречи')+(z.orders.map((x,j)=>x?line('zevent:'+j,events26[j].name,x==='paid'?'Билет':x==='wait'?'В листе ожидания':'Отменено'): '').join('')||p('Ваши билеты появятся здесь.')))
if(page==='zevent'){
const cost=e.cost?e.cost+' ₽':'Бесплатно',paid=status==='paid'
screen('Встреча клуба',meet26(i).replace('data-care="zevent:'+i+'"','disabled')+tag(e.place+' · '+e.time)+p(e.desc)+(paid?'<div class="ticket26">'+tag('Ваш билет · демо')+'<img alt="Демонстрационный QR-код" src="ticket'+i+'.svg">VD · 120'+i+'</div>'+B('zical:'+i,'Добавить в календарь','plain'):note26((status==='cancel'?'Участие отменено. ':'')+(e.free?'Свободных мест · '+e.free:'Свободных мест пока нет.')))+p('Демо · отмена до начала встречи с полным возвратом. Реальных списаний нет.'),paid?B('zcancel:'+i,'Отменить участие','plain'):call(e.free?'zbuy:'+i:'zwait:'+i,e.free?'Забронировать · '+cost:status==='wait'?'Покинуть лист ожидания':'Встать в лист ожидания'))
}
if(page==='zbuy')screen('Бронирование',tag('Демонстрация')+title(e.name)+p(e.day+' декабря · '+e.time+' · '+e.place)+(e.cost?select26('method','Тестовая оплата',['Карта','СБП']):p('Вход свободный.'))+note26('Одно место. Списаний с карты и абонемента нет.'),call('zpaid:'+i,e.cost?'Оплатить '+e.cost+' ₽ · демо':'Подтвердить участие'))
if(page==='zcancel')screen('Отмена',title('Отменить участие?')+p(e.name)+(e.cost?note26('На исходный способ оплаты вернётся '+e.cost+' ₽ · демо'):'')+B('back','Оставить билет','plain'),call('zcancelled:'+i,'Подтвердить отмену'))
}
function action26(a,v,i){
const x=z.items[i],e=events26[i],ss=data().sessions.get(v)
const ok=t=>{back();if(D.open)refresh262();if(t)hint(t)}
switch(a){
case 'zall262':selected262=0;refresh262();break
case 'zadd262':z.day=i;go('zitem');break
case 'zbook262':if(D.open)close();data().date=iso(i);data().filters={};c.show('schedule');break
case 'zdiary262':c.show('schedule');panel262(ph.querySelector('.schedule-tabs'),'diary');break
case 'zprivacy262':go('zconsent262');break
case 'zaccept262':if(!checked26('allowDiary')){hint('Подтвердите выбор');break}z.diaryEnabled=true;z.diaryOff=false;if(lab==='b'){const quick=stack.at(-1)?.quick;if(quick?.trim())addNoteB(quick,7,true);else persistBook()}close();break
case 'zsave262':if(lab==='b'&&diaryOk()){
 const field=ph.querySelector('#note262')
 if(!field||field.value.length>1000)return true
 if(!field.value.trim()){field.focus();ph.querySelector('.save262 small').textContent='Введите текст';break}
 u._pending262=false;addNoteB(field.value);panel262(ph.querySelector('.schedule-tabs'),'diary');break
}if(diaryOk()){u._pending262=false;write262(diaryDay,ph.querySelector('#note262').value.trim());refresh262();ph.querySelector('.save262 small').textContent=getNote262(diaryDay)?'Сохранено для вас':'Запись удалена'}break
case 'zoff262':if(lab==='b')clearBook();z.diaryEnabled=false;z.diaryOff=true;u.diary='';state.notes={};close();break
case 'zsavegoal':{
 const goal=val26('purpose')==='Своя цель'?val26('custom'):val26('purpose')
 if(!goal){hint('Напишите свою цель');break}
 u.goal=goal;u.frequency=+val26('freq');z.weeks=+val26('span')
 if(c.page==='progress'){const previous=stack.slice(0,-1);D.close();c.show('progress',false);ph.append(D);D.showModal();stack=previous;draw()}else ok()
 break}
case 'zcheck':if(val26('checkin')){z.checks.unshift(val26('checkin'));draw(true)}else hint('Добавьте короткую отметку');break
case 'zsavesleep':{
const start=val26('bed'),end=val26('rise'),nap=+val26('nap')
if(!start||!end||start===end||diff26(start,end)+nap>1440){hint('Проверьте время сна');break}
Object.assign(z.sleep,{start,end,nap,quality:val26('quality'),goal:+val26('sleepgoal')});ok('Запись сохранена');break}
case 'zsleepalert':z.sleep.alert=!z.sleep.alert;draw(true);break
case 'zsavehealth':if(!val26('details')){hint('Заполните запись');break}z.personal[v===''?z.personal.length:i]={type:val26('type'),text:val26('details'),end:val26('end')};ok();break
case 'zremove':z.personal.splice(i,1);ok();break
case 'zsend':if(!checked26('permit26')||!data().bookings.has(v)){hint('Проверьте разрешение и запись');break}
 state.shares[v]={...ss,summary:[val26('load'),val26('extra')].filter(Boolean).join(' · ')};c.log24('Доступ предоставлен · '+ss.who);draw();break
case 'zsavecycle':if(checked26('cyUse')&&(!checked26('cyConsent')||!val26('cyDay')||val26('cyDay')>iso(7))){hint('Укажите дату и подтвердите согласие');break}
 u.consent=checked26('cyConsent');z.useCycle=u.enabled=checked26('cyUse');u.date=u.consent?val26('cyDay'):null;z.prefs=phases26.map((_,j)=>val26('ph'+j));c.privacy();window.verdance34?.consent351(u.consent);if(stack.at(-2)?.k==='zplan')back();else go('zplan',true);break
case 'zday':z.day=i;draw();break
case 'zprev':case 'znext':z.day+=a==='znext'?7:-7;draw();break
case 'zopen':data().date=iso(z.day);data().filters={};act('schedule');break
case 'zsaveitem':{
const d=data().dates.map(date).indexOf(val26('when'))+7
if(!val26('time26')||!$('#dur').reportValidity()||!+val26('dur')){hint('Проверьте время');break}
z.items[v===''?z.items.length:i]={d,name:val26('activity')||val26('kind'),kind:val26('kind'),time:val26('time26'),minutes:+val26('dur'),remind:checked26('alarm'),done:d===7&&!!x?.done};z.day=d;if(selected262)selected262=d;if(stack.at(-2)?.k.startsWith("zdaylab"))stack.at(-2).k="zdaylab:"+d;ok();break}
case 'zremoveitem':z.items.splice(i,1);ok();break
case 'zdone':x.done=!x.done;ok();break
case 'zlocal':download26(x.d,x.time,x.name,x.minutes,x.remind);break
case 'zexport':download26(data().dates.indexOf(ss.date)+7,ss.t,ss.n,ss.dur,true);break
case 'zical':download26(e.day,e.time,e.name,90,true);break
case 'zpaid':if(!e.free||z.orders[i]==='paid')break;z.orders[i]='paid';ok('Билет готов');break
case 'zcancelled':if(z.orders[i]!=='paid')break;z.orders[i]='cancel';ok('Бронирование отменено');break
case 'zwait':z.orders[i]=z.orders[i]==='wait'?null:'wait';draw();break
default:return false
}return true
}

window.care33={
 meetings351(day){return events26.flatMap((e,j)=>day==='2026-12-'+e.day?[{title:e.name,time:e.time,id:j}]:[])},
 open351(id){if(events26[id])go('zevent:'+id)},
 sync(r,s){
 if(s.water34!=null)state.goal=s.water34; if(s.drinks33)state.drinks=s.drinks33
 if(s.sleep33)z.sleep=s.sleep33
 state.mood=r.mood==='Плохо'?4:r.mood==='Усталость'?3:r.energy?+r.energy<=2?3:+r.energy===3?2:1:null
 },
 sleep(n){Object.assign(z.sleep,{start:String((31-n)%24).padStart(2,'0')+':00',end:'07:00',nap:0});inline()}
}
function inline(){window.day33?.persist(state.drinks,z.sleep);homeWater()
 const e=ph.querySelector('#careInline');if(!e)return
 e.innerHTML=aqua()+sleepCard()+'<div class="bar24">'+B('mood',window.day33?.label()||'Отметить самочувствие','question')+B('inbox',icon('chat'),'talkico','aria-label="Сообщения"')+'</div>'+'<div class="pairs">'+B('advice','Рекомендации '+icon('more'))+B('zhealth','Особенности '+icon('more'))+'</div>'+row26('zpre','Перед тренировкой','Пожелания и доступ тренера')+row26('zcycle','Личный календарь','Цикл и планирование')
}
new MutationObserver(()=>{if(ph.querySelector('#careInline:empty,#day24:empty'))inline()}).observe(ph,{subtree:true,childList:true})
function close(){D.close();stack=[];inline();refresh262();window.day33?.refresh();if(focusEl?.isConnected)focusEl.focus({preventScroll:true})}
function go(k,replace=false){
 if(!D.open){focusEl=document.activeElement;ph.append(D);D.showModal();stack=[]}
 if(stack.length)stack.at(-1).scroll=$('main')?.scrollTop||0
 if(replace)stack.pop()
 stack.push({k,scroll:0});draw()
}
function back(){if(stack.length<2)return close();const saved=stack.pop().preview;draw()
 if(saved&&saved.form===stack.at(-1)?.k){
 if($('#extra')){$('#load').value=saved.load;$('#extra').value=saved.extra;$('#permit26').checked=saved.permit}
 D.querySelectorAll('.permission input').forEach((el,j)=>el.checked=saved.checks[j]||false)
 }}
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
 return '<div class="medal m'+i%3+(won?'':' muted')+(big?' big':'')+'"><svg viewBox="0 0 160 160" fill="none" stroke="currentColor"><circle cx="80" cy="80" r="74"/><circle cx="80" cy="80" r="69" stroke-dasharray="1 3"/>'+Array.from({length:10+i*2},(_,j)=>'<ellipse cx="80" cy="53" rx="'+(9+i%3*3)+'" ry="33" transform="rotate('+j*360/(10+i*2)+' 80 80)"/>').join('')+'<circle cx="80" cy="80" r="27" fill="var(--em)"/></svg>'+(i===0?'<img src="brand/verdance-mark-gold.svg" alt="">':'<b>'+[1,4,10,3,10,25,50,100,100][i]+'</b>')+'</div>'
 }
 if(page.startsWith('z')){view26(page,id,screen,rec)}else if(page==='week'){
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
 screen('Посещение','<div class="land" style="background-image:url(photos/'+image[x.name]+'.jpg)"></div>'+tag(x.date+' · '+x.minutes+' мин')+title(x.name)+p(state.post[x.iso+x.name]||'Оцените нагрузку для себя. Ответ останется в вашем дневнике.')+line('dialog:'+(x.name==='Стретчинг'?2:1),'Написать тренеру'),call('post','Как прошло занятие?'))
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
 const s=data().sessions.get(id),preview=stack.at(-1).preview,share=preview?.summary?preview:state.shares[id]
 screen('Глазами тренера',tag('Демо · '+s.who)+title(s.n)+p(date(s.date)+' · '+s.t+' · '+s.room)+h('Пожелания клиентки')+(share&&data().bookings.has(id)?'<div class="summary24">'+esc(share.summary)+'</div>'+p(share===preview?'Предпросмотр. Ничего не передано.':'Доступ до окончания этого занятия.'):p('Нет доступных комментариев.'))+p('В этом примере тренер видит только отмеченные вами пожелания для конкретной записи.'),call('back','Вернуться к доступу'))
 }else if(page==='mood'){
 screen('Самочувствие',tag('Сегодня · 7 декабря')+title('Как вы сегодня?')+faces()+(state.mood>=3?h('Что чувствуете?')+list(['Мало сна','Усталость в мышцах','Напряжение','Боль или дискомфорт','Мало энергии'],'why',state.why):'')+p('Ответ только для вас. Измените его в любой момент. В демо используйте вымышленные данные.')+line('limits','Особенности тренировок',state.limits.length?'Отмечено зон — '+state.limits.length:'Указать ограничения')+line('post','После занятия','Оценить нагрузку')+line('journal','Мой дневник')+(state.mood!=null?B('clearfeel','Удалить отметку','plain'):''),call('advice',state.mood===null?'Пропустить':'Посмотреть рекомендации'))
 }else if(page==='journal'){
 screen('Дневник',title('7 декабря')+p(state.mood===null?'Самочувствие не отмечено':labels[state.mood])+Object.entries(state.post).map(([k,v])=>line('history',esc(k.slice(10)),esc(v))).join('')+'<label>Для себя<textarea id="journal" maxlength="1000" placeholder="Что хочется запомнить?">'+esc(lab==='b'?'':getNote262(7))+'</textarea></label>'+p('Эта запись не попадёт в чат.'),call('note','Сохранить'))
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
 screen('Тренер','<div class="land" style="background-image:url(photos/'+people[id][2]+'.jpg)"></div>'+title(people[id][0])+tag(people[id][1])+p('Отвечает в рабочее время · 09:00–19:00 мск. Для срочных вопросов по записи обратитесь в студию.')+h('Ближайшие занятия')+slots().filter(s=>s.who===people[id][0]&&s.date>=iso(7)).slice(0,3).map(s=>session(s)).join(''),call('dialog:'+id,'Написать'))
 }else if(page==='zoom')screen('Фото','<img style="width:100%" src="'+state.messages[active][id].img+'">')
 }
 D.className='care24 '+(page==='zdaylab'?'sheet24':style);D.dataset.scene=page;D.innerHTML=bar+'<main>'+content+'</main>'+(foot?'<footer>'+foot+'</footer>':'')
 const m=$('main');m.scrollTop=page==='dialog'?m.scrollHeight:y
 if(page==='dialog')$('#file24').onchange=e=>{const f=e.target.files[0];if(f&&['image/jpeg','image/webp','image/png'].includes(f.type)&&f.size<=10485760)send('',URL.createObjectURL(f));else hint('Выберите JPG, PNG или WebP до 10 МБ')}
}
const moves=['Прыжки','Глубокие приседания','Упор на руки','Скручивания','Подъём тяжестей','Бег']
const terms=['На сегодня','До 13 декабря','До удаления'],loads=['Легко','Комфортно','Тяжело','Слишком тяжело'],effects=['Больше энергии','Приятная усталость','Сильная усталость','Дискомфорт']
const zones=['Шея','Плечи','Спина','Локти','Поясница','Запястья','Таз','Правое колено','Левое колено','Голеностоп']
const people=[['Студия','Администратор','reception'],['Анна','Пилатес','mat'],['Ксения','Стретчинг','hall-hammocks'],['Вера','Гамаки','aerial'],['Мила','Кикбоксинг','boxing']]
const greetings=['Приходите за 15 минут до занятия.','Анна, добрый день! Увидимся сегодня на пилатесе. Есть пожелания по нагрузке?','Как вы себя чувствуете после занятия?','Если вы впервые в гамаках, приходите чуть раньше. Покажу, как всё устроено.','На первое занятие возьмите удобную форму.']
const avatar=i=>'<span class="ava ava'+i+'">'+(i?people[i][0][0]:'<img src="brand/verdance-mark-white.svg" alt="">')+'</span>'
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
 if(a.startsWith('z')&&action26(a,v,i))return
 if(a==='waterNext'){state.waterPast=[...(state.waterPast??(u.visits?.length?[1250,1700,1450,1900,1550,1750]:[0,0,0,0,0,0])),sumWater()].slice(-6);state.drinks=[];state.waterDay=(state.waterDay||0)+1;inline();return draw()}
 if(a==='wateralert'){close();return c.waterNotices()}
 if(['pour','erase','liters','portion'].includes(a)){
 if(a==='pour'){const prev=sumWater(),n=i||Number($('#ownWater').value);if(!Number.isInteger(n)||n<1||n>2000)return hint('Введите от 1 до 2 000 мл');state.drinks.push([clock(),n]);if(prev<state.goal&&sumWater()>=state.goal&&u.inbox?.care)c.event24('Цель дня достигнута','Открыть дневник','rhythm','care','water')}
 if(a==='erase')state.drinks.splice(i,1)
 if(a==='liters'){state.goal=i;window.verdance34?.water(i)}
 if(a==='portion')state.portion=i
 inline();if(D.open)draw(true);return}
 if(a==='water'&&D.open&&stack.at(-1)?.k==='water')return go('waterprefs')
 if(a==='coachview'){
 const checks=Array.from(D.querySelectorAll('.permission input')),load=$('#load')?.value,extra=$('#extra')?.value;
 const preview={form:stack.at(-1).k,load,extra,permit:$('#permit26')?.checked,checks:checks.map(el=>el.checked),summary:load?[load,extra].filter(Boolean).join(' · '):checks.filter(el=>el.checked).map(el=>el.parentNode.innerText).join(' · ')}
 go(key);stack.at(-1).preview=preview;draw();return
 }
 if(a==='back')return back()
 if(a==='close')return close()
 if(a==='studio'){close();window.studioChat(origin);return}
 if(a==='slot'||a==='schedule'||a==='pause'){
 close()
 if(a==='pause'){c.show('progress',false);ph.querySelector('[data-a=rr-pause]').click();return}
 if(a==='slot'&&v&&c.st.screen==='home'&&data().sessions.has(v)){
   c.session=v;c.api.openSheet(ph,c.api.bookingSheet(v,c.st));return
 }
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
 if(a==='note'){if(!diaryOk()){const text=$('#journal').value;go('zconsent262');stack.at(-1).quick=text;return}const field=$('#journal');if(!field.value.trim()||field.value.length>1000)return hint('Введите текст до 1000 символов');addNoteB(field.value,7,true);field.value='';return hint(volatile?'Сохранено только до обновления страницы':'Запись сохранена для вас')}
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
 if(window.day33&&['mood','zcycle','zdiary262','zplan','zgoal'].includes(k)){
 e.preventDefault();e.stopImmediatePropagation();if(D.open)close()
 day33.open({mood:'check33',zcycle:'cycle',zdiary262:'journal33',zplan:'week:0',zgoal:'prefs'}[k]);return}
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
const scene26=query.get('scene')
if(['zplan','zsleep','zgoal','zhealth','zpre','zcycle','zevents','zsuggest','zjournal'].includes(scene26))go(scene26)
window.labSwitch=mode=>{if(D.open)close();if(mode==="home")selected262=lab==="a"?0:7;c.show(mode==='home'||mode==='day'?'home':'schedule');if(mode==='day')chooseDay(12);if(mode==='diary')panel262(ph.querySelector('.schedule-tabs'),'diary')}
if(query.get('day')==='12')chooseDay(12)
const initial=query.get('view')
if(['water','mood','limits','map','inbox','collection','week','time','advice','post','visits','streak','award:2','dialog:1'].includes(initial))act(initial)
})()
