"use strict";
const PENALITE_MIN=2;
const CODE_HASH="1ge9xce5hdc";
const DIGITS={p1:7,p2:3,p3:9,p4:5,p5:2};
const ORDRE=["p1","p2","p3","p4","p5"];
function H(str){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36);}

/* ---------- état ---------- */
const KEY="escape-labo-evolution-v1";
let S=null;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,"0");
function elapsed(){if(!S)return 0;return Math.max(0,Math.floor(((S.fin||Date.now())-S.debut)/1000))+S.indices*PENALITE_MIN*60;}
const fmt=t=>pad(Math.floor(t/60))+":"+pad(t%60);
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

/* ---------- décor ---------- */
const TXT='font-family="Special Elite,Courier New,monospace"';
const HS={"p1":[8,40,292,600],"p5":[440,55,440,360],"p3":[910,100,256,272],"p2":[172,505,228,95],"p4":[580,350,400,225],"door":[1265,25,325,670]};
function hs(id,label){const [x,y,w,h]=HS[id];
  return `<g class="hs${S&&S.solved[id]?" done":""}" data-id="${id}" tabindex="0" role="button" aria-label="${label}">
  <rect class="ring" x="${x-8}" y="${y-8}" width="${w+16}" height="${h+16}" rx="8"/>
  <circle class="pulse" cx="${x+w/2}" cy="${y+h/2}" r="${Math.min(40,Math.min(w,h)/2)}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>
  <g class="tag"><rect x="${x+w/2-110}" y="${y-52}" width="220" height="34" rx="3" fill="#f2e8cf" stroke="#2a1d14" stroke-width="2"/><text x="${x+w/2}" y="${y-29}" text-anchor="middle" font-size="20" fill="#2a1d14" ${TXT}>${label}</text></g></g>`;
}
function stampAt(id){
  if(!(S&&S.solved[id]))return"";const [x,y,w,h]=HS[id];
  return `<g transform="translate(${x+w/2} ${y+h/2})"><g class="stampg"><circle r="40" fill="rgba(242,232,207,.9)" stroke="#b3402a" stroke-width="5"/><text y="16" text-anchor="middle" font-size="46" fill="#b3402a" ${TXT}>${DIGITS[id]}</text></g></g>`;
}
function scene(){
  const open=S&&S.fin;const [dx,dy,dw,dh]=HS.door;
  let dust="";for(let i=0;i<14;i++){dust+=`<circle class="twinkle" style="animation-delay:${(i*.37).toFixed(2)}s" cx="${300+((i*173)%1000)}" cy="${120+((i*97)%380)}" r="${1.5+(i%3)}" fill="#ffe6a8"/>`;}
  return `<svg id="room" viewBox="0 0 1600 904" role="img" aria-label="Laboratoire du naturaliste : cinq objets à examiner et une porte verrouillée">
  <defs><radialGradient id="glow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  <linearGradient id="dl" x1="0" x2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#f2c75a"/></linearGradient>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs>
  <image href="room.jpg" x="0" y="0" width="1600" height="904" preserveAspectRatio="xMidYMid slice"/>
  <g class="flick"><circle cx="365" cy="395" r="230" fill="url(#glow)"/></g>
  ${dust}
  <g id="dgrp" class="${open?"show":""}"><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="url(#dl)"/>
  <g class="dpanel${open?" opened":""}" id="dpanel"><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="#1c0f0a" opacity=".92"/><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="none" stroke="#3a2216" stroke-width="6"/></g></g>
  <rect width="1600" height="904" fill="url(#vig)" pointer-events="none"/>
  ${hs("p1","L’armoire à bocaux")}${hs("p5","Le tableau noir")}${hs("p3","Le panneau de liège")}${hs("p2","Les dossiers")}${hs("p4","Le microscope")}${hs("door","La porte")}
  ${ORDRE.map(stampAt).join("")}
  </svg>`;
}

