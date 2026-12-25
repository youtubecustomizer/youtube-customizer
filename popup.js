const dislikeInfo={"en":"Show estimated dislikes. When on, each watch page sends its video ID to Return YouTube Dislike, which also sees your IP address.","zh-CN":"显示估算的点踩数。开启后，Return YouTube Dislike 会收到视频 ID 和你的 IP 地址。","zh-TW":"顯示估算的倒讚數。開啟後，Return YouTube Dislike 會收到影片 ID 和你的 IP 位址。","ja":"低評価数の推定値を表示します。有効時は動画 ID と IP アドレスが Return YouTube Dislike に送信されます。","ko":"예상 싫어요 수를 표시합니다. 켜면 동영상 ID와 IP 주소가 Return YouTube Dislike에 전송됩니다.","es-419":"Muestra un estimado de No me gusta. Al activarlo, Return YouTube Dislike recibe el ID del video y tu dirección IP.","pt-BR":"Mostra uma estimativa de marcações Não gostei. Ao ativar, o Return YouTube Dislike recebe o ID do vídeo e seu IP.","ru":"Примерное число дизлайков. При включении Return YouTube Dislike получает ID видео и ваш IP-адрес.","de":"Zeigt geschätzte Dislikes. Bei Aktivierung erhält Return YouTube Dislike die Video-ID und deine IP-Adresse.","fr":"Affiche une estimation des mentions Je n’aime pas. Si activé, Return YouTube Dislike reçoit l’identifiant de la vidéo et votre adresse IP.","it":"Mostra una stima dei Non mi piace. Se attivo, Return YouTube Dislike riceve l’ID del video e il tuo indirizzo IP.","pl":"Pokazuje szacowaną liczbę negatywnych ocen. Po włączeniu Return YouTube Dislike otrzymuje ID filmu i Twój adres IP.","tr":"Tahmini beğenmeme sayısını gösterir. Açıldığında Return YouTube Dislike video kimliğini ve IP adresinizi alır.","uk":"Показує приблизну кількість дизлайків. Якщо ввімкнено, Return YouTube Dislike отримує ID відео та вашу IP-адресу.","th":"แสดงยอดไม่ชอบโดยประมาณ เมื่อเปิดใช้ Return YouTube Dislike จะได้รับรหัสวิดีโอและที่อยู่ IP ของคุณ","id":"Tampilkan perkiraan jumlah tidak suka. Jika aktif, Return YouTube Dislike menerima ID video dan alamat IP Anda.","vi":"Hiện số lượt không thích ước tính. Khi bật, Return YouTube Dislike nhận ID video và địa chỉ IP của bạn.","cs":"Zobrazí odhad počtu negativních hodnocení. Po zapnutí obdrží Return YouTube Dislike ID videa a vaši IP adresu.","ar":"يعرض تقديرًا لعدد مرات عدم الإعجاب. عند التفعيل تتلقى خدمة Return YouTube Dislike معرّف الفيديو وعنوان IP الخاص بك.","hu":"A nemtetszések becsült száma. Bekapcsolva a Return YouTube Dislike megkapja a videó azonosítóját és az IP-címedet.","ro":"Arată numărul estimat de aprecieri negative. La activare, Return YouTube Dislike primește ID-ul videoclipului și adresa ta IP.","el":"Εμφανίζει εκτίμηση αρνητικών ψήφων. Όταν είναι ενεργό, το Return YouTube Dislike λαμβάνει το ID βίντεο και τη διεύθυνση IP σας.","hi":"नापसंद की अनुमानित संख्या दिखाएँ। चालू होने पर Return YouTube Dislike को वीडियो आईडी और आपका आईपी पता मिलता है।","es-ES":"Muestra un estimado de No me gusta. Al activarlo, Return YouTube Dislike recibe el ID del vídeo y tu dirección IP.","pt-PT":"Mostra uma estimativa de marcações Não gostei. Ao ativar, o Return YouTube Dislike recebe o ID do vídeo e o teu IP."};
const hints={dislike:dislikeInfo.en,
 "bookmarks": "Play a video and choose Save moment. Select a saved moment to jump back to that point.",
 "pauseTimer": "Want to fall asleep to a video? Turn this on, then open Pause timer above and choose how long to play.",
 "cinema": "Dim the rest of the page while you watch. Move your pointer over a dimmed area to see it again.",
 "frames": "Use Previous frame or Next frame above to pause and inspect a video one frame at a time.",
 "oled": "Make YouTube’s background black for a softer glow in a dark room. This doesn’t change the popup.",
 "on": "Turn off YouTube changes and watch time tracking. Your settings stay saved.",
 "stats": "Count playback from now on, even in background tabs. Your watch time stays on this device.",
 "playables": "Remove game suggestions and the Playables link. Videos about games still appear.",
 "shorts": "Keep Shorts out of search results, recommendations and the sidebar.",
 "watched": "Hide videos you’ve mostly finished. YouTube’s red progress bar tells us how much you’ve watched.",
 "threshold": "At 90%, a 10-minute video disappears after 9 minutes. Drag the slider or enter a percentage.",
 "live": "Leave live broadcasts out of your feed to focus on videos you can watch anytime.",
 "upcoming": "Hide premieres and scheduled streams until they start.",
 "preview": "Move your pointer over a thumbnail without starting a video preview.",
 "refresh": "Add a reload arrow near the top of Home. Click it to refresh your recommendations.",
 "minEnabled": "Only show videos with at least the number of views you choose. Videos without a visible count stay.",
 "minimum": "Enter 10000 for 10,000 views. YouTube sometimes rounds the count.",
 "blackEnabled": "Hide videos when a word or phrase you choose appears in the title.",
 "black": "Separate words or phrases with commas. For example, unboxing, movie trailer.",
 "spoilerEnabled": "Blur videos with matching titles until you click to reveal them.",
 "spoilers": "Enter topics separated by commas. Try season finale, ending explained.",
 "copy": "Copy a short link to the video without playlist or tracking details.",
 "thumb": "Open the largest available cover image in a new tab.",
 "saveThumb": "Save the video’s cover image as a JPEG on your device.",
 "remind": "Choose when to receive a browser reminder. Click the notification to watch.",
 "snooze": "Choose how long to hide a video. To bring it back sooner, remove it from the hidden list under Player.",
 "similar": "Find related videos by searching for the title without words in brackets.",
 "search": "Search this creator’s videos for a topic. This appears when YouTube shows a channel link.",
 "folder": "Choose or create a folder for this channel. Open Folders to see videos from that group."
};
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
function button(text,fn){const b=el("button",text);b.onclick=fn;return b}
let feedback;
function say(t){if(locale()!=="en")t=({"Timer started":tr("start")+" ✓","Timer cancelled":tr("cancel")+" ✓","Moment saved":tr("bookmarks")+" ✓","Enable master power and Add channel to folder first.":tr("on")+" + "+tr("folder"),"Enter a duration first.":tr("pauseTimer")+" > 0"})[t]||t;$("feedback").textContent=t;clearTimeout(feedback);feedback=setTimeout(()=>$("feedback").textContent="",3500)}
const open=url=>chrome.tabs.create({url});
const active=async()=> (await chrome.tabs.query({active:true,currentWindow:true}))[0];
async function control(type,extra={}){
 const result=await active().then(t=>chrome.tabs.sendMessage(t.id,{type,...extra})).catch(()=>null);
 if(!result||result.error){if(type!=="state")say(result?.error||guide("openVideo"));return {}}
 return result;
}
const fields={};
function setting(parent,k,label,type="checkbox"){
 const inverted=Object.hasOwn(stock,k);const row=el("label",null,"row"),desc=el("span",inverted?"Hide "+label:label);desc.append(el("small",hints[k]||("Hide “"+label+"” in the ⋮ menu. Turn this off to bring it back.")));row.append(desc);const input=el(type==="text"?"textarea":"input");
 input.id="opt-"+k;
 if(type==="text"){row.classList.add("stack");input.rows=2;input.placeholder="Comma-separated words or phrases"}
 else input.type=type;
 if(type==="number"){input.min=k==="threshold"?1:0;input.max=k==="threshold"?100:1e12}
 if(type==="checkbox")input.setAttribute("role","switch");
 function write(){
  const value=type==="checkbox"?(inverted?!input.checked:input.checked):type==="number"?Math.max(+input.min,Math.min(+input.max,Math.round(+input.value))):input.value;
  if(type==="number")input.value=value;
  save({[k]:value});
 }
 input.onchange=k!=="dislike"?write:async()=>{
  const grant={origins:["https://returnyoutubedislikeapi.com/*"]}
  input.disabled=true
  try{
   if(input.checked){
    if(!await chrome.permissions.request(grant)){input.checked=false;return}
    await save({dislike:true})
   }else{
    await save({dislike:false})
    await chrome.permissions.remove(grant)
   }
  }catch{input.checked=!!prefs.dislike}
  finally{input.disabled=false}
 };if(type==="text")input.oninput=write;
 fields[k]=input;row.append(input);$(parent).append(row);
}
document.querySelector("footer").id="power";
for(const [group,items] of Object.entries({playerPrefs:{dislike:"Return YouTube Dislike",pauseTimer:"Pause timer",cinema:"Cinema mode",frames:"Frame-by-frame controls",oled:"OLED mode"},custom:{...actions},stock,statsPrefs:{stats:"Track watch time"},power:{on:"Master power"}}))for(const [k,v] of Object.entries(items))setting(group,k,v);
for(const args of [["shorts","Hide Shorts"],["playables","Hide YouTube Playables"],["watched","Hide watched videos"],["threshold","Hide after watching (%)","number"],["live","Hide live streams"],["upcoming","Hide upcoming premieres"],["preview","Disable video previews"],["refresh","Homepage refresh button"],["minEnabled","Filter by view count"],["minimum","Minimum number of views","number"],["blackEnabled","Hide videos by title"],["black","Words to hide","text"],["spoilerEnabled","Spoiler protection"],["spoilers","Words to blur","text"]])setting("filters",...args);

