/* SawtVox sur iPhone : commandes de l'écran verrouillé + aide pour ajouter l'icône. */
(function(){
  var $=function(i){return document.getElementById(i)};
  if("mediaSession" in navigator){
    var maj=function(){
      var t=$("pTitle")||$("nowTitle"),s=$("pSub")||$("nowSub");
      try{navigator.mediaSession.metadata=new MediaMetadata({title:(t&&t.textContent.trim())||"SawtVox",artist:"SawtVox",album:(s&&s.textContent.trim())||"",
        artwork:[{src:"/assets/icone-512.png",sizes:"512x512",type:"image/png"}]})}catch(e){}
    };
    document.addEventListener("playing",function(){setTimeout(maj,200)},true);
    if(window.__svIA)window.__svIA.addEventListener("playing",maj);
    [["nexttrack","bNext"],["previoustrack","bPrev"]].forEach(function(x){
      try{navigator.mediaSession.setActionHandler(x[0],function(){var b=$(x[1]);if(b)b.click()})}catch(e){}
    });
  }
  var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  var installe=navigator.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches);
  var vu=false;try{vu=localStorage.getItem("sv-ios-aide")==="1"}catch(e){}
  if(!ios||installe||vu||window.Capacitor)return;
  var TXT={fr:"Installer SawtVox sur l’iPhone : touchez Partager, puis « Sur l’écran d’accueil ».",
    en:"Install SawtVox on your iPhone: tap Share, then “Add to Home Screen”.",
    es:"Instala SawtVox en tu iPhone: toca Compartir y luego «Añadir a pantalla de inicio».",
    ar:"لتثبيت SawtVox على الآيفون: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».",
    tr:"SawtVox'u iPhone'a ekleyin: Paylaş'a, ardından “Ana Ekrana Ekle”ye dokunun."};
  var d=document.createElement("div");
  d.style.cssText="position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);z-index:999;display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:14px;background:#12303a;color:#fff;font-size:15px;line-height:1.35;box-shadow:0 6px 24px rgba(0,0,0,.3)";
  var p=document.createElement("span");p.style.flex="1";p.textContent=TXT[(document.documentElement.lang||"fr").slice(0,2)]||TXT.fr;
  var b=document.createElement("button");b.type="button";b.textContent="✕";b.setAttribute("aria-label","Fermer");
  b.style.cssText="background:none;border:0;color:#fff;font-size:20px;padding:6px;cursor:pointer";
  b.onclick=function(){d.remove();try{localStorage.setItem("sv-ios-aide","1")}catch(e){}};
  d.appendChild(p);d.appendChild(b);document.body.appendChild(d);
})();
