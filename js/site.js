(function(){
  "use strict";
  var C=window.SITE,PH=window.PHOTOS,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
  for(var c in C.couleurs)document.documentElement.style.setProperty("--"+c.replace(/[A-Z]/g,function(m){return"-"+m.toLowerCase()}),C.couleurs[c]);
  document.title=C.marque.titrePage;$("meta[name=description]").content=C.marque.description;
  $("link[rel=icon]").href="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#0b0908"/><text x="32" y="44" font-family="Georgia,serif" font-size="34" text-anchor="middle" fill="'+C.couleurs.sable+'">'+C.marque.logoLettre+'</text></svg>');

  // Texte sûr + espaces insécables à la française
  function t(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/ ([:;!?»€])/g,"\u00a0$1").replace(/« /g,"«\u00a0").replace(/(\d) (\d{3})/g,"$1\u00a0$2").replace(/(\d) (DH|h\b)/g,"$1\u00a0$2").replace(/'/g,"\u2019")}
  function cadre(n){return C.cadrage[n]?' style="object-position:'+C.cadrage[n]+'"':""}
  function img(n,extra){var p=PH[n]||["",820,1025];return'<img src="img/'+n+'.webp" alt="'+t(p[0])+'" width="'+p[1]+'" height="'+p[2]+'" '+(extra||'loading="lazy"')+' decoding="async" draggable="false"'+cadre(n)+'>'}
  var R=C.reveillon.afficher,visible=function(x){return R||x.ancre!=="reveillon"};

  /* ---------- Construction de la page ---------- */
  function logo(){return'<a class="logo" href="#haut" aria-label="'+t(C.marque.nom+" "+C.marque.sousNom)+', haut de page"><i aria-hidden="true">'+t(C.marque.logoLettre)+'</i><span><b>'+t(C.marque.nom)+'</b><em>'+t(C.marque.sousNom)+'</em></span></a>'}
  $("#tete").innerHTML='<div class="dedans">'+logo()+'<nav aria-label="Navigation">'+C.menu.filter(visible).map(function(m){return'<a href="#'+m.ancre+'">'+t(m.menu)+'</a>'}).join("")+'</nav><button class="btn" data-carnet type="button">Mon carnet<span class="compte">0</span></button></div>';

  function tete(s,cls){return'<div class="double entete '+(cls||"")+'"><h2>'+(Array.isArray(s.titre)?s.titre.map(function(l){return"<span>"+t(l).replace(/(\p{Extended_Pictographic}+)/gu,"<i>$1</i>")+"</span>"}).join(""):t(s.titre))+'</h2><p>'+t(s.texte)+'</p></div>'}
  function carte(x,sec,i){
    var n=x.photos.length,id=sec+"-"+i,s=C[sec],b="";
    if(sec==="tables")b='<button class="btn petit" type="button" data-resa="'+i+'">'+t(s.bouton)+'</button>';
    else if(s.bouton)b='<button class="btn petit" type="button" aria-pressed="false" data-note="'+id+'">'+t(s.bouton)+'</button>';
    return'<article class="carte"><button class="photo" type="button" data-galerie="'+id+'" aria-label="Voir les photos : '+t(x.nom)+'">'+img(x.photos[0])+(n>1?"<span>"+n+" photos</span>":"")+'</button><h3>'+t(x.nom)+'</h3><p class="type">'+t(x.type)+'</p>'+(x.texte?'<p class="dit">'+t(x.texte)+'</p>':"")+'<p class="prix">'+t(x.prix)+'</p>'+b+'</article>';
  }
  function file(sec,fond,suite){
    var s=C[sec];
    return'<section class="sec '+fond+'" id="'+sec+'"><div class="cadre">'+tete(s)+'</div><div class="file" tabindex="0" role="group" aria-label="'+t(s.titre)+', faites défiler">'+s.cartes.map(function(x,i){return carte(x,sec,i)}).join("")+'</div>'+(suite||"")+'</section>';
  }
  function soiree(x,i){
    var m=x.menus;
    return'<article class="soiree"><div><h3>'+t(x.nom)+(x.suite?"<small>"+t(x.suite)+"</small>":"")+'</h3><p class="quoi">'+t(x.texte)+'</p>'+(x.note?'<p class="note">'+t(x.note)+'</p>':"")+'</div><div class="cote"><p class="tarif">'+t(x.prix)+'</p><div class="gestes"><button class="btn petit" type="button" data-soiree="'+i+'" aria-label="Réserver : '+t(x.nom)+'">Réserver</button>'+(m?'<button class="lien" type="button" data-menu="menu-'+i+'" aria-expanded="false" aria-controls="menu-'+i+'">Lire le menu</button>':"")+'</div></div>'+
      (m?'<div class="menus" id="menu-'+i+'"><div>'+m.map(function(f){return'<section><h4>'+t(f.nom)+'<span>'+t(f.prix)+'</span></h4><dl>'+f.plats.map(function(p){return(p[0]?"<dt>"+t(p[0])+"</dt>":"")+"<dd>"+t(p[1])+(p[2]?"<span>"+t(p[2])+"</span>":"")+"</dd>"}).join("")+'</dl></section>'}).join("")+'</div></div>':"")+'</article>';
  }
  var H=C.hero,V=C.villas.encart,A=C.voitures.autre,D=C.demande;
  $("#contenu").innerHTML=
  '<section class="hero" id="haut"><picture><source media="(max-width:760px)" srcset="'+H.imageTelephone+'"><img src="'+H.image+'" alt="'+t(H.alt)+'" fetchpriority="high"></picture><div class="texte"><h1>'+H.titre.map(function(l){return"<span>"+t(l)+"</span>"}).join(" ")+'</h1><p class="accroche">'+t(H.accroche)+'</p><nav class="pastilles" aria-label="Nos services">'+C.pastilles.filter(visible).map(function(p){return'<a href="#'+p.ancre+'">'+t(p.texte)+'</a>'}).join("")+'</nav><div class="deux"><a class="btn sable" href="#" data-wa="carnet">'+t(H.bouton1)+'</a><a class="btn clair" href="#piscines">'+t(H.bouton2)+'</a></div></div></section>'+
  '<section class="sec creme intro cadre"><div class="double"><p>'+t(C.intro.gauche)+'</p><p>'+t(C.intro.droite)+'</p></div><p class="phrase">'+t(C.intro.phrase)+'</p></section>'+
  '<section class="sec peche cadre" id="adresses">'+tete(C.adresses)+'<div class="cartes">'+C.adresses.cartes.map(function(x,i){return carte(x,"adresses",i)}).join("")+'</div></section>'+
  (R?'<section class="sec nuit sombre" id="reveillon"><div class="ciel" id="ciel"></div><div class="cadre">'+tete(C.reveillon)+'<div class="soirees">'+C.reveillon.soirees.map(soiree).join("")+'</div></div></section>':"")+
  file("tables","encre sombre")+file("piscines","creme")+file("soins","ivoire")+file("sorties","brun sombre")+
  file("villas","creme",'<div class="suite"><div class="trait"></div><div class="cadre"><h3>'+t(V.titre)+'</h3><p>'+t(V.texte)+'</p><a class="btn or" href="#" data-wa="devis">'+t(V.bouton)+'</a></div></div>')+
  file("voitures","ivoire",'<div class="suite"><div class="trait"></div><div class="cadre ligne"><p>'+t(A.question)+'</p><button class="btn petit" type="button" aria-pressed="false" data-note="autre">'+t(C.voitures.bouton)+'</button></div></div>')+
  '<section class="sec encre sombre etapes cadre" id="etapes"><h2>'+t(C.etapes.titre)+'</h2><ol>'+C.etapes.liste.map(function(e,i){return'<li><b>'+(i+1)+'</b><h3>'+t(e.titre)+'</h3><p>'+t(e.texte)+'</p></li>'}).join("")+'</ol></section>'+
  '<section class="sec creme demande cadre" id="demande"><div class="double"><div class="mots"><h2>'+t(D.titre)+'</h2><p>'+t(D.texte)+'</p><a class="btn or" href="#" data-wa="carnet">Écrire sur WhatsApp</a></div>'+
  '<form class="boite" id="formulaire" novalidate><div class="champs"><label class="champ"><span>Arrivée</span><input type="date" name="arrivee"></label><label class="champ"><span>Départ</span><input type="date" name="depart"></label><label class="champ"><span>Personnes</span><input name="personnes" inputmode="numeric" placeholder="2"></label><label class="champ"><span>Prénom</span><input name="prenom" autocomplete="given-name" required></label><label class="champ large"><span>Votre numéro WhatsApp</span><input type="tel" name="numero" autocomplete="tel" placeholder="+237 6 00 00 00 00" required></label><label class="champ large"><span>Vos envies</span><textarea name="envies" placeholder="'+t(D.exempleEnvies)+'"></textarea></label></div><button class="btn" type="submit">Envoyer ma demande</button><p class="petitmot" role="status">'+t(D.note)+'</p></form></div></section>';

  $("#pied").innerHTML='<div class="cadre double"><div>'+logo()+'<p class="phrase">'+t(C.pied.phrase)+'</p><p class="liste">'+t(C.pied.liste)+'</p></div><ul><li>'+(C.contact.instagram.lien?'<a href="'+t(C.contact.instagram.lien)+'">'+t(C.contact.instagram.texte)+'</a>':'<button type="button" data-inactif="Le lien vers le compte Instagram se met dans config.js.">'+t(C.contact.instagram.texte)+'</button>')+'</li><li><a href="#" data-wa="carnet">WhatsApp</a></li><li>'+(C.contact.envoiActif?'<a href="mailto:'+t(C.contact.email)+'">'+t(C.contact.email)+'</a>':'<button type="button" data-inactif="L\'adresse '+t(C.contact.email)+' est un exemple. La vraie se met dans config.js.">'+t(C.contact.email)+'</button>')+'</li><li><a href="mentions.html">Mentions légales</a></li></ul></div>';
  $("#barre").innerHTML='<button class="btn" type="button" data-carnet>Mon carnet<span class="compte">0</span></button><a class="btn sable" href="#" data-wa="carnet">WhatsApp</a>';

  /* ---------- Carnet ---------- */
  var CLE="carnet-"+C.marque.nom.toLowerCase(),carnet=[],infos={dates:"",personnes:"",mot:""};
  function fiche(id){
    if(id==="autre")return{nom:A.nom,mot:C.voitures.motCarnet};
    var k=id.lastIndexOf("-"),s=C[id.slice(0,k)],x=s&&s.cartes&&s.cartes[+id.slice(k+1)];
    return x?{nom:x.nom,mot:s.motCarnet,photos:x.photos}:null;
  }
  try{var g=JSON.parse(localStorage.getItem(CLE)||"{}");carnet=(g.carnet||[]).filter(function(x){return x&&fiche(x.id)});infos=Object.assign(infos,g.infos)}catch(e){}
  function garde(){try{localStorage.setItem(CLE,JSON.stringify({carnet:carnet,infos:infos}))}catch(e){}}
  function bonjour(corps){return"Bonjour "+C.marque.nom+" "+C.marque.sousNom+",\n"+corps+"\nMerci !"}
  function messageCarnet(){
    if(!carnet.length&&!infos.dates&&!infos.personnes&&!infos.mot)return bonjour("j'aimerais organiser mon séjour à "+C.marque.ville+".");
    var l=carnet.length?["voici mon carnet :"]:["j'aimerais organiser mon séjour à "+C.marque.ville+"."];
    carnet.forEach(function(x){var f=fiche(x.id);l.push("• "+f.nom+" ("+f.mot+")"+(x.quand?" : "+x.quand:""))});
    if(infos.dates)l.push("• Dates : "+infos.dates);
    if(infos.personnes)l.push("• Personnes : "+infos.personnes);
    if(infos.mot)l.push("• "+infos.mot);
    return bonjour(l.join("\n"));
  }
  function lienWa(m){return"https://wa.me/"+C.contact.whatsapp.replace(/\D/g,"")+"?text="+encodeURIComponent(m)}
  var pret=C.contact.envoiActif&&C.contact.whatsapp;
  function envoie(m){if(pret)window.open(lienWa(m),"_blank","noopener");else apercu(m)}
  function peint(saut){
    $$(".compte").forEach(function(c){c.textContent=carnet.length;c.classList.remove("saute");if(saut){void c.offsetWidth;c.classList.add("saute")}});
    $$("[data-note]").forEach(function(b){var o=carnet.some(function(x){return x.id===b.dataset.note});b.setAttribute("aria-pressed",o);b.textContent=o?"Dans mon carnet":C.piscines.bouton});
    if(pret)$$("[data-wa]").forEach(function(a){a.href=lienWa(a.dataset.wa==="devis"?bonjour(V.message):messageCarnet());a.target="_blank";a.rel="noopener"});
  }
  function haut(id,titre,fermer){return'<div class="haut"><h2 id="'+id+'">'+t(titre)+'</h2><button class="rond" type="button" data-ferme>'+fermer+'</button></div>'}
  function dessineCarnet(){
    $("#carnet").innerHTML='<div class="volet">'+haut("carnet-titre","Mon carnet","Fermer le carnet")+
    (carnet.length?'<ul class="note-liste">'+carnet.map(function(x){var f=fiche(x.id);return'<li><div><b>'+t(f.nom)+'</b><small>'+t(f.mot)+'</small></div><button type="button" data-retire="'+x.id+'" aria-label="Retirer '+t(f.nom)+'">Retirer</button><input data-quand="'+x.id+'" value="'+t(x.quand)+'" placeholder="Jour et heure souhaités" aria-label="Jour et heure souhaités pour '+t(f.nom)+'"></li>'}).join("")+'</ul>'
      :'<p class="vide">Votre carnet est vide pour l’instant. Ajoutez-y ce qui vous fait envie, puis envoyez-nous tout en une fois. Les tables se réservent directement depuis leur fiche.</p>')+
    '<div class="champs"><label class="champ"><span>Dates</span><input data-info="dates" placeholder="du 3 au 7 mars" value="'+t(infos.dates)+'"></label><label class="champ"><span>Personnes</span><input data-info="personnes" inputmode="numeric" placeholder="2" value="'+t(infos.personnes)+'"></label><label class="champ large"><span>Un mot de plus <em>(facultatif)</em></span><input data-info="mot" placeholder="Allergie, enfants, surprise à préparer…" value="'+t(infos.mot)+'"></label></div>'+
    '<button class="btn sable" type="button" data-envoi>Envoyer mon carnet sur WhatsApp</button><button class="lien alt" type="button" data-versform>Je préfère passer par le formulaire</button></div>';
  }

  /* ---------- Fenêtres ---------- */
  function ouvre(d){
    if(d.open)return;d.retour=document.activeElement;d.showModal();document.documentElement.classList.add("bloque");
    void d.offsetWidth;d.classList.add("la");
  }
  function ferme(d,garder){
    if(!d.open||d.fin)return;d.classList.remove("la");
    var calme=matchMedia("(prefers-reduced-motion:reduce)").matches||d.id==="apercu";
    d.fin=setTimeout(function(){d.fin=0;d.close();if(!$("dialog[open]"))document.documentElement.classList.remove("bloque");if(!garder&&d.retour&&d.retour.isConnected)d.retour.focus({preventScroll:true})},calme?0:360);
  }
  $$("dialog").forEach(function(d){
    d.addEventListener("cancel",function(e){e.preventDefault();ferme(d)});
    d.addEventListener("click",function(e){if(e.target===d||e.target.closest("[data-ferme]")||(d.id==="galerie"&&e.target.classList.contains("rouleau")))ferme(d)});
  });
  // Petite barrière : la page derrière ne suit pas la molette
  function apercu(m,titre,mot){
    $("#apercu").innerHTML='<div class="boite"><h2 id="apercu-titre">'+t(titre||"Rien n'est encore envoyé")+'</h2><p>'+t(mot||"Ce site est une maquette. Voici le message qui partirait sur WhatsApp :")+'</p>'+(m?'<pre>'+t(m)+'</pre>':"")+'<button class="btn" type="button" data-ferme>Fermer</button></div>';
    ouvre($("#apercu"));$("#apercu [data-ferme]").focus();
  }
  function galerie(id){
    var f=fiche(id);
    $("#galerie").innerHTML='<div class="haut"><p>'+t(f.nom)+'</p><button class="rond" type="button" data-ferme>Fermer</button></div><div class="rouleau" tabindex="0" role="group" aria-label="Photos, faites défiler">'+f.photos.map(function(n,i){return img(n,i?'loading="lazy"':"")}).join("")+'</div>';
    ouvre($("#galerie"));$("#galerie .rouleau").scrollLeft=0;glisser($("#galerie .rouleau"));
  }
  function reservation(x,fete){
    var m=fete&&x.menus&&x.menus.length>1?x.menus:null,d=$("#resa");
    d.innerHTML='<div class="volet"><form novalidate>'+haut("resa-titre",x.nom,"Fermer")+(fete?'<p class="bandeau">'+t(C.reveillon.dateLongue+" · "+x.prix)+'</p>':"")+'<div class="champs">'+
      (m?'<div class="champ large" role="group" aria-labelledby="qm"><span class="legende" id="qm">Quel menu ?</span><div class="choix">'+m.map(function(f){return'<button type="button" aria-pressed="false" data-choix="'+t(f.nom)+'">'+t(f.nom+" · "+f.prix)+'</button>'}).join("")+'</div></div>':"")+
      (fete?"":'<label class="champ"><span>Quel jour ?</span><input type="date" name="jour"></label><label class="champ"><span>Vers quelle heure ?</span><input type="time" name="heure"></label>')+
      '<div class="champ large"><span class="legende" id="qp">Combien de personnes ?</span><div class="pas"><button type="button" data-pas="-1" aria-label="Une personne de moins">−</button><input name="personnes" inputmode="numeric" value="2" aria-labelledby="qp"><button type="button" data-pas="1" aria-label="Une personne de plus">+</button></div></div>'+
      '<label class="champ large"><span>Au nom de <em>(facultatif)</em></span><input name="nom" autocomplete="name"></label><label class="champ large"><span>Une précision <em>(facultatif)</em></span><input name="mot" placeholder="'+(fete?"Allergie, placement, tenue…":"Anniversaire, poussette, table au calme…")+'"></label></div>'+
      '<div class="fin"><button class="btn sable" type="submit">Envoyer ma demande sur WhatsApp</button><p class="petitmot">Votre message est prêt. Nous appelons l’adresse, puis nous vous confirmons la table.</p></div></form></div>';
    var f=$("form",d),n=f.personnes;
    f.addEventListener("click",function(e){
      var p=e.target.closest("[data-pas]"),q=e.target.closest("[data-choix]");
      if(p)n.value=Math.min(60,Math.max(1,(parseInt(n.value,10)||0)+ +p.dataset.pas));
      if(q)$$("[data-choix]",f).forEach(function(b){b.setAttribute("aria-pressed",b===q)});
    });
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var k=Math.max(1,parseInt(n.value,10)||1),q=$("[data-choix][aria-pressed=true]",f),l=[fete?"je souhaite réserver pour le "+C.reveillon.dateLongue.toLowerCase()+" :":"je souhaite réserver une table :","• "+x.nom];
      if(q)l.push("• "+q.dataset.choix);
      if(!fete&&f.jour.value)l.push("• "+jour(f.jour.value)+(f.heure.value?" vers "+f.heure.value.replace(":"," h "):""));
      else if(!fete&&f.heure.value)l.push("• Vers "+f.heure.value.replace(":"," h "));
      l.push("• "+k+(k>1?" personnes":" personne"));
      if(f.nom.value.trim())l.push("• Au nom de "+f.nom.value.trim());
      if(f.mot.value.trim())l.push("• "+f.mot.value.trim());
      envoie(bonjour(l.join("\n")));
    });
    if(!fete)f.jour.min=iso(new Date());
    ouvre(d);
  }
  function iso(d){return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
  function jour(s){var p=s.split("-");return new Date(+p[0],p[1]-1,+p[2]).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}

  /* ---------- Clics ---------- */
  document.addEventListener("click",function(e){
    var b=e.target.closest("button,a");if(!b)return;var d=b.dataset;
    if("carnet"in d){dessineCarnet();ouvre($("#carnet"))}
    else if(d.note){
      var i=carnet.findIndex(function(x){return x.id===d.note});
      if(i<0)carnet.push({id:d.note,quand:""});else carnet.splice(i,1);
      garde();peint(i<0);
    }
    else if(d.retire){carnet=carnet.filter(function(x){return x.id!==d.retire});garde();peint();dessineCarnet();$("#carnet [data-ferme]").focus()}
    else if(d.galerie)galerie(d.galerie);
    else if(d.resa)reservation(C.tables.cartes[+d.resa]);
    else if(d.soiree)reservation(C.reveillon.soirees[+d.soiree],true);
    else if(d.menu){
      var m=document.getElementById(d.menu),o=!m.classList.contains("ouvert");
      m.classList.toggle("ouvert",o);b.setAttribute("aria-expanded",o);b.textContent=o?"Refermer le menu":"Lire le menu";
    }
    else if("envoi"in d)envoie(messageCarnet());
    else if("versform"in d){
      var f=$("#formulaire"),l=carnet.map(function(x){return fiche(x.id).nom+(x.quand?" ("+x.quand+")":"")});
      if(infos.dates)l.push("Dates : "+infos.dates);if(infos.mot)l.push(infos.mot);
      f.envies.value=l.join("\n");if(infos.personnes)f.personnes.value=infos.personnes;
      ferme($("#carnet"),true);setTimeout(function(){$("#demande").scrollIntoView();f.prenom.focus({preventScroll:true})},380);
    }
    else if(d.inactif)apercu("","À compléter",d.inactif);
    else if(d.wa&&!pret){e.preventDefault();apercu(d.wa==="devis"?bonjour(V.message):messageCarnet())}
  });
  document.addEventListener("input",function(e){
    var d=e.target.dataset;
    if(d.quand)carnet.forEach(function(x){if(x.id===d.quand)x.quand=e.target.value});
    else if(d.info)infos[d.info]=e.target.value;else return;
    garde();peint();
  });

  /* ---------- Formulaire ---------- */
  var F=$("#formulaire"),etat=$("[role=status]",F),auj=iso(new Date());
  F.arrivee.min=F.depart.min=auj;
  F.arrivee.addEventListener("change",function(){F.depart.min=F.arrivee.value||auj});
  function faute(ch,mot){
    var p=ch.parentNode,v=$(".erreur",p);if(v)v.remove();
    if(mot){ch.setAttribute("aria-invalid","true");var s=document.createElement("div");s.className="erreur";s.textContent=mot;p.appendChild(s)}else ch.removeAttribute("aria-invalid");
    return!!mot;
  }
  F.addEventListener("submit",function(e){
    e.preventDefault();
    var a=faute(F.depart,F.arrivee.value&&F.depart.value&&F.depart.value<F.arrivee.value?"Le départ doit suivre l’arrivée.":""),
        b=faute(F.prenom,F.prenom.value.trim()?"":"Indiquez votre prénom."),
        c=faute(F.numero,F.numero.value.replace(/\D/g,"").length>=8?"":"Indiquez un numéro complet, avec l’indicatif.");
    if(a||b||c){$("[aria-invalid=true]",F).focus();return}
    var l=["je m'appelle "+F.prenom.value.trim()+" et j'aimerais préparer mon séjour."];
    if(F.arrivee.value)l.push("• Arrivée : "+jour(F.arrivee.value));
    if(F.depart.value)l.push("• Départ : "+jour(F.depart.value));
    if(F.personnes.value.trim())l.push("• Personnes : "+F.personnes.value.trim());
    l.push("• WhatsApp : "+F.numero.value.trim());
    if(F.envies.value.trim())l.push("• Envies : "+F.envies.value.trim().replace(/\n/g,", "));
    var m=bonjour(l.join("\n"));
    if(C.contact.envoiActif&&C.contact.formulaireUrl){
      etat.textContent="Envoi en cours…";
      fetch(C.contact.formulaireUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(F)))})
        .then(function(r){if(!r.ok)throw 0;F.reset();etat.textContent="Merci, votre demande est bien partie. Nous vous répondons dans la journée."})
        .catch(function(){etat.textContent="L’envoi n’a pas abouti. Réessayez ou écrivez-nous sur WhatsApp."});
    }else envoie(m);
  });

  /* ---------- Défilement ---------- */
  var enTete=$("#tete"),barre=$("#barre"),hero=$("#haut"),fin=$("#demande"),liens=$$("#tete nav a"),prevu=false;
  function suit(){
    prevu=false;var y=scrollY,h=innerHeight;
    enTete.classList.toggle("posee",y>hero.offsetHeight-90);
    barre.classList.toggle("la",y>hero.offsetHeight*.6&&fin.getBoundingClientRect().top>h*.8);
    var ici="";liens.forEach(function(a){var s=document.getElementById(a.hash.slice(1));if(s){var r=s.getBoundingClientRect();if(r.top<h*.4&&r.bottom>h*.4)ici=a.hash}});
    liens.forEach(function(a){if(a.hash===ici)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current")});
  }
  function demande(){if(!prevu){prevu=true;requestAnimationFrame(suit)}}
  addEventListener("scroll",demande,{passive:true});addEventListener("resize",demande);

  // À la souris, on attrape une rangée et on la fait glisser
  function glisser(f){
    var x0=0,s0=0,bas=false,parti=false;
    f.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse"||e.button)return;bas=true;parti=false;x0=e.clientX;s0=f.scrollLeft});
    addEventListener("pointermove",function(e){if(!bas)return;var d=e.clientX-x0;if(!parti&&Math.abs(d)>6){parti=true;f.classList.add("prise")}if(parti)f.scrollLeft=s0-d});
    addEventListener("pointerup",function(){if(!bas)return;bas=false;if(parti)setTimeout(function(){f.classList.remove("prise")},0)});
    f.addEventListener("click",function(e){if(parti){e.preventDefault();e.stopPropagation();parti=false}},true);
  }
  $$(".file,.cartes").forEach(glisser);

  peint();suit();
  if(R)window.cielDeFete($("#reveillon"),$("#ciel"),C.couleurs);
  if(location.hash){var cible=document.getElementById(location.hash.slice(1));if(cible)cible.scrollIntoView()}
})();