const panels={};
function slidingPanel(node,controller,id){
 const panel=el("div",null,"slidePanel"),clip=el("div",null,"slideClip"),inner=el("div",null,"slideInner");
 node.before(panel);node.hidden=false;panel.id="panel-"+id;
 panel.append(clip);clip.append(inner);inner.append(node);
 panel.inert=true;controller.setAttribute("aria-controls",panel.id);
 const show=visible=>{
  panel.classList.toggle("expanded",visible);
  panel.inert=!visible;
  controller.setAttribute("aria-expanded",String(visible));
 };
 show(false);
 return show;
}
const amount=fields.threshold,amountRow=amount.closest("label");
const scale=el("input");scale.type="range";scale.min=1;scale.max=100;scale.step=1;scale.id="watched-slider";
const controls=el("div",null,"percentage");
amountRow.classList.add("stack");amountRow.htmlFor=amount.id;
amountRow.firstElementChild.id="threshold-text";
scale.setAttribute("aria-labelledby","threshold-text");
const percentField=el("div",null,"percentField");
amount.step=1;amount.inputMode="numeric";amount.autocomplete="off";
amountRow.after(controls);controls.append(scale,percentField);percentField.append(amount,el("span","%"));
const thresholdBox=el("div",null,"thresholdBox");amountRow.before(thresholdBox);thresholdBox.append(amountRow,controls);
function paintPercent(value){
 scale.value=String(value);
 scale.style.setProperty("--fill",((scale.valueAsNumber-1)/99*100)+"%");
 scale.setAttribute("aria-valuetext",scale.value+"%");
}
scale.oninput=()=>{amount.value=scale.value;paintPercent(scale.value);save({threshold:scale.valueAsNumber})};
amount.oninput=()=>{
 if(!amount.value)return;
 const v=Math.min(100,Math.max(1,Math.round(amount.valueAsNumber)));
 paintPercent(v);
 if(amount.valueAsNumber===v)save({threshold:v});
};
amount.onchange=()=>{
 const v=amount.value?Math.min(100,Math.max(1,Math.round(amount.valueAsNumber))):prefs.threshold;
 amount.value=v;paintPercent(v);save({threshold:v});
};
amount.onkeydown=e=>{if(e.key==="Enter")amount.blur()};
for(const [key,parent] of Object.entries({threshold:"watched",minimum:"minEnabled",black:"blackEnabled",spoilers:"spoilerEnabled"})){
 const controller=fields[parent];
 const content=key==="threshold"?thresholdBox:fields[key].closest("label");
 panels[parent]=slidingPanel(content,controller,key);
 controller.addEventListener("change",()=>panels[parent](controller.checked));
}
const timerOpen=slidingPanel($("timer"),$("timerButton"),"timer");
const frameOpen=slidingPanel($("steps"),fields.frames,"steps");
const timerButtonOpen=slidingPanel($("timerButton"),fields.pauseTimer,"timerButton");


