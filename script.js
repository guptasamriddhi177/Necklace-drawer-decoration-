const $=id=>document.getElementById(id);
const art={"cherry": "cherry.png", "apple": "apple.png", "strawberry": "strawberry.png", "orange": "orange.png", "donut": "donut.png", "croissant": "croissant.png", "popcorn": "popcorn.png", "boba": "boba.png", "waffle": "waffle.png", "heart": "heart.png", "pinkheart": "pinkheart.png", "bow": "bow.png", "bear": "bear.png", "headphones": "headphones.png", "camera": "camera.png", "butterfly": "butterfly.png", "leaf": "leaf.png", "clover": "clover.png", "fish": "fish.png", "guitar": "guitar.png", "crown": "crown.png", "dog": "dog.png", "duck": "duck.png"};
function face(i){if(!art[i])return document.createTextNode(i);const m=new Image();m.src=art[i];m.alt=i;m.style.cssText="width:48px;height:48px;object-fit:contain;vertical-align:middle";return m}
const sets={"Letter drawer":[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"],"Sweets drawer":"cherry apple strawberry orange donut croissant popcorn boba waffle".split(" "),"Trinket drawer":"heart pinkheart bow crown clover butterfly camera headphones guitar".split(" "),"Friends drawer":"bear dog duck fish leaf".split(" ")};
let charms=[],db=null,card={to:""};
function local(){try{localStorage.setItem("neck",JSON.stringify({charms,card}))}catch(e){}}
function btn(text,fn){const b=document.createElement("button");b.textContent=text;b.onclick=fn;return b}
function say(t){$("note").textContent=t}
function draw(){
  let s='<path d="M30 10Q180 410 330 10" fill="none" stroke="#f0cd77" stroke-width="4" stroke-dasharray="7 2" stroke-linecap="round"/>';
  charms.forEach((c,i)=>{const t=.5+(i-(charms.length-1)/2)*.07,x=30+300*t,y=10+800*t*(1-t);
    s+=`<g role="button" tabindex="0" data-i="${i}" aria-label="Read message ${i+1}"><circle cx="${x}" cy="${y+6}" r="4" fill="none" stroke="#f0cd77" stroke-width="2"/><text x="${x}" y="${y+32+(i%2)*16}" font-size="23" font-family="Pixelify Sans,monospace" font-weight="600" fill="#f0cd77" text-anchor="middle"></text><line x1="${x}" x2="${x}" y1="${y+10}" y2="${y+14+(i%2)*16}" stroke="#f0cd77"/></g>`});
  $("neck").innerHTML=s;
  $("neck").querySelectorAll("g").forEach(g=>{const c=charms[g.dataset.i];const x=g.querySelector("text");if(art[c.icon]){const m=document.createElementNS("http://www.w3.org/2000/svg","image");m.setAttribute("href",art[c.icon]);m.setAttribute("x",+x.getAttribute("x")-15);m.setAttribute("y",+x.getAttribute("y")-22);m.setAttribute("width",30);m.setAttribute("height",30);x.replaceWith(m)}else x.textContent=c.icon;
    g.onclick=()=>read(c);g.onkeydown=e=>{if(e.key==="Enter")read(c)}});
  if(document.activeElement!==$("to"))$("to").value=card.to||"";
  say(charms.length?`${charms.length} of 10 memories. Tap one to read it.`:"Open a drawer and hang your first memory.");
}
function open(icon,body,acts){$("big").replaceChildren(face(icon));$("body").replaceChildren(body);$("acts").replaceChildren(...acts);$("box").showModal()}
const close=()=>$("box").close();
function read(c){const p=document.createElement("p");p.style.whiteSpace="pre-line";p.textContent=[c.msg||"A letter on your necklace.",c.memory&&"Favourite memory: "+c.memory,"From: "+(c.from||"Anonymous")].filter(Boolean).join("\n\n");
  open(c.icon,p,[btn("Close",close),...(edit?[btn("Take it off",()=>{open(c.icon,document.createTextNode("Remove this memory for good?"),[btn("Keep it",close),btn("Remove",()=>{close();remove(c)})])})]:[])])}
async function remove(c){
  try{if(db)await db.doc("charms/"+c.id).delete();charms=charms.filter(x=>x.id!==c.id);if(!db)local();draw()}
  catch(e){say("Couldn’t remove it. Only the maker can change this necklace.")}
}
function pick(icon){
  if(!edit)return say("Tap a piece on the chain to read it.");
  if(charms.length>=10)return say("The chain is full. Take one off first.");
  const t=document.createElement("textarea");t.rows=4;t.maxLength=240;t.placeholder="Your message";t.setAttribute("aria-label","Your message");
  const n=document.createElement("input");n.maxLength=30;n.placeholder="Your name (blank = anonymous)";n.setAttribute("aria-label","Your name");
  const f=document.createElement("textarea");f.rows=3;f.maxLength=240;f.placeholder="Favourite memory";f.setAttribute("aria-label","Favourite memory");
  const w=document.createElement("div");w.style.cssText="display:grid;gap:8px";w.append(n,t,f);
  open(icon,w,[btn("Put back",close),btn("Hang it",async()=>{
    if(!t.value.trim()&&!/^[A-Z]$/.test(icon))return t.focus();
    const c={id:"c"+Date.now(),icon,msg:t.value.trim(),from:n.value.trim(),memory:f.value.trim()};close();
    try{if(db)await db.doc("charms/"+c.id).set(c);if(!charms.some(x=>x.id===c.id))charms.push(c);if(!db)local();draw()}
    catch(e){say("Couldn’t hang it. Only the maker can change this necklace.")}
  })]);
}
function drag(d,h,tray,name){
  const k=name.split(" ")[0],[x,y]={Sweets:[0,-1],Letter:[0,1],Friends:[-1,0],Trinket:[1,0]}[k];
  let start=null,from=0,p=0;
  const show=v=>{p=v;d.classList.toggle("open",v>0);const c=(1-v)*100+"%";tray.style.clipPath=v===1?"none":{Sweets:`inset(${c} 0 0 0)`,Letter:`inset(0 0 ${c} 0)`,Friends:`inset(0 0 0 ${c})`,Trinket:`inset(0 ${c} 0 0)`}[k];h.setAttribute("aria-expanded",v>0)};
  h.style.touchAction="none";h.style.cursor="grab";h.setAttribute("aria-expanded","false");
  h.onpointerdown=e=>{start=[e.clientX,e.clientY+scrollY];from=p;h.setPointerCapture(e.pointerId)};
  h.onpointermove=e=>{if(start){const v=Math.min(1,Math.hypot(e.clientX-start[0],e.clientY+scrollY-start[1])/90);show(from>.5?1-v:v)}};
  h.onpointerup=h.onpointercancel=()=>{if(start){start=null;show(p>.3&&from<.5||p>.7?1:0)}};
  h.onclick=e=>{if(e.detail===0)show(p?0:1)};
}
Object.entries(sets).forEach(([name,icons])=>{
  const d=document.createElement("div"),tray=document.createElement("div");d.className="drawer";tray.className=name==="Letter drawer"?"tray letters":"tray";
  const h=btn(name,null);drag(d,h,tray,name);
  icons.forEach(i=>{const k=btn("",()=>pick(i));k.append(face(i));tray.append(k)});d.append(h,tray);d.id="d"+name.split(" ")[0];$(/Sweets|Trinket/.test(name)?"top":"drawers").append(d)});
$("to").onchange=async()=>{card={to:$("to").value};try{if(db)await db.doc("meta/card").set(card);else local()}catch(e){say("Only the maker can change the name.")}};
const edit=location.hash==="#edit";
(async()=>{
  let v=null;
  if(edit){try{v=JSON.parse(localStorage.getItem("neck"))}catch(e){}}
  if(!v){try{const r=await fetch("memories.json",{cache:"no-store"});if(r.ok)v=await r.json()}catch(e){}}
  if(v){charms=v.charms||[];card=v.card||{to:""};draw()}
  if(edit){const s=btn("Save memories file",()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify({charms,card})],{type:"application/json"}));l.download="memories.json";l.click()});
    s.style.cssText="grid-column:2;margin-top:12px";document.querySelector("main").append(s)}
  else $("to").readOnly=true;
})();
draw();
