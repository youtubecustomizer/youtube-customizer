const profileKeys=()=>Object.keys(defaults).filter(k=>!["dislike","stats","on","folders","filter","hidden","limits","language","free"].includes(k)).map(stored)
const minute=s=>Number(s.slice(0,2))*60+Number(s.slice(3))
function winner(rules,d){
 let best=null,age=Infinity
 for(const r of rules){
  const a=minute(r.start),b=minute(r.end),now=d.getHours()*60+d.getMinutes()
  const diff=(now-a+1440)%1440
  if(diff<(b-a+1440)%1440&&diff<=age&&r.days.includes((d.getDay()+7-(now<a?1:0))%7)){
   best=r;age=diff
  }
 }
 return best
}
async function profiles(m){
 const keys=profileKeys(),data=await chrome.storage.local.get(keys)
 const snapshot=Object.fromEntries(Object.keys(defaults).filter(k=>keys.includes(stored(k))).map(k=>[stored(k),data[stored(k)]??defaults[k]]))
 const book=await get("book")||{items:[{name:"Default",id:"base",values:snapshot}],active:"base",rules:[]}
 const find=id=>book.items.find(x=>x.id===id)
 const current=find(book.active),target=find(m.id),name=m.name?.trim().slice(0,60)
 current.values=snapshot
 if(m.op==="list")return book
 if(["new","copy","rename"].includes(m.op)){
  if(!name||book.items.some(x=>x.name===name))return false
  if(m.op==="rename")target.name=name
  else book.items.push({name,id:crypto.randomUUID(),values:m.op==="copy"?target.values:snapshot})
 }else if(m.op==="delete"){
  if(!target||current===target||book.items.length===1)return false
  book.items=book.items.filter(x=>x!==target)
  book.rules=book.rules.filter(x=>x.id!==m.id)
  if(book.base===m.id)book.base=current.id
 }else if(m.op==="schedule"){
  const {start,end,days}=m
  if(!target||!Array.isArray(days)||!days.length||!days.every(n=>Number.isInteger(n)&&n>=0&&n<7)||start===end||![start,end].every(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))return false
  book.rules.push({start,end,days,id:m.id,key:crypto.randomUUID()})
 }else if(m.op==="remove")book.rules=book.rules.filter(r=>r.key!==m.key)
 else if(!["apply","auto","resume"].includes(m.op))return false
 const now=new Date(),rule=winner(book.rules,now)
 const start=new Date(now)
 if(rule&&minute(rule.start)>now.getHours()*60+now.getMinutes())start.setDate(now.getDate()-1)
 const slot=rule?rule.key+dayKey(start):""
 if(m.op==="auto"&&slot===(book.slot||""))return true
 if(m.op==="apply"&&!target)return false
 if(slot&&!book.base)book.base=current.id
 const next=m.op==="apply"?target:(m.op!=="resume"&&m.op!=="auto"&&slot===(book.slot||""))?current:find(rule?.id||book.base)||current
 if(!slot)delete book.base
 book.slot=slot
 book.active=next.id
 const patch=next===current?{}:Object.fromEntries(Object.entries(next.values).filter(([k])=>keys.includes(k)))
 await chrome.storage.local.set({...patch,book})
 return true
}
async function runSchedule(){
 if(await get("on")!==false&&(await rights()).pro&&(await get("book"))?.rules?.length)await profiles({op:"auto"})
}
async function limits(day,d){
 const v=await get("limits")
 if(!v||(!v.daily&&!v.weekly))return
 const mark=await get("notices")||{}
 let screen
 for(const period of ["daily","weekly"]){
  if(!v[period])continue
  const date=new Date(d)
  let total=day.total
  if(period==="weekly"){
   const keys=[]
   for(let n=(d.getDay()+6)%7;n>0;n--){date.setDate(date.getDate()-1);keys.push("day:"+dayKey(date))}
   for(const x of Object.values(await chrome.storage.local.get(keys)))total+=x.total
  }
  const fraction=total/(v[period]*60)
  if(fraction<.9)continue
  const reached=fraction>=1,stamp=dayKey(date)+"-"+v[period]+"-"+reached
  if(mark[period]===stamp)continue
  mark[period]=stamp
  await put({notices:mark})
  const code=resolveLang(await get("language")||navigator.language)
  const message=word(period,code)+" · "+(reached?"100%":"90%")+" · "+v[period]+" min"
  if(reached?v.hit:v.near)await chrome.notifications.create({type:"basic",iconUrl:"icon128.png",title:word("limits",code),message}).catch(()=>{})
  if(reached&&v.screen)screen=message
 }
 return screen
}
async function dispatch(m,ui){
 if(m.type==="access")return rights()
 if(ui&&m.type==="billing")return billing(m)
 if(!(await rights()).pro)return false
 if(m.type==="premium"&&validPatch(m.patch,ui)){
  if(!ui&&(await get("v212_folder")===false||await get("on")===false))return false
  await put(m.patch);return true
 }
 if(ui&&m.type==="profiles")return profiles(m)
 return false
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 const ui=["popup.html","studio.html"].some(f=>s.url?.split(/[?#]/)[0]===chrome.runtime.getURL(f))
 if(s.id!==chrome.runtime.id||(!ui&&(s.origin!=="https://www.youtube.com"||s.frameId!==0))||!["access","premium","profiles","billing"].includes(m?.type))return
 serial(()=>dispatch(m,ui)).then(reply,()=>reply(false));return true
})
async function boot(){
 for(const name of ["schedule","verify","purchase-recheck"])await chrome.alarms.clear(name)
}
chrome.runtime.onInstalled.addListener(boot)
chrome.runtime.onStartup.addListener(boot)
