function createDemoAccount(schedule, scenario, isNew) {
  const active = {id:'club', name:'Анна Орлова', number:'001 027', title:'Абонемент', total:12, left:9, until:'31 декабря 2026', status:'active'};
  const live=document.body.dataset.experience==='full';
  if(live){delete active.number;active.ends='2026-12-31';schedule.limitBooking=true}
  if(scenario==='year-boundary'){active.ends='2027-01-15';active.until='15 января 2027'}
  if(scenario==='refund')active.refundPending=true;
  const purchases = new Map([['club',active]]);
  const reservations = new Map([...schedule.bookings].map(id=>[id,'club']));
  if (['expiring','frozen','expired','exhausted','unlimited'].includes(scenario)) active.status=scenario;
  if(scenario==='unsuitable')active.ends='2026-12-06';
  if (scenario==='expiring'){active.until='10 декабря 2026';active.ends='2026-12-10'}
  if (scenario==='expired') active.until='1 декабря 2026';
  if (scenario==='exhausted') active.left=0;
  if (scenario==='unlimited'){active.title='Безлимитный абонемент';delete active.total;delete active.left}
  if (scenario==='unknown'){delete active.total;delete active.name;delete active.until}
  if (scenario==='multiple') purchases.set('extra',{id:'extra',name:active.name,title:'Дополнительный абонемент',left:2,total:4,status:'active',ends:'2026-12-20',until:'20 декабря 2026'});
  if (['none','loading','purchase-error'].includes(scenario)||isNew) purchases.clear();
  if (isNew || !purchases.size || scenario==='no-booking'){schedule.bookings.clear();reservations.clear()}
  const archived=isNew?[]:[{title:'Абонемент на 8 занятий',until:'30 ноября 2026',status:'Завершён'}];
  let slotId=null;
  const account={cardNumber:isNew?null:'001 027',archived,selected:purchases.keys().next().value,purchases,read:scenario==='loading'||scenario==='purchase-error'?scenario:'ready',
    get current(){return purchases.get(this.selected)},
    eligible(p,id){
      const date=schedule.sessions.get(id)?.date;
      return this.read==='ready'&&p&&(!live||!date||!p.ends||date<=p.ends)
        &&(p.status==='unlimited'||(['active','expiring'].includes(p.status)&&p.left>0));
    },
    options(id){return [...purchases.values()].filter(p=>this.eligible(p,id)).sort((a,b)=>(a.ends||'9999').localeCompare(b.ends||'9999')||a.id.localeCompare(b.id))},
    prepare(id){if(slotId!==id){slotId=id;this.selected=this.options(id)[0]?.id||this.selected}},
    unlimitedReservation(id){return purchases.get(reservations.get(id))?.status==='unlimited'},
    canBook(id){const date=schedule.sessions.get(id)?.date;return this.eligible(this.current,id)&&(!live||!date||schedule.bookingOpen(schedule.sessions.get(id)))},
    retryRead(){
      if(this.read==='ready')return;
      purchases.set(active.id,active);
      this.selected=active.id;
      this.read='ready';
    },
    snapshot(){
      return {purchases:[...purchases],reservations:[...reservations],bookings:[...schedule.bookings],
        archived:[...archived],selected:this.selected,cardNumber:this.cardNumber,read:this.read}
    },
    restore(data){
      this.reset();
      for(const [key,p] of data.purchases)purchases.set(key,p);
      for(const [key,id] of data.reservations)reservations.set(key,id);
      for(const key of data.bookings)schedule.bookings.add(key);
      archived.push(...data.archived);
      this.selected=data.selected;this.cardNumber=data.cardNumber;this.read=data.read;
    },
    reset(){this.cardNumber=null;this.archived.length=0;slotId=null;purchases.clear();reservations.clear();schedule.bookings.clear();this.selected=null;this.read='ready'},
    change(id,add,refund=true){const s=schedule.sessions.get(id);
      if(!s||schedule.bookings.has(id)===add)return false;
      if(add){if(!this.canBook(id)||schedule.places(id)<1)return false;schedule.bookings.add(id);reservations.set(id,this.selected);if(this.current.status!=='unlimited')this.current.left--}
      else{const p=purchases.get(reservations.get(id));if(refund&&p&&p.status!=='unlimited')p.left++;schedule.bookings.delete(id);reservations.delete(id)}
      return true}
  };
  schedule.balance=()=>account.current?.left;
  schedule.change=(id,add)=>account.change(id,add);
  return account;
}
