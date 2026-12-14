/* SawtVox : lecture aléatoire, répétition du titre, reprise au début en fin de liste. */
(function(){
  var alea=false,vus={},hist=[],boutons=[];
  try{alea=localStorage.getItem("sv-alea")==="1"}catch(e){}
  var TXT={fr:["Lecture aléatoire","Répéter ce titre"],en:["Shuffle","Repeat this title"],es:["Aleatorio","Repetir este título"],ar:["تشغيل عشوائي","تكرار هذا المقطع"],tr:["Karışık çal","Bu parçayı tekrarla"]};
  function suivant(L,cur,d){
    if(!L.length)return null;
    if(alea){
      if(d<0){while(hist.length){var p=hist.pop();if(p!==cur&&L.indexOf(p)>=0)return p}return cur===null?L[0]:cur}
      var reste=L.filter(function(x){return x!==cur&&!vus[x]});
      if(!reste.length){vus={};reste=L.filter(function(x){return x!==cur})}
      if(!reste.length)return cur;
      if(cur!==null){vus[cur]=1;hist.push(cur)}
      var n=reste[Math.floor(Math.random()*reste.length)];vus[n]=1;return n;
    }
    var k=L.indexOf(cur);if(k<0)return L[d<0?L.length-1:0];
    return L[(k+d+L.length)%L.length];
  }
  window.SVL={suivant:suivant};
  function audio(){return document.getElementById("audio")}
  function peindre(){
    var t=TXT[(document.documentElement.lang||"fr").slice(0,2)]||TXT.fr,a=audio();
    boutons.forEach(function(x){
      var on=x.type?!!(a&&a.loop):alea,txt=(x.type?"🔂 ":"🔀 ")+t[x.type];
      if(x.b.textContent!==txt)x.b.textContent=txt;
      x.b.setAttribute("aria-pressed",String(on));
    });
  }
  function bouton(type,clic){
    var b=document.createElement("button");b.type="button";b.className="svl";
    b.addEventListener("click",function(){clic();peindre()});
    boutons.push({b:b,type:type});return b;
  }
  function basculerAlea(listeId){
    alea=!alea;vus={};hist=[];
    try{localStorage.setItem("sv-alea",alea?"1":"0")}catch(e){}
    var a=audio();
    if(alea&&listeId&&a&&a.paused){
      var l=Array.prototype.filter.call(document.querySelectorAll("#"+listeId+" button[data-i2]"),function(b){return b.offsetParent!==null&&b.textContent.indexOf("🔒")<0});
      if(l.length)l[Math.floor(Math.random()*l.length)].click();
    }
  }
  function rangee(){var d=document.createElement("div");d.className="svl-row";return d}
  function installer(){
    var st=document.createElement("style");
    st.textContent=".svl-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 16px}.svl{font:inherit;font-size:14px;font-weight:700;padding:9px 14px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--accent);cursor:pointer}.svl[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}";
    document.head.appendChild(st);
    var ctl=document.querySelector("#vPlay .ctl")||document.querySelector("#pcard .pctl");
    if(ctl){var r=rangee();r.appendChild(bouton(0,function(){basculerAlea(null)}));
      r.appendChild(bouton(1,function(){var a=audio();if(a)a.loop=!a.loop}));ctl.parentNode.insertBefore(r,ctl.nextSibling)}
    ["list","hlist"].forEach(function(id){
      var ul=document.getElementById(id);if(!ul)return;
      var r=rangee();r.appendChild(bouton(0,function(){basculerAlea(id)}));ul.parentNode.insertBefore(r,ul);
    });
    peindre();
    new MutationObserver(peindre).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installer);else installer();
})();
