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
[2175.4,99,110,["Le Jour dernier et conclusion","The Last Day and conclusion","El Último Día y conclusión","اليوم الآخر والخاتمة","Kıyamet günü ve son"]]]},
2:{end:9372.6,p:[
[0,1,29,["Croyants, incroyants et hypocrites","Believers, disbelievers and hypocrites","Creyentes, incrédulos e hipócritas","المؤمنون والكافرون والمنافقون","Müminler, kafirler ve münafıklar"]],
[668.3,30,59,["Âdam et les bienfaits envers les fils d'Isrâ'îl","Adam and the favors to the Children of Israel","Adán y los favores a los Hijos de Israel","آدم ونِعَم الله على بني إسرائيل","Âdem ve İsrailoğullarına verilen nimetler"]],
[1373.7,60,103,["Mûsâ, la vache et les manquements","Musa, the cow and the failings","Musa, la vaca y los incumplimientos","موسى والبقرة ونقض العهود","Musa, inek ve ahde vefasızlık"]],
[2785.2,104,141,["Ibrâhîm, la Maison et la religion","Ibrahim, the House and the faith","Ibrahim, la Casa y la fe","إبراهيم والبيت والملّة","İbrahim, Kâbe ve din"]],
[3897,142,177,["La direction de la prière et la piété","The direction of prayer and true piety","La dirección de la oración y la piedad","القبلة والبرّ","Kıble ve gerçek iyilik"]],
[4954.1,178,203,["Lois : talion, jeûne et pèlerinage","Laws: retribution, fasting and pilgrimage","Leyes: talión, ayuno y peregrinación","أحكام: القصاص والصيام والحج","Hükümler: kısas, oruç ve hac"]],
[5886.1,204,242,["Famille : mariage, divorce et veuvage","Family: marriage, divorce and widowhood","Familia: matrimonio, divorcio y viudez","الأسرة: الزواج والطلاق والعدّة","Aile: evlilik, boşanma ve iddet"]],
[7395.7,243,260,["Récits et Verset du Trône","Stories and the Throne Verse","Relatos y el Versículo del Trono","قصص وآية الكرسي","Kıssalar ve Ayetü'l-Kürsî"]],
[8294.9,261,284,["Aumône, usure et dettes","Charity, usury and debts","Limosna, usura y deudas","الصدقة والربا والدَّين","Sadaka, faiz ve borçlar"]],
[9253.7,285,286,["Les deux derniers versets","The last two verses","Los dos últimos versículos","الآيتان الأخيرتان","Son iki ayet"]]]},
3:{end:5428.3,p:[
[0,1,32,["Le Livre et les fondements de la foi","The Book and the foundations of faith","El Libro y los fundamentos de la fe","الكتاب وأصول الإيمان","Kitap ve imanın temelleri"]],
[896.6,33,63,["La famille d'Imrân, Maryam et Îsâ","The family of Imran, Maryam and Isa","La familia de Imrán, Maryam e Isa","آل عمران ومريم وعيسى","İmran ailesi, Meryem ve İsa"]],
[1685.5,64,120,["Les gens du Livre et l'unité des croyants","The People of the Book and the unity of believers","La Gente del Libro y la unidad de los creyentes","أهل الكتاب ووحدة المؤمنين","Ehl-i Kitap ve müminlerin birliği"]],
[3241,121,175,["La bataille d'Uhud","The Battle of Uhud","La batalla de Uhud","غزوة أُحُد","Uhud Savaşı"]],
[4685.1,176,200,["Leçons, signes et patience","Lessons, signs and patience","Lecciones, signos y paciencia","عبر وآيات وصبر","Dersler, deliller ve sabır"]]]},
4:{end:5740.2,p:[
[0,1,14,["Famille, orphelins et héritage","Family, orphans and inheritance","Familia, huérfanos y herencia","الأسرة واليتامى والميراث","Aile, yetimler ve miras"]],
[590.6,15,28,["Mariage et unions interdites","Marriage and forbidden unions","El matrimonio y las uniones prohibidas","الزواج والمحرمات","Evlilik ve haram kılınan akrabalar"]],
[1133,29,42,["Biens, justice et devoirs des époux","Wealth, justice and duties of spouses","Bienes, justicia y deberes conyugales","الأموال والعدل وحقوق الزوجين","Mal, adalet ve eşlerin görevleri"]],
[1560.8,43,57,["Prière, purification et gens du Livre","Prayer, purification and the People of the Book","Oración, purificación y la Gente del Libro","الصلاة والطهارة وأهل الكتاب","Namaz, temizlik ve Ehl-i Kitap"]],
[2010.3,58,70,["Confiance, justice et obéissance","Trust, justice and obedience","Confianza, justicia y obediencia","الأمانة والعدل والطاعة","Emanet, adalet ve itaat"]],
[2359.7,71,91,["Combat et hypocrites","Fighting and the hypocrites","El combate y los hipócritas","القتال والمنافقون","Savaş ve münafıklar"]],
[3083.7,92,104,["Homicide, émigration et prière en voyage","Homicide, emigration and prayer while travelling","Homicidio, emigración y oración en viaje","القتل والهجرة وصلاة المسافر","Cinayet, hicret ve yolculukta namaz"]],
[3647.6,105,126,["Justice, loyauté et hypocrisie","Justice, loyalty and hypocrisy","Justicia, lealtad e hipocresía","العدل والأمانة والنفاق","Adalet, sadakat ve ikiyüzlülük"]],
[4178.3,127,152,["Les femmes, l'équité et la foi","Women, fairness and faith","Las mujeres, la equidad y la fe","النساء والإنصاف والإيمان","Kadınlar, adalet ve iman"]],
[4968.3,153,176,["Gens du Livre, Îsâ et dernières règles","People of the Book, Isa and final rulings","Gente del Libro, Isa y últimas normas","أهل الكتاب وعيسى وخاتمة الأحكام","Ehl-i Kitap, İsa ve son hükümler"]]]},
5:{end:4280.2,p:[
[0,1,11,["Engagements, aliments permis et ablutions","Covenants, lawful food and ablution","Compromisos, alimentos lícitos y abluciones","العقود والأطعمة والوضوء","Ahidler, helal yiyecekler ve abdest"]],
[574.6,12,26,["Le pacte des fils d'Isrâ'îl","The covenant of the Children of Israel","El pacto de los Hijos de Israel","ميثاق بني إسرائيل","İsrailoğullarının sözleşmesi"]],
[1124.8,27,50,["Les deux fils d'Âdam, sanctions et jugement","The two sons of Adam, penalties and judgment","Los dos hijos de Adán, sanciones y juicio","ابنا آدم والعقوبات والحكم","Âdem'in iki oğlu, cezalar ve hüküm"]],
[2005.7,51,86,["Alliances, gens du Livre et Îsâ","Alliances, the People of the Book and Isa","Alianzas, la Gente del Libro e Isa","الولاء وأهل الكتاب وعيسى","Dostluk, Ehl-i Kitap ve İsa"]],
[3098.1,87,108,["Licite, serments et témoignage","Lawful things, oaths and testimony","Lo lícito, los juramentos y el testimonio","الحلال والأيمان والشهادة","Helaller, yeminler ve şahitlik"]],
[3857.4,109,120,["Îsâ et la table servie","Isa and the table spread","Isa y la mesa servida","عيسى والمائدة","İsa ve sofra"]]]},
6:{end:4763.5,p:[
[0,1,32,["Allah Créateur et ceux qui nient","Allah the Creator and those who deny","Alá el Creador y quienes niegan","الله الخالق والمكذّبون","Yaratıcı Allah ve inkâr edenler"]],
[779,33,73,["Les messagers, l'épreuve et la science de l'invisible","The messengers, trial and knowledge of the unseen","Los mensajeros, la prueba y la ciencia de lo invisible","الرسل والابتلاء وعلم الغيب","Peygamberler, imtihan ve gaybın bilgisi"]],
[1925.8,74,90,["Ibrâhîm et les prophètes","Ibrahim and the prophets","Ibrahim y los profetas","إبراهيم والأنبياء","İbrahim ve peygamberler"]],
[2362.1,91,122,["Le Livre, la vie et la lumière","The Book, life and light","El Libro, la vida y la luz","الكتاب والحياة والنور","Kitap, hayat ve nur"]],
[3335.8,123,150,["Les idolâtres et leurs interdits","The idolaters and their prohibitions","Los idólatras y sus prohibiciones","المشركون وتحريماتهم","Müşrikler ve haramları"]],
[4268.4,151,165,["Les grands commandements et la conclusion","The great commandments and conclusion","Los grandes mandamientos y la conclusión","الوصايا الكبرى والخاتمة","Büyük emirler ve sonuç"]]]},
7:{end:5214.6,p:[
[0,1,25,["Âdam et Iblîs","Adam and Iblis","Adán e Iblís","آدم وإبليس","Âdem ve İblis"]],
[484,26,58,["Les fils d'Âdam, le Paradis et l'Enfer","The children of Adam, Paradise and Hell","Los hijos de Adán, el Paraíso y el Infierno","بنو آدم والجنة والنار","Âdemoğulları, cennet ve cehennem"]],
[1519.2,59,102,["Nûh, Hûd, Sâlih, Lût et Chou'ayb","Nuh, Hud, Salih, Lut and Shu'ayb","Nuh, Hud, Salih, Lut y Shuaib","نوح وهود وصالح ولوط وشعيب","Nuh, Hud, Salih, Lut ve Şuayb"]],
[2604.4,103,137,["Mûsâ et Pharaon","Musa and Pharaoh","Musa y el Faraón","موسى وفرعون","Musa ve Firavun"]],
[3235.3,138,171,["Mûsâ et les fils d'Isrâ'îl","Musa and the Children of Israel","Musa y los Hijos de Israel","موسى وبنو إسرائيل","Musa ve İsrailoğulları"]],
[4417.1,172,206,["Le pacte, la guidée et la conclusion","The covenant, guidance and conclusion","El pacto, la guía y la conclusión","الميثاق والهداية والخاتمة","Misak, hidayet ve sonuç"]]]},
8:{end:1962.0,p:[
[0,1,19,["Badr, le butin et la victoire","Badr, the spoils and the victory","Badr, el botín y la victoria","بدر والغنائم والنصر","Bedir, ganimet ve zafer"]],
[465.7,20,40,["Obéir et rester fidèle","Obey and stay faithful","Obedecer y ser fiel","الطاعة والثبات","İtaat ve sadakat"]],
[949.9,41,63,["Le partage du butin et la préparation","Sharing the spoils and preparation","El reparto del botín y la preparación","قسمة الغنيمة والاستعداد","Ganimetin paylaşımı ve hazırlık"]],
[1599.1,64,75,["Prisonniers, alliances et émigrés","Prisoners, alliances and emigrants","Prisioneros, alianzas y emigrados","الأسرى والولاء والمهاجرون","Esirler, dostluk ve muhacirler"]]]},
9:{end:3860.9,p:[
[0,1,16,["Fin des traités et appel au combat","End of the treaties and the call to fight","Fin de los tratados y llamado al combate","البراءة من العهود والقتال","Antlaşmaların sona ermesi ve savaş çağrısı"]],
[448.3,17,37,["Les mosquées d'Allah et les mois sacrés","The mosques of Allah and the sacred months","Las mezquitas de Alá y los meses sagrados","مساجد الله والأشهر الحرم","Allah'ın mescitleri ve haram aylar"]],
[1123.8,38,72,["L'appel à la mobilisation et les hypocrites","The call to mobilize and the hypocrites","El llamado a la movilización y los hipócritas","النفير والمنافقون","Seferberlik çağrısı ve münafıklar"]],
[2161,73,110,["Hypocrites, excuses et mosquée de la discorde","Hypocrites, excuses and the mosque of harm","Hipócritas, excusas y la mezquita de la discordia","المنافقون والأعذار ومسجد الضرار","Münafıklar, mazeretler ve zarar mescidi"]],
[3275.3,111,129,["Le marché avec Allah et la conclusion","The bargain with Allah and the conclusion","El trato con Alá y la conclusión","بيعة الله والخاتمة","Allah ile alışveriş ve sonuç"]]]},
10:{end:2776.8,p:[
[0,1,25,["Les signes du Créateur et la vie ici-bas","Signs of the Creator and worldly life","Los signos del Creador y la vida terrenal","آيات الخالق والحياة الدنيا","Yaratıcının delilleri ve dünya hayatı"]],
[799.7,26,56,["Le Paradis, l'Enfer et le Jour du jugement","Paradise, Hell and the Day of Judgment","El Paraíso, el Infierno y el Día del Juicio","الجنة والنار ويوم الحساب","Cennet, cehennem ve hesap günü"]],
[1543.1,57,70,["Guide, miséricorde et amis d'Allah","Guidance, mercy and the friends of Allah","Guía, misericordia y los amigos de Alá","الهدى والرحمة وأولياء الله","Hidayet, rahmet ve Allah'ın dostları"]],
[1877.1,71,93,["Nûh, Mûsâ et Pharaon","Nuh, Musa and Pharaoh","Nuh, Musa y el Faraón","نوح وموسى وفرعون","Nuh, Musa ve Firavun"]],
[2428,94,109,["Yûnus et la liberté de croire","Yunus and freedom of belief","Yunus y la libertad de creer","يونس وحرية الإيمان","Yunus ve inanç özgürlüğü"]]]},
11:{end:2972.5,p:[
[0,1,24,["Le Livre et l'épreuve","The Book and the trial","El Libro y la prueba","الكتاب والابتلاء","Kitap ve imtihan"]],
[622.9,25,49,["Nûh et le déluge","Nuh and the flood","Nuh y el diluvio","نوح والطوفان","Nuh ve tufan"]],
[1250.7,50,68,["Hûd et Sâlih","Hud and Salih","Hud y Salih","هود وصالح","Hud ve Salih"]],
[1717.4,69,83,["Ibrâhîm et Lût","Ibrahim and Lut","Ibrahim y Lut","إبراهيم ولوط","İbrahim ve Lut"]],
[2054.9,84,99,["Chou'ayb et Mûsâ","Shu'ayb and Musa","Shuaib y Musa","شعيب وموسى","Şuayb ve Musa"]],
[2473.7,100,123,["Leçons du passé et persévérance","Lessons of the past and perseverance","Lecciones del pasado y perseverancia","عبر الماضي والثبات","Geçmişten dersler ve sebat"]]]},
19:{end:1560.6,p:[
[0,1,15,["Zakariyyâ et Yahyâ","Zakariyya and Yahya","Zacarías y Yahya","زكريا ويحيى","Zekeriyya ve Yahya"]],
[241.9,16,40,["Maryam et Îsâ","Maryam and Isa","Maryam e Isa","مريم وعيسى","Meryem ve İsa"]],
[645.2,41,58,["Ibrâhîm, Mûsâ et les prophètes","Ibrahim, Musa and the prophets","Ibrahim, Musa y los profetas","إبراهيم وموسى والأنبياء","İbrahim, Musa ve peygamberler"]],
[970.9,59,98,["Les générations suivantes et le Jour dernier","The later generations and the Last Day","Las generaciones posteriores y el Último Día","الخلف ويوم القيامة","Sonraki nesiller ve ahiret günü"]]]},
31:{end:838.1,p:[
[0,1,11,["Le Livre sage et les signes","The wise Book and the signs","El Libro sabio y los signos","الكتاب الحكيم والآيات","Hikmetli Kitap ve deliller"]],
[201.7,12,19,["Les conseils de Luqmân","Luqman's advice","Los consejos de Luqmán","وصايا لقمان","Lokman'ın öğütleri"]],
[415.1,20,34,["Les bienfaits d'Allah et le Jour dernier","Allah's favors and the Last Day","Los favores de Alá y el Último Día","نِعَم الله واليوم الآخر","Allah'ın nimetleri ve ahiret"]]]},
36:{end:1156.0,p:[
[0,1,12,["Le Coran sage et les avertis","The wise Quran and the warned","El Corán sabio y los advertidos","القرآن الحكيم والمنذَرون","Hikmetli Kur'an ve uyarılanlar"]],
[162.8,13,32,["Les gens de la cité","The people of the town","La gente de la ciudad","أصحاب القرية","Şehir halkı"]],
[444.2,33,47,["Les signes dans la nature","Signs in nature","Los signos en la naturaleza","آيات في الكون","Kâinattaki deliller"]],
[672.3,48,68,["Le Jour de la Résurrection","The Day of Resurrection","El Día de la Resurrección","يوم البعث","Diriliş günü"]],
[935.5,69,83,["Le Coran et la puissance d'Allah","The Quran and Allah's power","El Corán y el poder de Alá","القرآن وقدرة الله","Kur'an ve Allah'ın kudreti"]]]},
56:{end:744.3,p:[
[0,1,56,["Les trois groupes","The three groups","Los tres grupos","الأزواج الثلاثة","Üç grup"]],
[407.3,57,96,["Les signes d'Allah et le dernier souffle","Allah's signs and the last breath","Los signos de Alá y el último aliento","آيات الله والنَّزع الأخير","Allah'ın delilleri ve son nefes"]]]}};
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
