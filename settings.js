const actions={copy:"Copy clean link",thumb:"View thumbnail",saveThumb:"Download thumbnail",remind:"Remind me later",snooze:"Temporarily hide",similar:"Search similar videos",search:"Search this channel",folder:"Add channel to folder"};
const stock={queue:"Add to queue",later:"Save to Watch Later",playlist:"Save to playlist",download:"Download",share:"Share",interest:"Not interested",recommend:"Don't recommend channel",report:"Report",clip:"Clip",thanks:"Thanks",save:"Save",removeLater:"Remove from Watch Later"};
const defaults={...Object.fromEntries([...Object.keys(stock)].map(k=>[k,true])),...Object.fromEntries(Object.keys(actions).map(k=>[k,false])),language:"",shorts:false,playables:false,on:true,folder:true,dislike:false,pauseTimer:false,blackEnabled:false,spoilerEnabled:false,minEnabled:false,light:false,watched:false,live:false,upcoming:false,preview:false,refresh:false,oled:false,cinema:false,stats:false,frames:false,threshold:90,minimum:0,black:"",spoilers:"",folders:[],filter:"",hidden:{}};
const prefs={...defaults};
const stored=k=>k==="folder"?"v212_folder":Object.hasOwn(stock,k)||Object.hasOwn(actions,k)||k==="shorts"||k==="light"?"v2_"+k:k;
const dayKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const clock=n=>!Number.isFinite(n)?"Live":[Math.floor(n/3600)||null,Math.floor(n/60)%60,Math.floor(n)%60].filter(x=>x!==null).map((x,i)=>i?String(x).padStart(2,"0"):x).join(":");
const watchURL=(id,t=0)=>"https://www.youtube.com/watch?v="+id+"&t="+Math.floor(t)+"s";



Object.assign(prefs,{folder:false,on:false,pro:false})
Object.assign(defaults,{palette:null,bindings:{},limits:null})
const premiumKeys=["stats","folder","folders","filter","palette","bindings","limits"]
const readPrefix=async pattern=>chrome.storage.local.get((await chrome.storage.local.getKeys()).filter(k=>pattern.test(k)))
const put=patch=>chrome.storage.local.set(Object.fromEntries(Object.entries(patch).map(([k,v])=>[stored(k),v])))
const ask=(type,data={})=>chrome.runtime.sendMessage({type,...data})
const save=patch=>Object.keys(patch).some(k=>premiumKeys.includes(k))?ask("premium",{patch}):put(patch)
const subscribers=[]
let revision=0,expiry
function subscribe(render){
 subscribers.push(render)
 if(subscribers.length>1)return
 async function refresh(keys){
  const seq=++revision
  const access={pro:false,status:"coming_soon",until:0}
  const pro=false
  const names=Object.keys(defaults).filter(k=>pro||!premiumKeys.includes(k))
  const data=await chrome.storage.local.get(names.map(stored))
  if(seq!==revision)return
  if(!prefs.ready||prefs.pro!==pro)keys=Object.keys(defaults)
  Object.assign(prefs,defaults,{pro,status:access?.status})
  for(const k of names)prefs[k]=data[stored(k)]??defaults[k]
  if(!pro)prefs.folder=false
  clearTimeout(expiry)
  if(pro&&access.until<Number.MAX_SAFE_INTEGER)expiry=setTimeout(()=>refresh(Object.keys(defaults)),Math.max(100,access.until-Date.now()+1))
  prefs.ready=true;for(const fn of subscribers)fn(keys)
 }
 chrome.storage.onChanged.addListener((c,area)=>{
  if(area!=="local")return
  const keys=Object.keys(defaults).filter(k=>Object.hasOwn(c,stored(k)))
  if(keys.length||c.accessRevision)refresh(c.accessRevision?Object.keys(defaults):keys)
 })
 refresh(Object.keys(defaults))
}
function contrast(a,b){
 const lum=s=>s.slice(1).match(/../g).reduce((n,v,i)=>{
  const x=parseInt(v,16)/255
  return n+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 },.05)
 return Math.max(lum(a)/lum(b),lum(b)/lum(a))
}
function readable(p){
 return p&&["base","panel","ink","accent"].every(k=>/^#[a-f0-9]{6}$/i.test(p[k]))&&[p.base,p.panel].every(bg=>[p.ink,p.accent].every(c=>contrast(bg,c)>=4.5))
}
const hotActions=["bookmarks","cinema","oled","shorts","prev","next"]
function validPatch(p,ui){
 return p&&Object.entries(p).every(([k,v])=>{
  if(k==="folders")return Array.isArray(v)&&v.every(f=>typeof f?.name==="string"&&Array.isArray(f.channels)&&f.channels.every(c=>typeof c.name==="string"&&/^\/(@|channel\/|c\/|user\/)/.test(c.path)))
  if(!ui)return false
  if(k==="filter")return typeof v==="string"
  if(k==="stats"||k==="folder")return typeof v==="boolean"
  if(k==="palette")return v===null||readable(v)
  if(k==="bindings")return v&&Object.entries(v).every(([a,b])=>hotActions.includes(a)&&/^[A-Z0-9]$/.test(b))&&new Set(Object.values(v)).size===Object.keys(v).length
  if(k==="limits")return v&&["daily","weekly"].every((x,i)=>Number.isInteger(v[x])&&v[x]>=0&&v[x]<=(i?10080:1440))&&["near","hit","screen"].every(x=>typeof v[x]==="boolean")
  return false
 })
}
