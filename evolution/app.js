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

/* ---------- P1 : l'armoire à bocaux (tri) ---------- */
function p1(){
  const cards=shuffle([
    {id:"a",n:"Une mutation rend, par hasard, une bactérie résistante à la pénicilline.",z:"va"},
    {id:"b",n:"Quelques amarantes possèdent des dizaines de copies du gène de l’EPSPS.",z:"va"},
    {id:"c",n:"Un nouveau variant du virus porte une protéine Spike modifiée.",z:"va"},
    {id:"d",n:"Du glyphosate est pulvérisé plusieurs fois par an sur les mêmes champs.",z:"pr"},
    {id:"e",n:"Une grande partie de la population humaine est vaccinée ou déjà immunisée.",z:"pr"},
    {id:"f",n:"Un patient reçoit un traitement antibiotique.",z:"pr"},
    {id:"g",n:"Omicron devient majoritaire dans le monde en quelques semaines.",z:"re"},
    {id:"h",n:"Les amarantes résistantes envahissent les champs de cinq États.",z:"re"},
    {id:"i",n:"Les bactéries fabriquent une résistance pour se protéger de l’antibiotique.",z:"fi"},
    {id:"j",n:"L’œil s’est perfectionné afin de mieux voir.",z:"fi"},
    {id:"k",n:"Le virus mute exprès pour échapper aux vaccins.",z:"fi"},
  ]);
  const zones=[["va","Variation apparue au hasard","z1"],["pr","Pression de sélection","z2"],["re","Résultat de la sélection naturelle","z3"],["fi","Explication finaliste : à rejeter","z4"]];
  const el=sheet(`<h2>L’armoire à bocaux</h2><p class="lead">Le naturaliste classait ses fiches dans quatre bocaux, mais elles sont tombées. Range chaque fiche dans le bon bocal (glisse-la, ou clique sur la fiche puis sur le bocal).</p>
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
  addHints(el,"p1",["Une explication finaliste donne un but ou une intention à l’être vivant (« pour », « afin de », « exprès »).","La pression de sélection vient de l’environnement ou d’une pratique humaine ; le résultat, c’est ce qui devient fréquent ensuite."]);
}

/* ---------- P2 : les dossiers (vrai / faux) ---------- */
function p2(){
  const T=[["L’antibiotique provoque les mutations qui rendent les bactéries résistantes.",false],
  ["Des staphylocoques résistants à la pénicilline ont été observés avant sa mise sur le marché.",true],
  ["Chez les vertébrés, la tache aveugle existe parce que les fibres nerveuses passent devant la rétine.",true],
  ["Une structure anatomique imparfaite prouve que l’évolution n’a pas eu lieu.",false],
  ["Une population de clones ne peut pas évoluer par sélection naturelle.",true],
  ["Plus on utilise un antibiotique, plus la pression de sélection en faveur des bactéries résistantes est forte.",true],
  ["Un herbicide rend les plantes résistantes en modifiant leur ADN.",false],
  ["La sélection naturelle transforme un individu au cours de sa vie.",false]];
  const ans=T.map(()=>null);
  const el=sheet(`<h2>Les dossiers du naturaliste</h2><p class="lead">Huit conclusions d’élèves ont été retrouvées dans les dossiers. Certaines sont fausses. Juge chacune d’elles.</p>
  <ul class="wit" style="padding:0;margin:0">${T.map((t,i)=>`<li><div class="t">${t[0]}</div><div class="tog" data-i="${i}"><button class="v">Vrai</button><button class="f">Faux</button></div></li>`).join("")}</ul>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelectorAll(".tog").forEach(t=>{const i=+t.dataset.i;t.querySelectorAll("button").forEach(b=>b.onclick=()=>{ans[i]=b.classList.contains("v");t.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");});});
  el.querySelector("#chk").onclick=()=>{
    if(ans.includes(null))return fb(el,"Toutes les conclusions n’ont pas encore été jugées.",false);
    const n=ans.filter((a,i)=>a===T[i][1]).length;
    if(n===T.length)solve("p2",el);else fb(el,n+" jugement(s) correct(s) sur 8. Relis chaque conclusion.",false);
  };
  addHints(el,"p2",["Il y a exactement quatre conclusions fausses.","Les mutations apparaissent au hasard : le milieu ne les provoque pas, il les trie. Et la sélection agit sur des populations, au fil des générations."]);
}

/* ---------- P3 : le panneau (ordre du raisonnement, cas inédit) ---------- */
function p3(){
  const E=["Dans une tumeur, les cellules se divisent beaucoup : des mutations apparaissent au hasard.",
  "Avant tout traitement, quelques cellules portent déjà une mutation qui les rend résistantes au médicament.",
  "La chimiothérapie détruit les cellules sensibles.",
  "Les cellules résistantes survivent et continuent de se diviser.",
  "La tumeur réapparaît, formée surtout de cellules résistantes : il faut changer de traitement."];
  let order=[3,0,4,2,1];
  const el=sheet(`<h2>Le panneau de liège</h2><p class="lead">Un cas jamais vu en cours : chez certains patients, un cancer revient après une chimiothérapie et ne répond plus au médicament. Le naturaliste a épinglé son raisonnement, mais les fiches sont dans le désordre. Remets-les dans l’ordre logique.</p>
  <ul class="ord" id="ord"></ul><div class="bar"><button class="btn go" id="chk">Valider l’ordre</button></div><div class="fb"></div>`);
  const draw=()=>{el.querySelector("#ord").innerHTML=order.map((k,i)=>`<li><div class="arr"><button data-m="-1" data-i="${i}" aria-label="Monter">▲</button><button data-m="1" data-i="${i}" aria-label="Descendre">▼</button></div><div>${E[k]}</div></li>`).join("");
    el.querySelectorAll(".arr button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=i+ +b.dataset.m;if(j<0||j>=order.length)return;[order[i],order[j]]=[order[j],order[i]];draw();});};
  draw();
  el.querySelector("#chk").onclick=()=>{
    if(order.every((k,i)=>k===i)){el.querySelector("#ord").innerHTML=order.map((k,i)=>`<li><div><span class="yr">${i+1}</span></div><div>${E[k]}</div></li>`).join("");solve("p3",el);}
    else fb(el,order.filter((k,i)=>k===i).length+" fiche(s) sur 5 à la bonne place.",false);
  };
  addHints(el,"p3",["C’est le même raisonnement que pour les bactéries et les antibiotiques.","D’abord la variation, ensuite la pression de sélection, enfin le résultat."]);
}

/* ---------- P4 : le microscope (antibiogramme réel) ---------- */
function p4(){
  const R=[[370,140],[585,140],[345,805]];
  const ALL=[[140,140],[370,140],[585,140],[800,140],[150,352],[370,350],[585,350],[805,352],[150,570],[370,575],[805,570],[150,785],[345,805],[585,785],[805,785]];
  const el=sheet(`<h2>Le microscope</h2><p class="lead">Sous le microscope, une vraie boîte de culture : des staphylocoques étalés sur une gélose, avec 15 pastilles contenant chacune un antibiotique différent.</p>
  <div class="tomo2"><figure><svg id="ab" viewBox="0 0 960 951" style="max-height:52vh"><image href="antibiogramme.jpg" width="960" height="951"/>
  ${ALL.map((p,i)=>`<circle class="disc" data-i="${i}" cx="${p[0]}" cy="${p[1]}" r="42" fill="transparent" stroke="transparent" stroke-width="6" style="cursor:pointer"/>`).join("")}</svg>
  <figcaption>Photo : Dr Graham Beards, CC BY-SA 4.0, Wikimedia Commons</figcaption></figure></div>
  <p id="q"></p><div id="choix" style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px"></div><div class="bar"></div><div class="fb"></div>`);
  let step=0,found=new Set();const q=el.querySelector("#q"),ch=el.querySelector("#choix");
  const qs=["<b>Étape 1.</b> Autour d’une pastille, une zone claire (halo) où les bactéries n’ont pas poussé signifie que…",
  "<b>Étape 2.</b> Clique sur les <b>trois</b> pastilles auxquelles cette souche est résistante.",
  "<b>Étape 3.</b> Ces trois résistances s’expliquent le mieux par…"];
  const choice=(opts,good,msg)=>{ch.innerHTML="";opts.forEach((t,i)=>{const b=document.createElement("button");b.className="btn alt";b.textContent=t;b.onclick=()=>{if(i===good){step++;fb(el,"",true);if(step===3)solve("p4",el);else draw();}else fb(el,msg,false);};ch.appendChild(b);});};
  const draw=()=>{q.innerHTML=qs[step]+(step===1?` (${found.size}/3)`:"");ch.innerHTML="";
    if(step===0)choice(["… l’antibiotique a tué les bactéries","… les bactéries résistent à l’antibiotique"],0,"Non : là où l’antibiotique agit, les bactéries ne poussent pas.");
    if(step===2)choice(["… des mutations apparues au hasard, puis sélectionnées par l’usage des antibiotiques","… les bactéries se sont adaptées volontairement aux antibiotiques","… l’antibiotique a provoqué les mutations de résistance"],0,"Non : cette explication est finaliste ou fausse. Pense hasard puis sélection.");};
  draw();
  el.querySelector("#ab").addEventListener("click",e=>{
    const c=e.target.closest(".disc");
    if(step===0)return fb(el,"Réponds d’abord à l’étape 1.",false);
    if(step!==1||!c)return;
    const p=ALL[+c.dataset.i],isR=R.some(r=>r[0]===p[0]&&r[1]===p[1]);
    if(isR){c.setAttribute("stroke","#7fbf72");found.add(c.dataset.i);fb(el,"",true);if(found.size===3){step=2;}draw();}
    else fb(el,"Il y a un halo autour de cette pastille : la souche y est sensible.",false);
  });
  addHints(el,"p4",["Résistante = les bactéries poussent jusqu’au contact de la pastille, sans halo.","Deux pastilles sans halo sont sur la ligne du haut, une sur la ligne du bas."]);
}

/* ---------- P5 : le tableau noir (associations) ---------- */
function p5(){
  const P=[["Des staphylocoques résistants à la pénicilline sont observés dès 1940, avant sa mise sur le marché en 1943.","La variation existait avant la pression de sélection."],
  ["Omicron devient majoritaire en quelques semaines dans une population largement immunisée.","L’immunité favorise les variants qui lui échappent."],
  ["Tous les bananiers Cavendish sont sensibles au champignon TR4.","Sans diversité génétique, une population ne peut pas s’adapter."],
  ["Chez les vertébrés, les fibres nerveuses passent devant la rétine et créent une tache aveugle.","Certaines structures s’expliquent par l’histoire évolutive plus que par leur fonction."],
  ["Les amarantes résistantes transmettent à leurs graines leurs copies supplémentaires du gène.","Le caractère sélectionné est héréditaire : sa fréquence augmente au fil des générations."]];
  const opts=[3,0,4,1,2].map(i=>P[i][1]);
  const el=sheet(`<h2>Le tableau noir</h2><p class="lead">La moitié du tableau a été effacée. Associe chaque observation à la conclusion qui s’en déduit.</p>
  <div class="mt">${P.map((p,i)=>`<div class="o">${p[0]}</div><select data-i="${i}"><option value="">Choisir…</option>${opts.map(o=>`<option>${o}</option>`).join("")}</select>`).join("")}</div>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelector("#chk").onclick=()=>{
    let n=0,vide=false;el.querySelectorAll("select").forEach(s=>{const i=+s.dataset.i;s.classList.remove("good","bad");if(!s.value){vide=true;return;}if(s.value===P[i][1]){s.classList.add("good");n++;}else s.classList.add("bad");});
    if(vide)return fb(el,"Il reste des associations à faire.",false);
    if(n===5)solve("p5",el);else fb(el,n+" association(s) sur 5 correcte(s).",false);
  };
  addHints(el,"p5",["Chaque conclusion n’est utilisée qu’une fois.","Repère le mot-clé de chaque observation : « avant », « en quelques semaines », « tous », « devant la rétine », « transmettent »."]);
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
  <li>Hasard, variation, sélection naturelle et adaptation expliquent l’origine des structures anatomiques ; certaines s’expliquent davantage par l’histoire évolutive que par leur fonction.</li>
  <li>L’évolution rapide des micro-organismes oblige à adapter la prophylaxie, les vaccins et les antibiotiques.</li>
  <li>Les pratiques agricoles modifient la biodiversité et son évolution.</li></ul>
  <div class="bar"><button class="btn" onclick="window.print()">Imprimer</button><button class="btn alt" id="again">Nouvelle partie</button></div>`,{noclose:true});
  document.querySelector("#again").onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){};S=null;closeSheet();render();};
}
render();
