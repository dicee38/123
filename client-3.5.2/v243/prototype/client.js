function createDemoClient(api) {
  const {query,render,tabbar,statusBar,overlays,openSheet,closeSheet,bookingSheet,changeBooking}=api;
  const fault=query.get('case')||'';
  const user={name:'Анна Орлова',phone:'+7 000 123-45-67',email:'anna@example.test',goal:'Регулярность',frequency:2,consent:query.get('privacy')==='personal',enabled:query.get('privacy')==='personal',notifications:false,paused:false,diary:'',intent:query.get('intent')==='register'?'register':'login',verified:false};
  const screens={},actions={},stack=[];
  let page='',section='',phone,busy=false,ticket=0,issue=fault,sessionId=null;
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const btn=(label,action,style='btn')=>'<button type="button" class="'+style+'" data-a="'+action+'">'+label+'</button>';
  const link=(label,route)=>'<button type="button" class="row22" data-a="route" data-route="'+route+'">'+label+'</button>';
  const field=(label,id,type='text',value='',opts='')=>'<label>'+label+'<input id="'+id+'" type="'+type+'" value="'+esc(value)+'" '+opts+'></label>';
  const title=(name,body)=>({name,body});
  const val=id=>phone.querySelector('#'+id)?.value||'';
  const checked=id=>!!phone.querySelector('#'+id)?.checked;
  const note=text=>{const el=phone.querySelector('[data-feedback]');if(el)el.textContent=text};
  const positions35=new Map()
  document.addEventListener('vc-reset',()=>positions35.clear())
  const panel35=()=>phone.querySelector('[data-part=scroll],.screen.member,.flow')
  function show(next,remember=true){
    if(next==='contact' && page==='code' && stack.at(-1)==='contact')stack.pop();
    if(next==='logout'){
      if(!page)show('profile',false);
      ctx.logout();return
    }
    if(next==='welcome'||next==='home'||next==='intro'||next==='access-restored'||next==='agreements'||next==='recovery-result'){stack.length=0;remember=false}
    if(remember && page && next!==page)stack.push(page);
    busy=false;ticket++;page=next;
    if(['home','profile','schedule','onboarding','cycle'].includes(next)){phone._st.screen=next;section=next==='onboarding'?'':next}
    else {phone._st.screen='flow';section=group(next)}
    render(phone);ctx.afterNotice(page);if(next==='home')window.day33?.first();
  }
  document.addEventListener('change',e=>{
    if(page!=='personalize'||!e.target.matches('#consent,#surface'))return;
    const total=checked('consent')&&checked('surface')?5:4;
    const meter=phone.querySelector('.survey');
    meter.firstChild.textContent='Вопрос 4 из '+total;
    meter.setAttribute('aria-label',meter.firstChild.textContent);
    meter.setAttribute('aria-valuemax',total);
    meter.querySelector('progress').max=total;
  });
  function group(n){if(['team','coach','house','permissions','terminate','changeContact'].includes(n))return 'profile';if(['transfer','moveConfirm'].includes(n))return 'schedule';if(n.startsWith('notice'))return 'profile';if(['progress','visits','pause','recommend','diary','mood','cycle','stats'].includes(n))return 'progress';if(['weekly','settings','identity','contacts','notifications','privacy','documents','devices','logout','delete','bookings','purchases','export','history','edit-name','delete-result','studio','message'].includes(n))return 'profile';return ''}
  function back(){show(stack.pop()||section||'home',false)}
  // Demo profiles exist only in this page instance, never in browser storage.
  const profiles=new Map();
  const numberKey=value=>String(value||'').replace(/\D/g,'').slice(-10);
  let currentKey=numberKey(user.phone);
  function enterProfile(register=false){
    const key=numberKey(user.inputPhone)||numberKey(user.phone)||'0001234567';
    const contact=user.inputPhone||profiles.get(key)?.details.phone||user.phone||'+7 000 123-45-67';
    const email=user.inputEmail;
    const saved=profiles.get(key);
    if(register && saved)return false;
    if(saved || register || profiles.size||!currentKey||currentKey!==key){
      reset(false);
      if(saved){
        phone._st.data.account.restore(saved.account);
        Object.assign(user,saved.details);
      }else if(register)user.email=email;
    }
    if(currentKey!==key)ctx.clearBook?.();currentKey=key;
    Object.assign(user,{phone:contact,verified:true,intent:'login',inputPhone:'',inputEmail:''});
    privacy();
    return true;
  }
  function reset(save=true){
    if(save){
      const key=currentKey||numberKey(user.phone);
      if(key){
        profiles.set(key,structuredClone({details:{visits:user.visits,frequency:user.frequency,goal:user.goal,noticeGroups351:user.inbox?.groups,name:user.name,phone:user.phone,email:user.email,inputPhone:'',inputEmail:'',message:''},account:phone._st.data.account.snapshot()}));
        
      }
    }
    currentKey='';
    Object.assign(phone._st,{obDay:7,obOpt:0,calMode:'month'});

    document.dispatchEvent(new Event('vc-reset'));phone._st.data.account.reset();phone._st.data.date=phone._st.data.dates[0];phone._st.data.filters={};phone._st.seen.clear();phone._st.hero=0;phone._st.story=-1;
    for(const key of Object.keys(user))delete user[key];
    user.protection=null;Object.assign(user,{name:'',phone:'',email:'',goal:'',frequency:2,verified:false,consent:false,enabled:false,paused:false,notifications:false,diary:'',mood:'',visits:[],date:'',deleted:false,message:'',inputPhone:'',inputEmail:'',reviewed:false,intent:'login'});api.personal(false);stack.length=0;sessionId=null;issue='';
  }
  function privacy(){api.personal(user.enabled&&user.consent,user.date)}
  function view(st){const result=screens[page]();if(result.access)return statusBar(true)+result.access+overlays();const onboarding=['intro','goal','preferences','personalize','finish'].includes(page);
  const step=['intro','goal','preferences','personalize'].indexOf(page)+1;
  const total=step===4&&user.enabled&&user.consent?5:4;
  const meter=step?'<div class="survey" role="progressbar" aria-label="Вопрос '+step+' из '+total+'" aria-valuemin="1" aria-valuemax="'+total+'" aria-valuenow="'+step+'">Вопрос '+step+' из '+total+'<progress max="'+total+'" value="'+step+'"></progress></div>':'';
  return statusBar(onboarding)+'<main class="flow" data-view="'+page+'">'+(onboarding?'<div class="ob-hero flow-hero">'+api.pic('barre')+'<div class="vig"></div></div>':'')+(stack.length?btn('Назад','back','link'):'')+meter+'<h1>'+result.name+'</h1>'+result.body+'</main>'+(section?tabbar(section):'')+overlays()}
  const form=(content,label,action)=>'<form>'+content+'<p class="feedback" data-feedback aria-live="polite"></p><footer><button class="btn" type="submit" data-a="'+action+'">'+label+'</button></footer></form>';
  document.addEventListener('submit',e=>{if(e.target.closest('.flow')){e.preventDefault();e.target.querySelector('button[type=submit]')?.click()}});
  const ctx={completed:()=>user.visits.filter(v=>v.iso && v.iso<=phone._st.data.dates[0]),user,api,query,fault,screens,actions,esc,btn,link,field,title,val,checked,note,show,back,form,reset,privacy,enterProfile,
    get phone(){return phone},get st(){return phone._st},get page(){return page},get issue(){return issue},set issue(v){issue=v},
    get session(){return sessionId},set session(v){sessionId=v},
    async wait(action){if(busy)return;busy=true;const id=ticket;const b=phone.querySelector('button[type=submit]');if(b)b.disabled=true;note('Проверяем…');await new Promise(r=>setTimeout(r,issue==='slow'?1100:160));if(id!==ticket)return;busy=false;if(b)b.disabled=false;action()}
  };
  ctx.movePhone=value=>{const key=numberKey(value);if(!key||key===currentKey||profiles.has(key))return false;profiles.delete(currentKey);if(currentKey!==key)ctx.clearBook?.();currentKey=key;return true}
  window.VerdanceOnboarding(ctx);window.VerdanceProfile(ctx);window.VerdanceProgress(ctx);window.VerdanceBooking(ctx);const ux=window.Club23(ctx);window.VerdanceAuth(ctx);window.VerdanceNotices(ctx);
  window.clubContext=ctx;ctx.restartCenter=()=>{stack.splice(0,stack.length,'profile');show('notifications',false)};
  function act(ph,t,a){
    if(a==='save-cycle'){const value=ph.querySelector('#cycle-date');if(value?.value&&value.reportValidity())user.date=value.value}
    if(a==='moodpick'&&user.consent&&user.enabled)user.mood=t.textContent;
    if(a==='route'){show(t.dataset.route);return true}
    if(a==='back'){back();return true}
    if(a==='nav'){
      const target=t.dataset.s, current=phone.querySelector('nav [aria-current=page]')?.dataset.s
      if(current&&current!==target)positions35.set(current,panel35()?.scrollTop||0)
      stack.length=0;show(target,false)
      const node=panel35()
      if(node&&current!==target)node.scrollTop=positions35.get(target)||0
      return true
    }
    if(actions[a]){actions[a](t);return true}
    if(a==='slot')sessionId=t.dataset.i;
    if(a==='next-slot')sessionId=t.dataset.i;
    if(a==='toast'&&t.dataset.t?.includes('Обращения')){show('studio');return true}
    return false;
  }
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&phone?._st.screen==='flow'&&!phone.querySelector('.ov.open')&&stack.length){back()}});
  return {act,view,profileRows:ux.rows,profileHead:ux.head,
    start(ph){phone=ph;const entry=query.get('entry');user.visits=query.get('client')==='new'||issue==='no-data'?[]:['7 декабря','6 декабря','3 декабря','29 ноября','26 ноября','22 ноября','19 ноября','15 ноября','12 ноября'].map((date,i)=>({date,iso:['2026-12-07','2026-12-06','2026-12-03','2026-11-29','2026-11-26','2026-11-22','2026-11-19','2026-11-15','2026-11-12'][i],minutes:i%2?50:55,name:i%2?'Стретчинг':'Пилатес'})).slice(1);user.paused=issue==='paused';ux.start();privacy();
      if(entry==='logout'){show('profile',false);phone.querySelector('[data-route=logout]')?.scrollIntoView({block:'center'});ctx.logout()}else if(entry&&screens[entry]){if(entry==='pause')stack.push('progress');else if(group(entry)==='profile')stack.push('profile');else if(['contact','recover','code','studio-recovery','device-check'].includes(entry))stack.push('welcome');show(entry,false);}
      else if(query.get('screen')){page=ph._st.screen;if(query.get('screen')==='progress')show('progress',false)}
      else show('welcome',false);
      if(query.get('session')){const id=query.get('session');const data=ph._st.data;if(data.sessions.has(id)){data.date=data.sessions.get(id).date;show('schedule',false);sessionId=id;openSheet(ph,bookingSheet(id,ph._st))}}
    }};
}
