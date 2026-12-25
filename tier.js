function showComingSoon(name){
 const d=$("proSoonDialog")
 d.querySelector("h2").textContent=launch("proSoon")
 d.querySelector("p").textContent=name?benefit(name)+"\n\n"+launch("freeNotice"):launch("freeNotice")
 const close=d.querySelector("button");close.textContent=tr("cancel");close.onclick=()=>d.close()
 if(!d.open)d.showModal()
}
function paintTier(){
 const visit=k=>open(chrome.runtime.getURL("studio.html#"+k))
 const aboutButton=document.getElementById("aboutLink")||button(word("about"),()=>visit("about"));aboutButton.id="aboutLink";aboutButton.textContent=word("about");document.querySelector("h1 small").replaceChildren(aboutButton)
 const plus=button(launch("proSoon"),()=>showComingSoon());plus.className="gold";plus.title=launch("proSoon")
 const settings=button("⚙ "+word("studio"),()=>visit("plans"))
 const tipButton=button("",openTip);tipButton.id="tipButton";tipButton.title=launch("tipNote");tipButton.setAttribute("aria-label",launch("tip")+" · "+launch("tipNote"))
 const icon=el("img");icon.src="kofi.png";icon.alt="";icon.width=17;icon.height=17
 tipButton.append(icon,el("span",launch("tip")))
 $("tier").replaceChildren(plus,settings,tipButton)
 for(const name of ["Time","Folders"]){
  const pane=$(name),gate=pane.querySelector(".gate"),inside=pane.querySelector(".inside")
  gate.hidden=false;inside.hidden=true;inside.inert=true;gate.replaceChildren()
  gate.append(el("strong","◆ PRO","tag"),el("h2",launch("proSoon")),el("p",benefit(name)),button(launch("supportTitle"),openTip),el("p",launch("tipNote")))
 }
 for(const k of ["stats","folder"])fields[k].disabled=true
 const row=fields.folder.closest("label");row.hidden=true
 let b=$("folderGate")
 if(!b){b=button("",()=>document.querySelectorAll("nav button")[2].click());b.id="folderGate";row.after(b)}
 b.textContent=tr("folder")+" · "+launch("proSoon");b.hidden=false
 for(const k of ["chart","channels","groups"])$(k).replaceChildren()
 $("all").onclick=null
}
