Object.assign(paths,{kit:'M4 7H20Q22 7 22 9V19Q22 21 20 21H4Q2 21 2 19V9Q2 7 4 7M8 7V5Q8 3 10 3H14Q16 3 16 5V7M2 12Q12 16 22 12M12 12V16',timer:'M21 14A9 9 0 1 1 3 14A9 9 0 1 1 21 14M12 9V14L15 16M10 1H14M12 1V5M19 7L21 5',book:'M12 6Q6 3 2 5V20Q6 18 12 21Q18 18 22 20V5Q18 3 12 6V21',grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',music:'M9 17V5L21 2V14M9 17A3.5 3.5 0 1 1 2 17A3.5 3.5 0 1 1 9 17M21 14A3.5 3.5 0 1 1 14 14A3.5 3.5 0 1 1 21 14',plus:'M4 12H20M12 4V20',play:'M6 4L20 12 6 20Z',pause:'M8 5V19M16 5V19',up:'M5 15 12 8 19 15',down:'M5 9 12 16 19 9',repeat:'M3 10A9 9 0 1 1 4 17M3 4V10H9'})
const items=[['plan','Программа','book'],['timer','Таймер','timer'],['events','Встречи','people'],['widgets','Виджеты','grid']]
const available=()=>owned().filter(s=>!done(s))
let pick=0,filter=0,eventKind=0,wear=false
const current=()=>available().find(s=>s.id===pick)||upcoming()||available()[0]
const two=n=>String(n).padStart(2,'0'),duration=n=>two(Math.floor(n/60))+':'+two(n%60)
const blocks=[['Разминка',1,300,0],['Плие у станка',4,90,30],['Подъёмы на полупальцы',4,90,30],['Работа с мячом',5,90,30],['Баланс',4,90,30],['Упражнения на коврике',4,90,30],['Растяжка',1,480,0],['Мобилизация плеч',2,45,15],['Ягодичный мост',3,45,15],['Боковая планка',3,30,30],['Восстановление дыхания',1,120,0],['Мягкая разминка',1,180,0]]
const catalog=()=>blocks.concat(state.custom)
function program(s){
 if(!state.plans[s.id]){
 let order=s.t===0?[0,1,2,3,4,5,6]:s.t===1?[0,7,8,5,3,9,6]:[11,7,4,5,6,10]
 state.plans[s.id]=order.map(i=>blocks[i].slice())
 }
 return state.plans[s.id]
}
const lengthOf=b=>b[1]*(b[2]+b[3]),total=s=>sum(program(s).map(lengthOf))
const mins=n=>Math.floor(n/60)+' мин'+(n%60?' '+n%60+' с':'')
const strip=(k,t,l)=>'<div class="between section"><h2>'+t+'</h2>'+link(k,l)+'</div>'
const shortcuts=()=>strip('tools','Инструменты','Все →')+'<div class="shortcuts">'+items.map(([a,t,k])=>btn('open:'+a,'<span>'+icon(k)+'</span>'+t)).join('')+'</div>'
const planLink=s=>row('build:'+s.id,'План занятия',program(s).length+' блоков · '+mins(total(s)),icon('book'))+(live(s)?row('run:'+s.id,'Интервальный таймер','По программе занятия',icon('timer')):'')
const toolrow=(a,n,d,k)=>row('open:'+a,n,d,icon(k))
const art=(pic,title,desc,a)=>btn(a,'<span class="eyebrow">'+desc+'</span><span class="between"><span class="display">'+title+'</span><span class="round">'+icon('arrow')+'</span></span>','art '+pic)
function tools(){
 return backtitle('Инструменты')+art('barre','Мои программы','Подготовка к занятию','open:plan')+
 toolrow('library','Библиотека','Упражнения и свои блоки','book')+toolrow('timer','Интервалы','Таймер и экран часов','timer')+toolrow('music','Музыка','Плейлист занятия','music')+
 section('В студии')+toolrow('events','Встречи клуба','Мероприятия и персональные занятия','people')+toolrow('requests','Заявки','Инвентарь и помощь администратора','kit')+toolrow('guides','Методические материалы','Подготовка, работа с группой','book')+toolrow('widgets','Мои виджеты','6 виджетов · 4 оформления','grid')
}
const blockDesc=b=>b[1]+' × '+duration(b[2])+(b[3]?' · отдых '+duration(b[3]):'')
function builder(){
 let s=current();if(!s)return backtitle('Программы')+free
 let list=program(s),n=total(s)
 return bar('План занятия')+'<div class="green section plan"><div class="between">'+btn('choose',s.d+' декабря · '+time(s)+' '+icon('down'),'when')+icon('book')+'</div><h1>'+s.name+'</h1><div class="track">'+list.map((b,j)=>'<i style="flex:'+lengthOf(b)+'"></i>').join('')+(n<3300?'<i style="flex:'+(3300-n)+';background:#ffffff24"></i>':'')+'</div><div class="between"><span>'+mins(n)+' из 55 мин</span>'+link('choose','Сменить занятие')+'</div></div>'+
 (n>3300?hint('Программа длиннее занятия на '+mins(n-3300)+'. Сократи блоки перед запуском.'):'')+
 actions(second('copy','Копировать'),primary('run:'+s.id,'К таймеру'))+
 strip('open:library','Упражнения','＋ Добавить')+
 list.map((b,j)=>'<div class="row">'+btn('edit:'+j,'<span class="ordinal">'+two(j+1)+'</span><span class="grow">'+esc(b[0])+'<small>'+blockDesc(b)+'</small></span>','person')+'<span class="reorder">'+(j?btn('raise:'+j,icon('up'),'','Поднять'):'')+(j<list.length-1?btn('lower:'+j,icon('down'),'','Опустить'):'')+'</span></div>').join('')+actions(second('open:library','Ещё упражнение'),primary('saveplan','Сохранить'))+'<p class="fine">Изменения сохраняются в этой вкладке. Учитывается отдых после каждого подхода.</p>'
}
function library(){
 let s=current()
 return backtitle('Библиотека')+art('mat','Свой блок','Добавить упражнение','custom')+tabs('filter',['Все','Разминка','Основные','Финал'],filter)+
 catalog().map((b,j)=>filter&&filter!==([0,7,11].includes(j)?1:[6,10].includes(j)?3:2)?'':row('addblock:'+j,esc(b[0]),blockDesc(b),'<span class="ordinal">'+duration(lengthOf(b))+'</span>',icon('plus'))).join('')+'<p class="fine">Выбрано занятие · '+(s?caption(s):'—')+'</p>'
}
const field=(name,label,value='',attrs='')=>'<label class="field">'+label+'<input name="'+name+'" value="'+esc(String(value)).replaceAll('"','&quot;')+'" '+attrs+'></label>'
const num=(n,l,v,max,min=1)=>field(n,l,v,'type="number" inputmode="numeric" min="'+min+'" max="'+max+'" required')
const err='<small class="error" role="alert"></small>'
const val=n=>$('dialog [name="'+n+'"]').value.trim()
function editor(b,a){
 pop('<h2>'+(a==='create'?'Новое упражнение':a.startsWith('edited')?'Изменить блок':'Добавить в план')+'</h2>'+field('name','Упражнение',b[0],'maxlength="44"')+'<div class="fields">'+num('rounds','Подходы',b[1],30)+num('work','Работа, с',b[2],1200)+num('rest','Отдых, с',b[3],300,0)+'</div>'+err+primary(a,'Сохранить')+(a.startsWith('edited')?second('remove:'+a.split(':')[1],'Убрать из плана'):''))
}
function sequence(program){
 let steps=[]
 for(let [name,n,w,r] of program)for(let j=1;j<=n;j++){
 steps.push({name,n,j,sec:w});if(r)steps.push({name:'Отдых',n,j,sec:r,rest:true})
 }
 return steps
}
function initTimer(s){
 let list=program(s)
 if(!list.length||total(s)>3300)return false
 state.interval={lesson:s.id,steps:sequence(list),elapsed:0,at:null}
 save();return true
}
function position(t){
 let ms=t.elapsed+(t.at?Date.now()-t.at:0),sec=Math.floor(ms/1000),start=0
 for(let [i,b] of t.steps.entries()){
 if(sec<start+b.sec)return {b,i,start,left:start+b.sec-sec}
 start+=b.sec
 }
 return {start,i:t.steps.length,left:0}
}
function dial(t){
 let {b,i,left}=position(t)
 return '<div class="dial '+(b?.rest?'rest':'')+'" style="--pct:'+(b?left/b.sec*100:100)+'%"><div><span class="eyebrow">'+(b?(b.rest?'Пауза':'Подход')+' '+b.j+' из '+b.n:'Готово')+'</span><strong>'+duration(left)+'</strong><span>'+esc(b?.name||'План выполнен')+'</span></div></div><div class="nextblock">'+(t.steps[i+1]?'Далее · '+esc(t.steps[i+1].name)+' · '+duration(t.steps[i+1].sec):b?'Последний интервал':'Все интервалы завершены')+'</div>'
}
function timerScreen(){
 let s=current();if(!s)return backtitle('Интервалы')+free
 if(!state.interval&&!initTimer(s))return backtitle('Интервалы')+hint('Выбери программу длительностью до 55 минут.')+primary('open:plan','Открыть план')
 let t=state.interval,{b}=position(t)
 return bar('Интервалы')+tabs('wear',['Телефон','Часы · демо'],+wear)+'<div class="clockface '+(wear?'wear':'')+'"><div class="eyebrow">'+caption(classes[t.lesson])+'</div><div id="dial">'+dial(t)+'</div><div class="controls">'+round('rewind','repeat','Сначала')+round('toggleTime',t.at&&b?'pause':'play',t.at&&b?'Пауза':'Запуск')+round('advance','next','Следующий интервал')+'</div></div>'+actions(second('build:'+t.lesson,'Открыть план'),primary('lesson:'+t.lesson,'К группе'))+'<p class="fine">Таймер работает отдельно от отметок и общего времени занятия.</p>'
}
setInterval(()=>{
 let t=state.interval
 if(!t?.at)return
 if(!position(t).b){t.elapsed=position(t).start*1000;t.at=null;save();if(route==='timer')render();else toast('Интервалы завершены')}
 else if($('#dial'))$('#dial').innerHTML=dial(t)
},500)
const eventRow=(e,j)=>row('event:'+j,esc(e.name),e.d+' декабря · '+two(e.h)+':00 · '+(e.ok?'В расписании':'У администратора'),icon('calendar'))
const extraDay=d=>state.events.map((e,j)=>e.d===d&&e.ok?eventRow(e,j):'').join('')
const conflict=(d,h)=>rows(d).some(s=>s.h===h)||state.events.some(e=>e.ok&&e.d===d&&e.h===h)
function events(){
 return backtitle('Встречи клуба')+art('hall','Создать встречу','VÉRDANCE Community','newEvent:0')+actions(second('newEvent:1','Персональное занятие'))+section('Мои заявки')+(state.events.map(eventRow).join('')||hint('Пока нет заявок. Предложи студии мастер-класс или запланируй индивидуальное занятие.'))+section('Идеи для клуба')+row('idea:0','Утренний пилатес','Практика и завтрак · 8 мест',pic(classes[1]))+row('idea:1','Барре для двоих','Парный мастер-класс · 6 мест',pic(classes[0]))
}
const select=(n,l,arr,start)=>'<label class="field">'+l+'<select name="'+n+'">'+arr.map(([k,t])=>'<option value="'+k+'" '+(start===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'
function proposal(personal,idea=-1){
 eventKind=personal
 pop('<h2>'+(personal?'Персональное занятие':'Новая встреча')+'</h2>'+(personal?select('person','Клиентка',names.slice(0,12).map((n,i)=>[i,n]),0):field('title','Название',['Утренний пилатес','Барре для двоих'][idea]||'','maxlength="52" placeholder="Например, растяжка и чай"'))+'<div class="fields">'+select('date','Декабрь',week.map((d,i)=>[i+7,i+7+' · '+d.slice(0,2)]),12)+select('hour','Время',Array.from({length:14},(_,j)=>[j+8,two(j+8)+':00']),12)+'</div><div class="fields">'+(personal?'':num('seats','Места',idea===1?6:8,30))+num('fee','Цена, ₽',0,50000,0)+'</div>'+field('desc','Описание','','maxlength="180"')+'<p class="fine">Продолжительность 55 минут. Нулевая цена означает свободный вход.</p>'+err+primary('propose','Отправить администратору'))
}
function eventDetail(i){
 let e=state.events[i]
 pop('<h2>'+esc(e.name)+'</h2><p>'+esc(e.desc)+'</p>'+stat('Дата',e.d+' декабря, '+two(e.h)+':00')+stat('Места',e.seats)+stat('Цена',e.fee?rub(e.fee):'Бесплатно')+(e.ok?hint('Встреча в расписании. Демо без реальной продажи билетов.')+primary('openDay:'+e.d,'К расписанию'):primary('publish:'+i,'Демо · одобрить за администратора'))+second('discard:'+i,e.ok?'Отменить встречу':'Отозвать заявку'))
}
function requests(){
 return backtitle('Заявки')+row('task:0','Запросить инвентарь','Проверить наличие или заказать',icon('kit'))+row('task:1','Сообщить о проблеме','Оборудование, зал, работа студии',icon('bell'))+row('admin','Администратор','Перейти в диалог',icon('chat'))+section('Мои обращения')+(state.tasks.map((t,i)=>row('ticket:'+i,esc(t.room)+' · '+(t.kind?'Проблема':'Инвентарь'),t.closed?'Закрыто':'Передано администратору')).join('')||hint('Здесь появятся отправленные обращения.'))
}
const tips=[['Перед началом','Проверь зал и доступность инвентаря. Сверь список группы, посмотри пожелания и обсуди их с участницами наедине.'],['Первый визит','Покажи раздевалку и зал. Познакомь участницу с форматом занятия и уточни, нужна ли помощь.'],['После занятия','Проверь отметки до закрытия, отправь персональную обратную связь. При расхождениях свяжись с администратором.']]
const guides=()=>backtitle('Материалы')+tips.map(([t,d],j)=>'<details><summary>'+two(j+1)+'　'+t+'</summary><p>'+d+'</p></details>').join('')+row('docs','Памятка тренера','Работа с группой',icon('book'))
let tracks=[],track=0,player=new Audio()
player.onended=()=>{if(track+1<tracks.length)playTrack(track+1)}
function playTrack(i){
 if(track===i&&!player.paused){player.pause()}else{
 track=i;if(player.src!==tracks[i].url)player.src=tracks[i].url
 player.play().catch(()=>toast('Формат недоступен'))
 }
 if(route==='music')render()
}
function music(){
 return backtitle('Музыка')+art('mat','Добавить треки','Файлы с устройства','upload')+'<input type="file" id="files" accept="audio/*" multiple hidden>'+section('Плейлист')+(tracks.map((t,i)=>row('track:'+i,esc(t.name),i===track&&!player.paused?'Играет':'Локальный файл',icon(i===track&&!player.paused?'pause':'play'))).join('')||hint('Выбери музыку на устройстве. Треки играют по очереди и не отправляются на сервер.'))+(tracks.length?link('clearmusic','Очистить плейлист'):'')
}
document.addEventListener('change',e=>{if(e.target.id==='files'){for(let f of e.target.files)tracks.push({name:f.name,url:URL.createObjectURL(f)});render()}})
function clearMusic(){player.pause();player.removeAttribute('src');tracks.forEach(t=>URL.revokeObjectURL(t.url));tracks=[];track=0}
function resetStudio(){clearMusic();pick=filter=0;wear=false}
const widgetNames=['Ближайшее занятие','Мой день','Сейчас','Моя неделя','Мой заработок','Замены']
function widgets(){
 let s=upcoming(),j=state.widget,theme=state.theme
 let head=[s?s.name:'Готово',rows(7).length+' занятия',state.running?ticking():'Нет занятия',owned().length+' занятий',state.reveal?rub(earned()):'•••• ₽',state.swap[12]?'Принято':'Пилатес'][j]
 let sub=[s?time(s)+' · '+s.hall+' · '+s.n+' мест занято':'День завершён',rows(7).map(time).join('　'),state.running?classes[state.running.id].name:'Начни тренировку в группе','7 — 13 декабря',state.reveal?'За проведённые занятия':'Сумма скрыта','10 декабря · 14:00'][j]
 return backtitle('Виджеты')+'<div class="wall">'+btn('launch','<div class="between"><span class="eyebrow">'+widgetNames[j]+'</span>'+icon('arrow')+'</div><div class="display">'+head+'</div><span>'+sub+'</span>','widget w'+theme)+'</div>'+tabs('theme',['Светлый','Изумруд','Стекло','Глянец'],theme)+(j===4?link('reveal',state.reveal?'Скрыть сумму':'Показать сумму на виджете'):'')+widgetNames.map((x,k)=>btn('widget:'+k,'<span class="ordinal">'+two(k+1)+'</span><span class="grow">'+x+'</span>'+icon(k===j?'check':'next'),'row')).join('')+'<p class="fine">Нажми на виджет, чтобы перейти в приложение. Это демонстрация без установки на устройство.</p>'
}
const studioViews={tools,plan:builder,library,timer:timerScreen,events,widgets,music,guides,requests}
function studioAction(a,i,v,y){
 const redraw=(msg='',pos=y)=>{save();render(pos);if(msg)toast(msg)}
 const goto=k=>{go(k);render()}
 const s=current(),list=s?program(s):[]
 const fail=t=>{if($('dialog .error'))$('dialog .error').textContent=t;else toast(t);return true}
 const forms=['edited','create','append','propose','submitTask']
 if(forms.includes(a)){
 if([...dlg.querySelectorAll('input')].some(x=>!x.checkValidity()))return fail('Проверь числовые поля и допустимые значения.')
 if(a==='propose'){
 let d=+val('date'),h=+val('hour'),name=eventKind?'Персональная · '+names[+val('person')]:val('title')
 if(!name)return fail('Укажи название.')
 if(conflict(d,h)||state.events.some(e=>e.d===d&&e.h===h)||d===7&&h<10)return fail('Время занято или уже прошло. Выбери другое.')
 state.events.unshift({name,d,h,desc:val('desc'),seats:eventKind?1:+val('seats'),fee:+val('fee'),ok:false})
 dlg.close();redraw('Заявка отправлена');return true
 }
 if(a==='submitTask'){
 if(!val('detail'))return fail('Добавь описание.')
 state.tasks.unshift({room:val('room'),text:val('detail'),kind:i})
 send(13,(i?'Проблема':'Инвентарь')+' · '+val('room')+' — '+val('detail'))
 dlg.close();redraw('Заявка в чате студии');return true
 }
 if(!val('name'))return fail('Укажи название упражнения.')
 let b=[val('name'),+val('rounds'),+val('work'),+val('rest')]
 if(a==='create')state.custom.push(b)
 if(a==='edited')list[i]=b;else list.push(b)
 dlg.close();save()
 if(route==='library'){if(historyStack.at(-1)?.route==='plan')back();else goto('plan')}else render(y)
 toast('План обновлён');return true
 }
 const actions13={
 tools:()=>goto("tools"),events:()=>goto("events"),
 open:()=>{if(v==='timer'&&state.interval)pick=state.interval.lesson;goto(v)},
 build:()=>{pick=i;goto('plan')},
 choose:()=>pop('<h2>Выбери занятие</h2>'+available().map(x=>row('chooseok:'+x.id,caption(x),mins(total(x)),pic(x))).join('')),
 chooseok:()=>{pick=i;redraw('',0)},
 copy:()=>pop('<h2>Куда скопировать?</h2>'+available().filter(x=>x!==s).map(x=>row('copyto:'+x.id,caption(x),'Заменить план',pic(x))).join('')),
 copyto:()=>confirmBox('Заменить программу?',caption(classes[i]),'replace:'+i,'Подтвердить'),
 replace:()=>{state.plans[i]=list.map(b=>b.slice());pick=i;redraw('План скопирован',0)},
 saveplan:()=>{if(!list.length||total(s)>3300)return toast('Проверь длительность программы');save();back();toast('Программа сохранена')},
 edit:()=>editor(list[i],'edited:'+i),remove:()=>{list.splice(i,1);redraw('Блок удалён')},
 raise:()=>{list.splice(i-1,0,list.splice(i,1)[0]);redraw()},
 lower:()=>{list.splice(i+1,0,list.splice(i,1)[0]);redraw()},
 addblock:()=>editor(catalog()[i],'append'),custom:()=>editor(['',3,45,15],'create'),
 filter:()=>{filter=i;redraw()},
 run:()=>{
 pick=i
 if(!program(classes[i]).length||total(classes[i])>3300)return toast('План должен занимать до 55 минут')
 if(state.interval&&state.interval.lesson===i&&JSON.stringify(state.interval.steps)===JSON.stringify(sequence(program(classes[i]))))return goto('timer')
 if(state.interval)return confirmBox('Сменить программу?','Текущий отсчёт интервалов будет сброшен.','switchTime:'+i,'Сменить')
 initTimer(classes[i]);goto('timer')
 },
 switchTime:()=>{initTimer(classes[i]);goto('timer')},
 wear:()=>{wear=!!i;redraw()},
 toggleTime:()=>{let t=state.interval;if(t.at){t.elapsed+=Date.now()-t.at;t.at=null}else{if(!position(t).b)t.elapsed=0;t.at=Date.now()}redraw()},
 rewind:()=>{state.interval.elapsed=0;state.interval.at=null;redraw()},
 advance:()=>{let t=state.interval,{b,start}=position(t);if(!b)return;t.elapsed=(start+b.sec)*1000;if(t.at)t.at=Date.now();if(!position(t).b)t.at=null;redraw()},
 newEvent:()=>proposal(i),idea:()=>proposal(0,i),event:()=>eventDetail(i),
 publish:()=>{let e=state.events[i];if(conflict(e.d,e.h))return toast('Время занято');e.ok=true;log('events','Заявка одобрена',e.d+' декабря · '+two(e.h)+':00');redraw('Добавлено в расписание')},
 discard:()=>confirmBox('Удалить из планов?',esc(state.events[i].name),'removeEvent:'+i,'Да, удалить'),
 removeEvent:()=>{state.events.splice(i,1);redraw('Заявка удалена')},
 openDay:()=>{day=i;sched=mode=0;goto('schedule')},
 task:()=>pop('<h2>'+(i?'Сообщить о проблеме':'Заявка на инвентарь')+'</h2>'+select('room','Помещение',[1,2,3].map(x=>['Зал '+x,'Зал '+x]),'Зал 1')+field('detail','Описание','','maxlength="180"')+err+primary('submitTask:'+i,'Отправить в студию')),
 ticket:()=>pop('<h2>'+state.tasks[i].room+'</h2>'+hint(esc(state.tasks[i].text))+(!state.tasks[i].closed?primary('resolve:'+i,'Отметить решённым'):'')+second('admin','Открыть чат')),
 resolve:()=>{state.tasks[i].closed=true;redraw()},
 upload:()=>$('#files').click(),track:()=>playTrack(i),clearmusic:()=>{clearMusic();redraw()},
 theme:()=>{state.theme=i;redraw()},widget:()=>{state.widget=i;redraw('',0)},reveal:()=>{state.reveal=!state.reveal;redraw()},
 launch:()=>{let j=state.widget;if((j===0||j===2)&&upcoming()){go('lesson');id=upcoming().id;render();return}
 if(j===3||j===5){sched=j===5?2:0;mode=1;goto('schedule')}else if(j===4)goto('pay');else{day=7;goto('home')}}
 }
 if(!Object.hasOwn(actions13,a))return false
 if(dlg.open)dlg.close()
 actions13[a]();return true
}
boot()