/* ---------- interface ---------- */
function hud(){
  const sl=ORDRE.map(p=>`<div class="slot ${S.solved[p]?"":"empty"}" id="sl-${p}">${S.solved[p]?DIGITS[p]:"?"}</div>`).join("");
  return `<div id="hud"><div><div class="ttl">Le laboratoire</div><div class="team">${esc(S.equipe)}</div></div><div class="slots">${sl}</div><div id="clock">00:00<small></small></div></div>`;
}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
function tick(){const c=$("#clock");if(!c||!S)return;c.firstChild.nodeValue=fmt(elapsed());c.querySelector("small").textContent=S.indices?"+ "+S.indices*PENALITE_MIN+" min d’indices":"";}
setInterval(tick,1000);

function render(){
  const app=$("#app");
  if(!S){app.innerHTML=`<div id="stage">${introHTML()}</div>`;$("#go").onclick=()=>{S={equipe:($("#nom").value||"Équipe").trim().slice(0,30),debut:Date.now(),indices:0,solved:{},hints:{},fin:null};save();render();};return;}
  app.innerHTML=hud()+`<div id="stage">${scene()}</div>`;tick();
  document.querySelectorAll(".hs").forEach(g=>{const go=()=>openObject(g.dataset.id);g.onclick=go;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}};});
  if(S.fin)setTimeout(finale,400);
}
function introHTML(){return `<div class="sheet intro"><h2>Le laboratoire du naturaliste</h2><p class="lead">Vous êtes enfermés dans le laboratoire d’un naturaliste qui étudie l’évolution.</p>
<p>La porte s’ouvre avec un code à 5 chiffres. Ils sont cachés dans cinq objets de la pièce : chaque objet cache une énigme, et chaque énigme résolue vous rend un chiffre.</p>
<p>Fouillez dans l’ordre que vous voulez. Un indice vous coûte <b>${PENALITE_MIN} minutes</b>. Cours autorisé.</p>
<label for="nom"><b>Nom de l’équipe</b></label><input id="nom" maxlength="30" placeholder="Les Darwiniens" autocomplete="off">
<div class="bar"><button class="btn go" id="go">Entrer dans le laboratoire</button></div></div>`;}

