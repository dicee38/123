window.Buddy=(()=>{
 const list=window.family35,key='client352.vd35.actor',milestones=['registration','purchase','booking'],labels=['Регистрация','Абонемент','Первая запись']
 let state={}
 try{state=JSON.parse(sessionStorage.getItem(key))||{}}catch{}
 if(!state||typeof state!=='object'||Array.isArray(state))state={}
 state.events=milestones.filter(k=>Array.isArray(state.events)&&state.events.includes(k))
 if(state.events.length<3||!list.some(t=>t.id===state.id))delete state.id
 delete state.try
 let trial=''
 const save=()=>{try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
 const find=id=>list.find(t=>t.id===id)||list[0]
 const current=()=>find(trial||state.id)
 const stage=()=>milestones.filter(m=>state.events?.includes(m)).length
 const live=()=>stage()===3
 function art(t=current(),emotion='idle'){
 const cfg=window.presentation351||{},phase=cfg.stages?.[stage()]
 const image=t.emotions?.[emotion]||t.images?.[phase]||cfg.emotions?.[t.id]?.[emotion]
 if(image)t={...t,image}

 const style=t.image?'background-image:url('+t.image+');background-size:contain;background-position:center':'background-position:'+((t.x-224)/1088*100)+'% '+((t.y-224)/576*100)+'%'
 return '<span class="art35" data-art-id="'+t.id+'" aria-hidden="true" style="'+style+'"></span>'
 }
 function grow(id){if(!milestones.includes(id)||state.events?.includes(id))return;state.events??=[];state.events.push(id);trial="";save()}
 function preview(id){trial=list.some(x=>x.id===id)?id:''}
 function choose(id){if(!list.some(t=>t.id===id))return;if(!live()&&id!==list[0].id)return preview(id);trial='';state.id=id;save()}
 function reset(){trial='';state={};try{sessionStorage.removeItem(key)}catch{}}
 function line(text,kind=''){
 let t=current()
 text=t.lines?.[text]||window.presentation351?.lines?.[text]||text
 return '<button type="button" class="talk35 '+kind+'" data-v="garden35">'+art()+'<span><b>'+t.name+' ›</b><span>'+text+'</span></span></button>'
 }
 const config=window.presentation351||{}
 const slot=document.documentElement.style
 if(config.widget?.size)slot.setProperty('--buddy-size',config.widget.size)
 if(config.widget?.filter)slot.setProperty('--buddy-filter',config.widget.filter)
 function motion(emotion='idle'){return matchMedia('(prefers-reduced-motion: reduce)').matches?null:config.animations?.[current().id]?.[emotion]||null}
 const q=new URLSearchParams(location.search)
 save()
 if(q.has('try')){preview(q.get('try'));const url=new URL(location.href);url.searchParams.delete('try');history.replaceState(history.state,'',url)}
 for(let t of list)if(t.image){const img=new Image();img.onerror=()=>{delete t.image;document.querySelectorAll('[data-art-id="'+t.id+'"]').forEach(n=>n.outerHTML=art(t))};img.src=t.image}
 return {motion,list,current,art,line,grow,preview,choose,reset,stage,live,labels,find,trying:()=>!!trial,done:i=>!!state.events?.includes(milestones[i]),widget:()=>({stage:stage(),character:current().id})}
})()
