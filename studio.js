const publicInfo={"seller":"Nathaniel Deschamps","production":true,"email":"youtubecustomizer.support@gmail.com","titles":["Privacy Policy","Terms of Service","Terms of Sale","Refund Policy","Third-party affiliation and trademark disclaimer","Open-source and third-party notices"],"slugs":["privacy","service","sale","refund","affiliation","notices"]};
const aboutNames=["About","关于","關於","この拡張機能について","정보","Acerca de","Sobre","О расширении","Über","À propos","Informazioni","O rozszerzeniu","Hakkında","Про розширення","เกี่ยวกับ","Tentang","Giới thiệu","O rozšíření","حول","Névjegy","Despre","Σχετικά","परिचय","Acerca de","Sobre"]
Object.keys(packs).forEach((code,i)=>catalog[code].about=aboutNames[i])
function mailLink(){
 const a=node("a",publicInfo.email,"supportEmail")
 a.href="mailto:"+publicInfo.email
 a.dir="ltr"
 return a
}
function policyList(indexes=[0,1,2,3,4,5]){
 const list=node("ul","","policyList")
 for(const i of indexes){
  const key=["privacyTitle","terms","sale","refund"][i]
  const a=node("a",english()?publicInfo.titles[i]:(key?guide(key):publicInfo.titles[i])+" (EN)")
  a.href=chrome.runtime.getURL("legal/"+publicInfo.slugs[i]+".html")
  a.target="_blank";a.rel="noopener noreferrer"
  list.append(add(node("li"),a))
 }
 return list
}
function about(){
 const manifest=chrome.runtime.getManifest()
 const b=box(manifest.name+" · v"+manifest.version,"Independently developed by "+publicInfo.seller+". YouTube Customizer is not affiliated with, sponsored by or endorsed by Google or YouTube.")
 b.append(p(phrase("The documents below cover the public extension. They open in a new tab.",word("about")+" · English ↗")),policyList())
 supportPanel()
}
function supportPanel(){
 const b=box(word("support"),guide("supportText"))
 b.append(mailLink())
 const s=box(launch("supportTitle"),launch("tipNote"))
 const icon=node("img");icon.src="kofi.png";icon.alt="";icon.width=22;icon.height=22;icon.className="tipIcon"
 s.querySelector("h2")?.prepend(icon)
 const tip=btn(launch("tip"),openTip,"primary");tip.id="supportTip";s.append(tip,p(launch("freeNotice")))
}
const backupLabels=[
"Export backup|Import backup|Replace matching settings and groups? Other bookmarks and reminders stay. Export a backup first.",
"导出备份|导入备份|替换同名设置和分组？请先备份。",
"匯出備份|匯入備份|取代對應的設定和群組？請先備份。",
"バックアップを保存|バックアップを読み込む|該当する設定やグループを上書きしますか？先にバックアップしてください。",
"백업 내보내기|백업 가져오기|일치하는 설정과 그룹을 덮어쓸까요? 먼저 백업하세요.",
"Exportar copia|Importar copia|¿Reemplazar los ajustes y grupos coincidentes? Guarda una copia primero.",
"Exportar backup|Importar backup|Substituir configurações e grupos correspondentes? Faça um backup primeiro.",
"Сохранить копию|Загрузить копию|Заменить совпадающие настройки и группы? Сначала сохраните копию.",
"Sicherung erstellen|Sicherung laden|Entsprechende Einstellungen und Gruppen ersetzen? Zuerst sichern.",
"Exporter la sauvegarde|Importer une sauvegarde|Remplacer les réglages et groupes correspondants ? Faites une sauvegarde avant.",
"Esporta backup|Importa backup|Sostituire impostazioni e gruppi corrispondenti? Prima crea un backup.",
"Eksportuj kopię|Importuj kopię|Zastąpić pasujące ustawienia i grupy? Najpierw zrób kopię.",
"Yedeği dışa aktar|Yedeği içe aktar|Eşleşen ayarlar ve gruplar değiştirilsin mi? Önce yedek alın.",
"Зберегти копію|Завантажити копію|Замінити відповідні налаштування та групи? Спочатку збережіть копію.",
"ส่งออกข้อมูลสำรอง|นำเข้าข้อมูลสำรอง|แทนที่การตั้งค่าและกลุ่มที่ตรงกันหรือไม่ โปรดสำรองข้อมูลก่อน",
"Ekspor cadangan|Impor cadangan|Ganti pengaturan dan grup yang cocok? Cadangkan dulu.",
"Xuất bản sao lưu|Nhập bản sao lưu|Thay thế cài đặt và nhóm trùng khớp? Hãy sao lưu trước.",
"Exportovat zálohu|Importovat zálohu|Nahradit odpovídající nastavení a skupiny? Nejprve vytvořte zálohu.",
"تصدير نسخة احتياطية|استيراد نسخة احتياطية|هل تريد استبدال الإعدادات والمجموعات المطابقة؟ احفظ نسخة أولاً.",
"Mentés exportálása|Mentés importálása|Lecseréli az egyező beállításokat és csoportokat? Előbb készítsen mentést.",
"Exportă copia|Importă copia|Înlocuiești setările și grupurile corespunzătoare? Fă întâi o copie.",
"Εξαγωγή αντιγράφου|Εισαγωγή αντιγράφου|Αντικατάσταση αντίστοιχων ρυθμίσεων και ομάδων; Κρατήστε πρώτα αντίγραφο.",
"बैकअप निर्यात करें|बैकअप आयात करें|मिलती सेटिंग और समूह बदलें? पहले बैकअप लें।",
"Exportar copia|Importar copia|¿Reemplazar los ajustes y grupos coincidentes? Guarda una copia primero.",
"Exportar cópia|Importar cópia|Substituir definições e grupos correspondentes? Guarde uma cópia primeiro."
]
function backupWords(){return (backupLabels[Object.keys(packs).indexOf(locale())]||backupLabels[0]).split("|")}