/* ---------- fenêtres ---------- */
let veil=null;
function sheet(html,opts={}){
  closeSheet();
  veil=document.createElement("div");veil.className="veil";
  veil.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${opts.noclose?"":'<button class="x" aria-label="Fermer">✕</button>'}${html}</div>`;
  document.body.appendChild(veil);
  const x=veil.querySelector(".x");if(x)x.onclick=closeSheet;
  if(!opts.noclose)veil.addEventListener("mousedown",e=>{if(e.target===veil)closeSheet();});
  return veil.querySelector(".sheet");
}
function closeSheet(){if(veil){veil.remove();veil=null;}}
function addHints(el,id,hints){
  const bar=el.querySelector(".bar");const b=document.createElement("button");b.className="btn alt";bar.appendChild(b);
  const box=document.createElement("div");el.appendChild(box);
  const draw=()=>{const n=S.hints[id]||0;b.textContent=n>=hints.length?"Plus d’indice":`Indice (+${PENALITE_MIN} min)`;b.disabled=n>=hints.length;box.innerHTML=hints.slice(0,n).map(h=>`<div class="hint">${h}</div>`).join("");};
  b.onclick=()=>{const n=S.hints[id]||0;if(n>=hints.length)return;S.hints[id]=n+1;S.indices++;save();draw();tick();};
  draw();
}
function fb(el,txt,ok){const f=el.querySelector(".fb");f.textContent=txt;f.className="fb "+(ok?"ok":"ko");if(!ok){const s=el.closest(".sheet");s.classList.remove("shake");void s.offsetWidth;s.classList.add("shake");}}
function solve(id,el){
  S.solved[id]=true;save();fb(el,"C’est bon. Vous récupérez le chiffre "+DIGITS[id]+".",true);
  setTimeout(()=>{closeSheet();render();const s=$("#sl-"+id);if(s)s.classList.add("pop");},1300);
}
function openObject(id){
  if(id==="door")return porte();
  if(S.solved[id]){sheet(`<h2>Déjà résolu</h2><p class="lead">Le chiffre de cet objet est <b>${DIGITS[id]}</b>.</p>`);return;}
  ({p1,p2,p3,p4,p5})[id]();
}

/* ---------- P1 : l'armoire à bocaux (tri des concepts) ---------- */
function p1(){
  const cards=shuffle([
    {id:"a",n:"Les mutations apparaissent sans aucun lien avec les besoins de l’organisme.",z:"va"},
    {id:"b",n:"Dans une population, les individus ne sont pas tous génétiquement identiques.",z:"va"},
    {id:"c",n:"Une nouvelle version d’un gène apparaît lors d’une erreur de copie de l’ADN.",z:"va"},
    {id:"d",n:"Les individus porteurs d’un caractère avantageux dans leur milieu laissent plus de descendants.",z:"se"},
    {id:"e",n:"Le milieu trie les variations qui existent déjà.",z:"se"},
    {id:"f",n:"Au fil des générations, la fréquence d’un caractère avantageux augmente.",z:"se"},
    {id:"g",n:"Une structure se construit à partir de celle héritée des ancêtres, jamais à partir de rien.",z:"hi"},
    {id:"h",n:"Un événement imprévisible (catastrophe, isolement) peut changer le devenir d’une population.",z:"hi"},
    {id:"i",n:"Rejouée depuis le début, l’histoire du vivant ne donnerait pas le même résultat.",z:"hi"},
    {id:"j",n:"Un caractère peut être avantageux pour une fonction et désavantageux pour une autre.",z:"co"},
    {id:"k",n:"Un organe n’est pas parfait : il fonctionne « assez bien » malgré des contraintes opposées.",z:"co"},
  ]);
  const zones=[["va","Hasard et variation","z1"],["se","Sélection naturelle","z2"],["hi","Histoire évolutive et contingence","z3"],["co","Compromis","z4"]];
  const el=sheet(`<h2>L’armoire à bocaux</h2><p class="lead">Le naturaliste classait ses idées dans quatre bocaux, un par grand concept de l’évolution. Les fiches sont tombées : range chacune dans le bon bocal (glisse-la, ou clique sur la fiche puis sur le bocal).</p>
  <div class="p1"><div class="cards" id="cards">${cards.map(c=>`<div class="rc" draggable="true" data-id="${c.id}"><span>${c.n}</span></div>`).join("")}</div>
  <div class="zones">${zones.map(z=>`<div class="zone ${z[2]}" data-z="${z[0]}"><h4>${z[1]}</h4></div>`).join("")}</div></div>
  <div class="bar"></div><div class="fb"></div>`);
  let sel=null,placed=0;
  const byId=id=>cards.find(c=>c.id===id);
  const place=(cid,zel)=>{
    const c=byId(cid),node=el.querySelector(`.rc[data-id="${cid}"]`);if(!c||!node)return;
    if(c.z===zel.dataset.z){zel.appendChild(node);node.draggable=false;node.classList.remove("sel");sel=null;placed++;fb(el,"",true);if(placed===cards.length)solve("p1",el);}
    else fb(el,"Cette fiche ne va pas dans ce bocal.",false);
  };
  el.querySelectorAll(".rc").forEach(n=>{
    n.onclick=()=>{if(n.draggable===false)return;el.querySelectorAll(".rc").forEach(m=>m.classList.remove("sel"));n.classList.add("sel");sel=n.dataset.id;};
    n.ondragstart=e=>{e.dataTransfer.setData("text",n.dataset.id);sel=n.dataset.id;};
  });
  el.querySelectorAll(".zone").forEach(z=>{
    z.onclick=()=>{if(sel)place(sel,z);};
    z.ondragover=e=>{e.preventDefault();z.classList.add("over");};z.ondragleave=()=>z.classList.remove("over");
    z.ondrop=e=>{e.preventDefault();z.classList.remove("over");place(e.dataTransfer.getData("text"),z);};
  });
  addHints(el,"p1",["Hasard : ce qui crée les différences. Sélection : ce qui les trie.","La contingence, c’est le rôle de l’imprévu et de l’héritage du passé ; le compromis, c’est un équilibre entre avantages et inconvénients."]);
}

/* ---------- P2 : les dossiers (vrai / faux) ---------- */
function p2(){
  const T=[["L’évolution a un but : produire des êtres vivants de plus en plus parfaits.",false],
  ["C’est la population qui évolue au fil des générations, pas l’individu au cours de sa vie.",true],
  ["Un caractère acquis au cours de la vie, comme les muscles d’un sportif, se transmet aux descendants.",false],
  ["Une variation n’est avantageuse que dans un milieu donné.",true],
  ["Certaines structures anatomiques s’expliquent mieux par l’histoire évolutive que par leur fonction.",true],
  ["La sélection naturelle crée les variations dont l’organisme a besoin.",false],
  ["Chez des êtres vivants qui se reproduisent très vite, l’évolution peut s’observer en quelques années.",true],
  ["Un organe imparfait est une erreur de la nature qui finira forcément par être corrigée.",false]];
  const ans=T.map(()=>null);
  const el=sheet(`<h2>Les dossiers du naturaliste</h2><p class="lead">Huit idées reçues ou vraies conclusions ont été retrouvées dans les dossiers. Juge chacune d’elles.</p>
  <ul class="wit" style="padding:0;margin:0">${T.map((t,i)=>`<li><div class="t">${t[0]}</div><div class="tog" data-i="${i}"><button class="v">Vrai</button><button class="f">Faux</button></div></li>`).join("")}</ul>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelectorAll(".tog").forEach(t=>{const i=+t.dataset.i;t.querySelectorAll("button").forEach(b=>b.onclick=()=>{ans[i]=b.classList.contains("v");t.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");});});
  el.querySelector("#chk").onclick=()=>{
    if(ans.includes(null))return fb(el,"Toutes les idées n’ont pas encore été jugées.",false);
    const n=ans.filter((a,i)=>a===T[i][1]).length;
    if(n===T.length)solve("p2",el);else fb(el,n+" jugement(s) correct(s) sur 8. Relis chaque idée.",false);
  };
  addHints(el,"p2",["Il y a exactement quatre idées fausses.","Méfie-toi des phrases qui donnent un but à l’évolution ou qui font hériter de ce qu’on a acquis pendant sa vie."]);
}

/* ---------- P3 : le panneau (le mécanisme général à ordonner) ---------- */
function p3(){
  const E=["Lors de la réplication de l’ADN, des mutations apparaissent au hasard.",
  "Les individus d’une population présentent donc des variations héréditaires.",
  "Le milieu exerce une pression de sélection sur ces individus.",
  "Ceux qui portent une variation avantageuse dans ce milieu survivent et se reproduisent davantage.",
  "Ils transmettent cette variation à leurs descendants.",
  "Au fil des générations, la fréquence de cette variation augmente : la population évolue."];
  let order=[3,5,0,4,2,1];
  const el=sheet(`<h2>Le panneau de liège</h2><p class="lead">Le naturaliste a épinglé le mécanisme général de l’évolution, valable pour tous les êtres vivants. Les fiches sont dans le désordre : remets-les dans l’ordre logique.</p>
  <ul class="ord" id="ord"></ul><div class="bar"><button class="btn go" id="chk">Valider l’ordre</button></div><div class="fb"></div>`);
  const draw=()=>{el.querySelector("#ord").innerHTML=order.map((k,i)=>`<li><div class="arr"><button data-m="-1" data-i="${i}" aria-label="Monter">▲</button><button data-m="1" data-i="${i}" aria-label="Descendre">▼</button></div><div>${E[k]}</div></li>`).join("");
    el.querySelectorAll(".arr button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=i+ +b.dataset.m;if(j<0||j>=order.length)return;[order[i],order[j]]=[order[j],order[i]];draw();});};
  draw();
  el.querySelector("#chk").onclick=()=>{
    if(order.every((k,i)=>k===i)){el.querySelector("#ord").innerHTML=order.map((k,i)=>`<li><div><span class="yr">${i+1}</span></div><div>${E[k]}</div></li>`).join("");solve("p3",el);}
    else fb(el,order.filter((k,i)=>k===i).length+" fiche(s) sur 6 à la bonne place.",false);
  };
  addHints(el,"p3",["Tout commence au niveau de l’ADN, tout finit au niveau de la population.","Une variation doit être héréditaire pour que sa fréquence augmente."]);
}

/* ---------- P4 : le microscope (œil de vertébré / œil de pieuvre) ---------- */
function eyeSVG(x0,vert,label){
  // globe, cristallin, rétine, fibres nerveuses, nerf optique
  const cx=x0+230,cy=190,r=130;
  let fib="";
  for(let k=-4;k<=4;k++){
    const a=k*0.2, rx=cx+Math.cos(a)*(r-12), ry=cy+Math.sin(a)*(r-12);
    if(vert){fib+=`<path d="M${rx-14} ${ry} Q ${cx+60} ${cy+k*6} ${cx+r-24} ${cy+40}" fill="none" stroke="#c4552f" stroke-width="2.2"/>`;}
    else{const ox=cx+Math.cos(a)*(r+8),oy=cy+Math.sin(a)*(r+8);fib+=`<path d="M${ox} ${oy} Q ${cx+r+30} ${cy+k*8} ${cx+r+40} ${cy+40}" fill="none" stroke="#c4552f" stroke-width="2.2"/>`;}
  }
  let rays="";for(let k=-1;k<=1;k++)rays+=`<path d="M${x0+10} ${cy+k*40} L ${cx-r+10} ${cy+k*30}" stroke="#d2a24c" stroke-width="3" marker-end="url(#ar)"/>`;
  const nerveY=cy+40;
  return `<g>
  ${rays}
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f6efdc" stroke="#2a1d14" stroke-width="3"/>
  <path d="M${cx+Math.cos(-1.05)*r} ${cy+Math.sin(-1.05)*r} A ${r} ${r} 0 0 1 ${cx+Math.cos(1.05)*r} ${cy+Math.sin(1.05)*r}" fill="none" stroke="#2f7d78" stroke-width="12" ${vert?'stroke-dasharray="152 26 400"':""}/>
  <ellipse cx="${cx-r+38}" cy="${cy}" rx="18" ry="46" fill="#cfe3ea" stroke="#2a1d14" stroke-width="2"/>
  ${fib}
  <path d="M${cx+r-(vert?24:-40)} ${nerveY} L ${cx+r+70} ${nerveY+10}" stroke="#c4552f" stroke-width="12" stroke-linecap="round"/>
  <text x="${cx}" y="${cy+r+42}" text-anchor="middle" font-size="24" fill="#2a1d14" ${TXT}>${label}</text>
  </g>`;
}
function p4(){
  const el=sheet(`<h2>Le microscope</h2><p class="lead">Sous le microscope, deux coupes d’yeux schématisées : un œil de vertébré et un œil de pieuvre. Leurs yeux se ressemblent beaucoup, mais ils ont été construits au cours d’histoires évolutives indépendantes.</p>
  <div class="tomo2"><figure><svg id="ey" viewBox="0 0 1000 420" style="max-height:46vh;background:#fffaf0">
  <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#d2a24c"/></marker></defs>
  ${eyeSVG(0,true,"Œil de vertébré")}${eyeSVG(500,false,"Œil de pieuvre")}
  <circle class="z" id="zt" cx="${230+130-6}" cy="230" r="26" fill="transparent" style="cursor:pointer"/>
  <rect class="z" id="zo" x="0" y="0" width="1000" height="420" fill="transparent" style="pointer-events:none"/>
  </svg><figcaption>Lumière en jaune · rétine en vert · fibres nerveuses et nerf optique en rouge · cristallin en bleu</figcaption></figure></div>
  <p id="q"></p><div id="choix" style="display:flex;flex-direction:column;gap:8px;margin-top:10px"></div><div class="bar"></div><div class="fb"></div>`);
  let step=0;const q=el.querySelector("#q"),ch=el.querySelector("#choix");
  const qs=["<b>Étape 1.</b> Sur l’œil de vertébré, clique à l’endroit où aucune image ne peut se former : la tache aveugle.",
  "<b>Étape 2.</b> Pourquoi l’œil de pieuvre n’a-t-il pas de tache aveugle ?",
  "<b>Étape 3.</b> Que montre cette comparaison ?"];
  const choice=(opts,good,msg)=>{ch.innerHTML="";opts.forEach((t,i)=>{const b=document.createElement("button");b.className="btn alt";b.style.textAlign="left";b.textContent=t;b.onclick=()=>{if(i===good){step++;fb(el,"",true);if(step===3)solve("p4",el);else draw();}else fb(el,msg,false);};ch.appendChild(b);});};
  const draw=()=>{q.innerHTML=qs[step];ch.innerHTML="";
    if(step===1)choice(["Ses fibres nerveuses passent derrière la rétine : son œil s’est construit au cours d’une autre histoire évolutive.","Son œil a été mieux conçu, pour qu’elle voie mieux.","La pieuvre avait besoin de mieux voir, alors son œil s’est amélioré."],0,"Non : cette réponse est finaliste. Regarde où passent les fibres nerveuses.");
    if(step===2)choice(["Une structure s’explique par l’histoire évolutive dont elle hérite, pas par une conception parfaite.","L’œil des vertébrés est une erreur qui sera corrigée par l’évolution.","Les vertébrés voient moins bien que les pieuvres, donc ils sont moins évolués."],0,"Non : l’évolution n’a pas de but et ne « corrige » rien. Pense à l’héritage des ancêtres.");};
  draw();
  el.querySelector("#ey").addEventListener("click",e=>{
    if(step!==0)return;
    if(e.target.id==="zt"){step=1;fb(el,"",true);draw();}
    else fb(el,"Cherche l’endroit où les fibres nerveuses traversent la rétine pour sortir de l’œil.",false);
  });
  addHints(el,"p4",["La tache aveugle se trouve là où le nerf optique sort de l’œil : à cet endroit, il n’y a pas de récepteurs.","Chez la pieuvre, les fibres partent par l’arrière de la rétine, qui n’est donc jamais percée."]);
}

/* ---------- P5 : le tableau noir (situation → concept) ---------- */
function p5(){
  const P=[["Chez les vertébrés, les fibres nerveuses passent devant la rétine, ce qui crée une tache aveugle.","Histoire évolutive"],
  ["Des couleurs vives attirent les partenaires sexuels, mais aussi les prédateurs.","Compromis"],
  ["Deux populations d’une même espèce, séparées par un événement imprévu, évoluent différemment.","Contingence"],
  ["Une mutation de résistance est déjà présente chez quelques bactéries avant l’usage de l’antibiotique.","Hasard de la variation"],
  ["En quelques générations, les individus porteurs d’un caractère avantageux deviennent majoritaires.","Sélection naturelle"]];
  const opts=[3,0,4,1,2].map(i=>P[i][1]);
  const el=sheet(`<h2>Le tableau noir</h2><p class="lead">La moitié du tableau a été effacée. Associe chaque situation au concept de l’évolution qu’elle illustre.</p>
  <div class="mt">${P.map((p,i)=>`<div class="o">${p[0]}</div><select data-i="${i}"><option value="">Choisir…</option>${opts.map(o=>`<option>${o}</option>`).join("")}</select>`).join("")}</div>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelector("#chk").onclick=()=>{
    let n=0,vide=false;el.querySelectorAll("select").forEach(s=>{const i=+s.dataset.i;s.classList.remove("good","bad");if(!s.value){vide=true;return;}if(s.value===P[i][1]){s.classList.add("good");n++;}else s.classList.add("bad");});
    if(vide)return fb(el,"Il reste des associations à faire.",false);
    if(n===5)solve("p5",el);else fb(el,n+" association(s) sur 5 correcte(s).",false);
  };
  addHints(el,"p5",["Chaque concept n’est utilisé qu’une fois.","« Déjà présente avant » : c’est le hasard ; « deviennent majoritaires » : c’est la sélection ; « mais aussi » : c’est un compromis."]);
}

/* ---------- la porte ---------- */
function porte(){
  const d=[0,0,0,0,0];
  const el=sheet(`<h2>La porte</h2><p class="lead">Un cadran à cinq chiffres. Entrez les chiffres trouvés, dans l’ordre des cinq emplacements de la barre du haut.</p>
  <div class="dials">${d.map((_,i)=>`<div class="dial"><button data-i="${i}" data-m="1" aria-label="Augmenter">▲</button><div class="n" id="n${i}">0</div><button data-i="${i}" data-m="-1" aria-label="Diminuer">▼</button></div>`).join("")}</div>
  <div class="bar" style="justify-content:center"><button class="btn go" id="open">Ouvrir</button></div><div class="fb" style="text-align:center"></div>`);
  el.querySelectorAll(".dial button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;d[i]=(d[i]+ +b.dataset.m+10)%10;el.querySelector("#n"+i).textContent=d[i];});
  el.querySelector("#open").onclick=()=>{
    if(H("porte:"+d.join(""))===CODE_HASH){
      fb(el,"Clac. La porte s’ouvre.",true);
      S.fin=Date.now();save();
      setTimeout(()=>{closeSheet();const g=$("#dgrp"),p=$("#dpanel");if(g)g.classList.add("show");setTimeout(()=>{if(p)p.classList.add("opened");},60);setTimeout(finale,1700);},900);
    }else fb(el,"Rien ne se passe. Il manque peut-être des chiffres : examinez les autres objets.",false);
  };
}
function finale(){
  if($(".veil .endt"))return;
  sheet(`<h2>Vous êtes sortis</h2><p class="lead">Équipe ${esc(S.equipe)}</p><div class="endt">${fmt(elapsed())}</div>
  <p>${S.indices} indice(s) utilisé(s), ${S.indices*PENALITE_MIN} min de pénalité incluses.</p>
  <h2 style="font-size:1.3rem;margin-top:18px">À retenir du chapitre</h2><ul class="keys">
  <li>Des variations apparaissent au hasard ; la sélection naturelle trie celles qui sont avantageuses dans un milieu donné : la population évolue.</li>
  <li>Les êtres vivants sont le produit d’une histoire évolutive faite de hasard, de contingence et de compromis : certaines structures s’expliquent par cet héritage plus que par leur fonction.</li>
  <li>L’évolution n’a pas de but : une explication finaliste n’est pas scientifique.</li>
  <li>Ces concepts éclairent aussi la médecine et l’agriculture (antibiotiques, vaccins, pesticides).</li></ul>
  <div class="bar"><button class="btn" onclick="window.print()">Imprimer</button><button class="btn alt" id="again">Nouvelle partie</button></div>`,{noclose:true});
  document.querySelector("#again").onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){};S=null;closeSheet();render();};
}
render();
