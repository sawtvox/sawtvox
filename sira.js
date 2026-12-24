/* SawtVox : onglet Sîra, épisodes en arabe et français, lecture protégée. */
(function(){
  var API="https://throbbing-sea-426f.raspy-cake-405c.workers.dev";
  var C=[["Un monde qui attend",378],["L'eau dans le désert",374],["Le puits oublié",281],["L'armée à l'éléphant",344],["L'orphelin du lundi",448],["L'enfant du désert",377],["Seul, puis recueilli",363],["Le berger et le marchand",267],["Khadija",306],["La Pierre noire",261],["« Lis ! »",257],["« Lève-toi et avertis »",231],["Les tout premiers",286],["Du haut de Safa",216],["L'oncle qui ne cède pas",314],["« Un seul »",365],["L'exil en Abyssinie",353],["Hamza et 'Umar",259],["Le boycott et la lune fendue",238],["L'année des deux pertes",247],["L'ange des montagnes",242],["Le voyage nocturne et l'ascension",305],["Les gens de Yathrib",206],["La nuit d'al-'Aqaba",165],["Le deuxième des deux",252],["Sur la route de l'exil",219],["L'arrivée à Médine",220],["Répandez la paix",231],["L'appel",215],["Vers la Ka'ba",218],["La route de Badr",218],["Le jour de Badr",219],["Les prisonniers de Badr",247],["Le collier de Khadija",191],["Uhud, ne bougez pas",277],["Le jour où le Prophète fut blessé",286],["Les martyrs d'Uhud",245],["Khubayb",245],["Les envoyés trahis",244],["Le Fossé",292],["Les Banu Qurayza",245],["La calomnie",359],["La route d'al-Hudaybiya",263],["La trêve d'al-Hudaybiya",308],["Sous l'arbre",214],["Une lettre à Héraclius",294],["Khaybar",284],["Les gens du bateau",201],["La visite rattrapée",187],["La journée de Mu'ta",207],["La lettre cachée",259],["Dix mille hommes",241],["La vérité est venue",231],["Le jour de Hunayn",240],["Les larmes des Ansar",196],["L'expédition de Tabuk",230],["Ka'b et la vérité",325],["Les délégations",235],["Le pèlerinage d'adieu",234],["Les derniers jours",365],["Ce lundi-là",234],["Après son départ",182],["Chez lui",196],["Son visage et son caractère",168]];
  /* version "français seul" : mêmes épisodes, flux s701 à s764 */
  var FR=[175,189,134,172,223,193,186,138,147,128,126,117,143,109,153,164,168,129,117,121,119,155,101,80,117,105,105,116,97,107,116,106,122,95,133,134,119,117,117,137,125,182,127,150,110,143,133,100,97,113,126,123,118,118,96,119,165,121,117,177,115,89,88,76];
  var MODES={fr:["Arabe + français","Français seul"],en:["Arabic + French","French only"],es:["Árabe + francés","Solo francés"],ar:["عربي + فرنسي","الفرنسية فقط"],tr:["Arapça + Fransızca","Yalnız Fransızca"]};
  var seul=false;try{seul=localStorage.getItem("sv-sira-fr")==="1"}catch(e){}
  var TXT={fr:["Sîra","La vie du Prophète ﷺ","Récits tirés du Coran et de hadiths authentiques. Audio en arabe et en français.","Répéter cet épisode","Lecture momentanément indisponible. Réessayez dans un instant."],
    en:["Sira","The life of the Prophet ﷺ","Accounts from the Quran and authentic hadith. Audio in Arabic and French.","Repeat this episode","Playback is unavailable for now. Please try again."],
    es:["Sira","La vida del Profeta ﷺ","Relatos del Corán y de hadices auténticos. Audio en árabe y francés.","Repetir este episodio","Reproducción no disponible. Inténtalo de nuevo."],
    ar:["السيرة النبوية","سيرة النبي ﷺ","من القرآن والأحاديث الصحيحة. الصوت بالعربية والفرنسية.","تكرار هذه الحلقة","التشغيل غير متاح حاليًا. حاول مرة أخرى."],
    tr:["Siyer","Peygamber'in ﷺ hayatı","Kur'an ve sahih hadislerden. Arapça ve Fransızca ses.","Bu bölümü tekrarla","Oynatma şu anda kullanılamıyor. Lütfen tekrar deneyin."]};
  var sec=document.getElementById("ecouter");if(!sec)return;
  var wrap=sec.querySelector(".wrap"),carte=wrap.querySelector(".card:not(#hbox)"),tabs=wrap.querySelector(".htabs"),hbox=document.getElementById("hbox");
  if(!carte||!tabs||!hbox)return;
  var st=document.createElement("style");
  st.textContent="#ecouter .htabs{flex-wrap:wrap}#saudio{width:100%}#sbox h3{margin:14px 0 6px}#slist{align-content:start;min-height:0!important}#smode{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}#smode button{flex:1;min-width:130px;min-height:42px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-weight:600;cursor:pointer}#smode button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}";
  document.head.appendChild(st);
  var tab=document.createElement("button");tab.type="button";tab.setAttribute("role","tab");tab.setAttribute("aria-selected","false");tabs.appendChild(tab);
  var box=document.createElement("div");box.className="card";box.id="sbox";box.style.display="none";
  box.innerHTML='<h2></h2><p class="lead"></p><div class="notice" role="status" hidden></div><h3></h3><div id="smode"><button type="button"></button><button type="button"></button></div><audio id="saudio" controls controlsList="nodownload noplaybackrate" preload="none"></audio><div class="svl-row"><button type="button" class="svl" id="sloop"></button></div><ul class="list" id="slist"></ul>';
  wrap.insertBefore(box,hbox.nextSibling);
  var au=box.querySelector("#saudio"),ul=box.querySelector("#slist"),note=box.querySelector(".notice"),titre=box.querySelector("h3"),loop=box.querySelector("#sloop"),modes=box.querySelectorAll("#smode button");
  var cur=null,hls=null,tok=null,tokExp=0,err=false,essais=0;
  au.addEventListener("contextmenu",function(e){e.preventDefault()});
  function lg(){return TXT[(document.documentElement.lang||"fr").slice(0,2)]||TXT.fr}
  function mm(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
  function peindre(){
    var t=lg();tab.textContent=t[0];
    box.querySelector("h2").textContent=t[1];box.querySelector(".lead").textContent=t[2];
    loop.textContent="🔂 "+t[3];loop.setAttribute("aria-pressed",String(au.loop));
    var m=MODES[(document.documentElement.lang||"fr").slice(0,2)]||MODES.fr;
    Array.prototype.forEach.call(modes,function(b,k){b.textContent=((k===1)===seul?"✓ ":"")+m[k];b.setAttribute("aria-pressed",String((k===1)===seul))});
    note.hidden=!err;note.textContent=err?t[4]:"";
  }
  C.forEach(function(c,i){
    var li=document.createElement("li"),b=document.createElement("button");b.type="button";b.setAttribute("data-i2",i);
    b.innerHTML='<span class="n"></span><span class="nm"><span></span></span><span class="d"></span>';
    b.querySelector(".n").textContent=i+1;b.querySelector(".nm span").textContent=c[0];b.querySelector(".d").textContent=mm(c[1]);
    b.addEventListener("click",function(){essais=0;charger(i,true,0)});li.appendChild(b);ul.appendChild(li);
  });
  function durees(){Array.prototype.forEach.call(ul.querySelectorAll(".d"),function(d,k){d.textContent=mm(seul?FR[k]:C[k][1])})}
  Array.prototype.forEach.call(modes,function(b,k){b.addEventListener("click",function(){
    var v=k===1;if(v===seul)return;seul=v;try{localStorage.setItem("sv-sira-fr",v?"1":"0")}catch(e){}
    durees();peindre();if(cur!==null){essais=0;charger(cur,!au.paused,0)}
  })});
  durees();
  function jeton(){
    if(tok&&Date.now()<tokExp)return Promise.resolve(tok);
    var se="";try{se=localStorage.getItem("sv-session")||""}catch(e){}
    return fetch(API+"/token?tz="+(-new Date().getTimezoneOffset()),{cache:"no-store",headers:se?{Authorization:"Bearer "+se}:{}}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){tok=t;tokExp=Date.now()+600000;return t});
  }
  function stop(){if(hls){hls.destroy();hls=null}}
  /* le jeton dure 15 min : après une longue pause on recharge au même endroit */
  function reprendre(){
    if(cur===null||essais>=2){err=true;stop();peindre();return}
    essais++;tok=null;charger(cur,true,au.currentTime);
  }
  /* grand lecteur au centre de la page : il pilote aussi la Sîra */
  var navAutre=null,navPose=false;
  function brancher(i){
    if(window.__svSetA&&window.__svA&&window.__svA()!==au)window.__svSetA(au);
    if(window.__svParts){try{window.__svParts(0)}catch(e){}}
    var t=document.getElementById("pTitle"),u=document.getElementById("pSub");
    if(t)t.textContent=(i+1)+". "+C[i][0];if(u)u.textContent=lg()[1];
    if(!navPose){
      navPose=true;navAutre=window.__svNav;
      window.__svNav=function(d){
        if(window.__svA&&window.__svA()===au){if(cur!==null){essais=0;charger((cur+d+C.length)%C.length,true,0)}return true}
        return navAutre?navAutre(d):false;
      };
    }
  }
  function charger(i,play,pos){
    cur=i;err=false;peindre();titre.textContent=(i+1)+". "+C[i][0];
    brancher(i);
    Array.prototype.forEach.call(ul.querySelectorAll("button"),function(b,k){b.setAttribute("aria-current",String(k===i))});
    jeton().then(function(t){
      if(cur!==i)return;
      var u=API+"/hls/s"+((seul?701:801)+i)+"/index.m3u8?t="+encodeURIComponent(t);
      var go=function(){if(pos)au.currentTime=pos;if(play){var p=au.play();if(p&&p.catch)p.catch(function(){})}};
      stop();
      if(window.Hls&&Hls.isSupported()){
        hls=new Hls({maxBufferLength:1800,maxMaxBufferLength:3600,maxBufferSize:150000000,xhrSetup:function(x){x.withCredentials=false}});
        hls.loadSource(u);hls.attachMedia(au);hls.on(Hls.Events.MANIFEST_PARSED,go);
        hls.on(Hls.Events.ERROR,function(e,d){if(d&&d.fatal)reprendre()});
      }else{au.src=u;au.addEventListener("loadedmetadata",go,{once:true});au.load()}
    }).catch(function(){err=true;peindre()});
  }
  au.addEventListener("error",function(){if(!hls&&au.getAttribute("src"))reprendre()});
  au.addEventListener("playing",function(){essais=0});
  au.addEventListener("ended",function(){if(!au.loop&&cur!==null&&cur<C.length-1)charger(cur+1,true,0)});
  loop.addEventListener("click",function(){au.loop=!au.loop;peindre()});
  var autres=["audio","haudio","baudio"].map(function(id){return document.getElementById(id)}).concat([window.__svIA]);
  au.addEventListener("play",function(){autres.concat([window.__svIA]).forEach(function(a){if(a)a.pause()})});
  /* pendant la Sîra, on cache le choix "Arabe / Français seul" des sourates (la Sîra a ses propres boutons) */
  var ab=document.getElementById("arabeBox");
  document.addEventListener("play",function(e){if(ab)ab.style.display=e.target===au?"none":""},true);
  autres.forEach(function(a){if(a)a.addEventListener("play",function(){au.pause()})});
  function ouvrir(){
    carte.style.display="none";hbox.style.display="none";box.style.display="";
    Array.prototype.forEach.call(tabs.children,function(b){b.setAttribute("aria-selected",String(b===tab))});
  }
  function fermer(){box.style.display="none";tab.setAttribute("aria-selected","false")}
  tab.addEventListener("click",ouvrir);
  Array.prototype.forEach.call(tabs.children,function(b){if(b!==tab)b.addEventListener("click",fermer)});
  function ancre(){if(location.hash==="#sira"){ouvrir();sec.scrollIntoView()}else if(location.hash==="#hadiths")fermer()}
  window.addEventListener("hashchange",ancre);
  peindre();ancre();
  new MutationObserver(peindre).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