// Backup schema is independent of the manifest version. Only user data crosses profiles.
const portable = new Map(Object.keys(defaults).filter(k=>k!=="free"&&k!=="dislike").map(k=>[stored(k),k]))
const portableKey=k=>portable.has(k)||["book","skipReminderNotice"].includes(k)||/^(mark:\d+|rem:[\w-]{11}:\d+|day:\d{4}-\d\d-\d\d)$/.test(k)
function checkBackup(ok){if(!ok)throw Error("Invalid backup")}
const record=v=>v!==null&&typeof v==="object"&&!Array.isArray(v)
const str=v=>typeof v==="string"
const positive=v=>Number.isFinite(v)&&v>=0
const videoID=v=>str(v)&&/^[\w-]{11}$/.test(v)
function setting(k,v){
 const name=portable.get(k)
 checkBackup(name)
 if(name==="hidden"){
  checkBackup(record(v))
  return Object.fromEntries(Object.entries(v).map(([id,h])=>{
   checkBackup(videoID(id)&&str(h.title)&&positive(h.when))
   return [id,{title:h.title,when:h.when}]
  }))
 }
 if(name==="folders"){
  checkBackup(validPatch({folders:v},true))
  return v.map(f=>({name:f.name,channels:f.channels.map(c=>{
   checkBackup(str(c.path)&&!/[\\\s?#]/.test(c.path)&&new URL(c.path,"https://www.youtube.com").origin==="https://www.youtube.com")
   return {path:c.path,name:c.name}
  })}))
 }
 if(["palette","bindings","limits"].includes(name)){
  if(v===null&&name!=="bindings")return null
  checkBackup(record(v)&&validPatch({[name]:v},true))
  if(name==="bindings"){checkBackup(Object.values(v).every(str));return v}
  const fields=name==="palette"?["base","panel","accent","ink"]:["daily","weekly","near","hit","screen"]
  if(name==="palette")checkBackup(fields.every(f=>str(v[f])))
  return Object.fromEntries(fields.map(f=>[f,v[f]]))
 }
 checkBackup(typeof v===typeof defaults[name])
 if(name==="language")checkBackup(v===""||Object.hasOwn(packs,v))
 if(name==="minimum")checkBackup(positive(v)&&v<=1e12)
 if(name==="threshold")checkBackup(Number.isFinite(v)&&v>=1&&v<=100)
 return v
}
function profileBook(v){
 checkBackup(Array.isArray(v.items)&&v.items.length&&Array.isArray(v.rules))
 const ids=new Set()
 const items=v.items.map(({name,id,values})=>{
  checkBackup(str(name)&&name.trim()&&str(id)&&id&&!ids.has(id)&&record(values))
  ids.add(id)
  const clean={}
  for(const [key,value] of Object.entries(values)){
   checkBackup(portable.has(key)&&!["on","language","stats","folders","filter","hidden","limits"].includes(portable.get(key)))
   clean[key]=setting(key,value)
  }
  return {name,id,values:clean}
 })
 checkBackup(ids.has(v.active)&&(!v.base||ids.has(v.base)))
 const rules=v.rules.map(({id,key,start,end,days})=>{
  checkBackup(ids.has(id)&&str(key)&&key&&start!==end&&[start,end].every(t=>str(t)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))
  checkBackup(Array.isArray(days)&&days.length&&days.every(d=>Number.isInteger(d)&&d>=0&&d<7))
  return {id,key,start,end,days}
 })
 return {items,rules,active:v.active,...(v.base?{base:v.base,slot:"restore"}:{})}
}
function cleanBackup(data){
 checkBackup(record(data))
 const out={}
 for(const [k,v] of Object.entries(data)){
  checkBackup(portableKey(k))
  if(portable.has(k))out[k]=setting(k,v)
  else if(k==="skipReminderNotice"){checkBackup(typeof v==="boolean");out[k]=v}
  else if(k==="book")out.book=profileBook(v)
  else if(k.startsWith("day:")){
   checkBackup(positive(v.total)&&Array.isArray(v.hours)&&v.hours.length===24&&v.hours.every(positive)&&Array.isArray(v.channels))
   out[k]={total:v.total,hours:v.hours,channels:v.channels.map(({name,seconds})=>{checkBackup(str(name)&&positive(seconds));return {name,seconds}})}
  }else{
   checkBackup(videoID(v.id)&&str(v.title))
   if(k.startsWith("mark:")){
    checkBackup(positive(v.time)&&(v.duration==null||positive(v.duration)))
    checkBackup(!v.image||str(v.image)&&/^data:image\/(?:jpeg|png|gif|webp);base64,[a-zA-Z0-9+/=]+$/.test(v.image))
    out[k]={id:v.id,title:v.title,time:v.time,duration:v.duration??null,image:v.image||""}
   }else{
    checkBackup(k.split(":")[1]===v.id&&positive(v.when))
    if(v.when>Date.now())out[k]={id:v.id,title:v.title,when:v.when}
   }
  }
 }
 return out
}
async function makeBackup(){
 const keys=(await chrome.storage.local.getKeys()).filter(portableKey)
 const data=await chrome.storage.local.get(keys)
 for(const [key,name] of portable)if(!Object.hasOwn(data,key))data[key]=defaults[name]
 return {app:"youtube-customizer",schema:1,version:chrome.runtime.getManifest().version,created:new Date().toISOString(),data:cleanBackup(data)}
}
function readBackup(raw){
 checkBackup(raw?.app==="youtube-customizer"&&raw.schema===1&&str(raw.version)&&record(raw.data)&&Object.keys(raw.data).length)
 return cleanBackup(raw.data)
}
async function applyBackup(data){
 await chrome.storage.local.set({...data,accessRevision:crypto.randomUUID()})
 const reminders=Object.entries(data).filter(([k])=>k.startsWith("rem:"))
 return (await Promise.allSettled(reminders.map(([k,r])=>chrome.alarms.create(k,{when:r.when})))).filter(r=>r.status==="rejected").length
}
function backupUI(){
 const b=box(phrase("Back up or restore your data",word("data")+" · JSON"),phrase("Move settings, bookmarks, future reminders, folders, profiles, schedules and watch history between versions. The file is unencrypted. Keep it private. Payment access and running timers stay out of the file.",[tr("bookmarks"),tr("remind"),tr("Folders"),word("profiles"),word("schedule"),word("Time")].join(" · ")+" · JSON"))
 const output=node("p");output.setAttribute("role","status")
 const file=input("file",null,guide("import"));file.accept=".json,application/json"
 const exp=btn(phrase("Export backup",backupWords()[0]),async()=>{
  const data=JSON.stringify(await makeBackup())
  downloadLocal(data,"YouTube-Customizer-"+chrome.runtime.getManifest().version+"-"+dayKey(new Date())+".json","application/json")
  output.textContent=phrase("Backup download requested. Check your browser downloads.",tr("download")+" · JSON")
 },"primary")
 const imp=btn(phrase("Import backup",backupWords()[1]),async()=>{
  const f=file.files[0]
  if(!f)return output.textContent=phrase("Choose a YouTube Customizer backup first.",guide("import")+" · JSON")
  let data
  try{data=readBackup(JSON.parse(await f.text()))}
  catch{return output.textContent=phrase("Invalid or unsupported backup. Nothing was changed. For version 2.1.8 use the separate import below.",word("invalid")+" · JSON")}
  if(!confirm(backupWords()[2]+"\n"+Object.keys(data).length+" · "+f.name))return
  const failed=await applyBackup(data)
  alert(failed?phrase("Data restored. Restart Chrome to reschedule reminders.",tr("remind")+" · Restart Chrome"):backupWords()[1]+" ✓")
  location.reload()
 })
 b.append(line(exp),file,line(imp),output)
}


function legacySnapshot(raw){
 if(raw.version!=="2.1.8"||!raw.data||Array.isArray(raw.data))throw Error()
 const result={},id=v=>typeof v==="string"&&/^[\w-]{11}$/.test(v)
 for(const k in defaults){
  if(["palette","limits","bindings"].includes(k))continue
  const key=stored(k),v=raw.data[key]
  if(v===undefined)continue
  if(k==="folders"){if(!validPatch({folders:v},true))throw Error()}
  else if(k==="hidden"){
   if(!v||Array.isArray(v)||Object.entries(v).some(([i,x])=>!id(i)||typeof x.title!=="string"||!Number.isFinite(x.when)))throw Error()
  }else if(typeof v!==typeof defaults[k]||typeof v==="number"&&!Number.isFinite(v))throw Error()
  result[key]=v
 }
 for(const [k,v] of Object.entries(raw.data)){
  if(k==="skipReminderNotice"&&typeof v==="boolean")result[k]=v
  if(/^mark:\d+$/.test(k)&&id(v.id)&&typeof v.title==="string"&&Number.isFinite(v.time)&&(!v.image||/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(v.image)))result[k]=v
  if(/^rem:[\w-]{11}:\d+$/.test(k)&&id(v.id)&&k.split(":")[1]===v.id&&typeof v.title==="string"&&Number.isFinite(v.when)&&v.when>Date.now())result[k]=v
  if(/^day:\d{4}-\d\d-\d\d$/.test(k)&&Number.isFinite(v.total)&&Array.isArray(v.hours)&&v.hours.length===24&&v.hours.every(Number.isFinite)&&Array.isArray(v.channels)&&v.channels.every(c=>typeof c.name==="string"&&Number.isFinite(c.seconds)))result[k]=v
 }
 return result
}
function migrationUI(){
 const b=detail(page,guide("import")+" · 2.1.8",guide("importHelp"))
 const file=input("file");file.accept=".json"
 b.append(file,btn(guide("import"),async()=>{
  if(!file.files.length)return notice(phrase("Choose your 2.1.8 backup file first.",guide("import")+" · JSON"))
  if(!confirm(guide("importHelp")+"\n"+guide("import")+"?"))return
  const data=legacySnapshot(JSON.parse(await file.files[0].text()))
  for(const k of await chrome.storage.local.getKeys())delete data[k]
  await chrome.storage.local.set(data)
  for(const [k,v] of Object.entries(data))if(k.startsWith("rem:"))await chrome.alarms.create(k,{when:v.when})
  notice("✓ "+Object.keys(data).length)
 }))
}

const $=s=>document.querySelector(s),page=$("#page"),nav=$("nav")
const node=(tag,t,cls)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cls)n.className=cls;return n}
const add=(parent,...nodes)=>{parent.append(...nodes);return parent}
const line=(...children)=>add(node("div","","line"),...children)
const p=t=>node("p",t),bold=t=>node("b",t)
function box(title,desc,parent=page){
 const b=node("section");if(title)b.append(node("h2",title));if(desc)b.append(p(desc));parent.append(b);return b
}
const notice=t=>$("#notice").textContent=t||""
function btn(text,fn,cls){
 const b=node("button",text,cls)
 b.onclick=async()=>{b.disabled=true;notice("");try{await fn()}catch{notice(word("failed"))}finally{b.disabled=false}}
 return b
}
function input(type,value,label){
 const e=node("input");e.type=type;if(type==="checkbox")e.checked=!!value;else e.value=value??""
 if(label)e.setAttribute("aria-label",label);return e
}
const label=(title,e)=>add(node("label"),e,title)
const go=k=>{if(location.hash==="#"+k)render();else location.hash=k}
const premium=["profiles","schedule","themes","keys","limits","export"]
const routes={plans,profiles,schedule:profiles,themes,keys,limits,export:exportsPage,support,data,about}