for(const a of document.querySelectorAll("article")){
 const b=button(a.id,()=>{
  document.querySelectorAll("article").forEach(x=>x.hidden=x!==a);
  document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("active",x===b));
  document.querySelector("main").scrollTop=0;if(["Time","Folders"].includes(a.id))showComingSoon(a.id);
 });if(a.id==="Player")b.className="active";document.querySelector("nav").append(b);
}
$("theme").onclick=()=>save({light:!prefs.light});
let end=0;
function countdown(){$("timerButton").textContent="◷ "+tr("pauseTimer")+(end>Date.now()?" · "+clock(Math.ceil((end-Date.now())/1000)):"")}
setInterval(countdown,1000);
$("timerButton").onclick=()=>timerOpen($("timerButton").getAttribute("aria-expanded")!=="true");
async function timer(seconds){
 const r=await control("timer",{seconds});if(r.pauseAt===undefined)return;
 end=r.pauseAt;countdown();timerOpen(false);say(seconds?"Timer started":"Timer cancelled");
}
$("timer").onsubmit=e=>{e.preventDefault();const [h,m,s]=[...document.querySelectorAll("#timer input")].map(x=>+x.value);if(h+m+s)timer(h*3600+m*60+s);else say("Enter a duration first.")};
$("cancel").onclick=()=>timer(0);
$("mark").onclick=async()=>{if((await control("mark")).ok)say("Moment saved")};
for(const [id,dir] of [["prev",-1],["next",1]])$(id).onclick=async()=>{const r=await control("step",{dir});if(r.time!=null)$("playing").textContent=r.time.toFixed(3)+" s"};
control("state").then(r=>{$("playing").textContent=r.title||"";end=r.pauseAt||0;countdown()});
function entry(parent,title,subtitle,url,remove,image){
 const row=el("div",null,"entry");
 const a=el(url?"a":"span",title);a.title=title;
 if(url){a.href=url;a.target="_blank";a.rel="noopener"}
 if(image){const img=el("img");img.src=image;img.alt="";row.append(img)}
 if(subtitle)a.append(el("small",subtitle));row.append(a);
 if(remove){const b=button("×",remove);b.title=(subtitle?.startsWith(tr("snooze"))?phrase("Show this video again",tr("snooze")+" · "+tr("cancel")):tr("delete"))+" · "+title;b.ariaLabel=b.title;row.append(b)}
 parent.append(row);
}
async function records(){
 const data=await readPrefix(/^(mark|rem):/);
 const marks=$("marks"),tasks=$("tasks");marks.replaceChildren();tasks.replaceChildren();
 for(const k of Object.keys(data).sort().reverse()){
  const v=data[k];
  if(k.startsWith("mark:"))entry(marks,v.title,clock(v.time)+" / "+clock(v.duration),watchURL(v.id,v.time),()=>chrome.storage.local.remove(k),v.image||"https://i.ytimg.com/vi/"+v.id+"/mqdefault.jpg");
  if(k.startsWith("rem:"))entry(tasks,v.title,tr("remind")+" · "+new Date(v.when).toLocaleString(locale()),watchURL(v.id),()=>chrome.storage.local.remove(k));
 }
 for(const [id,v] of Object.entries(prefs.hidden))if(v.when>Date.now())entry(tasks,v.title,tr("snooze")+" → "+new Date(v.when).toLocaleString(locale()),null,()=>{const hidden={...prefs.hidden};delete hidden[id];save({hidden})});
 if(!marks.childElementCount)marks.append(el("p",phrase(hints.bookmarks,helpText("bookmarks")+" · "+tr("Player")+" → ＋")));
 if(!tasks.childElementCount)tasks.append(el("p",phrase("No reminders or hidden videos yet. Turn on Remind me later or Temporarily hide in Menu, then use ⋮ on a video.",helpText("empty")+" · "+tr("Menu")+" → ⋮ → "+tr("remind")+" / "+tr("snooze"))));
}
function folders(){if(!prefs.pro)return;
 const list=$("groups");list.replaceChildren();if(!prefs.folders.length)list.append(el("p",phrase("No folders yet. On a video, choose ⋮ → Add channel to folder → New folder. Try a name like Cooking.",helpText("empty")+" · ⋮ → "+tr("folder")+" → "+tr("newfolder")),"empty"))
 const go=async filter=>{if(filter&&(!prefs.on||!prefs.folder))return say("Enable master power and Add channel to folder first.");await save({filter});open("https://www.youtube.com/feed/subscriptions")};
 $("all").onclick=()=>go("");
 for(const f of prefs.folders){
  const panel=el("section"),row=el("div",null,"line");
  const b=button(f.name+" ("+f.channels.length+")",()=>go(f.name));b.className="cut"+(prefs.filter===f.name?" active":"");
  row.append(b,button(tr("delete"),()=>{if(confirm(tr("delete")+" "+f.name+"?"))save({folders:prefs.folders.filter(x=>x.name!==f.name),filter:prefs.filter===f.name?"":prefs.filter})}));panel.append(row);
  if(!f.channels.length)panel.append(el("p",phrase("Add a channel from a video’s ⋮ menu.",tr("Menu")+" ⋮ → "+tr("folder"))));for(const ch of f.channels)entry(panel,ch.name,null,"https://www.youtube.com"+ch.path,()=>save({folders:prefs.folders.map(x=>x===f?{...x,channels:x.channels.filter(c=>c!==ch)}:x)}));
  list.append(panel);
 }
}
const duration=s=>s<60?unit(Math.floor(s),"second"):(s>=3600?unit(Math.floor(s/3600),"hour")+" ":"")+unit(Math.floor(s/60)%60,"minute");
async function stats(){if(!prefs.pro)return;
 const n=+$("range").value,days=Array.from({length:n},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i-n+1);return dayKey(d)});
 const data=await chrome.storage.local.get(days.map(d=>"day:"+d));if(!prefs.pro)return;
 const arr=days.map(d=>data["day:"+d]||{total:0,hours:Array(24).fill(0),channels:[]});
 const total=arr.reduce((a,x)=>a+x.total,0),chart=$("chart"),channels=$("channels");
 chart.replaceChildren(el("strong",duration(total)),el("small",n===1?tr("today"):phrase("Daily average · ",word("daily")+" · ")+duration(total/n)));
 const bars=el("div",null,"bars"),values=n===1?arr[0].hours:arr.map(a=>a.total);
 values.forEach((v,i)=>{const b=el("i");b.style.height=(100*v/Math.max(1,...values))+"%";b.title=(n===1?i+":00":days[i])+" · "+duration(v);bars.append(b)});
 chart.ariaLabel=word("Time")+" · "+duration(total);const axis=el("div",null,"line");axis.append(el("small",n===1?"00:00":days[0]),el("small",n===1?"12:00":""),el("small",n===1?"23:00":tr("today")));chart.append(bars,axis);
 const map=new Map();for(const d of arr)for(const c of d.channels)map.set(c.name,(map.get(c.name)||0)+c.seconds);
 channels.replaceChildren(el("h2",tr("top")));for(const [name,s] of [...map].sort((a,b)=>b[1]-a[1]).slice(0,10))entry(channels,name,duration(s));
 if(!map.size)channels.append(el("p",phrase(prefs.stats?"No playback recorded for these dates. Play a video for a few seconds or choose another date range.":"Turn on Track watch time below. Your chart will start with the next video you play.",helpText("empty")+" · "+tr("stats")+" → "+tr("Player"))));
}
$("range").onchange=stats;
$("clear").onclick=async()=>{if(confirm(phrase("Delete all watch time saved by this extension? Your YouTube history won’t change.",tr("clear")+" · "+word("data")+"?"))){await chrome.storage.local.remove((await chrome.storage.local.getKeys()).filter(k=>k.startsWith("day:")));stats()}};
subscribe(keys=>{
 for(const [k,f] of Object.entries(fields))if(f.type==="checkbox")f.checked=Object.hasOwn(stock,k)?!prefs[k]:prefs[k];else if(document.activeElement!==f)f.value=prefs[k];
 document.documentElement.classList.toggle("light",prefs.light);$("theme").textContent=prefs.light?"☾":"☼";
 for(const [k,show] of Object.entries(panels))show(prefs[k]);
 if(document.activeElement!==amount&&document.activeElement!==scale)paintPercent(prefs.threshold);
 $("mark").disabled=!prefs.on;
 frameOpen(prefs.frames&&prefs.on);timerButtonOpen(prefs.pauseTimer&&prefs.on);
 if(!prefs.on||!prefs.pauseTimer)timerOpen(false);
 $("offNote").hidden=prefs.on;$("playing").hidden=!prefs.on;$("theme").title=guide("mode");$("theme").ariaLabel=guide("mode");
 if(!prefs.on||!prefs.pauseTimer)end=0;
 localUI();if(keys.includes("language")||keys.includes("folder")||keys.includes("stats"))paintTier(); if(keys.includes("folders")||keys.includes("filter"))folders();
 if(keys.includes("hidden"))records();
});
chrome.storage.onChanged.addListener(c=>{if(Object.keys(c).some(k=>/^(mark|rem):/.test(k)))records();if(!$("Time").hidden&&Object.keys(c).some(k=>k.startsWith("day:")))stats()});


