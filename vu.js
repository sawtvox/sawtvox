/* SawtVox : repères « déjà écouté » (cercle vert), gros bouton Lecture dans les onglets, touches de l'écran verrouillé. */
(function(){
  var CLE="sawtvox-vu",VU={};
  try{VU=JSON.parse(localStorage.getItem(CLE)||"{}")||{}}catch(e){}
  var $=function(i){return document.getElementById(i)};
  function frac(k){return VU[k]||0}
  var last=0;
  function garder(){try{localStorage.setItem(CLE,JSON.stringify(VU))}catch(e){}}
  function arc(f){return (100*f).toFixed(1)+" 100"}
  function svg(f){return '<svg viewBox="0 0 36 36" aria-hidden="true"><circle class="bg" cx="18" cy="18" r="16"/><circle class="fg" cx="18" cy="18" r="16" pathLength="100" stroke-dasharray="'+arc(f)+'"/></svg>'}
  function peindre(n,f){var c=n.querySelector(".fg");if(c)c.setAttribute("stroke-dasharray",arc(f));if(f>=1)n.setAttribute("data-done","1");else n.removeAttribute("data-done")}
  function habiller(n,k){
    var f=frac(k);
    if(n.getAttribute("data-ring")!==k||!n.querySelector("svg")){var o=n.querySelector("svg");if(o)o.remove();n.setAttribute("data-ring",k);n.classList.add("ring");n.insertAdjacentHTML("afterbegin",svg(f))}
    peindre(n,f);
  }
  function paintKey(k){Array.prototype.forEach.call(document.querySelectorAll('[data-ring="'+k+'"]'),function(n){peindre(n,frac(k))})}
  function noter(k,f){
    if(frac(k)>=1)return;
    VU[k]=f>=.95?1:Math.round(f*1000)/1000;
    if(VU[k]===1||Date.now()-last>3000){last=Date.now();garder()}
    paintKey(k);
  }
  function pad(n){return ("00"+n).slice(-3)}
  var LISTES={audio:"list",haudio:"hlist",saudio:"slist",baudio:"blist"};
  function cleBouton(id,b){
    var i=+b.getAttribute("data-i2");
    if(id==="list"){var n=b.querySelector(".n");return n?"s"+pad(n.textContent.trim()):null}
    if(id==="hlist")return "h"+pad(i+1);
    return "s"+((id==="slist"?801:901)+i);
  }
  function cle(a){
    var id=LISTES[a.id];
    if(!id){var m=/\/invocations\/(?:ar_fr|fr)\/([^\/?]+)\.mp3/.exec(a.src||"");return m?"i-"+decodeURIComponent(m[1]):null}
    var b=document.querySelector("#"+id+' button[data-i2][aria-current="true"]');return b?cleBouton(id,b):null;
  }
  function suivre(a){
    if(!a||a.svSuivi)return;a.svSuivi=1;
    a.addEventListener("emptied",function(){a.svk=null});
    a.addEventListener("loadedmetadata",function(){a.svk=cle(a)});
    a.addEventListener("timeupdate",function(){if(a.paused||!(a.duration>0)||!isFinite(a.duration))return;var k=cle(a);if(!a.svk)a.svk=k;if(k&&k===a.svk&&a.currentTime>1)noter(k,a.currentTime/a.duration)});
    a.addEventListener("ended",function(){if(a.svk){VU[a.svk]=1;garder();paintKey(a.svk)}});
    a.addEventListener("play",function(){
      if(!("mediaSession" in navigator))return;
      var t=$("pTitle");try{navigator.mediaSession.metadata=new MediaMetadata({title:(t&&t.textContent.trim())||"SawtVox",artist:"SawtVox"})}catch(e){}
    });
  }
  window.addEventListener("pagehide",garder);
  document.addEventListener("visibilitychange",function(){if(document.hidden)garder()});
  window.SVVU={frac:frac,svg:svg};

  if("mediaSession" in navigator){
    var clic=function(i){return function(){var b=$(i);if(b)b.click()}};
    try{
      navigator.mediaSession.setActionHandler("play",function(){var a=window.__svA&&window.__svA();if(a)a.play()});
      navigator.mediaSession.setActionHandler("pause",function(){var a=window.__svA&&window.__svA();if(a)a.pause()});
      navigator.mediaSession.setActionHandler("nexttrack",clic("bNext"));
      navigator.mediaSession.setActionHandler("previoustrack",clic("bPrev"));
    }catch(e){}
  }

  var T={fr:["Écouter","Reprendre","Pause"],en:["Play","Resume","Pause"],es:["Escuchar","Continuar","Pausa"],ar:["استمع","متابعة","إيقاف"],tr:["Dinle","Devam","Duraklat"]};
  function t(){return T[(document.documentElement.lang||"fr").slice(0,2)]||T.fr}
  function liste(id){
    var ul=$(id);if(!ul||ul.svSuivi)return;ul.svSuivi=1;
    function deco(){Array.prototype.forEach.call(ul.querySelectorAll("button[data-i2]"),function(b){var n=b.querySelector(".n"),k=cleBouton(id,b);if(n&&k)habiller(n,k)})}
    new MutationObserver(deco).observe(ul,{childList:true});deco();
  }
  function gros(aid){
    var a=$(aid),id=LISTES[aid];if(!a||a.svGros)return;a.svGros=1;
    var btn=document.createElement("button");btn.type="button";btn.className="svbig";a.parentNode.insertBefore(btn,a);
    function boutons(){return Array.prototype.filter.call(document.querySelectorAll("#"+id+" button[data-i2]"),function(b){return b.parentNode.style.display!=="none"})}
    function prochain(){var l=boutons(),i,f;for(i=0;i<l.length;i++){f=frac(cleBouton(id,l[i]));if(f>0&&f<1)return l[i]}for(i=0;i<l.length;i++)if(frac(cleBouton(id,l[i]))<1)return l[i];return l[0]}
    function paint(){
      var cur=document.querySelector("#"+id+' button[aria-current="true"]'),b=cur||prochain(),x=t();
      var f=b?frac(cleBouton(id,b)):0,txt=!a.paused?"⏸  "+x[2]:"▶  "+x[f>0&&f<1?1:0]+(b?" · "+(+b.getAttribute("data-i2")+1):"");
      if(btn.textContent!==txt)btn.textContent=txt;
    }
    btn.addEventListener("click",function(){
      if(a.currentSrc||a.getAttribute("src")){if(a.paused){if(window.__svSetA)window.__svSetA(a);var p=a.play();if(p&&p.catch)p.catch(function(){})}else a.pause()}
      else{var b=prochain();if(b){if(window.__svSetA)window.__svSetA(a);b.click()}}
    });
    ["play","playing","pause","ended","emptied","loadedmetadata"].forEach(function(n){a.addEventListener(n,paint)});
    paint();setInterval(paint,1000);
  }
  function installer(){
    var st=document.createElement("style");
    st.textContent=".svbig{display:block;width:100%;min-height:60px;margin:6px 0 10px;border:0;border-radius:999px;background:var(--accent);color:var(--accent-ink);font:700 20px var(--font-display);cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.18)}.svbig:active{transform:scale(.98)}"+
      ".n.ring{position:relative;flex:none;width:38px;height:38px;min-width:38px!important;display:flex;align-items:center;justify-content:center;font-size:13px;opacity:1!important}.n.ring svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);fill:none;stroke-width:3}.n.ring .bg{stroke:rgba(128,128,128,.35)}.n.ring .fg{stroke:#22a55a}.n.ring[data-done] .fg{stroke-width:3.6}[aria-current=true] .n.ring .fg{stroke:#7dffa9}"+
      "li button:has(.n[data-done]){box-shadow:inset 0 0 0 2px #22a55a}";
    document.head.appendChild(st);
    ["audio","haudio","saudio","baudio"].forEach(function(i){suivre($(i))});suivre(window.__svIA);
    ["list","hlist","slist","blist"].forEach(liste);
    ["haudio","saudio","baudio"].forEach(gros);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installer);else installer();
})();
