/* Ciel du réveillon : étoiles, trois soleils dessinés et quelques fusées
   tirées quand la section arrive à l'écran. */
(function(){
  "use strict";
  var NS="http://www.w3.org/2000/svg";
  function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}

  // Un soleil : rayons longs et courts en alternance, un point au bout des longs
  function soleil(coul,rayons,creux){
    var s=el("svg",{viewBox:"-200 -200 400 400","class":"soleil","aria-hidden":"true"});
    for(var i=0;i<rayons;i++){
      var a=i/rayons*Math.PI*2-Math.PI/2, long=i%2===0;
      var r0=creux+(long?0:8), r1=long?(i%4===0?196:176):(i%3===0?150:136), c=Math.cos(a), t=Math.sin(a);
      s.appendChild(el("line",{x1:c*r0,y1:t*r0,x2:c*r1,y2:t*r1,stroke:coul,"stroke-width":long?1.1:.7,opacity:long?.62:.28}));
      if(long)s.appendChild(el("circle",{cx:c*r1,cy:t*r1,r:1.7,fill:coul,opacity:.85}));
    }
    return s;
  }
  function etoiles(svg,l,h){
    svg.textContent="";svg.setAttribute("viewBox","0 0 "+l+" "+h);
    var n=Math.min(130,Math.round(l*Math.min(h,1500)/14000));
    for(var i=0;i<n;i++)svg.appendChild(el("circle",{cx:Math.random()*l,cy:Math.random()*Math.min(h,1500),r:.6+Math.random()*.8,fill:"#e9d3b4",opacity:.15+Math.random()*.4}));
  }

  window.cielDeFete=function(section,ciel,cou){
    var svg=el("svg",{"aria-hidden":"true"}),toile=document.createElement("canvas");
    toile.setAttribute("aria-hidden","true");
    var S=[[soleil(cou.sable,40,42)],[soleil(cou.or,44,52)],[soleil("#c08a72",36,34)]].map(function(x){return x[0]});
    ciel.append(svg,S[0],S[1],S[2],toile);
    var L=0,H=0,haut=0,dpr=1,ctx=toile.getContext("2d");
    function pose(e,x,y,t,o){e.style.cssText="left:"+(x-t/2)+"px;top:"+(y-t/2)+"px;width:"+t+"px;height:"+t+"px;opacity:"+o}
    function mesure(){
      var l=section.clientWidth,h=section.clientHeight;if(!l)return;
      if(l!==L){etoiles(svg,l,h)}
      svg.style.height=h+"px";
      L=l;H=h;haut=Math.min(h,1500);dpr=Math.min(2,window.devicePixelRatio||1);
      toile.style.height=haut+"px";toile.width=l*dpr;toile.height=haut*dpr;
      if(l>760){pose(S[0],l*.6,68,366,.8);pose(S[1],l*.9,206,580,.75);pose(S[2],l*.03,578,480,.8)}
      else{pose(S[0],l*.06,690,330,.6);pose(S[1],l*.93,136,400,.75);pose(S[2],l*.5,-900,10,0)}
    }
    mesure();
    if(window.ResizeObserver)new ResizeObserver(mesure).observe(section);else addEventListener("resize",mesure);

    // Fusées
    var F=[],P=[],actif=0,avant=0,tirees=false;
    var teintes=["255,214,160","255,238,214","226,160,110"];
    function eclate(x,y){
      var t=teintes[Math.random()*teintes.length|0],n=L>760?64:42;
      for(var i=0;i<n;i++){
        var a=Math.random()*6.283,v=(90+Math.random()*260)*(L>760?1:.75);
        P.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,v:0,d:1.5+Math.random()*1.1,t:t});
      }
    }
    function trait(x,y,dx,dy,c,o,w){
      ctx.lineWidth=w*4;ctx.strokeStyle="rgba("+c+","+o*.26+")";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-dx,y-dy);ctx.stroke();
      ctx.lineWidth=w;ctx.strokeStyle="rgba("+c+","+o+")";ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-dx,y-dy);ctx.stroke();
    }
    function image(m){
      var dt=Math.min(.04,(m-avant)/1000||.016);avant=m;
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,L,haut);ctx.lineCap="round";
      F=F.filter(function(f){
        f.attente-=dt;if(f.attente>0)return true;
        f.y-=f.v*dt;f.v*=1-.55*dt;
        if(f.y<=f.but){eclate(f.x,f.y);return false}
        trait(f.x,f.y,0,-38,teintes[2],.75,1.6);return true;
      });
      P=P.filter(function(p){
        p.v+=dt;if(p.v>p.d)return false;
        var k=1-1.5*dt;p.vx*=k;p.vy=p.vy*k+70*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
        var o=1-p.v/p.d,n=Math.hypot(p.vx,p.vy)||1,l=9+n*.08;
        trait(p.x,p.y,p.vx/n*l,p.vy/n*l,p.t,o*(Math.random()*.35+.65),1.8);return true;
      });
      if(F.length||P.length)actif=requestAnimationFrame(image);else{actif=0;ctx.clearRect(0,0,L,haut)}
    }
    function tire(){
      if(tirees||matchMedia("(prefers-reduced-motion:reduce)").matches)return;tirees=true;
      var r=section.getBoundingClientRect(),vu=Math.min(haut-40,Math.max(420,innerHeight-r.top));
      var x=L>760?[.24,.4,.74]:[.3,.72,.5];
      x.forEach(function(q,i){F.push({x:L*q,y:vu,but:Math.max(70,vu-innerHeight*(.62+i*.07)),v:640,attente:i*.75})});
      avant=performance.now();actif=requestAnimationFrame(image);
    }
    if(window.IntersectionObserver){
      // On retire à chaque nouvelle visite de la section, comme un clin d'œil
      new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting)tire();else if(!actif)tirees=false})},{rootMargin:"0px 0px -35% 0px"}).observe(section);
    }
  };
})();
