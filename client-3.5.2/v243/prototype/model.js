function createSchedule(catalog,membership,example=''){
  const zone='Europe/Moscow', start='2026-12-07';
  const instant=d=>new Date(d+'T12:00:00+03:00');
  const fmt=(d,options)=>new Intl.DateTimeFormat('ru-RU',{timeZone:zone,...options}).format(instant(d));
  const dates=Array.from({length:35},(_,i)=>new Date(instant(start).getTime()+i*86400000).toISOString().slice(0,10));
  // Synthetic server snapshot. CORE 2 returns timestamps, including the strict opening boundary.
  const now=Date.parse(start+'T08:00:00+03:00');
  const hour=3600000;
  const sessions=new Map(), firstDateIds=[], bookings=new Set();
  dates.forEach((date,day)=>{
    const rows=day===0?[...catalog,{...catalog[0],t:'16:00',left:4},{...catalog[1],t:'17:20',n:'Барре',img:'barre',left:3}]:day%7===3?[]:[catalog[(day+1)%catalog.length],catalog[(day+2)%catalog.length]];
    rows.forEach((base,k)=>{
      const t=day===0?base.t:k===0?'10:30':'18:00', id=date+'T'+t.replace(':','')+'-studio';
      const seed=day===5&&k===0;
      const slot={...base,id,t,date,capacity:day===0?base.left+Number(seed):day%7===4?0:k===0?4:1};
      slot.startsAt=Date.parse(date+'T'+t+':00+03:00');
      slot.bookingOpensAt=slot.startsAt-14*24*hour+1;
      slot.freeCancelUntil=slot.startsAt-(base.freeWindowHours??12)*hour;
      if(seed)bookings.add(id);if(!day)firstDateIds.push(id);sessions.set(id,slot);
    });
  });
  const state={date:start,filters:{},dates,sessions,bookings,first:firstDateIds[2],firstDateIds,
    client:{name:membership.name},membership,visits:[],personalization:{},zone,
    now,
    bookingOpen(s){return !!s && this.now>=s.bookingOpensAt && this.now<s.startsAt},
    late(s){return this.now>s.freeCancelUntil},
    label:d=>d===start?'Сегодня':fmt(d,{day:'numeric',month:'long'}),
    short:d=>d===start?'Сегодня':fmt(d,{weekday:'short'}).replace(/^./,x=>x.toUpperCase())+' '+Number(d.slice(-2)),
    header(){return fmt(this.date,{weekday:'long'}).replace(/^./,x=>x.toUpperCase())+' · '+fmt(this.date,{day:'numeric',month:'long',...(this.date.startsWith('2027')?{year:'numeric'}:{})})},
    list(d=this.date){return [...sessions.values()].filter(s=>s.date===d&&Object.entries(this.filters).every(([k,v])=>!v||s[k]===v))},
    onDay(d){return [...sessions.values()].filter(s=>s.date===d&&bookings.has(s.id)).sort((a,b)=>a.t.localeCompare(b.t))},
    calendar(){const out={};for(const d of dates){const first=this.onDay(d)[0];if(first){const [y,m,n]=d.split('-').map(Number);out[[y,m-1,n].join('-')]=first}}return out},
    nearest(){return [...sessions.values()].filter(s=>bookings.has(s.id)).sort((a,b)=>(a.date+a.t).localeCompare(b.date+b.t))[0]},
    places(id){return Math.max(0,sessions.get(id).capacity-Number(bookings.has(id)))},
    balance(){return Math.max(0,membership.total-(example==='exhausted'?membership.total-3:0)-bookings.size)},
    nextAvailable(){
      let later;
      for (const date of dates) {
        if (date <= this.date) continue;
        const slots = this.list(date)
          .filter(slot => this.places(slot.id) > 0 && !bookings.has(slot.id))
          .sort((a, b) => a.t.localeCompare(b.t) || a.id.localeCompare(b.id));
        for(const slot of slots){
          if(this.bookingOpen(slot))return slot;
          if(!later && !slot.cancelled)later=slot;
        }
      }
      return later;
    },
    next(){return this.nextAvailable()?.date},
    change(id,add){if(!sessions.has(id)||bookings.has(id)===add)return false;if(add){if(!this.balance()||!this.places(id)||example==='expired')return false;bookings.add(id)}else bookings.delete(id);return true}
  };return state;
}
if(typeof module!=='undefined')module.exports=createSchedule;
