(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)],M=window.MEN,K=window.MOODKEY,dlg=$("#man"),wall=$("#wall"),B=document.body;
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,mask=id=>`img/masks/${id}.svg`,first=m=>m.name.split(" ")[0];
const reg=M.filter(m=>!m.secret),sec=M.find(m=>m.secret);
let got=new Set,open=false;
try{const s=JSON.parse(localStorage.getItem("dhyb")||"{}");got=new Set((s.got||[]).filter(i=>reg.some(m=>m.id===i)));open=!!s.open}catch(e){}
const save=()=>{try{localStorage.setItem("dhyb",JSON.stringify({got:[...got],open}))}catch(e){}};
const quote=m=>`<p class="quote"><span class="s">\u201c${m.says}\u201d</span><span class="h">\u201c${m.honest}\u201d</span></p>`.replace(/\u201c(He doesn’t talk[^<]*|The fog doesn’t work[^<]*)\u201d/g,"$1");
// masks swing when they come into view, and when the vent opens
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("swing")}),{threshold:.5});
function watch(b){io.observe(b);b.addEventListener("animationend",()=>b.classList.remove("swing"))}
// the row of masks on the street
const row=$(".row");
function parade(){row.innerHTML=M.map(m=>m.secret&&!open?`<a href="#at-${m.id}" aria-label="An empty hook"><img class="no" src="${mask(m.id)}" alt="" width="300" height="330"></a>`:`<a href="#at-${m.id}" aria-label="${m.name}, ${m.as}"><img src="${mask(m.id)}" alt="" width="300" height="330"></a>`).join("")}
// the wall of hooks
M.forEach(m=>{const s=document.createElement("section");s.className="hook";s.id="at-"+m.id;s.style.setProperty("--c",m.c);wall.append(s);m.secret&&!open?empty(s):hang(m,s)});parade();
function hang(m,s){s.classList.remove("empty");
 s.innerHTML=`<div class="rail"></div><div class="in"><div class="peg"><button class="maskbtn" aria-label="Open ${m.name}'s file"><img src="${mask(m.id)}" alt="${m.mask}" width="300" height="330" loading="lazy"></button></div><div class="tick"><h2>${m.name}</h2><p class="as">${m.as}</p>${quote(m)}<p class="hk">${m.hook}</p><button class="btn">Take his ticket</button></div></div>`;
 $(".maskbtn",s).onclick=$(".btn",s).onclick=()=>show(m);watch($(".maskbtn",s))}
function empty(s){s.classList.add("empty");const n=got.size,left=reg.length-n;
 s.innerHTML=`<div class="rail"></div><div class="in"><div class="peg"><span class="tag">ME</span></div><div class="tick"><h2>An empty hook</h2><p>Somebody’s been here. There’s a clue about him in every man’s file${n?`, and you’ve found ${n}. ${left===1?"There’s one left.":`There are ${left} left.`}`:". There’s one in every file."}</p><div class="board">${reg.map(m=>`<i class="${got.has(m.id)?"got":""}"><img src="${mask(m.id)}" alt="" loading="lazy"></i>`).join("")}</div><form class="lie"><label for="lie">Or tell him something that isn’t true</label><input id="lie" autocomplete="off" maxlength="120" placeholder="I’ve never been here before"><button class="btn">Lie to him</button></form><p class="reply" role="status"></p></div></div>`;
 $("form",s).onsubmit=e=>{e.preventDefault();$(".reply",s).textContent="\u201cOh, that was lovely. Do another.\u201d";$(".lie .btn",s).disabled=true;setTimeout(unlock,calm?1200:2300)}}
function unlock(){if(open)return;open=true;save();const s=$("#at-"+sec.id);hang(sec,s);parade();const b=$(".maskbtn",s);b.classList.add("swing")}
// the vent
function vent(on){B.classList.toggle("honest",on);$$(".ventbtn").forEach(b=>{b.setAttribute("aria-pressed",on);$("span",b).textContent=on?"Shut the vent":"Open the vent"});
 $$(".flip").forEach(e=>{e.dataset.lie??=e.textContent;e.textContent=on?e.dataset.honest:e.dataset.lie});
 if(on)$$(".maskbtn").forEach(b=>{b.classList.remove("swing");void b.offsetWidth;b.classList.add("swing")});level()}
