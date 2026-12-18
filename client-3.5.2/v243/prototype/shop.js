(()=>{
const c=window.clubContext, ph=c.phone, account=()=>c.st.data.account, d=document.createElement('dialog')
d.className='shop24';d.setAttribute('aria-label','Абонементы')
const plans=[['Пробное занятие',1,500,7],['Разовое занятие',1,1200,14],['4 занятия',4,4000,30],['8 занятий',8,7200,30],['12 занятий',12,9600,30],['Безлимит',0,12900,30]]
const money=x=>x.toLocaleString('ru-RU')+' ₽',day='2026-12-07',plus=(date,n)=>new Date(Date.parse(date)+86400000*n).toISOString().slice(0,10),fmt=v=>new Date(v).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
const methods=['СБП','Банковская карта','На ресепшене','Сертификат']
const b=(key,label,cl='')=>'<button class="'+cl+'" data-buy="'+key+'">'+label+'</button>',next=(k,t)=>b(k,t,'pay'),note=t=>'<p>'+t+'</p>',head=t=>'<h2>'+t+'</h2>',row=(l,r)=>'<div class="summary"><span>'+l+'</span><b>'+r+'</b></div>'
let page,index,method,slot,renew,coupon,paid,error,fail,serial=0,pending=null,giftBalance=5000
const orderKey='client352.verdance243.order.'+location.pathname+location.search
function getOrder(){try{return sessionStorage.getItem(orderKey)}catch{return null}}
function saveCheck(){try{sessionStorage.setItem(orderKey,JSON.stringify({index,method,coupon,slot,renew,code:c.user.gift?.code,left:giftBalance,old:renew?account().selected:null}))}catch{}}
function clearCheck(){try{sessionStorage.removeItem(orderKey)}catch{}}
const start=()=>renew?plus(account().current.ends,1):day
function open(mode='shop',id=''){
 slot=id;giftBalance=c.user.gift?.left??giftBalance;index=3;method=0;renew=false;coupon=false;paid=null;error='';fail=c.query.get('fail')==='1'
 ph.append(d);d.showModal()
 const order=JSON.parse(getOrder()||'null')
 if(order){if(order.code)c.user.gift={code:order.code,left:order.left};giftBalance=order.left??giftBalance;({index,method,coupon,slot,renew}=order);if(renew&&!account().purchases.has(order.old)){clearCheck();renew=false;return render('shop')}if(renew)account().selected=order.old;return render('checking')}
 render(mode==='gift'?(c.user.gift?'giftDone':'gift'):mode==='manage'&&account().current?'manage':'shop')
}
c.shop=open
document.addEventListener('click',e=>{const t=e.target.closest('[data-shop]');if(!t)return;e.stopImmediatePropagation();open(t.dataset.shop,t.dataset.slot)},true)
function close(){
 d.close()
 if(paid&&slot){c.session=slot;c.st.data.date=c.st.data.sessions.get(slot).date;c.show('schedule',false);account().selected=paid.id;c.api.openSheet(ph,c.api.bookingSheet(slot,c.st))}
 else if(paid)c.show('profile',false)
}
function back(){
 if(page==='details')render('shop')
 else if(page==='shop'&&renew){renew=false;render('manage')}
 else if(page==='checkout')render('details')
 else if(['declined','bank'].includes(page))render('checkout')
 else if(['pause','refund'].includes(page))render('manage')
 else close()
}
d.oncancel=e=>{e.preventDefault();back()}
function total(){return plans[index][2]*(coupon?.9:1)}
function render(k,keep=false){
 const scroll=keep?d.querySelector('main').scrollTop:0
 page=k
 const a=account(),p=a.current,[name,count,price,days]=plans[index],begin=start(),end=plus(begin,days-1),cost=total()
 let body='',footer='',label='Абонементы'
 const target=slot&&c.st.data.sessions.get(slot)
 const ticket=(t,sub)=>'<div class="ticket"><img src="brand/verdance-wordmark-white.svg" alt="Vérdance"><strong>'+t+'</strong><span>'+sub+'</span></div>'
 if(k==='shop'){
 body=head('Выберите свой ритм')+(target?note(target.n+' · '+fmt(target.date)+' · '+target.t):'')+
 '<div class="photoShop"><span>Групповые занятия</span><strong>Время для себя</strong></div>'+
 (pending?b('desk','Заявка на ресепшене · '+plans[pending.index][0],'choice selected'):'')+
 plans.map(([t,n,v,l],i)=>{
 if(i===0&&(a.purchases.size||a.archived.length||c.completed().length))return ''
 if(target&&target.date>plus(day,l-1))return ''
 return b('select:'+i,'<span>'+t+'<small>'+l+' дней'+(n>1?' · '+money(v/n)+' за занятие':n?' · один визит':' · без ограничений')+'</small></span><b>'+money(v)+'</b><i></i>','choice'+(index===i?' selected':''))
 }).join('')
 body+=b('gift','Подарочный сертификат','textbtn');footer=next('details','Продолжить · '+money(price))
 }else if(k==='gift'){
 label='Подарок'
 body=ticket('В подарок','5 000 ₽')+note('Демо · получите код, который можно скопировать и применить в этой же вкладке. Сообщения получателю не отправляются.')
 footer=next('giftPay','Оплатить 5 000 ₽ · демо')
 }else if(k==='giftDone'){
 body=head('Подарок готов')+ticket(c.user.gift.code,'Остаток '+money(c.user.gift.left))+note('Выберите сертификат при оформлении и введите этот код. Он действует в текущем демо.')
 footer=next('copyGift','Скопировать код')+b('shop','К тарифам','textbtn')
 }else if(k==="details"){
 label='Условия'
 body=ticket(name,money(price)) +row('Начало',fmt(begin))+row('Действует до',fmt(end))+row('Доступ','Все групповые занятия')+row('Заморозка',days===30?'Один раз до 7 дней':'Недоступна')+
 note('Абонемент действует '+days+' дней. При отмене записи посещение возвращается. Автопродления нет.')+
 (renew?note('Текущий абонемент останется активным до конца срока.'):'')+
 note('В демо можно запросить возврат неиспользованной покупки в разделе управления.')
 footer=next('checkout','К оформлению · '+money(price))
 }else if(k==='checkout'){
 label='Оформление'
 body=head(name)+note(fmt(begin)+' — '+fmt(end))+
 '<h3>Способ оплаты</h3>'+methods.map((t,i)=>b('method:'+i,t+'<i></i>','choice'+(method===i?' selected':''))).join('')+
 (method===3?note('Демосертификат '+(c.user.gift?.code||'GIFT5000')+' · '+money(giftBalance)+'. Остаток к оплате через СБП.')+input('gift','Код сертификата'):'')+
 (coupon?b('uncoupon','VERDANCE10 · убрать скидку','textbtn'):input('coupon','Промокод')+note('Демокод VERDANCE10 даёт скидку 10%'))+
 row('К оплате',money(cost))+note('Без автосписаний. Нажимая кнопку, вы принимаете условия выбранного абонемента.')
 footer=next('pay',method===2?'Оставить заявку':method===3?'Применить сертификат':'Оплатить · '+money(cost))
 }else if(k==='bank'||k==='declined'){
 label=method===1?'Банковская карта':'СБП'
 body=head(k==='declined'?'Платёж отклонён':'Подтвердите оплату')+note(k==='declined'?'Деньги не списаны. Вы можете повторить попытку или выбрать другой способ.':'Тестовое окно банка. Вводить реквизиты не нужно.')+row('Абонемент',name)+(method===3?row('Сертификат',money(Math.min(giftBalance,cost))):'')+row('К оплате',money(method===3?Math.max(0,cost-giftBalance):cost))
 footer=k==='declined'?next('retry','Попробовать ещё раз')+b('checkout','Сменить способ оплаты','textbtn'):next('confirm','Подтвердить в демо')+b('declined','Проверить отказ банка','textbtn')+b('lost','Имитировать обрыв связи','textbtn')
 }else if(k==='desk'){
 label='Ресепшен';body=head('Заявка оформлена')+note('Назовите имя на ресепшене. Абонемент появится после оплаты. Место на занятии пока не забронировано.')+row(plans[pending.index][0],money(plans[pending.index][2]*(pending.coupon?.9:1)))
 footer=next('receipt','Подтвердить оплату в студии · демо')+b('cancelDesk','Отменить заявку','textbtn')
 }else if(k==='success'){
 label='Покупка';body=head(renew?'Продление оформлено':'Абонемент активен')+ticket(paid.label,'Клубная карта № '+a.cardNumber)+row('Оплачено',money(paid.cost))+row('Начало',fmt(paid.starts))+row('До',paid.until)+note(slot?'Остался один шаг. Подтвердите запись на выбранное занятие.':'Покупка доступна в профиле. Номер карты сохраняется.')
 footer=next('close',slot?'Вернуться к занятию':'Открыть карту')
 }else if(k==='manage'){
 label='Мой абонемент'
 const future=[...a.purchases.values()].find(x=>x.previous===p.id&&x.status!=='refunded')
 const final=p.status==='refunded',frozen=p.status==='frozen',later=p.starts>day,expired=p.status==='expired'||p.ends<day,empty=p.left===0||p.status==='exhausted'
 const status=final?'Деньги возвращены':p.refundPending?'Возврат на рассмотрении':expired?'Срок истёк':later?'Ожидает начала':frozen?'Заморожен':empty?'Нет свободных посещений':'Активен'
 const ready=!final&&!p.refundPending&&!expired&&!later&&!frozen&&!future
 body=ticket(p.label||p.title,'Карта № '+a.cardNumber)+row('Состояние',status)+(p.starts?row('Начало',fmt(p.starts)):'')+row('До',p.until||'Уточните в студии')+
 (future?note('Следом · '+future.label+' с '+fmt(future.starts)):'')+
 (p.refundPending?next('decision','Статус возврата'):frozen?next('resume','Снять заморозку')+b('thaw','Дождаться окончания · демо','textbtn')+note('При снятии сегодня исходный срок восстановится.'):(ready&&p.ends&&!pending?(p.label===plans[0][0]?next('shop','Выбрать новый тариф'):next('renew','Продлить абонемент')):'')+
 (ready&&!empty&&!p.usedFreeze&&p.ends&&(!p.label||p.days===30)?b('pause','Заморозить','textbtn'):'')+
 (p.cost&&!p.refundPending&&!final&&!future&&!expired&&p.left===p.total&&!a.snapshot().reservations.some(([,id])=>id===p.id)?b('refund','Запросить возврат','textbtn'):''))
 body+=b('rules','Условия и операции','textbtn')+(p.cost?b('slip','Чек покупки','textbtn'):'')
 }else if(k==='rules'){
 label='Условия и операции'
 body=head(p.label||p.title)+note('Все групповые занятия. При отмене посещение возвращается. Автопродления нет.')+
 note(p.days&&p.days!==30?'Без заморозки.':'Заморозка до 7 дней один раз за срок.')+
 '<h3>Операции в демо</h3>'+(p.log||[]).map(note).join('')+note('Показаны действия за эту сессию.')
 footer=next('manage','К абонементу')
 }else if(k==='slip'){
 label='Копия чека'
 body=head('Покупка № '+p.id)+row('Дата',fmt(day))+row(p.label,money(p.cost))+row('Оплата',p.method)+(p.status==='refunded'?row('Возвращено',money(p.cost)):'')+note('Демонстрационная квитанция. Фискальный чек не создаётся.')
 footer=next('download','Скачать копию')+b('manage','К абонементу','textbtn')
 }else if(k==='decision'){
 body=head('Возврат')+row('К возврату',money(p.cost))+note('Заявка на рассмотрении. До решения запись по этой покупке приостановлена. Проверьте оба исхода в демо.')
 footer=next('accept','Подтвердить возврат · демо')+b('deny','Отказать · демо','textbtn')
 }else if(k==='checking'){
 body=head('Проверяем платёж')+note('Связь прервалась. Не оплачивайте повторно. В этой вкладке можно обновить страницу и проверить результат.')+row(name,money(cost))
 footer=next('found','Платёж найден · демо')+b('missing','Банк отклонил · демо','textbtn')
 }else if(k==='pause'){
 body=head('Заморозка')+note('С сегодняшнего дня новые записи по этому абонементу будут недоступны. Срок продлится на выбранное число дней. Существующие записи сохраняются.')+[1,3,7].map(n=>b('freeze:'+n,(n===1?'1 день':n===3?'3 дня':'7 дней')+' · до '+fmt(plus(day,n-1)),'choice')).join('')
 }else if(k==='refund'){
 body=head('Запросить возврат?')+note('Студия проверит заявку. Это демо, деньги не переводятся.')+row(p.label,money(p.cost));footer=next('request','Отправить заявку')
 }
 d.innerHTML='<header>'+b('back','‹','back')+'<span>'+label+'</span>'+b('close','×','cross')+'</header><main>'+body+'</main><footer><div role="status">'+error+'</div>'+footer+'<small>Демо · без реальных списаний</small></footer>'
 d.querySelector('main').scrollTop=scroll
 d.querySelector('.back').setAttribute('aria-label','Назад');d.querySelector('.cross').setAttribute('aria-label','Закрыть')
}
function input(id,hint){return '<div class="inputShop"><input id="'+id+'" placeholder="'+hint+'" aria-label="'+hint+'">'+(id==='coupon'?b('apply','Применить'):'')+'</div>'}
function issue(t){d.querySelector('[role=status]').textContent=t}
function finish(){
 if(paid)return
 const a=account(),old=a.current,[label,n,v,days]=plans[index],starts=start(),ends=plus(starts,days-1)
 paid={method:methods[method],log:['Покупка · '+money(total())],id:'shop'+ ++serial,label,title:n?'Абонемент':'Безлимит',name:c.user.name||old?.name||'',starts,ends,until:fmt(ends),days,cost:total(),status:n?'active':'unlimited',...(n?{left:n,total:n}:{})}
 if(renew)paid.previous=old.id
 a.purchases.set(paid.id,paid);a.cardNumber??='001 028'
 if(!renew)a.selected=paid.id
 if(method===3){paid.gift=Math.min(giftBalance,paid.cost);giftBalance-=paid.gift;if(c.user.gift)c.user.gift.left=giftBalance}
 c.event24?.(renew?'Продление оформлено':'Абонемент куплен',label+' · '+money(paid.cost),'club','history')
 window.verdance34?.growth('purchase');render('success')
}
d.onclick=e=>{
 const t=e.target.closest('[data-buy]');if(!t)return
 const [k,v]=t.dataset.buy.split(':'),a=account(),p=a.current
 if(k==='shop'&&renew)renew=false
 if(k==='gift')renew=false
 if(k==='gift'&&c.user.gift)return render('giftDone')
 if(k==='giftPay'){c.user.gift={code:'GIFT'+Math.floor(100000+Math.random()*899999),left:5000};giftBalance=5000;return render('giftDone')}
 if(k==='copyGift'){navigator.clipboard?.writeText(c.user.gift.code).then(()=>issue('Код скопирован')).catch(()=>issue('Скопируйте код с карты'));return}
 if(k==='lost'){saveCheck();return render('checking')}
 if(k==='found'){clearCheck();return finish()}
 if(k==='missing'){clearCheck();return render('declined')}
 if(k==='download'){const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([d.querySelector('main').innerText],{type:'text/plain;charset=utf-8'}));l.download='Verdance-'+p.id+'.txt';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000);return}
 if(k==='accept'||k==='deny'){
 p.refundPending=false
 if(k==='accept'){p.status='refunded';if(p.gift){giftBalance+=p.gift;if(c.user.gift)c.user.gift.left=giftBalance}}
 const result=k==='accept'?'Возвращено '+money(p.cost):'Возврат отклонён · демо'
 p.log.unshift(result);c.event24?.(result,p.label,'club','history')
 d.close();c.show('profile',false);open('manage');issue(result);return}
 if(k==='back')return back()
 if(k==='close')return close()
 if(k==='desk'){index=pending.index;coupon=pending.coupon;method=2;return render('desk')}
 if(k==='select'){index=+v;return render('shop',true)}
 if(k==='method'){method=+v;return render('checkout',true)}
 if(k==='apply'||k==='uncoupon'){
 if(k==='apply'&&d.querySelector('#coupon').value.trim().toUpperCase()!=='VERDANCE10')return issue('Этот промокод не действует')
 coupon=k==='apply';return render('checkout',true)}
 if(k==='pay'){
 if(method===3&&(!giftBalance||d.querySelector('#gift').value.trim().toUpperCase()!==(c.user.gift?.code||'GIFT5000')))return issue(!giftBalance?'Сертификат уже использован':'Проверьте код сертификата')
 if(method===2){if(pending)return issue('Сначала завершите предыдущую заявку в разделе абонементов');if(!pending)pending={index,coupon,renew,slot,old:p?.id};return render('desk')}
 return render('bank')}
 if(k==='retry')return render('bank')
 if(k==='confirm'){if(c.issue==='offline'){c.issue='';saveCheck();return render('checking')}if(fail){fail=false;return render('declined')}return finish()}
 if(k==='receipt'){({index,coupon,renew,slot}=pending);if(renew)a.selected=pending.old;method=2;pending=null;return finish()}
 if(k==='cancelDesk'){pending=null;renew=false;return render('shop')}
 if(k==='renew'){renew=true;index=plans.findIndex((x,i)=>i>0&&x[1]===(p.total||0));if(index<1)index=3;return render('shop')}
 if(k==='freeze'||k==='resume'||k==='thaw'||k==='request'){
 if(k==='freeze'){p.was=p.status;p.original=p.ends;p.status='frozen';p.ends=plus(p.ends,+v);p.usedFreeze=true}
 if(k==='thaw'){p.status=p.was||'active';p.usedFreeze=true}
 if(k==='resume'){p.status=p.was||'active';p.ends=p.original||p.ends;p.usedFreeze=false}
 if(k==='request')p.refundPending=true
 const action=k==='request'?'Запрос на возврат':k==='thaw'?'Заморозка завершена':k==='resume'?'Заморозка снята':'Заморозка на '+v+' дн.'
 ;(p.log??=[]).unshift(action);c.event24?.(action,p.label||p.title,'club','purchases')
 p.until=fmt(p.ends);d.close();c.show('profile',false);ph.append(d);if(!d.open)d.showModal();return render('manage')}
 render(k)
}
document.addEventListener('vc-reset',()=>{d.close();clearCheck();pending=null;giftBalance=5000;delete c.user.gift})
if(c.query.has('shop')||getOrder())open(c.query.get('shop'))
})()
