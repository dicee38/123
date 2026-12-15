(()=>{
const c=window.clubContext,{user:u,screens:s,actions:a,title,link,btn,show,esc,form,val,api}=c
const data=()=>c.st.data,acc=()=>data().account,ph=c.phone
const item=(k,t,id='')=>'<button class="nr" data-a="'+k+'" data-id="'+esc(id)+'">'+esc(t)+'</button>'
const para=t=>'<p>'+esc(t)+'</p>'
const label=x=>x.n+' · '+data().label(x.date)+' в '+x.t+' · '+x.who
const slot=id=>{c.session=id;api.openSheet(ph,api.bookingSheet(id,c.st))}
const entries=()=>[...data().sessions.values()]
const origPause=a['rr-save']
a['rr-save']=()=>{origPause();c.event24('Защита серии',u.protection?'Пауза запланирована':'Серия защищена','rhythm','pause')}
const origRemove=a['rr-remove']
a['rr-remove']=()=>{origRemove();c.event24('Защита снята','Серия продолжается','rhythm','progress')}
const demo=a['rr-demo']
a['rr-demo']=t=>{const n=c.completed().length;demo(t);if(c.completed().length>n)c.event24('Занятие засчитано','Ваш прогресс обновлён','rhythm','care',n===9?'award:2':'week')}

const wait=()=>u.waitlist??=[]
let source='',target='',kind='',stage='',contact='',coach='',filter='all'
document.addEventListener('vc-reset',()=>{source=target=kind=stage=contact=coach='';filter='all'})
a.wait24=t=>{const id=t.dataset.id,l=wait();if(l.includes(id))l.splice(l.indexOf(id),1);else l.push(id);slot(id)}
a.release24=t=>{const id=t.dataset.id,x=data().sessions.get(id);if(!wait().includes(id)||x.cancelled)return
 x.capacity=1;u.waitlist=wait().filter(v=>v!==id);c.event24('Освободилось место',label(x),'club','slot',id);slot(id)}
a.move24=t=>{source=t.dataset.id;show('transfer')}
const eligible=x=>{const ac=acc(),from=ac.purchases.get(new Map(ac.snapshot().reservations).get(source))
 return !!(from&&data().bookings.has(source)&&!data().bookings.has(x.id)&&!x.cancelled&&data().bookingOpen(x)&&data().places(x.id)>0&&ac.eligible({...from,left:(from.left??0)+1},x.id))}
s.transfer=()=>title('Перенести запись',para('Сейчас · '+label(data().sessions.get(source)))+para('Выберите другое занятие. До подтверждения ваша запись сохраняется.')+(entries().filter(eligible).map(x=>item('chooseMove',label(x),x.id)).join('')||para('Нет доступных занятий по этому абонементу.')))
a.chooseMove=t=>{target=t.dataset.id;show('moveConfirm')}
s.moveConfirm=()=>title('Подтвердить перенос?',para('Было · '+label(data().sessions.get(source)))+para('Станет · '+label(data().sessions.get(target)))+para('Остаток прежний. Доступ тренера к пожеланиям нужно будет дать заново.')+btn('Перенести','commitMove')+btn('Оставить как есть','back','link'))
a.commitMove=()=>{
 const ac=acc(),x=data().sessions.get(target)
 if(!eligible(x)||c.issue==='conflict'){c.issue='';api.openSheet(ph,'<h3>Перенос не выполнен</h3>'+para('Исходная запись сохранена.')+btn('Закрыть','close'));return}
 const pass=new Map(ac.snapshot().reservations).get(source),p=ac.purchases.get(pass)
 ac.transfer(source,target);(p.log??=[]).unshift('Перенос · '+label(x));c.revoke24(source)
 c.event24('Запись перенесена',label(x),'club','slot',target);show('bookings',false)
}
const origBookings=s.bookings
s.bookings=()=>{const r=origBookings();if(wait().length)r.body+='<h2>Лист ожидания</h2>'+wait().map(id=>item('rr-slot',label(data().sessions.get(id)),id)).join('');return r}
const fav=()=>u.favoriteCoaches??=[]
const coaches=()=>[...new Set(entries().map(x=>x.who))].filter(x=>x&&x!=='Тренер уточняется')
s.team=()=>title('Тренеры',coaches().sort((x,y)=>Number(fav().includes(y))-Number(fav().includes(x))).map(n=>item('coach24',n+(fav().includes(n)?' · в избранном':''),n)).join(''))
a.coach24=t=>{coach=t.dataset.id;show('coach')}
a.trainer=t=>{c.session=t.dataset.i;coach=data().sessions.get(c.session).who;show('coach')}
s.coach=()=>{
 const list=entries().filter(x=>x.who===coach),first=list.find(x=>x.id===c.session)||list[0]
 return title(esc(coach),'<div class="trainer243" style="background-image:url(../photos/'+first.img+'.jpg)"></div>'+para([...new Set(list.map(x=>x.n))].join(' · '))+
 '<button class="btn" data-care="talkslot:'+first.id+'">Написать тренеру</button>'+item('favorite24',fav().includes(coach)?'Убрать из избранного':'В избранное')+
 '<h2>Ближайшие занятия</h2>'+list.filter(x=>!x.cancelled).slice(0,8).map(x=>item('rr-slot',label(x),x.id)).join(''))
}
a.favorite24=()=>{if(fav().includes(coach))u.favoriteCoaches=fav().filter(x=>x!==coach);else fav().push(coach);show('coach',false)}
s.house=()=>title('Студия', '<div class="trainer243" style="background-image:url(../photos/reception.jpg)"></div>'+para('VÉRDANCE · групповые занятия')+para('В демо адрес и часы работы уточняются у администратора.')+link('Тренеры и расписание','team')+link('Чат со студией','studio')+link('Документы','documents'))
s.devices=()=>title('Устройства',para('Текущее устройство · этот браузер')+link('Выйти на этом устройстве','logout')+
 (u.remoteOff?para('Другие сеансы завершены в демо.'):para('Android · вчера, 18:30 · демонстрационный сеанс')+btn('Завершить другой сеанс','terminate24'))+link('Контакты','contacts'))
a.terminate24=()=>show('terminate')
s.terminate=()=>title('Завершить сеанс?',para('На другом устройстве понадобится повторный вход.')+btn('Завершить · демо','kill24')+btn('Отмена','back','link'))
a.kill24=()=>{u.remoteOff=true;c.event24('Другой сеанс завершён','Android','club','devices');show('devices',false)}
const contacts=s.contacts
s.contacts=()=>{const r=contacts();r.body+=item('change24','Сменить телефон','phone')+item('change24','Сменить почту','email');return r}
a.change24=t=>{kind=t.dataset.id;stage='old';contact='';show('changeContact')}
s.changeContact=()=>title(kind==='phone'?'Смена телефона':'Смена почты',form(stage==='value'?'<label>Новый контакт · только вымышленные данные<input id="next243" type="'+(kind==='phone'?'tel':'email')+'"></label>':para((stage==='old'?'Подтвердите текущий контакт · '+(u[kind]||'контакт аккаунта'):'Подтвердите новый контакт · '+contact))+para('Демокод 246810. Отправки нет.')+'<label>Код<input id="code243" inputmode="numeric" maxlength="6"></label>','Продолжить','verify243')+link('Нет доступа к контакту','studio'))
a.verify243=()=>{
 if(stage==='value'){
 contact=val('next243').trim()
 if(!(kind==='phone'?/^\+7\d{10}$/:/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(contact)||contact===u[kind])return c.note('Укажите новый контакт. Телефон в формате +79001234567.')
 stage='new'
 }else{
 if(val('code243')!=='246810')return c.note('Неверный код')
 if(stage==='old')stage='value'
 else{if(kind==='phone'&&!c.movePhone(contact))return c.note('Укажите другой номер.');u[kind]=contact;u.remoteOff=true;c.event24('Контакт изменён','Остальные сеансы завершены','club','devices');show('contacts',false);return}
 }
 show('changeContact',false)
}
s.permissions=()=>title('Разрешения',para('Календарь, напоминания и доступ тренеров управляются отдельно.')+link('Личный календарь','privacy')+link('Личные напоминания и реклама','noticePrivacy')+
 '<h2>Доступ тренеров</h2>'+(c.shares24().map(([id,v])=>para(v.who+' · '+data().label(v.date)+' '+v.t+' · '+v.summary)+item('unshare24','Отозвать доступ',id)).join('')||para('Доступ никому не предоставлен.'))+
 '<h2>Изменения за сеанс</h2>'+(u.audit24||[]).map(para).join(''))
c.log24=t=>(u.audit24??=[]).unshift('7 декабря · '+t)
a.unshare24=t=>{c.revoke24(t.dataset.id);show('permissions',false)}
const savePrivacy=a['privacy-save']
a['privacy-save']=()=>{savePrivacy();c.log24(u.consent?'Календарь разрешён':'Календарь отключён')}
const privacy=s.privacy
s.privacy=()=>{const r=privacy();r.body+=para('Настройка относится только к календарю. Доступ тренеров к пожеланиям отзывается отдельно.')+link('Все разрешения','permissions');return r}
const del=s.delete
s.delete=()=>u.deleted?s['delete-result']():del()
s['delete-result']=()=>title('Запрос зарегистрирован',para('Ожидает рассмотрения · 7 декабря. В демо данные не удаляются.')+btn('Отозвать заявку','undoDelete')+link('К настройкам','settings'))
a.undoDelete=()=>{u.deleted=false;show('settings',false)}
const ex=s.export
s.export=()=>title('Выгрузка данных',para('В копию входят имя, цель, записи, посещения, покупки и их операции. Дневник, личные сообщения и сведения о здоровье остаются за пределами выгрузки.')+btn('Скачать копию','download'))
for(const name of ['contacts','devices','privacy','delete','delete-result','export','bookings','permissions','team','house'])if(c.page===name)show(name,false)
if(['permissions','team','house'].includes(c.query.get('entry'))){show('profile',false);show(c.query.get('entry'))}
})()
