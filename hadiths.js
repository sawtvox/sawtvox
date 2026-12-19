/* SawtVox : onglet Hadiths du site (lecture protégée, comme les sourates). */
(function(){
  var API="https://throbbing-sea-426f.raspy-cake-405c.workers.dev";
  var H=[["Les actes et les intentions","'Umar",63],["Islam, foi et excellence","'Umar",193],["Laisser ce qui ne nous concerne pas","Abu Hurayra",33],["Aimer pour son frère","Anas",32],["Le licite et l'illicite","An-Nu'man",107],["Ne te mets pas en colère","Abu Hurayra",42],["Le bon comportement","Abu Dharr",42],["La religion est facilité","Abu Hurayra",52],["Se maîtriser dans la colère","Abu Hurayra",34],["La miséricorde","'Abdullah ibn 'Amr",41],["La régularité dans les œuvres","'Aisha",32],["L'affaire étonnante du croyant","Suhayb",55],["La pudeur","Abu Mas'ud",35],["L'injustice est interdite","Abu Dharr",45],["L'invocation, c'est l'adoration","An-Nu'man",43],["Les mains levées vers Allah","Salman",44],["Le dernier tiers de la nuit","Abu Hurayra",59],["La prosternation","Abu Hurayra",35],["Aucune invocation n'est perdue","Abu Sa'id",80],["Invoquer pour son frère","Abu Ad-Darda",52],["Évoquer son Seigneur","Abu Musa",37],["Avoir bonne opinion d'Allah","Abu Hurayra",59],["Deux paroles légères","Abu Hurayra",49],["L'invocation de Yunus","Sa'd",61],["La meilleure demande de pardon","Shaddad",116],["Un trésor du Paradis","Abu Musa",71],["Après chaque prière","Mu'adh",66],["L'homme qui avait tué 99 personnes","Abu Sa'id",217],["Les trois hommes de la grotte","Ibn 'Umar",379],["Le lépreux, le chauve et l'aveugle","Abu Hurayra",485],["La femme et le chien assoiffé","Abu Hurayra",48],["Le roi, le sorcier et le garçon","Suhayb",740],["Adam et Musa","Abu Hurayra",171],["Ibrahim, Sarah et le tyran","Abu Hurayra",255],["L'histoire de Jurayj","Abu Hurayra",140],["La jarre d'or","Abu Hurayra",113],["Musa et Al-Khadir","Ubayy ibn Ka'b",512],["Le dernier à entrer au Paradis","Ibn Mas'ud",420],["L'homme qui craignait son Seigneur","Abu Hurayra",109],["Effacer la dette","Abu Hurayra",55],["La religion, c'est le conseil sincère","Tamim Ad-Dari",45],["Le voisin, l'invité et la bonne parole","Abu Hurayra",56],["Les liens de parenté","Anas",38],["Regarder ceux qui ont moins que soi","Abu Hurayra",39],["Le vrai musulman","Ibn 'Amr",38],["Apprendre le Coran et l'enseigner","'Uthman",30],["Les œuvres qui continuent après la mort","Abu Hurayra",46],["Les sept qu'Allah couvrira de Son ombre","Abu Hurayra",103],["Qui est le véritable ruiné ?","Abu Hurayra",104],["La médisance","Abu Hurayra",63],["Ta mère, puis ta mère, puis ta mère","Abu Hurayra",67],["L'aumône, le pardon et l'humilité","Abu Hurayra",46],["Ne serait-ce qu'avec la moitié d'une datte","'Adi ibn Hatim",32],["La purification, moitié de la foi","Abu Malik",89],["Les cinq prières, comme une rivière","Abu Hurayra",61],["Le jeûne du Ramadan","Abu Hurayra",33],["Allah regarde les cœurs et les œuvres","Abu Hurayra",36],["Tu seras avec ceux que tu aimes","Anas",71],["Sois en ce monde comme un étranger","Ibn 'Umar",63],["La santé et le temps libre","Ibn 'Abbas",34],["La vérité mène au Paradis","Ibn Mas'ud",83],["La branche d'épines sur le chemin","Abu Hurayra",38],["Ne serais-je pas un serviteur reconnaissant ?","Al-Mughira",37],["Abu Bakr et le Prophète dans la grotte","Abu Bakr",45],["Mange de ce qui est devant toi","'Umar ibn Abi Salama",44],["La douceur du Prophète envers son serviteur","Anas",36],["Le droit d'Allah sur Ses serviteurs","Mu'adh",63],["Le jugement de Soulaymane et les deux femmes","Abu Hurayra",101],["La voix dans le nuage et le jardinier généreux","Abu Hurayra",143],["Celui qui rendit visite à son frère pour Allah","Abu Hurayra",92],["Quand Allah aime un serviteur","Abu Hurayra",65],["Les œuvres qui rapprochent d'Allah (Hadith Qudsi)","Abu Hurayra",120],["La sincérité dans les œuvres (Hadith Qudsi)","Abu Hurayra",48],["Dépense, et Je dépenserai pour toi","Abu Hurayra",34],["Les deux anges de chaque matin","Abu Hurayra",53],["La fourmi et le prophète","Abu Hurayra",53],["Le musulman est le frère du musulman","Ibn 'Umar",46],["La douceur envers le bédouin","Abu Hurayra",52],["L'homme venu du Najd interroger sur l'Islam","Talha",154],["Gloire et louange à Allah cent fois","Abu Hurayra",41]];
  var TXT={fr:["Sourates","Hadiths","Hadiths authentiques","La version française, avec ou sans l'arabe.","Avec l'arabe","Répéter ce titre","Lecture momentanément indisponible. Réessayez dans un instant.","Lecture momentanément indisponible. Réessayez dans un instant."],
    en:["Surahs","Hadiths","Authentic hadiths","Audio in French, with or without the Arabic.","With Arabic","Repeat this title","Playback is unavailable for now. Please try again.","Playback is unavailable for now. Please try again."],
    es:["Suras","Hadices","Hadices auténticos","Audio en francés, con o sin el árabe.","Con el árabe","Repetir este título","Reproducción no disponible. Inténtalo de nuevo.","Reproducción no disponible. Inténtalo de nuevo."],
    ar:["السور","الأحاديث","أحاديث صحيحة","الصوت بالفرنسية، مع العربية أو بدونها.","مع العربية","تكرار هذا المقطع","التشغيل غير متاح حاليًا. أعد المحاولة.","التشغيل غير متاح حاليًا. حاول مرة أخرى."],
    tr:["Sureler","Hadisler","Sahih hadisler","Fransızca ses, Arapçalı veya Arapçasız.","Arapça ile","Bu parçayı tekrarla","Oynatma şu anda kullanılamıyor. Tekrar deneyin.","Oynatma şu anda kullanılamıyor. Lütfen tekrar deneyin."]};
  var sec=document.getElementById("ecouter");if(!sec)return;
  var wrap=sec.querySelector(".wrap"),carte=wrap.querySelector(".card"),cur=null,hls=null,tok=null,tokExp=0,err=0;
  var st=document.createElement("style");
  st.textContent=".htabs{display:flex;gap:8px;margin:0 0 12px}.htabs button{flex:1;font:700 17px var(--font-display);padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--accent);cursor:pointer}.htabs button[aria-selected=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent)}#haudio{width:100%}#hbox h3{margin:14px 0 6px}";
  document.head.appendChild(st);
  var tabs=document.createElement("div");tabs.className="htabs";tabs.setAttribute("role","tablist");
  tabs.innerHTML='<button type="button" role="tab" data-t="0"></button><button type="button" role="tab" data-t="1"></button>';
  var box=document.createElement("div");box.className="card";box.id="hbox";
  box.innerHTML='<h2></h2><p class="lead"></p><label><input type="checkbox" id="harabe" checked> <span></span></label><div class="notice" role="status" hidden></div><h3></h3><audio id="haudio" controls controlsList="nodownload noplaybackrate" preload="none"></audio><div class="svl-row"><button type="button" class="svl" id="hloop"></button></div><ul class="list" id="hlist"></ul>';
  wrap.insertBefore(tabs,carte);wrap.insertBefore(box,carte.nextSibling);
  var au=box.querySelector("#haudio"),ul=box.querySelector("#hlist"),ar=box.querySelector("#harabe"),note=box.querySelector(".notice"),titre=box.querySelector("h3"),loop=box.querySelector("#hloop");
  au.addEventListener("contextmenu",function(e){e.preventDefault()});
  function lg(){return TXT[(document.documentElement.lang||"fr").slice(0,2)]||TXT.fr}
  function mm(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
  function peindre(){
    var t=lg();tabs.children[0].textContent=t[0];tabs.children[1].textContent=t[1];
    box.querySelector("h2").textContent=t[2];box.querySelector(".lead").textContent=t[3];
    ar.nextElementSibling.textContent=t[4];loop.textContent="🔂 "+t[5];loop.setAttribute("aria-pressed",String(au.loop));
    note.hidden=!err;note.textContent=err?t[err]:"";
  }
  function ajout(h,i){
    var li=document.createElement("li"),b=document.createElement("button");b.type="button";b.setAttribute("data-i2",i);
    b.innerHTML='<span class="n"></span><span class="nm"><span></span><small></small></span><span class="d"></span>';
    b.querySelector(".n").textContent=i+1;b.querySelector(".nm span").textContent=h[0];b.querySelector("small").textContent=h[1];b.querySelector(".d").textContent=mm(h[2]);
    b.addEventListener("click",function(){charger(i,true)});li.appendChild(b);ul.appendChild(li);
  }
  H.forEach(ajout);
  fetch("/hadiths.json",{cache:"no-cache"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.length>H.length){for(var i=H.length;i<j.length;i++){H.push(j[i]);ajout(j[i],i)}}}).catch(function(){});
  function jeton(){
    if(tok&&Date.now()<tokExp)return Promise.resolve(tok);
    var se="";try{se=localStorage.getItem("sv-session")||""}catch(e){}
    return fetch(API+"/token?tz="+(-new Date().getTimezoneOffset()),{cache:"no-store",headers:se?{Authorization:"Bearer "+se}:{}}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){tok=t;tokExp=Date.now()+600000;return t});
  }
  function stop(){if(hls){hls.destroy();hls=null}}
  function charger(i,play){
    cur=i;err=0;peindre();titre.textContent=(i+1)+". "+H[i][0];
    Array.prototype.forEach.call(ul.querySelectorAll("button"),function(b,k){b.setAttribute("aria-current",String(k===i))});
    jeton().then(function(t){
      if(cur!==i)return;
      var u=API+"/hls/"+(ar.checked?"h":"fh")+String(i+1).padStart(3,"0")+"/index.m3u8?t="+encodeURIComponent(t);
      var go=function(){if(play){var p=au.play();if(p&&p.catch)p.catch(function(){})}};
      stop();
      if(window.Hls&&Hls.isSupported()){
        hls=new Hls({maxBufferLength:30,xhrSetup:function(x){x.withCredentials=false}});
        hls.loadSource(u);hls.attachMedia(au);hls.on(Hls.Events.MANIFEST_PARSED,go);
        hls.on(Hls.Events.ERROR,function(e,d){if(d&&d.fatal){var c=d.response&&d.response.code;err=c===403?7:6;tok=null;stop();peindre()}});
      }else{au.src=u;go()}
    }).catch(function(){err=6;peindre()});
  }
  au.addEventListener("ended",function(){
    if(au.loop||cur===null)return;
    var L=H.map(function(h,i){return i});
    var n=window.SVL?SVL.suivant(L,cur,1):(cur+1)%H.length;
    if(n!==null)charger(n,true);
  });
  loop.addEventListener("click",function(){au.loop=!au.loop;peindre()});
  ar.addEventListener("change",function(){if(cur!==null)charger(cur,!au.paused)});
  var autre=document.getElementById("audio");
  au.addEventListener("play",function(){if(autre)autre.pause()});
  if(autre)autre.addEventListener("play",function(){au.pause()});
  function onglet(n){
    carte.style.display=n?"none":"";box.style.display=n?"":"none";
    tabs.children[0].setAttribute("aria-selected",String(!n));tabs.children[1].setAttribute("aria-selected",String(!!n));
  }
  Array.prototype.forEach.call(tabs.children,function(b){b.addEventListener("click",function(){onglet(+b.getAttribute("data-t"))})});
  function ancre(){if(location.hash==="#hadiths"){onglet(1);sec.scrollIntoView()}}
  window.addEventListener("hashchange",ancre);
  onglet(0);peindre();ancre();
  new MutationObserver(peindre).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
