(()=>{
const style=document.createElement('style'); style.textContent=`
.rr[data-tab] .simulate,.rr[data-tab] [hidden]{display:none!important}
.rr .rhTabs{display:flex;gap:3px;padding:4px;border-radius:26px;background:#f4f2f1;margin:0 0 16px}
.rr .rhTabs button{flex:1;text-align:center;justify-content:center;padding:11px 0;color:#695c59;border-radius:24px;font:500 14px Onest,sans-serif}
.rr .rhTabs button[aria-pressed=true]{background:white;color:#7a152b;box-shadow:0 2px 6px #33181412}
.rr[data-tab] .numbers{margin:16px 0 0;padding-bottom:14px}
.rr[data-tab] .record{margin:14px 0 0}
.rr[data-tab] header{margin-top:22px}
.rr[data-tab] .guard23{margin-top:18px}
.rr[data-tab] .goal{margin-top:0}
.rr[data-tab] .numbers span{font-size:12px}
`;document.head.append(style)
let current=[0,1,2].includes(+new URLSearchParams(location.search).get('tab'))?+new URLSearchParams(location.search).get('tab'):0
function paint(){
const root=document.querySelector('.flow .rr');if(!root)return
let tabs=root.querySelector('.rhTabs')
if(!tabs){
tabs=document.createElement('div');tabs.className='rhTabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Разделы прогресса')
;['Мои успехи','Забота','История'].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{current=i;paint();root.closest('.flow').scrollTop=0};tabs.append(b)})
root.prepend(tabs)
}
const record=root.querySelector('.record'),numbers=root.querySelector('.numbers'),guard=root.querySelector('.guard23'),awards=root.querySelector('.awards')
if(record&&numbers&&numbers.nextElementSibling!==record)numbers.after(record)
if(guard&&awards&&awards.nextElementSibling!==guard)awards.after(guard)
root.dataset.tab=current
const cal=root.closest(".flow").querySelector(".cal22");if(cal) cal.style.setProperty("display",current===2?"flex":"none","important")
Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)))
for(const el of root.children){
if(el===tabs)continue
let tab=el.dataset.section?Number(el.dataset.section):el.querySelector(".cal22")?2:el.id==='careInline'?1:el.matches('.visit22,.cal22')||el.querySelector('[data-route=visits]')&&el.tagName==='HEADER'?2:0
el.hidden=tab!==current
}
}
new MutationObserver(paint).observe(document.body,{childList:true,subtree:true});paint()
})()
;(()=>{
 function progress(){
 let el=document.querySelector('.flow .rr[data-tab]')
 if(!el||!window.verdance34)return
 if(!el.querySelector('.next34')){
 const next=document.createElement('div')
 next.className='v3 next34'
 next.dataset.section='0'
 next.innerHTML='<div class="friendProgress35">'+Buddy.line(Buddy.live()?'Выбрать спутника':'Мой рост · '+Buddy.stage()+' из 3','mini35')+'</div><button data-v="report34" class="vr"><span>Итоги недели<small>Посещения и планы</small></span><i>›</i></button><button data-v="plan" class="vr"><span>Составить мою неделю<small>Выбрать занятия для цели</small></span><i>›</i></button>'
 ;(el.querySelector('.goal')||el.querySelector('.rhTabs')).after(next)
 }
 }
 new MutationObserver(progress).observe(document.body,{childList:true,subtree:true})
 window.addEventListener('load',progress)
})()
