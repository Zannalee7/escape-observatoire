"use strict";
const PENALITE_MIN=2;
const CODE_HASH="zv4gm80inj";
const DIGITS={p1:6,p2:2,p3:8,p4:4,p5:1};
const ORDRE=["p1","p2","p3","p4","p5"];
function H(str){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0,ch;i<str.length;i++){ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677);}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36);}

/* ---------- état ---------- */
const KEY="escape-observatoire-v1";
let S=null;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,"0");
function elapsed(){if(!S)return 0;return Math.max(0,Math.floor(((S.fin||Date.now())-S.debut)/1000))+S.indices*PENALITE_MIN*60;}
const fmt=t=>pad(Math.floor(t/60))+":"+pad(t%60);

/* ---------- décor ---------- */
const TXT='font-family="Special Elite,Courier New,monospace"';
function hs(id,label,x,y,w,h){
  return `<g class="hs${S&&S.solved[id]?" done":""}" data-id="${id}" tabindex="0" role="button" aria-label="${label}">
  <rect class="ring" x="${x-8}" y="${y-8}" width="${w+16}" height="${h+16}" rx="8"/>
  <circle class="pulse" cx="${x+w/2}" cy="${y+h/2}" r="${Math.min(40,Math.min(w,h)/2)}"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>
  <g class="tag"><rect x="${x+w/2-100}" y="${y-52}" width="200" height="34" rx="3" fill="#f2e8cf" stroke="#2a1d14" stroke-width="2"/><text x="${x+w/2}" y="${y-29}" text-anchor="middle" font-size="20" fill="#2a1d14" ${TXT}>${label}</text></g></g>`;
}
function stampAt(id,cx,cy){
  if(!(S&&S.solved[id]))return"";
  return `<g transform="translate(${cx} ${cy})"><g class="stampg"><circle r="40" fill="rgba(242,232,207,.9)" stroke="#b3402a" stroke-width="5"/><text y="16" text-anchor="middle" font-size="46" fill="#b3402a" ${TXT}>${DIGITS[id]}</text></g></g>`;
}
function scene(){
  const open=S&&S.fin;
  let dust="";for(let i=0;i<14;i++){dust+=`<circle class="twinkle" style="animation-delay:${(i*.37).toFixed(2)}s" cx="${380+((i*173)%900)}" cy="${120+((i*97)%360)}" r="${1.5+(i%3)}" fill="#ffe6a8"/>`;}
  return `<svg id="room" viewBox="0 0 1599 903" role="img" aria-label="Salle de l'observatoire : cinq objets à examiner et une porte verrouillée">
  <defs><radialGradient id="glow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".65"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  <linearGradient id="dl" x1="0" x2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#f2c75a"/></linearGradient>
  <radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <clipPath id="scr"><rect x="968" y="378" width="142" height="108" rx="6"/></clipPath>
  <clipPath id="drm"><rect x="580" y="412" width="245" height="88"/></clipPath></defs>
  <image href="room.jpg" x="0" y="0" width="1599" height="903" preserveAspectRatio="xMidYMid meet"/>
  <g class="flick"><circle cx="535" cy="322" r="230" fill="url(#glow)"/></g>
  <g clip-path="url(#scr)" style="mix-blend-mode:screen"><ellipse class="blob" cx="1040" cy="430" rx="40" ry="26" fill="#ff5a2a" opacity=".5"/><ellipse class="blob" style="animation-delay:-3s" cx="1000" cy="415" rx="30" ry="20" fill="#2a6bff" opacity=".45"/></g>
  <g clip-path="url(#drm)" style="mix-blend-mode:multiply"><g class="drum"><path d="M560 456 q10 -26 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#7a1f12" stroke-width="2" opacity=".55"/></g></g>
  ${dust}
  <g id="dgrp" class="${open?"show":""}"><rect x="1306" y="56" width="262" height="568" fill="url(#dl)"/>
  <g class="dpanel${open?" opened":""}" id="dpanel"><rect x="1306" y="56" width="262" height="568" fill="#1c0f0a" opacity=".92"/><rect x="1306" y="56" width="262" height="568" fill="none" stroke="#3a2216" stroke-width="6"/></g></g>
  <g><rect x="1262" y="280" width="36" height="44" rx="3" fill="rgba(10,10,10,.55)"/>${ORDRE.map((p,i)=>`<rect x="1268" y="${286+i*7}" width="24" height="5" fill="${S&&S.solved[p]?"#7fff7a":"#ff6a3a"}"/>`).join("")}</g>
  <rect width="1599" height="903" fill="url(#vig)" pointer-events="none"/>
  ${hs("p1","Les tiroirs",6,115,279,535)}
  ${hs("p5","Le tableau noir",340,78,575,285)}
  ${hs("p3","Le panneau",942,78,296,285)}
  ${hs("p2","Les dossiers",305,440,135,100)}
  ${hs("p4","L'écran",948,357,222,176)}
  ${hs("door","La porte",1306,56,262,568)}
  ${stampAt("p1",145,260)}${stampAt("p5",627,160)}${stampAt("p3",1090,160)}${stampAt("p2",372,410)}${stampAt("p4",1195,440)}
  </svg>`;
}

/* ---------- interface ---------- */
function hud(){
  const sl=ORDRE.map(p=>`<div class="slot ${S.solved[p]?"":"empty"}" id="sl-${p}">${S.solved[p]?DIGITS[p]:"?"}</div>`).join("");
  return `<div id="hud"><div><div class="ttl">L’observatoire</div><div class="team">${esc(S.equipe)}</div></div><div class="slots">${sl}</div><div id="clock">00:00<small></small></div></div>`;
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
function introHTML(){return `<div class="sheet intro"><h2>L’observatoire fermé</h2><p class="lead">Vous êtes enfermés dans l’observatoire d’un sismologue.</p>
<p>La porte s’ouvre avec un code à 5 chiffres. Ils sont cachés dans cinq objets de la pièce : chaque objet cache une énigme, et chaque énigme résolue vous rend un chiffre.</p>
<p>Fouillez dans l’ordre que vous voulez. Un indice vous coûte <b>${PENALITE_MIN} minutes</b>. Cours et calculatrice autorisés.</p>
<label for="nom"><b>Nom de l’équipe</b></label><input id="nom" maxlength="30" placeholder="Les Mohorovičić" autocomplete="off">
<div class="bar"><button class="btn go" id="go">Entrer dans la pièce</button></div></div>`;}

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
  if(S.solved[id]){const e=sheet(`<h2>Déjà résolu</h2><p class="lead">Le chiffre de cet objet est <b>${DIGITS[id]}</b>.</p>`);return;}
  ({p1,p2,p3,p4,p5})[id]();
}

/* ---------- P1 : les tiroirs ---------- */
function p1(){
  const cards=[{id:"gr",n:"Granite",d:"Roche claire à gros cristaux, densité ≈ 2,7",z:"cc"},{id:"ba",n:"Basalte",d:"Roche sombre à grain fin, densité ≈ 2,9",z:"co"},{id:"ga",n:"Gabbro",d:"Même composition que le basalte, refroidi lentement",z:"co"},{id:"pe",n:"Péridotite",d:"Roche verdâtre dense, densité ≈ 3,3",z:"ma"},{id:"fe",n:"Fer et nickel",d:"Alliage métallique très dense",z:"no"}];
  const zones=[["cc","Croûte continentale","z1"],["co","Croûte océanique","z2"],["ma","Manteau supérieur","z3"],["no","Noyau","z4"]];
  const el=sheet(`<h2>Les tiroirs d’échantillons</h2><p class="lead">Les étiquettes sont tombées. Range chaque échantillon dans l’enveloppe d’où il vient.</p>
  <div class="p1"><div class="cards" id="cards">${cards.map(c=>`<div class="rc" draggable="true" data-id="${c.id}"><b>${c.n}</b><span>${c.d}</span></div>`).join("")}</div>
  <div class="zones">${zones.map(z=>`<div class="zone ${z[2]}" data-z="${z[0]}"><h4>${z[1]}</h4></div>`).join("")}</div></div>
  <div class="bar"></div><div class="fb"></div>`);
  let sel=null,placed=0;
  const byId=id=>cards.find(c=>c.id===id);
  const place=(cid,zel)=>{
    const c=byId(cid),node=el.querySelector(`.rc[data-id="${cid}"]`);if(!c||!node)return;
    if(c.z===zel.dataset.z){zel.appendChild(node);node.draggable=false;node.classList.remove("sel");sel=null;placed++;fb(el,"",true);if(placed===cards.length)solve("p1",el);}
    else fb(el,"Cette roche n’appartient pas à cette enveloppe.",false);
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
  addHints(el,"p1",["Le granite domine la croûte des continents, le basalte et le gabbro celle des océans.","Le noyau est métallique ; le manteau supérieur est fait de péridotite."]);
}

/* ---------- P2 : les témoins ---------- */
function p2(){
  const T=[["Les ondes S traversent le noyau externe.",false],["La croûte océanique est plus dense que la croûte continentale.",true],["La limite entre le manteau et le noyau s’appelle la discontinuité de Gutenberg.",true],["Le gradient géothermique reste le même jusqu’au centre de la Terre.",false],["La lithosphère est une couche fluide qui s’écoule rapidement.",false],["En tomographie, une zone où les ondes sont plus lentes que la moyenne est plus chaude.",true],["La croûte océanique est plus épaisse que la croûte continentale.",false],["Le noyau interne est solide.",true]];
  const ans=T.map(()=>null);
  const el=sheet(`<h2>Les dossiers des témoins</h2><p class="lead">Huit témoins ont déposé. Certains se trompent. Marque chaque déclaration vraie ou fausse.</p>
  <ul class="wit" style="padding:0;margin:0">${T.map((t,i)=>`<li><div class="t">${t[0]}</div><div class="tog" data-i="${i}"><button class="v">Vrai</button><button class="f">Faux</button></div></li>`).join("")}</ul>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelectorAll(".tog").forEach(t=>{const i=+t.dataset.i;t.querySelectorAll("button").forEach(b=>b.onclick=()=>{ans[i]=b.classList.contains("v");t.querySelectorAll("button").forEach(x=>x.classList.remove("on"));b.classList.add("on");});});
  el.querySelector("#chk").onclick=()=>{
    if(ans.includes(null))return fb(el,"Tous les témoins n’ont pas encore été jugés.",false);
    if(ans.every((a,i)=>a===T[i][1]))solve("p2",el);else fb(el,"Au moins un jugement est faux. Relis chaque déclaration.",false);
  };
  addHints(el,"p2",["Il y a exactement quatre déclarations fausses.","Pense à ce qui se propage ou non dans un liquide, et à l’évolution du gradient avec la profondeur."]);
}

