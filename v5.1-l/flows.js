const O=window.OriginalL;
const fragment=html=>{const t=document.createElement('template');t.innerHTML=html;return t.content};
const shell={book:{},mine:new Set(),seen:new Set(),hero:0,obDay:7};
const indicator='<div class="home-ind"></div>';
const legacyNav=page=>O.tabbar(page).replaceAll('data-s=','data-to=');
const stockModal=modal, stockOnboard=onboarding, stockCalendar=calendar, stockSimple=simple;
const titles=stories.map(([kicker,title,text,img,,cta])=>({kicker,title,text,img,cta}));
Object.assign(titles[0],{text:O.STORIES[0].text});
Object.assign(O.STORIES[0],titles[0]);
titles.slice(1).forEach((story,i)=>Object.assign(O.STORIES[i+1],story));
function lDay(date){
 return dayCell(date).replace('class="date ','class="day ').replace(' actual',' period').replace(' predicted',' forecast').replace('<span>','<span class="n">').replace('<i>','<i class="bk">');
}
function datedWeek(){return weeks.map(w=>'<div class="wd">'+w+'</div>').join('')+weeks.map((_,i)=>lDay(shift(TODAY,i))).join('')}
home=function(){
 const s=S(),b=nextBooking(),dom=fragment(O.L.home({...shell,hero:s.story})),sc=dom.querySelector('.screen'),cover=sc.querySelector('.cover');
 sc.id='scroll';
 cover.setAttribute('role','button');cover.tabIndex=0;cover.setAttribute('aria-label','Открыть историю: '+titles[s.story].title);
 if(!titles[s.story].img||s.noPhoto)cover.querySelector('.photo').remove();
 if(s.noStories){cover.removeAttribute('role');cover.removeAttribute('data-a');cover.removeAttribute('aria-label');cover.removeAttribute('tabindex');cover.querySelector('.bars').remove();cover.querySelector('.cl').innerHTML='<div class="eyebrow">Студия</div><h2>Время для себя</h2>'}
 cover.querySelector('.mast button').dataset.a='contact';
 sc.querySelector('.week').innerHTML=datedWeek();
 sc.querySelector('.hint').textContent=isPersonal()?(s.start?'День цикла '+cycle(TODAY)+' · '+recommend(TODAY):'Укажите дату в личном календаре'):b?'Ближайшая тренировка':'На этой неделе есть свободные места';
 const next=sc.querySelector('.next');next.dataset.a=b?'slot':'schedule';if(b)next.dataset.id=b.id;
 next.innerHTML=O.pic(b?b.img:'barre','th')+'<span><span class="nm">'+(b?b.title:s.newbie?'Первое занятие':'Расписание')+'</span><span class="mt">'+(b?(b.date===TODAY?'Сегодня':fmt(b.date))+', '+b.time+' · '+b.coach+' · вы записаны':'Выбрать занятие в студии')+'</span>';
 sc.insertAdjacentHTML('afterbegin','<div id="compact" class="compact-logo" hidden><img src="../brand/verdance-wordmark-white.svg" alt="VÉRDANCE"></div>');
 sc.querySelector('.leaf').insertAdjacentHTML('beforeend','<section class="home-extra"><div class="eyebrow">Позже на неделе</div>'+btn('slot','Барре · 12 декабря, 11:00','link','data-id="sat"')+'</section>');
 return O.statusBar(true)+sc.outerHTML+legacyNav('home')+indicator;
};
schedule=function(){
 const s=S(),dom=fragment(O.L.schedule(shell)),sc=dom.querySelector('.screen');sc.id='scroll';
 sc.querySelector('.sc-head .eyebrow').textContent=fmt(s.day,{weekday:'long',day:'numeric',month:'long'});sc.querySelector('.sc-head button').dataset.a='filters';
 let days=weeks.map((_,i)=>shift(TODAY,i));if(!days.includes(s.day))days.push(s.day);
 sc.querySelector('.days').innerHTML=days.map(d=>btn('scheduleDate',d===TODAY?'Сегодня':fmt(d,{weekday:'short'})+' '+Number(d.slice(-2)),'','data-d="'+d+'" aria-pressed="'+(s.day===d)+'"')).join('');
 if(s.trainer||s.kind)sc.querySelector('.days').insertAdjacentHTML('afterend',btn('clearFilters',[s.trainer,s.kind,'Сбросить'].filter(Boolean).join(' · '),'link'));
 const list=slots(s.day),lead=list.find(booked)||list.find(c=>!past(c)&&seats(c)>0)||list[0],tag=c=>booked(c)?'вы записаны':past(c)?'завершено':seats(c)===0?'мест нет':seats(c)===1?'последнее место':seats(c)+' места';
 const target=sc.querySelector('.lead'),rows=sc.querySelector('.slots');
 if(lead){target.dataset.id=lead.id;target.querySelector('.photo').style.backgroundImage=photo(lead.img);target.querySelector('.eyebrow').textContent=[lead.time,lead.coach,tag(lead)].join(' · ');target.querySelector('.nm').textContent=lead.title;
 rows.innerHTML=list.filter(c=>c!==lead).map(c=>btn('slot','<span class="tm">'+c.time+'</span><span><span class="nm">'+c.title+'</span><span class="mt">'+c.coach+' · '+tag(c)+'</span></span>'+O.pic(c.img,'th'),'lrow','data-id="'+c.id+'"')).join('')}
 else{target.remove();const nd=nextDay();rows.innerHTML='<h2>В этот день занятий нет</h2>'+(nd?btn('scheduleDate','Ближайшие занятия · '+fmt(nd),'btn','data-d="'+nd+'"'):'<p>В выбранном периоде свободных занятий нет.</p>')}
 return O.statusBar()+sc.outerHTML+legacyNav('schedule')+indicator;
};
story=function(){
 const s=S(),dom=fragment(O.viewerHtml(s.story,'L')),wrap=document.createElement('section');wrap.className='viewer open';wrap.setAttribute('aria-label','История');wrap.append(dom);
 if(s.noPhoto||!titles[s.story].img)wrap.querySelector('.vph').remove();
 const names={vprev:'storyPrev',vnext:'storyNext',vclose:'endStory',vcta:'storyCta'};
 wrap.querySelectorAll('[data-a]').forEach(n=>{n.dataset.a=names[n.dataset.a];if(n.classList.contains('zone')){const b=document.createElement('button');for(const a of n.attributes)b.setAttribute(a.name,a.value);n.replaceWith(b)}});
 return wrap.outerHTML;
};
modal=function(){
 const s=S();if(!s.modal)return '';
 const src=fragment(stockModal()),sheet=src.querySelector('.sheet'),title=sheet.querySelector('h2').textContent;
 sheet.firstElementChild.remove();
 sheet.querySelectorAll('.primary,.secondary').forEach(b=>b.classList.add('btn'));sheet.querySelectorAll('.secondary').forEach(b=>b.classList.add('done'));
 const close=btn('close',O.IC.close,'round glass sm x close','aria-label="Закрыть"');
 let body='<h3 id="modalName">'+title+'</h3>'+sheet.innerHTML;
 if(s.modal==='class'){const c=selectedClass(),detail=desc[c.title];body='<div class="carousel" tabindex="0" aria-label="Фотографии занятия">'+[c.img,c.img==='hall'?'mat':'hall','reception'].map(img=>O.pic(img)).join('')+'</div><h3 id="modalName">'+c.title+'</h3><div class="sub">'+fmt(c.date)+', '+c.time+' · 55 мин</div><div class="facts"><span>'+c.coach+'</span><span>Зал 1</span><span>'+detail[0]+'</span></div><p>'+detail[1]+'</p>';
 const info=[...sheet.children].find(n=>n.tagName==='SMALL');body+=(info?.outerHTML||'')+sheet.querySelector('.note').outerHTML+[...sheet.querySelectorAll(':scope > button')].map(b=>b.outerHTML).join('')}
 return '<div class="overlay ov open"><div class="scrim" data-a="close"></div><section class="sheet glass" role="dialog" aria-modal="true" aria-labelledby="modalName"><div class="grab"></div>'+close+body+'</section></div>';
};
calendar=function(){
 const s=S(),m=s.month,y=m.slice(0,4),dom=fragment(O.monthOverlay()),root=dom.querySelector('.month');root.classList.add('open');root.querySelector('[data-a=month-close]').dataset.a='home';root.querySelectorAll('[data-a=cal-mode]').forEach(b=>{b.dataset.a='calmode';b.dataset.k=b.dataset.v;b.setAttribute('aria-pressed',String(s.calendar===b.dataset.k))});
 const period=btn('period','‹','round glass','data-n="-1" aria-label="Предыдущий период"')+'<h2 class="mtitle">'+(s.calendar==='year'?y:fmt(m+'-01',{month:'long',year:'numeric'}))+'</h2>'+btn('period','›','round glass','data-n="1" aria-label="Следующий период"');
 const layout=fragment(stockCalendar());let dates='';
 if(s.calendar==='month'){const g=layout.querySelector('.grid');g.className='mgrid';g.querySelectorAll('.weekday').forEach(w=>w.className='wd');g.querySelectorAll('[data-d]').forEach(n=>n.outerHTML=lDay(n.dataset.d));dates=g.outerHTML+layout.querySelector('.agenda').outerHTML}
 else{const months=Array.from({length:12},(_,i)=>{const a=y+'-'+String(i+1).padStart(2,'0');let cells='<i></i>'.repeat((new Date(a+'-01T12:00Z').getUTCDay()+6)%7);for(let d=a+'-01';d.startsWith(a);d=shift(d,1)){const n=fragment(lDay(d)).firstElementChild;cells+='<i class="'+(n.classList.contains('period')?'marked ':n.classList.contains('forecast')?'f ':'')+(n.querySelector('.bk')?'active':'')+'">'+Number(d.slice(-2))+'</i>'}return btn('gotoMonth','<b>'+fmt(a+'-01',{month:'long'})+'</b><span class="g">'+cells+'</span>','ym','data-m="'+a+'"')});dates='<div class="year">'+months.join('')+'</div>'}
 root.querySelector('.mbody').id='cal-scroll';root.querySelector('.mbody').innerHTML='<div class="period-nav">'+period+'</div><p class="muted">'+layout.querySelector('.legend').textContent+'</p>'+dates;
 const foot=root.querySelector('.fab-edit');foot.classList.add('calfoot');foot.dataset.a='personal';foot.removeAttribute('data-t');foot.textContent=isPersonal()?'Личные настройки':'Личный календарь';return root.outerHTML;
};
onboarding=function(){
 const s=S(),i=s.step,dom=fragment(O.L.onboarding(shell)),ob=dom.querySelector('.ob'),fields=fragment(stockOnboard()).querySelector('.obmain');
 ob.querySelector('.step').textContent='Знакомство · '+(i+1)+' из 8';ob.querySelector('.progress').setAttribute('aria-label','Шаг '+(i+1)+' из 8');ob.querySelector('.progress b').style.width=(i+1)*12.5+'%';
 const back=ob.querySelector('.ob-top button');back.dataset.a='obback';back.hidden=!i;const skip=ob.querySelector('.skip');skip.dataset.a='obskip';skip.hidden=![4,5,6].includes(i);
 const card=ob.querySelector('.ob-card');fields.querySelector('.between').remove();fields.querySelector('h1').remove();fields.querySelector('[data-a=obskip]')?.remove();const next=fields.querySelector('[data-a=obnext]');next.className='btn';next.remove();
 card.innerHTML='<div class="ob-q"><h1 class="ob-title">'+steps[i]+'</h1></div><div class="flowpad">'+fields.innerHTML+'</div><div class="ob-fill"></div><div class="ob-cta">'+next.outerHTML+'</div>';
 if(i===6){const strip=dom.querySelector('.strip')||fragment(O.L.onboarding(shell)).querySelector('.strip');strip.querySelectorAll('button').forEach((b,k)=>{b.dataset.a='selectObDate';b.dataset.d=shift(TODAY,k-13);b.setAttribute('aria-pressed',String(s.start===b.dataset.d))});card.querySelector('.flowpad').append(strip)}
 return O.statusBar(true)+ob.outerHTML+indicator;
};
simple=function(){const dom=fragment(stockSimple());dom.querySelector('nav')?.remove();const main=dom.firstElementChild;main.classList.add('screen');main.style.paddingInline='20px';return O.statusBar()+main.outerHTML+(S().page==='loading'?'':legacyNav(S().page))+indicator};
const oldAct=act;
act=function(a,el){
 if(a==='contact')return toast('По вопросам занятий обратитесь на ресепшен студии');
 if(a==='selectObDate'){S().start=el.dataset.d;render();return}
 return oldAct(a,el);
};
const oldToggle=obToggle;obToggle=function(){oldToggle();app.firstElementChild.className='screen flowpad';app.querySelectorAll('button').forEach(b=>b.classList.add('btn'))};
let pressTime=0,ignoreClick=false;
app.addEventListener('pointerdown',e=>{if(S().page!=='story'||e.target.closest('.vtop,.vtxt button'))return;pressTime=performance.now();freezeStory();app.querySelector('.viewer').classList.add('held')});
function release(){if(!pressTime)return;ignoreClick=performance.now()-pressTime>280;pressTime=0;app.querySelector('.viewer')?.classList.remove('held');if(S().page==='story')scheduleStory();setTimeout(()=>ignoreClick=false,250)}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
app.addEventListener('click',e=>{if(ignoreClick&&e.target.closest('.zone')){e.stopImmediatePropagation();ignoreClick=false}},true);
app.addEventListener('keydown',e=>{if(e.target.matches('.cover')&&['Enter',' '].includes(e.key)){e.preventDefault();act('story')}if(S().page==='story'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1)}});
init(qs.get('s')||'home');
setInterval(()=>{const s=S();if(s.page==='home'&&!s.modal&&!s.noStories&&!s.noPhoto&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!app.contains(document.activeElement)&&!app.querySelector('#scroll')?.scrollTop){s.story=(s.story+1)%titles.length;render()}},5000);