function localUI(){
 const code=locale(),t=tr;
 document.documentElement.lang=code;document.documentElement.dir=code==="ar"?"rtl":"ltr";
 $("language").value=prefs.language||"";
 const set=(s,v)=>document.querySelector(s).textContent=v;
 const map={minEnabled:"minimum",blackEnabled:"black",spoilerEnabled:"spoilers"};
 const prefix=["shorts","live","upcoming","watched"];
 for(const [k,input] of Object.entries(fields)){
  const desc=k==="threshold"?$("threshold-text"):input.closest("label").querySelector("span");
  if(k==="dislike"){
   const note=desc.querySelector("small")
   note.textContent=dislikeInfo[code]||dislikeInfo.en
   const credit=el("a","returnyoutubedislike.com ↗")
   credit.href="https://returnyoutubedislike.com/";credit.target="_blank";credit.rel="noopener noreferrer";credit.style.cssText="display:block;color:var(--accent)"
   note.append(credit);continue
  }
  if(code==="en")continue;
  if(k==="playables"){desc.firstChild.nodeValue=t("hide")+" YouTube Playables";desc.querySelector("small").textContent=t("hide")+" · YouTube Playables · "+t("Feed")+" / "+t("Menu");continue}
  const label=t(map[k]||k);
  const hide=Object.hasOwn(stock,k)||prefix.includes(k);
  desc.firstChild.nodeValue=(hide?t("hide")+" · ":"")+label+(k==="threshold"?" (%)":"");
  desc.querySelector("small").textContent=helpText(k)||(k==="threshold"?example("90% · 9 / 10 min"):k==="minimum"?example("10000"):input.type==="textarea"?helpText("comma"):"YouTube ⋮ → "+t("hide")+" · "+label);
  if(input.type==="textarea")input.placeholder=helpText("comma");
 }
 document.querySelectorAll("nav button").forEach((b,i)=>b.textContent=t(["Player","Feed","Folders","Time","Menu"][i]));
 $("range").ariaLabel=word("Time")
 $("language").ariaLabel=$("language").title=names[code]
 $("menuGuide").textContent=phrase("Turn on the actions you want. To use one, open the three dots (⋮) beside a YouTube video.",t("Menu")+" → ⋮ → "+t("added"))
 $("stockGuide").textContent=phrase("Turn on a switch to hide that YouTube button. Turn it off to show the button again.",t("hide")+" · YouTube ⋮")
 $("feedGuide").textContent=phrase("Choose what to leave out of your feed. Turn a filter off to show those videos again.",t("Feed")+" · "+t("hide"))
 $("mark").title=phrase(hints.bookmarks,helpText("bookmarks"))
 if(code==="en")return;
 set("#bookmarks strong",t("bookmarks"));set("#mark","＋ "+t("save"));
 $("mark").title=t("bookmarks");set("#prev",actionName("prev"));set("#next",actionName("next"));set("#offNote",t("off"));
 set("#timer p",helpText("pauseTimer"));
 document.querySelectorAll("#timer label").forEach((l,i)=>l.firstChild.nodeValue=unit(1,["hour","minute","second"][i]).replace(/[0-9١]/g,"").trim()||["h","min","s"][i]);
 set("#timer button",t("start"));set("#cancel",t("cancel"));set("#Player summary",t("remind")+" · "+t("snooze"));
 set("#Folders h2",t("Folders"));set("#Folders p",t("Menu")+" → "+t("folder")+" · "+helpText("folder"));set("#all",t("all"));
 set("#Time h2",t("stats"));set("#Time p",helpText("stats"));set("#clear",t("clear"));
 set("#Menu h2",t("added"));set("#Menu summary","YouTube · "+t("Menu"));
 for(const o of $("range").options)o.textContent=o.value==="1"?t("today"):unit(Number(o.value),"day");
 $("theme").title=guide("mode");$("theme").ariaLabel=guide("mode");
 countdown();
}
$("language").append(new Option("Auto · "+names[resolveLang(navigator.language)],""));
for(const [code,name] of Object.entries(names))$("language").append(new Option(name,code));
$("language").onchange=async()=>{const value=$("language").value;await save({language:value});location.reload()};