/* ---------- P3 : la frise ---------- */
function p3(){
  const E=[[1889,"Un instrument enregistre, à des milliers de kilomètres, un séisme : on sait que les ondes traversent la Terre."],[1909,"Un séisme dans les Balkans livre deux jeux d’ondes : une limite à faible profondeur sépare croûte et manteau."],[1913,"On calcule la profondeur de la limite du noyau : environ 2 900 km."],[1936,"Dans un noyau déjà connu, des ondes P réfléchies révèlent une graine interne distincte."],[1981,"Les résultats sont réunis dans un modèle de référence de la Terre."]];
  let order=[3,0,4,1,2];
  const el=sheet(`<h2>La frise épinglée</h2><p class="lead">Les fiches ont été mélangées. Remets les découvertes dans l’ordre chronologique, de la plus ancienne à la plus récente.</p>
  <ul class="ord" id="ord"></ul><div class="bar"><button class="btn go" id="chk">Valider l’ordre</button></div><div class="fb"></div>`);
  const draw=()=>{el.querySelector("#ord").innerHTML=order.map((k,i)=>`<li><div class="arr"><button data-m="-1" data-i="${i}" aria-label="Monter">▲</button><button data-m="1" data-i="${i}" aria-label="Descendre">▼</button></div><div>${E[k][1]}</div></li>`).join("");
    el.querySelectorAll(".arr button").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=i+ +b.dataset.m;if(j<0||j>=order.length)return;[order[i],order[j]]=[order[j],order[i]];draw();});};
  draw();
  el.querySelector("#chk").onclick=()=>{
    const ok=order.every((k,i)=>k===i);
    if(ok){el.querySelector("#ord").innerHTML=order.map(k=>`<li><div><span class="yr">${E[k][0]}</span></div><div>${E[k][1]}</div></li>`).join("");solve("p3",el);}
    else fb(el,order.filter((k,i)=>k===i).length+" fiche(s) sur 5 à la bonne place.",false);
  };
  addHints(el,"p3",["Chaque fiche s’appuie sur des résultats déjà obtenus : cherche laquelle suppose le moins de connaissances.","Le modèle de référence rassemble tout le reste : il vient en dernier."]);
}

