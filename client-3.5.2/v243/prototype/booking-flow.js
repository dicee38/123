window.VerdanceBooking=function(c){
  const {screens,actions,title,btn,link,show,api,esc}=c;
  const slot=()=>c.st.data.sessions.get(c.session);
  const close=()=>api.closeSheet(c.phone);
  const refresh=()=>{api.render(c.phone);api.openSheet(c.phone,api.bookingSheet(c.session,c.st))};
  actions['reload-pass']=t=>{c.session=t.dataset.i;c.st.data.account.retryRead();refresh()};
  actions.trainer=t=>{c.session=t.dataset.i;const s=slot();api.openSheet(c.phone,'<h3>'+esc(s.who)+'</h3><p>Тренер · '+esc(s.n)+'</p><p>'+esc(s.room)+'</p><button class="careLine" data-care="talkslot:'+c.session+'">Написать тренеру</button>'+btn('Вернуться к занятию','return-slot'))};
  actions['return-slot']=()=>refresh();
  actions['choose-for-slot']=t=>{c.session=t.dataset.i;const a=c.st.data.account;api.openSheet(c.phone,'<h3>Выберите абонемент</h3>'+a.options(c.session).map((p,index)=>'<button class="btn" data-a="slot-purchase" data-id="'+p.id+'">'+esc(p.title)+' · до '+esc(p.until)+(index===0?' · рекомендуем':'')+'</button>').join(''))};
  actions['slot-purchase']=t=>{const a=c.st.data.account;if(a.eligible(a.purchases.get(t.dataset.id),c.session))a.selected=t.dataset.id;refresh()};
  actions.book=t=>{c.session=t.dataset.i;const s=slot(),a=c.st.data.account;if(!s||!a.canBook(c.session))return;
    const choice=a.purchases.size>1?'<p>'+esc(a.current.title)+(a.options(c.session)[0]===a.current?' · рекомендуем':'')+' · до '+esc(a.current.until)+'</p><button class="link" data-a="choose-for-slot" data-i="'+c.session+'">Изменить абонемент</button>':'';
    api.openSheet(c.phone,'<h3>Подтвердить запись?</h3><p>'+esc(s.n)+' · '+c.st.data.label(s.date)+', '+s.t+'</p>'+choice+'<button class="careLine" data-care="pre:'+c.session+'">Учесть ограничения · по желанию</button><p class="refund-note">'+esc(api.cancelTerms(s,a.current.status==='unlimited'))+'</p>'+btn('Подтвердить запись','book-final')+btn('Вернуться','return-slot','link'))};
  actions['book-final']=()=>{
    const s=slot();if(!s)return;
    if(c.issue==='offline'){api.openSheet(c.phone,'<h3>Нет соединения</h3><p>Дата и фильтры сохранены.</p>'+btn('Повторить запрос','retry-slot'));return}
    if(c.issue==='conflict'||c.issue==='studio-cancel'){const cancelled=c.issue==='studio-cancel';s.capacity=0;s.cancelled=cancelled;c.issue='';api.render(c.phone);api.openSheet(c.phone,'<h3>'+(cancelled?'Занятие отменено студией':'Последнее место уже занято')+'</h3><p>Расписание обновлено. Посещение не списано.</p>'+btn('К расписанию','close'));return}
    if(c.issue==='changed-purchase'){c.issue='';if(c.st.data.account.current)c.st.data.account.current.status='frozen';api.openSheet(c.phone,'<h3>Абонемент изменился</h3><p>Списание не выполнено. Проверьте выбранную покупку.</p>'+link('Мои абонементы','purchases'));return}
    if(c.st.data.bookings.has(c.session)||!c.st.data.account.canBook(c.session)||!c.st.data.places(c.session)){refresh();return}
    api.changeBooking(c.phone,c.session,true);if(c.st.data.bookings.has(c.session)){window.verdance34?.growth('booking');window.verdance34?.limited()}
    api.openSheet(c.phone,'<h3>Вы записаны</h3><p>'+esc(s.n)+' · '+c.st.data.label(s.date)+', '+s.t+'</p>'+(window.Buddy?.live()&&!Buddy.trying()?'<button class="careLine" data-v="unlock35">Выбрать спутника</button>':'')+'<button class="careLine" data-v="ready:'+c.session+'">Пожелания тренеру</button>'+btn('На главную','book-home')+btn('К расписанию','close','link'))
  };
  actions['retry-slot']=()=>{c.issue='';refresh()};
  actions['book-home']=()=>{close();show('home',false)};
  actions.cancel=t=>{c.session=t.dataset.i;const late=c.issue==='late'||c.st.data.late(slot());
    api.openSheet(c.phone,'<h3>Отменить запись?</h3><p>'+(c.st.data.account.unlimitedReservation(c.session)?'Безлимитный абонемент. Отмена освободит место.':late?'Срок обычной отмены прошёл. Подтвердите позднюю отмену, чтобы вернуть посещение.':'Одно посещение вернётся на использованный абонемент.')+'</p>'+btn('Сохранить запись','close')+btn('Подтвердить отмену','refund-final','btn done'))};
  actions['refund-final']=()=>{const unlimited=c.st.data.account.unlimitedReservation(c.session);const late=c.issue==='late'||c.st.data.late(slot());if(c.st.data.account.change(c.session,false,true)){c.issue='';api.render(c.phone);api.openSheet(c.phone,'<h3>Запись отменена</h3><p>'+(unlimited?'Место освобождено.':late?'Поздняя отмена подтверждена. Посещение возвращено.':'Посещение возвращено.')+'</p>'+btn('Закрыть','close'))}};
};
