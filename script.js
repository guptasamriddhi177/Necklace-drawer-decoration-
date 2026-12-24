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