$$(".ventbtn").forEach(b=>b.onclick=()=>vent(!B.classList.contains("honest")));
// his file
function show(m){const link=(window.BOT_LINKS||{})[m.id],pic=(window.PICS||[]).includes(m.id),used=new Set(m.ch.map(c=>c.split("|")[1]).join(""));
 if(!m.secret&&!got.has(m.id)){got.add(m.id);save();if(!open){if(got.size===reg.length)unlock();else empty($("#at-"+sec.id))}}
 dlg.style.setProperty("--c",m.c);
 dlg.innerHTML=`<div class="x"><b>${m.name}</b><button>Close</button></div><div class="page"><div class="pic">${pic?`<img class="p" src="img/men/${m.id}.webp" alt="${m.name} in his mask" width="800" height="1200">${(window.PICS_OFF||[]).includes(m.id)?`<img class="p off" src="img/men/${m.id}-off.webp" alt="${m.name} with his mask off" width="800" height="1200">`:""}`:`<img class="m" src="${mask(m.id)}" alt="${m.mask}" width="300" height="330">`}</div><div><h2 id="mname">${m.name}</h2><p class="as">${m.as}</p>${quote(m)}<p>${m.hook}</p><p style="margin-top:.7em">${m.tale}</p><p style="margin-top:.7em"><b>His mask:</b> ${m.mask}</p>${link?`<p style="margin-top:1.3em"><a class="btn" href="${link}">Play ${first(m)}</a></p>`:""}<div class="keep"><h3>${m.secret?"Before you open this one":"What he isn’t telling you"}</h3><p>${m.keep}</p></div>${m.secret?"":`<div class="clue"><b>Pinned inside his file</b>${m.clue}</div>`}<h3>Ten ways to meet him</h3><ol class="ways">${m.ch.map(c=>{const[t,k]=c.split("|");return`<li>${t}<span title="${[...k].map(x=>K[x][1]).join(", ")}">${[...k].map(x=>K[x][0]).join(" ")}</span></li>`}).join("")}</ol><p class="key">${Object.keys(K).filter(k=>used.has(k)).map(k=>K[k][0]+"\u00a0"+K[k][1]).join(" &nbsp; ")}</p></div></div>`;
 $(".x button",dlg).onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;history.replaceState(null,"","#"+m.id)}
dlg.addEventListener("close",()=>{if(dlg.open)return;dlg.innerHTML="";history.replaceState(null,"",location.pathname+location.search)});
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
// moods
const mo=$(".moods"),pk=$(".picks");
window.MOODS.forEach(([t,ids],i)=>{const b=document.createElement("button");b.textContent=t;b.setAttribute("aria-pressed","false");b.onclick=()=>{$$("button",mo).forEach(x=>x.setAttribute("aria-pressed",x===b));pk.innerHTML="";ids.forEach(id=>{const m=M.find(x=>x.id===id),c=document.createElement("button");c.innerHTML=`<img src="${mask(id)}" alt="" loading="lazy" width="300" height="330"><span><b>${m.name}</b>${m.hook.match(/^.*?[.](?= |$)/)[0]}</span>`;c.onclick=()=>show(m);pk.append(c)})};mo.append(b);if(!i)b.click()});
// your filter runs out as you scroll
const F=$(".filter"),lv=$(".lvl",F),pf=$(".puffs",F),fl=$(".float");let tick=0,was="";
function level(){tick=0;const end=$('#last').getBoundingClientRect().top,p=Math.max(0,Math.min(1,scrollY/Math.max(1,scrollY+end-innerHeight*.55))),on=scrollY>innerHeight*.75&&end>innerHeight*.06;
 F.classList.toggle("on",on);fl.classList.toggle("on",on&&$(".vent").getBoundingClientRect().bottom<innerHeight*.45);
 const h=66*(1-p);lv.setAttribute("y",28+66-h);lv.setAttribute("height",h);lv.setAttribute("fill",p<.45?"#8fe0c4":p<.75?"#f0c257":"#e8674a");pf.setAttribute("transform",`translate(0 ${66-h-8})`);
 const w=B.classList.contains("honest")?(p>=1?"Told you":"Pointless now"):p>=1?"You’re breathing it":p>.82?"Hold your breath":p>.62?"Change it soon":p>.4?"Bit stuffy":p>.2?"Still fine":"Fresh filter";
 if(w!==was){$("b",F).textContent=was=w}F.classList.toggle("out",p>=1)}
addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(level)},{passive:true});addEventListener("resize",level);level();
function hash(){const m=M.find(x=>x.id===location.hash.slice(1));if(m){if(m.secret)unlock();show(m)}}
addEventListener("hashchange",hash);hash();
})();
