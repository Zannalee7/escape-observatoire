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

/* ---------- P1 : l'armoire à bocaux (structures surprenantes) ---------- */
function p1(){
  const cards=shuffle([
    {id:"a",n:"Le nerf de la voix descend sous la crosse de l’aorte avant de remonter vers le larynx.",z:"hi"},
    {id:"b",n:"Chez la girafe, ce détour du nerf atteint plusieurs mètres.",z:"hi"},
    {id:"c",n:"Chez les vertébrés, la rétine est montée « à l’envers » : la lumière traverse les neurones.",z:"hi"},
    {id:"d",n:"Le bassin humain permet la marche debout mais rend l’accouchement difficile.",z:"co"},
    {id:"e",n:"La roue du paon attire les femelles mais le rend plus visible des prédateurs.",z:"co"},
    {id:"f",n:"Les dents de sagesse manquent de plus en plus souvent.",z:"re"},
    {id:"g",n:"Le tétra des grottes, dans le noir, a perdu ses yeux.",z:"re"},
    {id:"h",n:"Les ancêtres nocturnes des mammifères ont perdu deux types de cônes.",z:"re"},
    {id:"i",n:"Les hommes ont des tétons, alors qu’ils ne servent à rien.",z:"em"},
  ]);
  const zones=[["hi","Contrainte historique : héritage d’un ancêtre","z1"],["co","Compromis entre deux pressions de sélection","z2"],["re","Régression d’un caractère peu utile ou coûteux","z3"],["em","Contrainte de construction de l’embryon","z4"]];
  const el=sheet(`<h2>L’armoire à bocaux</h2><p class="lead">Le naturaliste a rangé ses bizarreries anatomiques dans quatre bocaux, selon ce qui les explique. Les étiquettes sont tombées : range chaque fiche dans le bon bocal (glisse-la, ou clique sur la fiche puis sur le bocal).</p>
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
  addHints(el,"p1",["Un compromis, c’est « … mais … » : un avantage et un inconvénient en même temps.","Une régression touche un caractère devenu peu utile, ou coûteux dans un nouveau milieu."]);
}

/* ---------- P2 : les dossiers (vrai / faux) ---------- */
function p2(){
  const T=[["En science, une théorie n’est qu’une hypothèse parmi d’autres, jamais vérifiée.",false],
  ["La théorie de l’évolution fait des prédictions qui se vérifient, comme la découverte de Tiktaalik.",true],
  ["Les caractères acquis au cours de la vie se transmettent aux descendants.",false],
  ["L’avantage d’un caractère dépend du milieu : il peut même s’inverser.",true],
  ["Des yeux sont apparus indépendamment dans de nombreuses lignées animales.",true],
  ["L’évolution rend toujours les êtres vivants plus complexes et plus performants.",false],
  ["Le dessein intelligent est une théorie scientifique, car il explique la complexité de l’œil.",false],
  ["Des yeux très différents utilisent des gènes hérités d’un ancêtre commun très lointain.",true]];
  const ans=T.map(()=>null);
  const el=sheet(`<h2>Les dossiers du naturaliste</h2><p class="lead">Huit idées, vraies ou reçues, ont été retrouvées dans les dossiers. Juge chacune d’elles.</p>
  <ul class="wit" style="padding:0;margin:0">${T.map((t,i)=>`<li><div class="t">${t[0]}</div><div class="tog" data-i="${i}"><button class="v">Vrai</button><button class="f">Faux</button></div></li>`).join("")}</ul>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelectorAll(".tog").forEach(t=>{const i=+t.dataset.i;t.querySelectorAll("button").forEach(b=>b.onclick=()=>{ans[i]=b.classList.contains("v");t.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");});});
  el.querySelector("#chk").onclick=()=>{
    if(ans.includes(null))return fb(el,"Toutes les idées n’ont pas encore été jugées.",false);
    const n=ans.filter((a,i)=>a===T[i][1]).length;
    if(n===T.length)solve("p2",el);else fb(el,n+" jugement(s) correct(s) sur 8. Relis chaque idée.",false);
  };
  addHints(el,"p2",["Il y a exactement quatre idées fausses.","Une théorie scientifique est testable ; une croyance ne l’est pas. Et l’évolution n’a pas de but."]);
}

/* ---------- P3 : le panneau (yeux actuels, du plus simple au plus complexe) ---------- */
function p3(){
  // oeil4 = tache (le plus simple) ... oeil0 = œil à cristallin (le plus complexe)
  const E=[4,3,2,1,0];
  let order=shuffle([0,1,2,3,4]);if(order.every((k,i)=>k===i))order=[2,0,4,1,3];
  const el=sheet(`<h2>Le panneau de liège</h2><p class="lead">Le naturaliste a épinglé des yeux d’animaux actuels. Chez les animaux d’aujourd’hui, on trouve tous les intermédiaires. Remets-les dans l’ordre, du plus simple (en haut) au plus complexe (en bas).</p>
  <ul class="ord" id="ord"></ul><div class="bar"><button class="btn go" id="chk">Valider l’ordre</button></div><div class="fb"></div>`);
  const draw=()=>{el.querySelector("#ord").innerHTML=order.map((k,i)=>`<li><div class="arr"><button data-m="-1" data-i="${i}" aria-label="Monter">▲</button><button data-m="1" data-i="${i}" aria-label="Descendre">▼</button></div><div><img src="oeil${E[k]}.png" alt="Œil n°${i+1}" style="height:130px;background:#fff;border-radius:50%"></div></li>`).join("");
    el.querySelectorAll(".arr button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=i+ +b.dataset.m;if(j<0||j>=order.length)return;[order[i],order[j]]=[order[j],order[i]];draw();});};
  draw();
  const NOMS=["Tache de cellules sensibles à la lumière","Cupule : la tache se creuse, on perçoit d’où vient la lumière","Chambre noire : une petite ouverture donne une image","Œil refermé avec un cristallin : image nette et lumineuse","Œil complet : cornée, iris et cristallin"];
  el.querySelector("#chk").onclick=()=>{
    if(order.every((k,i)=>k===i)){el.querySelector("#ord").innerHTML=order.map((k,i)=>`<li><div><span class="yr">${i+1}</span></div><div style="display:flex;align-items:center;gap:14px"><img src="oeil${E[k]}.png" alt="" style="height:90px;background:#fff;border-radius:50%">${NOMS[i]}</div></li>`).join("")+`<li><div></div><div><b>Chaque forme fonctionne et rend service à l’animal : environ 364 000 générations suffiraient pour passer de la tache à l’œil à cristallin.</b></div></li>`;solve("p3",el);}
    else fb(el,order.filter((k,i)=>k===i).length+" œil (yeux) sur 5 à la bonne place.",false);
  };
  addHints(el,"p3",["Au départ, une simple tache de cellules sensibles à la lumière, posée à plat.","La tache se creuse, puis se referme en ne laissant qu’une petite ouverture ; le cristallin vient en dernier."]);
}

/* ---------- P4 : le microscope (coupe de rétine de vertébré) ---------- */
function p4(){
  const el=sheet(`<h2>Le microscope</h2><p class="lead">Sous le microscope, une coupe de la rétine d’un vertébré. La lumière arrive par le haut.</p>
  <div class="tomo2"><figure><svg id="rt" viewBox="0 0 1024 1049" style="max-height:64vh;background:#fff"><image href="retine.jpg" width="1024" height="1049"/>
  <rect class="z" id="zn" x="370" y="185" width="540" height="440" fill="transparent" style="cursor:pointer"/>
  <rect class="z" id="zp" x="370" y="630" width="540" height="345" fill="transparent" style="cursor:pointer"/></svg>
  <figcaption>Schéma de la rétine (diaporama du chapitre)</figcaption></figure></div>
  <p id="q"></p><div id="choix" style="display:flex;flex-direction:column;gap:8px;margin-top:10px"></div><div class="bar"></div><div class="fb"></div>`);
  let step=0;const q=el.querySelector("#q"),ch=el.querySelector("#choix");
  const qs=["<b>Étape 1.</b> Clique sur la partie de la rétine que la lumière doit traverser <b>avant</b> d’atteindre les cellules qui la captent.",
  "<b>Étape 2.</b> Chez la pieuvre, les photorécepteurs sont devant et les nerfs derrière. Quelle est la conséquence de l’organisation des vertébrés ?",
  "<b>Étape 3.</b> Pourquoi cette rétine « à l’envers » a-t-elle été conservée chez les vertébrés ?"];
  const choice=(opts,good,msg)=>{ch.innerHTML="";shuffle(opts.map((t,i)=>[t,i])).forEach(([t,i])=>{const b=document.createElement("button");b.className="btn alt";b.style.textAlign="left";b.textContent=t;b.onclick=()=>{if(i===good){step++;fb(el,"",true);if(step===3)solve("p4",el);else draw();}else fb(el,msg,false);};ch.appendChild(b);});};
  const draw=()=>{q.innerHTML=qs[step];ch.innerHTML="";
    if(step===1)choice(["Une tache aveugle, là où les fibres nerveuses traversent la rétine pour former le nerf optique.","Une meilleure vision des couleurs que chez la pieuvre.","Aucune conséquence sur la vision."],0,"Non. Regarde où partent les axones du nerf optique : ils doivent bien sortir de l’œil quelque part.");
    if(step===2)choice(["Elle est héritée des ancêtres des vertébrés : l’évolution « bricole » à partir de l’existant, sans repartir de zéro.","Elle a été conçue ainsi pour protéger les photorécepteurs.","Elle sera corrigée par l’évolution dans quelques générations."],0,"Non : l’évolution n’a ni but ni concepteur. Pense à l’histoire évolutive.");};
  draw();
  el.querySelector("#rt").addEventListener("click",e=>{
    if(step!==0)return;
    if(e.target.id==="zn"){step=1;fb(el,"",true);draw();}
    else if(e.target.id==="zp")fb(el,"Ce sont les cellules qui captent la lumière : cherche ce qu’elle traverse avant.",false);
    else fb(el,"Clique sur la coupe de rétine elle-même.",false);
  });
  addHints(el,"p4",["Suis la flèche jaune : la lumière part du haut et descend.","Avant les cônes et les bâtonnets, la lumière traverse toutes les couches de neurones."]);
}

/* ---------- P5 : le tableau noir (situation → idée clé) ---------- */
function p5(){
  const P=[["Une prédiction faite dans les années 1970 se vérifie en 1981 avec la découverte du rat-taupe nu.","Une théorie scientifique est testable et prédictive."],
  ["Des yeux sont apparus 40 à 65 fois dans des lignées différentes.","Convergence évolutive."],
  ["Le gène Pax6 de souris fait pousser des yeux… de mouche chez la drosophile.","Des gènes hérités d’un ancêtre commun."],
  ["Après l’interdiction du commerce de l’ivoire, avoir des défenses redevient un avantage.","L’avantage d’un caractère dépend du milieu."],
  ["Un antibiotique tue les bactéries sensibles ; les résistantes se multiplient.","Il ne crée pas la résistance : il la sélectionne."],
  ["Un même herbicide utilisé chaque année devient inefficace.","Plus on utilise un produit, plus on sélectionne des résistants."]];
  const opts=shuffle(P.map(p=>p[1]));
  const el=sheet(`<h2>Le tableau noir</h2><p class="lead">La moitié du tableau a été effacée. Associe chaque situation à l’idée clé qu’elle illustre.</p>
  <div class="mt">${P.map((p,i)=>`<div class="o">${p[0]}</div><select data-i="${i}"><option value="">Choisir…</option>${opts.map(o=>`<option>${o}</option>`).join("")}</select>`).join("")}</div>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelector("#chk").onclick=()=>{
    let n=0,vide=false;el.querySelectorAll("select").forEach(s=>{const i=+s.dataset.i;s.classList.remove("good","bad");if(!s.value){vide=true;return;}if(s.value===P[i][1]){s.classList.add("good");n++;}else s.classList.add("bad");});
    if(vide)return fb(el,"Il reste des associations à faire.",false);
    if(n===P.length)solve("p5",el);else fb(el,n+" association(s) sur 6 correcte(s).",false);
  };
  addHints(el,"p5",["Chaque idée clé n’est utilisée qu’une fois.","Deux situations parlent de résistance : l’une vient de la santé, l’autre de l’agriculture."]);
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
  <li>Une théorie scientifique repose sur des faits, est testable et fait des prédictions qui se vérifient.</li>
  <li>La théorie de l’évolution explique le vivant par le hasard des mutations, la variation, la sélection naturelle (et sexuelle) et l’adaptation.</li>
  <li>Un organe complexe comme l’œil s’est construit par petites étapes, chacune utile ; les espèces actuelles en montrent les intermédiaires.</li>
  <li>L’anatomie résulte d’une histoire faite d’adaptations, de hasard et de compromis : certaines structures s’expliquent par l’histoire évolutive plus que par leur fonction.</li>
  <li>Antibiotiques, vaccins et pesticides exercent une pression de sélection qui favorise les résistants : il faut sans cesse adapter nos stratégies.</li></ul>
  <div class="bar"><button class="btn" onclick="window.print()">Imprimer</button><button class="btn alt" id="again">Nouvelle partie</button></div>`,{noclose:true});
  document.querySelector("#again").onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){};S=null;closeSheet();render();};
}
render();
