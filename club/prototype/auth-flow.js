window.VerdanceAuth=function(c){
 const {user:u,screens:s,actions:a,show,btn,esc,val,note,checked,api}=c
 let stage=c.query.get('step')||'phone',until=0,attempt=0,locked=false
 if(c.query.has('sampleAuth')){u.inputPhone='+7 000 123-45-67';u.inputEmail='anna@example.test'}
 const reg=()=>u.intent==='register'
 const emblem='<img class="aword" alt="VÉRDANCE" src="brand/verdance-wordmark-white.svg">'
 const secondary=(label,k)=>btn(label,k,'al')
 const primary=(label,k)=>btn(label,k,'btn')
 const arrow='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 5l-7 7 7 7"/></svg>'
 const feedback='<div role="status" data-feedback></div>'
 const form=(html,label,key)=>'<form novalidate>'+html+feedback+'<button type="submit" class="btn" data-a="'+key+'">'+label+'</button></form>'
 const field=(id,label,type,auto,placeholder,value='')=>'<label class="af">'+label+'<input autocomplete="'+auto+'" id="'+id+'" type="'+type+'" placeholder="'+placeholder+'" value="'+esc(value)+'" maxlength="'+(id==='phone'?24:128)+'"></label>'
 const page=(name,body,sub='',back=true)=>({access:'<main class="access"><div class="asky">'+(back?'<button class="aback glass-dark" data-a="back" aria-label="Назад">'+arrow+'</button>':'')+emblem+'</div><section class="apaper"><h1>'+name+'</h1>'+(sub?'<p>'+sub+'</p>':'')+body+'</section></main>'})
 s.welcome=()=>({access:'<main class="access welcome">'+emblem+'<div class="adock"><h1>Добро пожаловать</h1><p style="color:white;text-align:center">Демо · код 246810</p>'+primary('Войти','login')+btn('Создать аккаунт','register','asecond')+'</div></main>'})
 function begin(intent){u.intent=intent;u.verified=false;stage='phone';attempt=0;locked=false;show('contact')}
 a.login=()=>begin('login');a.register=()=>begin('register')
 s.contact=()=>{u.inputPhone||='+7 000 123-45-67';if(reg())u.inputEmail||='anna@example.test';return page(reg()?'Регистрация':'Вход',form('<small class="trial">Демо · используйте вымышленные данные</small>'+field('phone','Телефон','tel','tel','+7 (000) 000-00-00',u.inputPhone)+(reg()?field('email','Электронная почта','email','email','name@example.test',u.inputEmail):''),'Получить код','send-code')+(reg()?'':secondary('Не получается войти?','help-access'))+'<div class="aswitch">'+(reg()?'Уже есть аккаунт? '+secondary('Войти','login'):'Впервые у нас? '+secondary('Создать аккаунт','register'))+'</div>',reg()?'Подтвердите номер телефона, затем почту. Она пригодится для восстановления доступа.':'Введите номер, указанный при регистрации.')}
 document.addEventListener('input',e=>{
  if(!e.target.closest('.access'))return
  const i=e.target
  if(i.id==='phone')u.inputPhone=i.value
  if(i.id==='email')u.inputEmail=i.value
  if(i.id==='otp')i.value=i.value.replace(/\D/g,'').slice(0,6)
  note('')
 })
 document.addEventListener('submit',e=>{if(e.target.closest('.access')){e.preventDefault();e.target.querySelector('[type=submit]').click()}})
 const error=(id,text)=>{note(text);const i=c.phone.querySelector('#'+id);i?.focus();if(id==='otp')i?.select()}
 function code(next,remember=true){stage=next;until=Date.now()+15000;attempt=0;locked=false;show('code',remember)}
 a['send-code']=()=>{
  const number=val('phone').trim(),email=val('email').trim()
  if(!/^\+?[\d\s()\-]+$/.test(number)||!/^([78])?\d{10}$/.test(number.replace(/\D/g,'')))return error('phone','Проверьте номер. Пример — +7 000 123-45-67.')
  if(reg()&&!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email))return error('email','Укажите адрес целиком, например name@example.test.')
  u.inputPhone=number;if(reg())u.inputEmail=email
  c.wait(()=>{
    const x=c.issue
    if(['offline-auth','channel','duplicate','unknown','limit'].includes(x)){
     c.issue='';return note({ 'offline-auth':'Нет связи. Проверьте интернет и повторите попытку.',channel:'Сервис временно недоступен. Повторите попытку позже.',duplicate:'Если у вас уже есть аккаунт, выберите «Войти».',unknown:'Проверьте номер или создайте аккаунт, если вы впервые у нас.',limit:'Слишком много запросов. Попробуйте позже.'}[x])
    }
    code('phone')
  })
 }
 function tick(){
  const b=c.phone?.querySelector('.access [data-a=resend]');if(!b)return
  const left=Math.max(0,Math.ceil((until-Date.now())/1000))
  b.disabled=!!left;b.textContent=left?'Повторить через 0:'+String(left).padStart(2,'0'):'Отправить код ещё раз'
  if(left)setTimeout(tick,500)
 }
 s.code=()=>{
  const email=stage==='email',reserve=stage==='reserve'||stage==='device',backup=stage==='backup'
  const destination=email?esc(u.inputEmail||'anna@example.test'):reserve?'a•••@example.test':esc(u.inputPhone||'+7 000 123-45-67')
  const expired=c.issue==='expired-code'
  if(expired)until=0
  setTimeout(tick,0)
  return page(backup?'Резервный код':email||reserve?'Код из письма':'Введите код',form('<label class="af">Код подтверждения<input id="otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"></label><small class="trial">Демокод 246810 · без отправки</small>','Подтвердить','verify')+(backup?'':secondary('Отправить код ещё раз','resend'))+(reg()?secondary('Изменить данные','edit-contact'):secondary('Другой способ','help-access')),backup?'Введите сохранённый код восстановления.':(expired?'Срок кода истёк. Запросите новый.':'Введите шесть цифр для подтверждения '+(email||reserve?'почты':'номера')+'<br><b>'+destination+'</b>'))
 }
 a['edit-contact']=()=>{stage='phone';show('contact',false)}
 a.resend=()=>{if(Date.now()<until)return;c.issue='';code(stage,false);note('Код обновлён. Используйте демоданные.')}
 a.verify=()=>{
  const otp=val('otp')
  if(locked)return note('Попытки исчерпаны. Запросите новый код или выберите другой способ.')
  if(otp.length!==6)return error('otp','Введите все шесть цифр.')
  c.wait(()=>{
   if(c.issue==='expired-code')return note('Код истёк. Запросите новый.')
   if(otp!=='246810'){locked=++attempt>=3;return error('otp',locked?'Лимит попыток. Запросите новый код или выберите другой способ.':'Неверный код. Попробуйте ещё раз.')}
   if(stage==='phone'&&reg())return code('email',false)
   if(stage==='phone'&&c.issue==='new-device')return show('device-check',false)
   const recovering=stage==='reserve'||stage==='backup'
   if(reg()&&!recovering)return show('agreements')
   c.enterProfile()
   show(recovering?'access-restored':'home')
  })
 }
 s['device-check']=()=>page('Новое устройство',primary('Получить код на почту','device-code')+secondary('Нет доступа к почте','help-access'),'Подтвердите вход с помощью привязанной почты a•••@example.test.')
 a['device-code']=()=>{c.issue='';code('device')}
 a['help-access']=()=>{
  if(c.page==='contact'&&!/^([78])?\d{10}$/.test(val('phone').replace(/\D/g,'')))return error('phone','Введите номер для восстановления.')
  show('recover')
 }
 s.recover=()=>page('Восстановление доступа',primary('Код на a•••@example.test','reserve')+btn('Есть резервный код','backup','asecond')+secondary('Обратиться в студию','studio-help'),'На доверенном устройстве можно использовать ранее подтверждённую почту.')
 for(const k of ['reserve','backup'])a[k]=()=>{c.issue='';code(k)}
 a['studio-help']=()=>show('studio-recovery')
 s['studio-recovery']=()=>page('Помощь студии',form(field('contact-name','Как к вам обращаться?','text','given-name','Имя'),'Оставить запрос','request-recovery'),'Если оба контакта недоступны, для восстановления понадобится личный визит. В демо запрос остаётся на устройстве.')
 a['request-recovery']=()=>val('contact-name').trim()?show('recovery-result'):error('contact-name','Введите имя.')
 s['recovery-result']=()=>page('Запрос создан',primary('К началу','start-over'),'Это пример обращения. Доступ останется закрытым до проверки в студии.',false)
 a['start-over']=()=>show('welcome')
 s['access-restored']=()=>page('Доступ восстановлен',primary('На главную','finish-access'),'Вы подтвердили вход в демоаккаунт.',false)
 a['finish-access']=()=>show('home')
 s.agreements=()=>page('Документы и согласия',form('<details><summary>Условия использования</summary><p>Демонстрационная версия. Условия клуба и правила отмены уточняйте в студии.</p></details><details><summary>Обработка данных</summary><p>Телефон и почта используются для входа. Персонализация включается отдельно.</p></details><label class="acheck"><input id="agreement" type="checkbox">Я ознакомилась с условиями и политикой обработки данных</label>','Продолжить','agree')+secondary('Отменить регистрацию','start-over'),'',false)
 a.agree=()=>{if(!checked('agreement'))return note('Подтвердите ознакомление с документами.');if(!c.enterProfile(true))return note('Для этого номера уже есть профиль. Отмените регистрацию и выберите «Войти».');u.reviewed=true;show('intro')}
 s.expired=()=>page('Сессия завершена',primary('Войти снова','login'),'Для доступа к занятиям войдите ещё раз.',false)
 c.logout=()=>api.openSheet(c.phone,'<div class="grab"></div><div class="exitpanel"><h3>Выйти из аккаунта?</h3><p>Вы выйдете только на этом устройстве. Ваши записи и абонемент сохранятся.</p>'+feedback+btn('Остаться','close','asecond')+primary('Выйти','exit-account')+'</div>')
 a['exit-account']=()=>{if(c.issue==='offline-logout'){c.issue='';return note('Нет связи. Повторите выход после подключения.')}c.reset();show('welcome',false)}
}
