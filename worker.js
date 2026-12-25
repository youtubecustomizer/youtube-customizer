importScripts("languages.js","settings.js","words.js","license.js","engine.js");
let queue=Promise.resolve();
const serial=fn=>{const task=queue.then(fn);queue=task.catch(console.error);return task};
const get=async k=>(await chrome.storage.local.get(k))[k];
async function work(m,s){
 const tab=s.tab?.id;
 if(!tab||s.origin!=="https://www.youtube.com"||s.frameId!==0||await get("on")===false)return;
 if(m.type==="tick"){
  if(!Number.isFinite(m.seconds)||m.seconds<=0||m.seconds>70||typeof m.channel!=="string"||!(await rights()).pro||await get("stats")!==true)return;
  m.channel=m.channel.slice(0,200);
  const now=Date.now(),d=new Date(now),k="day:"+dayKey(d);
  const day=await get(k)||{hours:Array(24).fill(0),channels:[],total:0};
  const secs=Math.min(m.seconds,Math.max(0,(now-(day.last||now-m.seconds*1000))/1000),65);
  if(!(secs>0))return;
  day.last=now;day.total+=secs;day.hours[d.getHours()]+=secs;
  let channel=day.channels.find(c=>c.name===m.channel);
  if(!channel){channel={name:m.channel,seconds:0};day.channels.push(channel)}
  channel.seconds+=secs;await save({[k]:day});return limits(day,d);
 }
 if(typeof m.id!=="string"||!/^[\w-]{11}$/.test(m.id))return;
 if(m.type==="image"&&await get("v2_saveThumb")&&["maxresdefault","sddefault","hqdefault","mqdefault"].includes(m.size)){
  return chrome.downloads.download({url:"https://i.ytimg.com/vi/"+m.id+"/"+m.size+".jpg",filename:m.id+"-thumbnail.jpg"});
 }
 if(!Number.isFinite(m.when)||m.when<0||m.when>Date.now()+366*86400000)return;
 if(m.type==="reminder"){
  if(typeof m.title!=="string"||!await get("v2_remind"))return;
  const name="rem:"+m.id+":"+Date.now();
  await save({[name]:{id:m.id,title:m.title,when:m.when}});
  await chrome.alarms.create(name,{when:m.when});return true;
 }
 if(m.type==="timer"){
  if(m.when&&!await get("pauseTimer"))return;
  const key="pause:"+tab;
  await chrome.alarms.clear(key);
  if(!m.when){await chrome.storage.local.remove(key);return true}
  await save({[key]:{when:m.when,id:m.id}});
  await chrome.alarms.create(key,{when:m.when});return true;
 }
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 if(s.id!==chrome.runtime.id||!["tick","image","reminder","timer"].includes(m?.type))return;
 serial(()=>work(m,s)).then(r=>reply(r??null),()=>reply(null));return true;
});
chrome.alarms.onAlarm.addListener(({name})=>serial(async()=>{
 if(["schedule","verify","purchase-recheck"].includes(name))return;
 if(!/^(pause|rem):/.test(name))return;
 const entry=await get(name);if(!entry||entry.when>Date.now()+500)return;
 if(await get("on")!==false){
  if(name.startsWith("rem:")&&await get("v2_remind"))await chrome.notifications.create(name,{type:"basic",iconUrl:"icon128.png",title:packs[resolveLang(await get("language")||navigator.language)].remind,message:entry.title,requireInteraction:true});
  if(name.startsWith("pause:")&&await get("pauseTimer"))await chrome.tabs.sendMessage(Number(name.slice(6)),{type:"expire",id:entry.id,when:entry.when}).catch(()=>{});
 }
 await chrome.storage.local.remove(name);
}));
chrome.notifications.onClicked.addListener(name=>{
 if(name.startsWith("rem:")){chrome.tabs.create({url:watchURL(name.split(":")[1])});chrome.notifications.clear(name)}
});
chrome.tabs.onRemoved.addListener(id=>{const k="pause:"+id;chrome.alarms.clear(k);chrome.storage.local.remove(k)});
chrome.storage.onChanged.addListener((changes,area)=>{
 if(area!=="local")return;
 for(const [k,v] of Object.entries(changes))if(k.startsWith("rem:")&&!v.newValue)chrome.alarms.clear(k);
 if(changes.on?.newValue===false)serial(async()=>{
  for(const a of await chrome.alarms.getAll())if(a.name.startsWith("pause:")){await chrome.alarms.clear(a.name);await chrome.storage.local.remove(a.name)}
 });
});
chrome.runtime.onStartup.addListener(async()=>{
 const data=await readPrefix(/^(rem|pause):/);
 for(const [k,v] of Object.entries(data)){
  if(k.startsWith("rem:"))await chrome.alarms.create(k,{when:Math.max(Date.now()+500,v.when)});
  if(k.startsWith("pause:")){await chrome.alarms.clear(k);await chrome.storage.local.remove(k)}
 }
});




;(()=>{
 const origin="https://returnyoutubedislikeapi.com", grant={origins:[origin+"/*"]}
 const cache=new Map(), pending=new Map()
 let blockedUntil=0, starts=[]
 function clear(){
  cache.clear()
  for(const task of pending.values())task.controller.abort()
  pending.clear()
 }
 chrome.storage.onChanged.addListener((c,area)=>{
  if(area==="local"&&(c.on?.newValue===false||c.dislike&&c.dislike.newValue!==true))clear()
 })
 chrome.permissions?.onRemoved?.addListener(p=>{
  if(p.origins?.includes(grant.origins[0])){clear();chrome.storage.local.set({dislike:false})}
 })
 async function count(id){
  const state=await chrome.storage.local.get(["on","dislike"])
  if(state.on===false||state.dislike!==true||!await chrome.permissions.contains(grant))return null
  const now=Date.now(),hit=cache.get(id)
  if(hit?.until>now)return hit.value
  if(pending.has(id))return pending.get(id).promise
  starts=starts.filter(t=>now-t<60000)
  if(now<blockedUntil||starts.length>=45||pending.size>=6)return null
  starts.push(now)
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),6500)
  const promise=(async()=>{
   const res=await fetch(origin+"/votes?videoId="+id,{credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",cache:"no-store",signal:controller.signal})
   if(res.status===429)blockedUntil=Date.now()+Math.max(60,Number(res.headers.get("Retry-After"))||300)*1000
   if(!res.ok)return null
   const data=await res.json()
   if(controller.signal.aborted||data.id&&data.id!==id||data.deleted===true||!Number.isSafeInteger(data.dislikes)||data.dislikes<0)return null
   if(cache.size>=80)cache.delete(cache.keys().next().value)
   cache.set(id,{until:Date.now()+300000,value:data.dislikes})
   return data.dislikes
  })().finally(()=>{clearTimeout(timer);if(pending.get(id)?.controller===controller)pending.delete(id)})
  pending.set(id,{controller,promise})
  return promise
 }
 chrome.runtime.onMessage.addListener((m,s,reply)=>{
  if(m?.type!=="dislikeCount"||s.id!==chrome.runtime.id||s.origin!=="https://www.youtube.com"||s.frameId!==0||!s.tab?.id)return
  const url=new URL(s.tab.url||s.url)
  if(url.origin!==s.origin||url.pathname!=="/watch"||typeof m.id!=="string"||!/^[\w-]{11}$/.test(m.id)||url.searchParams.get("v")!==m.id){reply(null);return}
  count(m.id).then(reply,()=>reply(null));return true
 })
})();

