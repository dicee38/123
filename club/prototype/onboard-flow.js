window.VerdanceOnboarding=function(c){
  const {screens,actions,user,title,btn,link,field,form,val,checked,show,note}=c;
  screens.intro=()=>title('Давайте познакомимся',form(field('Как к вам обращаться?','given','text',user.name,'autocomplete="given-name"')+btn('Указать позже','skip-name','link'),'Продолжить','save-given'));
  actions['save-given']=()=>{user.name=val('given').trim();show('goal')};actions['skip-name']=()=>show('goal');
  const choices=(id,items,selected)=>'<select id="'+id+'">'+items.map(v=>'<option '+(String(selected)===String(v)?'selected':'')+'>'+v+'</option>').join('')+'</select>';
  screens.goal=()=>title('Что для вас важно?',form('<label>Цель занятий'+choices('goal',['Регулярность','Сила','Гибкость','Выносливость','Восстановление'],user.goal)+'</label>'+btn('Пропустить','skip-goal','link'),'Продолжить','save-goal'));
  actions['save-goal']=()=>{user.goal=val('goal');show('preferences')};actions['skip-goal']=()=>show('preferences');
  screens.preferences=()=>title('Ваш ритм',form('<label>Занятий в неделю'+choices('frequency',[1,2,3,4],user.frequency)+'</label>'+btn('Пропустить','skip-preferences','link'),'Продолжить','save-preferences'));
  actions['save-preferences']=()=>{user.frequency=Number(val('frequency'));show('personalize')};actions['skip-preferences']=()=>show('personalize');
  screens.personalize=()=>title('Личный календарь',form('<p>Можно пользоваться расписанием и картой без личного календаря.</p><label><input id="consent" type="checkbox" '+(user.consent?'checked':'')+'> Разрешаю использовать мои данные для личного календаря</label><label><input id="surface" type="checkbox" '+(user.enabled?'checked':'')+'> Показывать личный календарь на главной</label>'+btn('Пропустить','ordinary-onboard','link'),'Продолжить','save-personal'));
  actions['ordinary-onboard']=()=>{user.enabled=user.consent=false;c.privacy();show('finish')};
  actions['save-personal']=()=>{if(checked('surface')&&!checked('consent'))return note('Для личного календаря требуется согласие. Можно пропустить этот шаг.');user.consent=checked('consent');user.enabled=checked('surface');c.privacy();show(user.consent&&user.enabled?'onboarding':'finish')};
  screens.finish=()=>title('Всё готово','<p>Расписание, клубная карта и ваши занятия — в одном месте.</p>'+btn('На главную','finish-onboard'));
  actions['finish-onboard']=()=>show('home',false);
  actions['finish-date']=()=>{const d=c.st.obDay;user.date=(d>7?'2026-11-':'2026-12-')+String(d).padStart(2,'0');c.privacy();show('finish')};
  actions['skip-date']=()=>{user.enabled=false;c.privacy();show('finish')};
};