let generation=0
function locked(k){
 const d=$("dialog");d.querySelector("h2").textContent=launch("proSoon")
 d.querySelector("p").textContent=benefit(k)+"\n\n"+launch("freeNotice")
 d.querySelector("footer").replaceChildren(btn(tr("cancel"),()=>d.close()),btn(launch("supportTitle"),()=>{d.close();return openTip()},"primary"))
 d.showModal()
}
async function render(){
 const seq=++generation
 notice("");$("dialog").close();$("#light").title=$("#light").ariaLabel=guide("mode")
 document.documentElement.classList.toggle("light",prefs.light)
 document.documentElement.lang=locale();document.documentElement.dir=locale()==="ar"?"rtl":"ltr"
 $("#badge").textContent=prefs.pro?"◆ PRO":word("basic")
 const key=location.hash.slice(1),k=Object.hasOwn(routes,key)?key:"plans"
 nav.replaceChildren()
 for(const name of Object.keys(routes)){
  const gated=premium.includes(name)&&!prefs.pro
  const b=btn(name==="plans"?"Pro":word(name),()=>gated?locked(name):go(name),name===k?"active":"")
  if(gated)b.append(node("span","◆ PRO","tag"));nav.append(b)
 }
 page.replaceChildren(node("h1",k==="plans"?launch("proSoon"):word(k)))
 if(premium.includes(k)&&!prefs.pro){
  box(launch("proSoon"),benefit(k)).append(btn(launch("supportTitle"),openTip,"primary"));return
 }
 try{await routes[k](k,seq)}catch{if(seq===generation)notice(word("failed"))}
}
$("#light").onclick=()=>save({light:!prefs.light})
window.addEventListener("hashchange",render)
async function plans(){
 const hero=box(launch("proSoon"),launch("freeNotice"))
 hero.className="hero"
 const support=btn(launch("supportTitle"),openTip,"primary")
 const icon=node("img");icon.src="kofi.png";icon.alt="";icon.width=18;icon.height=18;icon.className="tipIcon"
 support.prepend(icon)
 hero.append(line(support,btn(word("about"),()=>go("about"))),p(launch("tipNote")))
 const grid=node("div","","grid");page.append(grid)
 box(word("basic"),[tr("shorts"),"Playables",tr("black"),tr("bookmarks"),tr("frames"),tr("pauseTimer"),tr("Menu"),tr("remind"),tr("cinema"),tr("oled"),tr("saveThumb")].join("  ·  "),grid)
 for(const name of ["Time","Folders",...premium])box(word(name),benefit(name),grid).append(node("small",launch("proSoon")))
}
async function change(op,values={}){
 const ok=await ask("profiles",{op:op==="copyProfile"?"copy":op,...values})
 if(!ok)return notice(word("invalid"))
 await render()
 if(["new","copyProfile"].includes(op))notice(phrase("Profile saved. Choose Switch profile beside its name to start using it.",tr("save")+" ✓ · "+word("apply")))
 if(op==="schedule")notice(phrase("Schedule saved. It will repeat on the days you chose.",word("schedule")+" ✓"))
}
function detail(parent,title,body){
 const section=node("details")
 section.append(node("summary",title),p(body));parent.append(section)
 return section
}
function field(title,control){
 const l=add(node("label","","field"),bold(title),control)
 return l
}
function tip(parent,text){
 const n=p(text);n.className="tip";parent.append(n)
}
async function profiles(k,seq){
 const book=await ask("profiles",{op:"list"})
 if(!book||seq!==generation)return
 const {items,active,rules}=book
 const title=id=>items.find(x=>x.id===id)?.name||""
 const panel=box(guide("active")+" · "+title(active),howTo(k))
 if(k==="profiles"){
  const named=(op,id)=>{
   const name=prompt(word(op)+" · "+example(phrase("Study","Focus")),op==="rename"?title(id):"")
   if(name===null)return
   if(!name.trim()||name.trim().length>60||items.some(i=>i.name===name.trim()))return notice(phrase("Choose a different name between 1 and 60 characters.",word("invalid")+" · 1–60"))
   return change(op,{id,name})
  }
  if(items.length===1)tip(panel,phrase("Only one profile so far. Create “Study”, switch to it and hide Shorts. Switch back to your first profile when you’re done.",example(title(active)+" → "+word("new")+" → Focus → "+word("apply")+" → "+tr("hide")+" Shorts")))
  panel.append(line(btn(word("new"),()=>named("new"),"primary"),btn(word("schedule"),()=>go("schedule"))))
  detail(panel,guide("help"),phrase("New profiles copy your current settings. Make a copy starts from the profile you choose. Bookmarks, folders and watch time are shared. To delete the active profile, switch to another one first. Deleting a profile also removes its schedules.",word("copyProfile")+" → "+word("rename")+" → "+word("apply")+"\n"+tr("delete")+" · "+word("profiles")+" + "+word("schedule")))
  for(const {name,id} of items){
   const row=box(name)
   if(id===active)row.prepend(node("small","✓ "+guide("active"),"tag"))
   const bar=line(btn(word("rename"),()=>named("rename",id)),btn(word("copyProfile"),()=>named("copyProfile",id)))
   if(id!==active)bar.prepend(btn(word("apply"),()=>change("apply",{id}),"primary"))
   if(id!==active)bar.append(btn(tr("delete"),()=>confirm(phrase("Delete this profile and its schedules? Your bookmarks and watch time will stay.",tr("delete")+" · "+word("profiles")+" + "+word("schedule")+"?")+"\n"+name)&&change("delete",{id})))
   row.append(bar)
  }
  return
 }
 if(!rules.length)tip(panel,guide("noRules")+". "+example(dayName(1)+" – "+dayName(5)+" · "+sampleTime))
 if(items.length===1)panel.append(btn(phrase("Create another profile",word("new")+" · "+word("profiles")),()=>go("profiles")))
 const select=node("select")
 for(const item of items)select.add(new Option(item.name,item.id))
 select.value=active
 const start=input("time","09:00"),end=input("time","17:00")
 const days=node("fieldset","","week")
 days.append(node("legend",phrase("Repeat on",word("weekly"))))
 const checks=Array.from({length:7},(_,i)=>{
  const c=input("checkbox",i>0&&i<6,dayName(i,"long"))
  days.append(label(dayName(i),c));return c
 })
 const addRule=()=>{
  const selected=checks.flatMap((x,i)=>x.checked?[i]:[])
  if(!selected.length||!start.value||!end.value||start.value===end.value)return notice(guide("badTime"))
  return change("schedule",{id:select.value,start:start.value,end:end.value,days:selected})
 }
 const times=line(field(phrase("Start time",word("from")),start),field(phrase("End time",word("to")),end))
 times.className="times"
 panel.append(field(phrase("Profile to use",word("profiles")),select),times,days)
 const controls=line(btn(guide("add"),addRule,"primary"))
 if(rules.length)controls.append(btn(guide("resume"),()=>change("resume")))
 panel.append(controls)
 detail(panel,guide("help"),phrase("For a night shift, choose 22:00 to 02:00 and tick the day it starts. If schedules overlap, the one that started most recently wins. If both start together, the last one you added wins.\n\nSwitching profiles yourself lasts until the schedule changes. Choose Resume schedule to go back now. When all scheduled times end, your earlier profile returns.",guide("night")+"\n"+example(dayName(1)+" 22:00 → "+dayName(2)+" 02:00")+"\n"+word("apply")+" → "+guide("resume")))
 if(rules.length)page.append(node("h2",phrase("Saved schedules",word("schedule"))))
 for(const r of rules){
  const row=box(title(r.id),r.days.map(i=>dayName(i)).join(" · "))
  const hours=bold(r.start+" – "+r.end+(r.end<r.start?"  (+1)":""))
  hours.dir="ltr"
  row.append(line(hours,btn(tr("delete"),()=>confirm(tr("delete")+" · "+title(r.id)+" "+r.start+" – "+r.end+"?")&&change("remove",{key:r.key}))))
 }
}
async function storePro(patch){
 if(!await ask("premium",{patch}))notice(word("invalid"))
 else notice(phrase("Changes saved",tr("save")+" ✓"))
}
function themes(){
 const colors={...(prefs.palette||{base:"#101725",panel:"#233557",ink:"#ffffff",accent:"#ffdc85"})}
 const b=box(guide("preview"),howTo("themes")),sample=box(phrase("Your YouTube home page","YouTube · "+tr("Feed")),null,b),card=box(phrase("A video you might like",tr("bookmarks")),null,sample),link=bold(tr("later"))
 card.append(link);sample.className="sample"
 const apply=btn(phrase("Apply colours",tr("save")),()=>storePro({palette:colors}),"primary"),warn=p("")
 warn.role="status"
 function preview(){
  sample.style.background=colors.base;card.style.background=colors.panel
  sample.style.color=card.style.color=colors.ink;link.style.color=colors.accent
  apply.disabled=!readable(colors);warn.textContent=apply.disabled?guide("contrast"):""
 }
 const fields=node("div","","choices")
 for(const key of ["base","panel","ink","accent"]){
  const c=input("color",colors[key])
  fields.append(label(phrase(({base:"Page background",panel:"Menus and panels",ink:"Text colour",accent:"Links and highlights"})[key],word(key)),c))
  c.oninput=()=>{colors[key]=c.value;preview()}
 }
 b.append(fields,warn,line(apply,btn(phrase("Use YouTube’s colours",word("reset")),()=>storePro({palette:null}))))
 detail(b,guide("help"),phrase("OLED and Cinema mode take priority. Turn them off under Player if the colours don’t appear. Text and links need a contrast ratio of at least 4.5 to 1 against both backgrounds.",tr("Player")+" → "+tr("oled")+" / "+tr("cinema")+"\n"+word("ink")+" + "+word("accent")+" ≥ 4.5:1"))
 preview()
}
function keys(){
 const b=box("Alt + Shift + A–Z / 0–9",howTo("keys"))
 const values={}
 if(!Object.keys(prefs.bindings).length)tip(b,phrase("No shortcuts yet. Pick B for Save a bookmark, then press Alt + Shift + B during a video.",guide("noKeys")+" · "+example("Alt + Shift + B → "+tr("bookmarks"))))
 for(const a of hotActions){
  const s=node("select");s.ariaLabel=actionName(a);s.add(new Option(phrase("Unassigned","—"),""))
  for(const c of "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789")s.add(new Option(c,c))
  s.value=prefs.bindings[a]||"";values[a]=s
  const reset=btn(phrase("Clear",word("reset")),()=>{s.value="";s.focus()})
  reset.ariaLabel=reset.textContent+" · "+actionName(a)
  const row=line(bold(actionName(a)),s,reset);row.classList.add("shortcut");b.append(row)
 }
 b.append(line(btn(phrase("Save shortcuts",tr("save")),()=>{
  const bindings=Object.fromEntries(Object.entries(values).filter(([,s])=>s.value).map(([k,s])=>[k,s.value]))
  return validPatch({bindings},true)?storePro({bindings}):notice(guide("conflict"))
 },"primary"),btn(phrase("Clear all shortcuts",word("reset")+" · "+guide("all")),()=>confirm(word("reset")+" · "+word("keys")+"?")&&storePro({bindings:{}}))))
 detail(b,guide("help"),phrase("Enable frame controls in Player before using frame shortcuts. Shortcuts pause while you type. If a key doesn’t work, try another one. Your computer may already use it.",tr("Player")+" → "+tr("frames")+"\n"+guide("conflict")))
}
function limits(){
 const b=box(word("limits"),howTo("limits"))
 if(!prefs.stats)tip(b,phrase("Watch time tracking is off. Open the extension popup, choose Time and turn on Track watch time for these reminders to work.",tr("Time")+" → "+tr("stats")+" · "+tr("on")))
 if(!prefs.limits?.daily&&!prefs.limits?.weekly)tip(b,phrase("No limits set. For an hour a day, enter 60 under Daily. A reminder at 90% will appear after 54 minutes.",guide("noLimits")+" · "+example(word("daily")+" · "+minutesText(60)+" → 90% · "+minutesText(54))))
 const values={}
 for(const key of ["daily","weekly","near","hit","screen"]){
  const num=["daily","weekly"].includes(key)
  const e=input(num?"number":"checkbox",prefs.limits?.[key]||0)
  if(num){e.min=0;e.max=key==="daily"?1440:10080}
  values[key]=e
  const title=phrase(({daily:"Daily goal in minutes",weekly:"Weekly goal in minutes",near:"Notify me when I reach 90%",hit:"Notify me when I reach my goal",screen:"Show a reminder over the video at 100%"})[key],word(key)+(num?" · "+guide("minutes")+" (0 = "+word("off")+")":""))
  b.append(num?field(title,e):label(title,e))
 }
 b.append(p(phrase("Weeks begin on Monday. You can dismiss the reminder and keep watching.",dayName(1)+" → "+dayName(0)+" · "+word("continue"))),line(btn(phrase("Save limits",tr("save")),()=>{
  for(const k of ["daily","weekly"])if(!values[k].reportValidity())return
  return storePro({limits:Object.fromEntries(Object.entries(values).map(([k,e])=>[k,e.type==="number"?+e.value:e.checked]))})
 },"primary"),btn(word("export"),()=>go("export"))))
}