/* ---------- P4 : l'écran de tomographie ---------- */
function p4(){
  const zone=(pts,id)=>`<polygon class="z" id="${id}" points="${pts}" fill="transparent" stroke="transparent" stroke-width="3"/>`;
  const el=sheet(`<h2>L’écran de tomographie</h2><p class="lead">Deux coupes réelles du manteau, tirées du logiciel Tectoglob3D. L’une traverse une zone de subduction, l’autre une dorsale. Les couleurs montrent l’écart de vitesse des ondes sismiques par rapport à la moyenne (rouge : plus lentes, bleu : plus rapides).</p>
  <div class="tomo2"><figure><svg viewBox="0 0 1100 346"><image href="tecto_kouriles.jpg" width="1100" height="346"/>${zone("500,70 620,75 560,160 500,215 440,200 450,140","zb")}</svg><figcaption>Coupe 1</figcaption></figure>
  <figure><svg viewBox="0 0 1100 438"><image href="tecto_dorsale.jpg" width="1100" height="438"/>${zone("400,64 500,38 680,38 780,70 710,108 500,108","zr")}</svg><figcaption>Coupe 2</figcaption></figure></div>
  <p id="q"></p><div id="choix" style="display:flex;gap:12px;margin-top:10px"></div><div class="bar"></div><div class="fb"></div>`);
  let step=0;const q=el.querySelector("#q"),ch=el.querySelector("#choix");
  const qs=["<b>Étape 1.</b> Une zone où les ondes sont plus lentes que la moyenne (rouge) est…","<b>Étape 2.</b> Clique sur la plaque froide qui plonge dans le manteau, là où se concentrent les séismes.","<b>Étape 3.</b> Clique sur la zone où du manteau chaud remonte sous la dorsale."];
  const draw=()=>{q.innerHTML=qs[step];ch.innerHTML="";if(step===0){["plus chaude","plus froide"].forEach((t,i)=>{const b=document.createElement("button");b.className="btn alt";b.textContent="… "+t;b.onclick=()=>{if(i===0){step=1;fb(el,"",true);draw();}else fb(el,"Non : un matériau plus chaud est moins rigide, il ralentit les ondes.",false);};ch.appendChild(b);});}};
  draw();
  const wrong=()=>{};
  el.querySelectorAll(".tomo2 svg").forEach(sv=>sv.addEventListener("click",e=>{
    const z=e.target.closest(".z");
    if(step===0)return fb(el,"Réponds d’abord à l’étape 1.",false);
    if(step===1){if(z&&z.id==="zb"){step=2;fb(el,"",true);draw();}else fb(el,"Cherche une bande bleue inclinée qui s’enfonce, avec des points jaunes (séismes) le long de la plaque.",false);}
    else if(step===2){if(z&&z.id==="zr")solve("p4",el);else fb(el,"Le matériau chaud qui remonte est rouge, sous la dorsale, près de la surface.",false);}
  }));
  addHints(el,"p4",["Rouge = ondes lentes. Un milieu plus chaud et moins rigide ralentit les ondes.","La plaque plongeante est la bande bleue de la coupe 1 ; la remontée chaude est la grande zone rouge de la coupe 2."]);
}

