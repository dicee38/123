(()=>{
const ph=document.querySelector('.phone'), el=document.createElement('section')
el.className='vc';el.setAttribute('role','dialog');el.setAttribute('aria-label','Чат со студией');el.setAttribute('aria-modal','true')
const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
el.innerHTML='<div class="thread" role="log" aria-label="Переписка"><div class="stamp pane">Сегодня · демо</div></div><div class="vh pane"><button class="pane back" aria-label="Назад">'+svg('M15 5l-7 7 7 7')+'</button><div class="seal"><img alt="" src="../v5.1/original/brand/verdance-mark-white.svg"></div><div class="who">VÉRDANCE<small>Студия в сети</small></div></div><div class="dock"><div class="suggest"></div><div class="write pane"><button aria-label="Отправить фото" class="attach">'+svg('M20 11L11 20a5.6 5.6 0 0 1-8-8l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8')+'</button><input hidden type="file" accept="image/jpeg,image/png,image/webp"><textarea maxlength="2000" rows="1" placeholder="Сообщение" aria-label="Сообщение"></textarea><button class="send" disabled aria-label="Отправить">'+svg('M12 19V5m-7 7 7-7 7 7')+'</button></div></div>'
const $=s=>el.querySelector(s),log=$('.thread'),box=$('textarea'),send=$('.send'),file=$('input'),status=$('small')
let trigger,timer,zoom,queue=[]
const end=()=>log.scrollTop=log.scrollHeight
function layout(){if(!el.isConnected)return
 const near=log.scrollHeight-log.scrollTop-log.clientHeight<60
 const v=window.visualViewport
 el.style.height=Math.min(ph.clientHeight,v?.height||innerHeight)+'px'
 el.style.setProperty('--foot',($('.dock').offsetHeight+7)+'px')
 if(near||document.activeElement===box)end()
}
new ResizeObserver(layout).observe($('.dock'))
visualViewport?.addEventListener('resize',layout)
function add(text,mine=false,time='',src=''){
 const m=document.createElement('div'),span=document.createElement('span'),t=document.createElement('time')
 m.className='msg '+(mine?'mine':'pane')+(time?'':' fresh')
 if(src){
 const b=document.createElement('button'),img=new Image();img.src=src;img.alt='Посмотреть фото';b.className='photo';b.append(img);m.append(b)
 b.onclick=()=>{zoom=document.createElement('button');zoom.className='zoom';zoom.setAttribute('aria-label','Закрыть фото');zoom.append(img.cloneNode(),document.createElement('span'));zoom.lastChild.innerHTML=svg('M5 5l14 14M19 5L5 19');el.append(zoom);zoom.focus();zoom.onclick=()=>{zoom.remove();zoom=null;b.focus()}}
 }
 t.textContent=(time||new Date().toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'}))+(mine?'  ✓✓':'')
 span.textContent=text;span.append(t);m.append(span);log.append(m)
}
add('Анна, добрый день! Вы записаны на пилатес сегодня в 19:00. Ждём вас в студии 🤍',false,'09:24')
add('Здравствуйте! Я у вас впервые. Подскажите, куда идти?',true,'09:26')
add('Вот наш ресепшен. Подойдите к стойке, я покажу вам зал и раздевалку.',false,'09:27','../photos/reception.jpg')
add('Приходите за 15 минут до начала, чтобы спокойно переодеться.',false,'09:28')
const answers=[
 [/взять|форм|одеж|коврик|нос[коч]/i,'Возьмите удобную форму и носки с нескользящей подошвой. Коврик и воду мы дадим в студии.'],
 [/отмен|перенес|перенос/i,'Откройте свою запись на главной. В карточке занятия есть условия отмены и кнопка «Отменить запись». Для переноса выберите новое время в расписании.'],
 [/зал|ресеп|пройти|найти/i,'У стойки регистрации поверните направо. Если сомневаетесь, мы проводим вас до зала.'],
 [/абонем|остат|карт/i,'В профиле откройте зелёную клубную карту. Там видны оставшиеся занятия и срок действия абонемента.'],
 [/спасиб|благодар/i,'Пожалуйста! До встречи в студии 🤍'],
 [/привет|здравств/i,'Здравствуйте! Что подсказать про занятия или абонемент?'],
 [/запис|расписан/i,'Во вкладке «Расписание» выберите день и занятие. В карточке можно проверить время и подтвердить запись.']]
document.addEventListener("vc-reset",()=>{clearTimeout(timer);timer=null;queue=[];zoom?.remove();zoom=null;el.remove();file.value='';box.style.height='auto';trigger=null;box.value="";send.disabled=true;log.querySelectorAll("img").forEach(i=>{if(i.src.startsWith("blob:"))URL.revokeObjectURL(i.src)});log.replaceChildren();status.textContent="Студия в сети";add("Здравствуйте! Чем можем помочь?")})
function input(){send.disabled=!box.value.trim();box.style.height='auto';box.style.height=box.scrollHeight+'px';layout()}
function post(text,src){
 if(!text&&!src)return
 add(text,true,'',src);end()
 queue.push({text,src});if(timer)return;reply()}
function reply(){const {text,src}=queue.shift();status.textContent='Доставлено'
 timer=setTimeout(()=>{status.textContent='Печатает…';timer=setTimeout(()=>{
 const near=log.scrollHeight-log.scrollTop-log.clientHeight<90
 add(answers.find(([r])=>r.test(text))?.[1]||(src?'Фото видно. Что вы хотите уточнить?':'Это демочат. Я могу подсказать, что взять с собой, как отменить запись или где посмотреть остаток занятий.'))
 status.textContent='Студия в сети';timer=null;if(near)end();if(queue.length)reply()
 },1150)},400)
}
for(const label of ['Что взять?','Где зал?','Отмена записи']){
 const b=document.createElement('button');b.className='pane';b.textContent=label;b.onclick=()=>{post(label);b.remove();layout();end()};$('.suggest').append(b)
}
box.oninput=input;send.onmousedown=e=>e.preventDefault()
send.onclick=()=>{post(box.value.trim());box.value='';input();end()}
box.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send.click()}}
$('.attach').onclick=()=>file.click()
file.onchange=()=>{const f=file.files[0];if(!f)return;file.value=''
 if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>10485760){add('Выберите JPG, PNG или WebP до 10 МБ.');end();return}
 post(box.value.trim(),URL.createObjectURL(f));box.value='';input();end()}
function open(t){
 trigger=t
 const sb=ph.querySelector('.sb')?.cloneNode(true);$('.sb')?.remove();if(sb){sb.classList.remove('light');el.prepend(sb)}
 for(const c of ph.children)if(!c.inert){c.inert=true;c.dataset.vcInert=''}
 ph.append(el);layout();end();el.tabIndex=-1;el.focus({preventScroll:true})
}
function close(){if(zoom)return zoom.click()
 el.remove();ph.querySelectorAll('[data-vc-inert]').forEach(c=>{c.inert=false;delete c.dataset.vcInert});trigger?.focus({preventScroll:true})}
$('.back').onclick=close
el.addEventListener('click',e=>e.stopPropagation())
el.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')close()})
window.studioChat=open;document.addEventListener('click',e=>{const t=e.target.closest('[aria-label="Написать в студию"],[data-route="studio"],[data-route="message"]');if(t){e.stopImmediatePropagation();window.openMessages(t)}},true)
document.addEventListener('vc-open-notice',()=>open(ph.querySelector('[data-a=n-settings]')))
if(new URLSearchParams(location.search).get('chat')==='1')open(ph.querySelector('.mast button'))
})()
