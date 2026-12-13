/* Parties d'écoute des longues sourates : bande sélectionnable. Temps en secondes dans l'audio, titres [fr,en,es,ar,tr]. */
(function(){
var D={
12:{end:2668.6,p:[
[0,1,6,["Le rêve de Yûsuf","Joseph's dream","El sueño de José","رؤيا يوسف","Yusuf'un rüyası"]],
[134.9,7,20,["Les frères et le puits","The brothers and the well","Los hermanos y el pozo","إخوة يوسف والجُبّ","Kardeşler ve kuyu"]],
[407.9,21,34,["En Égypte, chez le gouverneur","In Egypt, in the governor's house","En Egipto, en casa del gobernador","في بيت العزيز بمصر","Mısır'da, vezirin evinde"]],
[801.1,35,42,["En prison","In prison","En la cárcel","في السجن","Zindanda"]],
[1039.0,43,57,["Le rêve du roi","The king's dream","El sueño del rey","رؤيا الملك","Kralın rüyası"]],
[1385.5,58,68,["Les frères en Égypte","The brothers in Egypt","Los hermanos en Egipto","إخوة يوسف في مصر","Kardeşler Mısır'da"]],
[1672.6,69,87,["La coupe et le jeune frère","The cup and the younger brother","La copa y el hermano menor","السقاية وأخو يوسف","Su kabı ve küçük kardeş"]],
[2112.1,88,101,["Les retrouvailles","The reunion","El reencuentro","لمّ الشمل","Kavuşma"]],
[2454.2,102,111,["Les leçons du récit","Lessons of the story","Las lecciones del relato","العبرة من القصة","Kıssadan dersler"]]]},
18:{end:2391.8,p:[
[0,1,8,["Ouverture","Opening","Apertura","الافتتاح","Giriş"]],
[126.9,9,26,["Les gens de la caverne","The people of the cave","La gente de la caverna","أصحاب الكهف","Ashab-ı Kehf"]],
[628.4,27,31,["Conseils au Prophète","Guidance for the Prophet","Consejos al Profeta","توجيهات للنبي","Peygamber'e öğütler"]],
[796.6,32,44,["L'homme aux deux jardins","The man with two gardens","El hombre de los dos jardines","صاحب الجنتين","İki bahçe sahibi"]],
[1038.6,45,59,["La vie d'ici-bas et le Jour des comptes","This life and the Day of Reckoning","La vida terrenal y el Día del Juicio","الحياة الدنيا ويوم الحساب","Dünya hayatı ve hesap günü"]],
[1458.8,60,82,["Moussa et Al-Khidr","Moses and Al-Khidr","Moisés y Al-Jidr","موسى والخضر","Musa ve Hızır"]],
[1907.1,83,98,["Dhoul-Qarnayn","Dhul-Qarnayn","Dhul-Qarnayn","ذو القرنين","Zülkarneyn"]],
[2175.4,99,110,["Le Jour dernier et conclusion","The Last Day and conclusion","El Último Día y conclusión","اليوم الآخر والخاتمة","Kıyamet günü ve son"]]]}};
var W={fr:["Partie","versets","S'arrêter à la fin de la partie","Voir les parties"],en:["Part","verses","Stop at the end of the part","Show the parts"],es:["Parte","versículos","Parar al final de la parte","Ver las partes"],ar:["الجزء","الآيات","التوقف عند نهاية الجزء","عرض الأجزاء"],tr:["Bölüm","ayetler","Bölüm sonunda dur","Bölümleri göster"]};
var a=document.getElementById("audio");if(!a)return;
var css=document.createElement("style");css.textContent=
".svp{width:100%;text-align:start;margin:4px 0}.svp-t{font-weight:600;font-size:15px;line-height:1.35}.svp-v{font-size:13px;color:var(--muted)}"+
".svp-bar{display:flex;gap:3px;direction:ltr;touch-action:pan-y}.svp-bar button{all:unset;box-sizing:border-box;cursor:pointer;height:32px;min-width:10px;display:flex;align-items:center}"+
".svp-bar i{display:block;width:100%;height:8px;border-radius:3px;background:color-mix(in srgb,currentColor 22%,transparent);overflow:hidden}"+
".svp-bar b{display:block;height:100%;width:0;background:var(--accent)}.svp-bar [aria-current=true] i{height:16px;outline:1px solid var(--accent)}"+
".svp-bar button:focus-visible{outline:2px solid var(--accent)}.svp summary{cursor:pointer;font-size:14px;padding:6px 0}"+
".svp ol{list-style:none;margin:0;padding:0}.svp li button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;justify-content:space-between;gap:10px;padding:9px 8px;border-radius:8px;font-size:14px}"+
".svp li button[aria-current=true]{background:var(--accent-soft)}.svp li button:focus-visible{outline:2px solid var(--accent)}.svp li span+span{color:var(--muted);white-space:nowrap}"+
".svp label{display:flex;gap:8px;align-items:center;font-size:13px;padding:4px 0}";
document.head.appendChild(css);
var boxes=[],n=null,idx=0,wanted=null,stop=false,last=null,fresh=true;
[[".pcard .pseek","afterend"],["#ecouter .speed","beforebegin"]].forEach(function(t){
  var el=document.querySelector(t[0]);if(!el)return;
  var b=document.createElement("div");b.className="svp";b.hidden=true;el.insertAdjacentElement(t[1],b);boxes.push(b)});
function lg(){var l=document.documentElement.lang;return W[l]?l:"fr"}
function li(){return["fr","en","es","ar","tr"].indexOf(lg())}
function mmss(t){t=Math.floor(t);var s=t%60;return Math.floor(t/60)+":"+(s<10?"0":"")+s}
function at(t){var p=D[n].p,k=0;for(var i=0;i<p.length;i++)if(t>=p[i][0]-0.25)k=i;return k}
function el(tag,txt,cls){var e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
function build(){
  boxes.forEach(function(b){
    var open=b.querySelector("details")&&b.querySelector("details").open;
    b.textContent="";b.hidden=!D[n];if(!D[n])return;
    var p=D[n].p,w=W[lg()];
    b.appendChild(el("div","","svp-t"));b.appendChild(el("div","","svp-v"));
    var bar=el("div",null,"svp-bar"),det=el("details"),ol=el("ol");det.open=!!open;det.appendChild(el("summary",w[3]));
    p.forEach(function(x,i){
      var end=i+1<p.length?p[i+1][0]:D[n].end,title=x[3][li()];
      var s=el("button");s.type="button";s.style.flex=(end-x[0])+" 1 0";s.title=title;s.setAttribute("aria-label",w[0]+" "+(i+1)+" : "+title);
      var t=el("i");t.appendChild(el("b"));s.appendChild(t);s.addEventListener("click",function(){go(i)});bar.appendChild(s);
      var r=el("button");r.type="button";r.appendChild(el("span",(i+1)+". "+title));r.appendChild(el("span",mmss(end-x[0])));r.addEventListener("click",function(){go(i)});
      var row=el("li");row.appendChild(r);ol.appendChild(row)});
    var lab=el("label"),c=el("input");c.type="checkbox";c.checked=stop;c.addEventListener("change",function(){stop=c.checked;boxes.forEach(function(o){var q=o.querySelector("input");if(q)q.checked=stop})});
    lab.appendChild(c);lab.appendChild(document.createTextNode(w[2]));
    det.appendChild(ol);b.appendChild(bar);b.appendChild(det);b.appendChild(lab)});
  paint()}
function paint(){
  if(!D[n])return;
  var p=D[n].p,t=wanted!==null?wanted:fresh?0:a.currentTime||0,w=W[lg()];idx=at(t);
  boxes.forEach(function(b){
    var x=p[idx];
    b.querySelector(".svp-t").textContent=w[0]+" "+(idx+1)+"/"+p.length+" · "+x[3][li()];
    b.querySelector(".svp-v").textContent=w[1]+" "+x[1]+"–"+x[2];
    [].forEach.call(b.querySelectorAll(".svp-bar button"),function(s,i){
      var end=i+1<p.length?p[i+1][0]:D[n].end;
      s.setAttribute("aria-current",String(i===idx));
      s.querySelector("b").style.width=Math.max(0,Math.min(1,(t-p[i][0])/(end-p[i][0])))*100+"%"});
    [].forEach.call(b.querySelectorAll("li button"),function(r,i){r.setAttribute("aria-current",String(i===idx))})})}
function go(i){var t=D[n].p[i][0];last=null;wanted=t;paint();if(window.__svGo&&window.__svGo(t)!==false)return;wanted=null;paint()}
a.addEventListener("timeupdate",function(){
  if(!D[n]||(fresh&&wanted===null))return;
  var t=a.currentTime;
  if(wanted!==null){if(Math.abs(t-wanted)>2)return;wanted=null}
  if(stop&&!a.paused&&last!==null&&t>last&&t-last<2&&at(t)===at(last)+1){a.pause();last=t;paint();return}
  last=t;paint()});
a.addEventListener("loadedmetadata",function(){fresh=false;last=null});
a.addEventListener("seeked",function(){if(!fresh){wanted=null;last=null;paint()}});
window.__svParts=function(num){if(num!==n){n=num;wanted=null;last=null;fresh=true}build()};
})();