/* ---------- P5 : le tableau noir ---------- */
function p5(){
  const P=[["Les ondes S disparaissent au-delà de 2 900 km.","Le noyau externe est liquide."],["Les ondes P forment une zone d’ombre entre 103° et 142°.","Elles sont déviées à l’entrée du noyau."],["Le gradient géothermique chute fortement dans le manteau.","La convection y transfère efficacement la chaleur."],["Le gradient est fort dans la lithosphère rigide.","La chaleur y est transférée par conduction."],["Les fonds océaniques sont plus bas que les continents.","La croûte océanique est plus dense."]];
  const opts=[3,0,4,1,2].map(i=>P[i][1]);
  const el=sheet(`<h2>Le tableau noir</h2><p class="lead">Un élève a effacé la moitié du tableau. Associe chaque observation à la conclusion qui s’en déduit.</p>
  <div class="mt">${P.map((p,i)=>`<div class="o">${p[0]}</div><select data-i="${i}"><option value="">Choisir…</option>${opts.map(o=>`<option>${o}</option>`).join("")}</select>`).join("")}</div>
  <div class="bar"><button class="btn go" id="chk">Valider</button></div><div class="fb"></div>`);
  el.querySelector("#chk").onclick=()=>{
    let n=0,vide=false;el.querySelectorAll("select").forEach(s=>{const i=+s.dataset.i;s.classList.remove("good","bad");if(!s.value){vide=true;return;}if(s.value===P[i][1]){s.classList.add("good");n++;}else s.classList.add("bad");});
    if(vide)return fb(el,"Il reste des associations à faire.",false);
    if(n===5)solve("p5",el);else fb(el,n+" association(s) sur 5 correcte(s).",false);
  };
  addHints(el,"p5",["Chaque conclusion n’est utilisée qu’une fois.","Une onde qui ne traverse pas un milieu en dit long sur son état physique."]);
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
  <li>On ne connaît l’intérieur de la Terre que par des méthodes indirectes.</li>
  <li>Les ondes P et S changent de vitesse aux discontinuités ; l’absence d’ondes S révèle un milieu liquide.</li>
  <li>La croûte continentale est épaisse et peu dense, la croûte océanique mince et plus dense.</li>
  <li>Le gradient est fort dans la lithosphère (conduction) et faible dans le manteau (convection).</li></ul>
  <div class="bar"><button class="btn" onclick="window.print()">Imprimer</button><button class="btn alt" id="again">Nouvelle partie</button></div>`,{noclose:true});
  document.querySelector("#again").onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){};S=null;closeSheet();render();};
  veil.querySelector(".sheet").insertAdjacentHTML("afterbegin","");
  veil.querySelector(".endt").classList.add("endt");
}
render();
