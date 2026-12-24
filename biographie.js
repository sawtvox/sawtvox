/* SawtVox : onglet Biographie (imam al-Bukhari), 10 chapitres en audio français, lecture protégée. */
(function(){
  var API="https://throbbing-sea-426f.raspy-cake-405c.workers.dev";
  var C=[["Sa famille, son enfance et ses débuts",501],["Les maîtres d'al-Bukhari",217],["Sa conduite, ses qualités et son détachement",688],["L'admiration de ceux qui l'ont connu",892],["Le regard de ses pairs et de ses élèves",430],["Une mémoire hors du commun",877],["Les mérites de son Recueil authentique",250],["L'épreuve : la prononciation du Coran",483],["Ses livres et ceux qui les ont transmis",379],["Le retour à Boukhara et la mort",303]];
  var TXT={fr:["Biographie","L'imam al-Bukhari","Sa vie en 10 chapitres, d'après Ibn Hajar. Audio en français.","Répéter ce chapitre","Lecture momentanément indisponible. Réessayez dans un instant."],
    en:["Biography","Imam al-Bukhari","His life in 10 chapters, after Ibn Hajar. Audio in French.","Repeat this chapter","Playback is unavailable for now. Please try again."],
    es:["Biografía","El imam al-Bujari","Su vida en 10 capítulos, según Ibn Hayar. Audio en francés.","Repetir este capítulo","Reproducción no disponible. Inténtalo de nuevo."],
    ar:["السيرة","الإمام البخاري","سيرته في عشرة فصول، من كلام ابن حجر. الصوت بالفرنسية.","تكرار هذا الفصل","التشغيل غير متاح حاليًا. حاول مرة أخرى."],
    tr:["Biyografi","İmam Buhari","İbn Hacer'e göre 10 bölümde hayatı. Fransızca ses.","Bu bölümü tekrarla","Oynatma şu anda kullanılamıyor. Lütfen tekrar deneyin."]};
  var sec=document.getElementById("ecouter");if(!sec)return;
  var wrap=sec.querySelector(".wrap"),carte=wrap.querySelector(".card:not(#hbox)"),tabs=wrap.querySelector(".htabs"),hbox=document.getElementById("hbox");
  if(!carte||!tabs||!hbox)return;
  var st=document.createElement("style");
  st.textContent="#baudio{width:100%}#bbox h3{margin:14px 0 6px}#blist{align-content:start;min-height:0!important}";
  document.head.appendChild(st);
  var tab=document.createElement("button");tab.type="button";tab.setAttribute("role","tab");tab.setAttribute("aria-selected","false");tabs.appendChild(tab);
  var box=document.createElement("div");box.className="card";box.id="bbox";box.style.display="none";
  box.innerHTML='<h2></h2><p class="lead"></p><div class="notice" role="status" hidden></div><h3></h3><audio id="baudio" controls controlsList="nodownload noplaybackrate" preload="none"></audio><div class="svl-row"><button type="button" class="svl" id="bloop"></button></div><ul class="list" id="blist"></ul>';
  wrap.insertBefore(box,hbox.nextSibling);
  var au=box.querySelector("#baudio"),ul=box.querySelector("#blist"),note=box.querySelector(".notice"),titre=box.querySelector("h3"),loop=box.querySelector("#bloop");
  var cur=null,hls=null,tok=null,tokExp=0,err=false,essais=0;
  au.addEventListener("contextmenu",function(e){e.preventDefault()});
  function lg(){return TXT[(document.documentElement.lang||"fr").slice(0,2)]||TXT.fr}
  function mm(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
  function peindre(){
    var t=lg();tab.textContent=t[0];
    box.querySelector("h2").textContent=t[1];box.querySelector(".lead").textContent=t[2];
    loop.textContent="🔂 "+t[3];loop.setAttribute("aria-pressed",String(au.loop));
    note.hidden=!err;note.textContent=err?t[4]:"";
  }
  C.forEach(function(c,i){
    var li=document.createElement("li"),b=document.createElement("button");b.type="button";b.setAttribute("data-i2",i);
    b.innerHTML='<span class="n"></span><span class="nm"><span></span></span><span class="d"></span>';
    b.querySelector(".n").textContent=i+1;b.querySelector(".nm span").textContent=c[0];b.querySelector(".d").textContent=mm(c[1]);
    b.addEventListener("click",function(){essais=0;charger(i,true,0)});li.appendChild(b);ul.appendChild(li);
  });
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
  /* grand lecteur au centre de la page : il pilote aussi la biographie */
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
      var u=API+"/hls/s"+(901+i)+"/index.m3u8?t="+encodeURIComponent(t);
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
  var autres=["audio","haudio"].map(function(id){return document.getElementById(id)});
  au.addEventListener("play",function(){autres.forEach(function(a){if(a)a.pause()})});
  autres.forEach(function(a){if(a)a.addEventListener("play",function(){au.pause()})});
  function ouvrir(){
    carte.style.display="none";hbox.style.display="none";box.style.display="";
    Array.prototype.forEach.call(tabs.children,function(b){b.setAttribute("aria-selected",String(b===tab))});
  }
  function fermer(){box.style.display="none";tab.setAttribute("aria-selected","false")}
  tab.addEventListener("click",ouvrir);
  Array.prototype.forEach.call(tabs.children,function(b){if(b!==tab)b.addEventListener("click",fermer)});
  function ancre(){if(location.hash==="#biographie"){ouvrir();sec.scrollIntoView()}else if(location.hash==="#hadiths")fermer()}
  window.addEventListener("hashchange",ancre);
  peindre();ancre();
  new MutationObserver(peindre).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
