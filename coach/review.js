// Вложенные маршруты доступны только для изолированных демонстраций.
if(reviewOnly){
 const script=document.createElement('script')
 script.src='cases.js'
 script.onload=()=>{
 const item=window.catalog[Number(new URLSearchParams(location.search).get('review'))]
 if(!item)return
 for(const step of item[3].split(' ').filter(Boolean)){
  if(step==='@'){document.querySelector('.mark').scrollIntoView({block:'center'});continue}
  if(step.startsWith('!')){
    const v=scopeVersion,why=step.slice(1)
    window.addEventListener('message',e=>{
      if(e.source!==parent||e.data!=='endScope')return
      endAccess(why)
      if(why==='late')setTimeout(()=>{let result=applyScopeResponse(v,true);parent.postMessage(result?'accepted':'ignored','*')},500)
    })
    continue
  }
  const b=[...document.querySelectorAll('[data-a]')].find(x=>x.dataset.a===step&&x.getClientRects().length)
  if(!b)throw Error('Маршрут '+item[1]+' / '+step)
  b.click()
 }
 document.body.dataset.ready='true'
 }
 document.head.append(script)
}