function encodeCSV(days){
 const cell=v=>'"'+String(v).replace(/^(\s*[=+@\-]|\s*[\t\r\n])/,"'$1").replaceAll('"','""')+'"'
 return [["Date","Channel","Seconds"],...days.flatMap(d=>d.channels.map(c=>[d.date,c.name,Math.round(c.seconds)]))].map(row=>row.map(cell).join(",")).join("\r\n")
}
function downloadLocal(data,name,type){
 const a=node("a");a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function exportsPage(){
 const d=new Date(),end=input("date",dayKey(d));d.setDate(d.getDate()-29)
 const start=input("date",dayKey(d)),b=box(phrase("Choose a date range",word("export")),howTo("export"))
 async function run(ext){
  if(!start.value||!end.value||start.value>end.value)return notice(phrase("Choose both dates. The end must be on or after the start.",word("invalid")+" · "+word("from")+" → "+word("to")))
  if(!prefs.pro||!(await ask("access")).pro)return
  const keys=(await chrome.storage.local.getKeys()).filter(k=>/^day:\d{4}-\d\d-\d\d$/.test(k)&&k.slice(4)>=start.value&&k.slice(4)<=end.value).sort()
  const data=await chrome.storage.local.get(keys)
  const days=keys.map(k=>({date:k.slice(4),total:data[k].total,hours:data[k].hours,channels:data[k].channels}))
  if(!prefs.pro||!(await ask("access")).pro)return
  if(!days.length)return notice(phrase("No watch time in those dates. Try a different range or turn on tracking in the Time tab.",helpText("empty")+" · "+tr("Time")+" → "+tr("stats")))
  downloadLocal(ext==="csv"?encodeCSV(days):JSON.stringify(days,null,2),"YouTube-"+start.value+"-"+end.value+"."+ext,ext==="csv"?"text/csv":"application/json")
 }
 b.append(line(field(word("from"),start),field(word("to"),end)),line(btn(phrase("Download spreadsheet (CSV)",tr("download")+" CSV"),()=>run("csv"),"primary"),btn(phrase("Download details (JSON)",tr("download")+" JSON"),()=>run("json"))))
 if(!prefs.stats)tip(b,phrase("Tracking is off. Previously saved watch time is still available. To track new viewing time, open Time in the popup.",tr("Time")+" → "+tr("stats")))
 detail(b,guide("help"),phrase("CSV lists seconds watched by day and channel. JSON also includes hourly and daily totals. Both files stay on your device.","CSV · "+word("daily")+" / "+word("channels")+"\nJSON · CSV + "+word("hours")))
}
function support(){
 supportPanel()
 const b=box(phrase("Optional feedback form","Google Forms"),phrase("Report a bug, suggest a feature or share feedback. For a reply, email support above.",launch("contact")))
 b.append(p(guide("privacy")))
 const open=btn(phrase("Open feedback form ↗","Google Forms ↗"),()=>chrome.tabs.create({url:config.form}),"primary")
 if(!config.form){open.disabled=true;tip(b,phrase("The form isn’t connected yet. Nothing has been sent.",guide("setup")))}
 b.append(open)
 const diag=detail(page,phrase("What details can I include?",guide("help")),guide("diagnostics"))
 diag.append(btn(guide("preview"),()=>{
  const t=node("textarea");t.readOnly=true;t.value="YouTube Customizer "+chrome.runtime.getManifest().version+"\n"+(navigator.userAgent.match(/(?:Chrome|Edg)\/[\d.]+/)?.[0]||"")+"\nLanguage "+locale()
  diag.querySelector("button").remove();diag.append(t);t.select()
 }))
}
function data(){
 backupUI()
 migrationUI()
 const b=box(phrase("Delete saved data",tr("delete")+" · "+word("data")),guide("deleteHelp"))
 for(const [title,re] of [[word("Time")+" · "+word("limits"),/^(day:|notices$|limits$|stats$)/],[tr("Folders"),/^(folders|filter)$/],[word("profiles"),/^book$/],[tr("bookmarks"),/^mark:/],[tr("remind")+" · "+tr("snooze"),/^(rem:|hidden$)/],[guide("all"),/.*/]]){
  b.append(line(bold(title),btn(tr("delete"),async()=>{
   if(!confirm(tr("delete")+" · "+title+"?\n"+guide("deleteHelp")))return
   const keys=(await chrome.storage.local.getKeys()).filter(k=>re.test(k))
   await chrome.storage.local.remove(keys);await put({accessRevision:crypto.randomUUID()});location.reload()
  })))
 }
}

subscribe(keys=>{if(keys.includes("language")||keys.includes("light")||keys.includes("limits")||keys.includes("palette")||keys.includes("bindings")||keys.includes("stats"))render()})
