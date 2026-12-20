/* The pop studio: every figure is a stack of layers that peels apart under the pointer. */
(function(){
  var P='images/pop/',PK='#FF1F8F',YE='#FFD60A',BL='#1479C9';
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches, small=matchMedia('(max-width:820px)');
  // [layer spec]: src or colour sheet, offset in % when peeled, rotation, clip
  function sheets(m,a,b,k){k=k||1;return[{sh:m,c:a,x:-7*k,y:5*k,r:-5},{sh:m,c:b,x:6.5*k,y:-4*k,r:4}]}
  var A={
    mona:{w:820,h:1156,l:[{sh:'m-doodled',c:PK,x:-13,y:3,r:-7},{sh:'m-doodled',c:YE,x:11,y:1,r:6},{s:'m-clean',x:0,y:1.5,hit:1},{s:'m-marks',x:8,y:5,r:3},{s:'m-tongue',x:-9,y:8,r:-16,o:'46% 39%',k:'tongue'},{s:'m-eyes',x:9,y:-1,r:5,o:'42% 29%',k:'eyes'},{s:'m-crown',x:-1,y:-11,r:-4}]},
    bust:{w:640,h:1019,l:sheets('bust',BL,YE).concat([{s:'bust',x:-2,y:3.5,hit:1,cl:'polygon(0 62%,100% 53.6%,100% 100%,0 100%)'},{s:'bust',x:9,y:0,cl:'polygon(0 37.6%,100% 28.6%,100% 54%,0 62.4%)'},{s:'bust',x:-7,y:-4,cl:'polygon(0 0,100% 0,100% 29%,0 38%)'}])},
    skull:{w:720,h:1070,l:sheets('skull',PK,BL).concat([{s:'skull',x:0,y:5.5,r:3,hit:1,cl:'polygon(0 69.6%,30% 69.6%,38% 70.7%,50% 71.1%,62% 70.7%,71% 69.6%,100% 69.6%,100% 100%,0 100%)'},{s:'skull',x:0,y:-4,r:-2,cl:'polygon(0 0,100% 0,100% 69.8%,71% 69.8%,62% 70.9%,50% 71.3%,38% 70.9%,30% 69.8%,0 69.8%)'}])},
    leopard:{w:1500,h:751,l:sheets('leopard',YE,PK,.8).concat([{s:'leopard',x:3.5,y:-2,hit:1,cl:'polygon(64.9% 0,100% 0,100% 100%,58.9% 100%)'},{s:'leopard',x:0,y:1,cl:'polygon(34.9% 0,65% 0,59% 100%,28.9% 100%)'},{s:'leopard',x:-4,y:-3,r:2,cl:'polygon(0 0,35% 0,29% 100%,0 100%)'}])},
    wave:{w:1050,h:896,l:sheets('wave',PK,YE).concat([{s:'wave',x:-3,y:3,hit:1,cl:'polygon(0 69.8%,100% 69.8%,100% 100%,0 100%)'},{s:'wave',x:3,y:0,cl:'polygon(0 41.8%,100% 41.8%,100% 70%,0 70%)'},{s:'wave',x:7,y:-3,cl:'polygon(0 0,100% 0,100% 42%,0 42%)'}])},
    sunflower:{w:840,h:1043,l:[{sh:'sunflower',c:PK,x:-4,y:3,r:-14,o:'46% 36%'},{sh:'sunflower',c:BL,x:4,y:-3,r:12,o:'46% 36%'},{s:'sunflower',x:0,y:0,r:3,o:'46% 36%',hit:1}]}
  };
  var D={red:[290,239],pink:[268,254],wave:[250,296],blue:[296,216],climb:[204,332],peek:[279,179],purple:[263,284],surf:[303,258]};
  Object.keys(D).forEach(function(k){A['d-'+k]={w:D[k][0],h:D[k][1],imp:1,l:sheets('d-'+k,k=='pink'?YE:PK,k=='blue'?YE:BL,1.3).concat([{s:'d-'+k,x:0,y:-3,hit:1}])}});
  var figs=[],maps={};
  function map(src,im){
    if(maps[src])return;var c=document.createElement('canvas'),x;c.width=96;c.height=96;x=c.getContext('2d',{willReadFrequently:true});
    try{x.drawImage(im,0,0,96,96);maps[src]=x.getImageData(0,0,96,96).data}catch(e){maps[src]=1}
  }
  function fig(box,name,o){
    var a=A[name],e=document.createElement('div'),f={a:a,o:o||{},e:e,box:box,L:[],s:0,v:0,t:0,tx:0,ty:0,hx:0,hy:0,ph:Math.random()*9};
    e.className='fig';e.setAttribute('aria-hidden','true');
    var hit=a.l.filter(function(l){return l.hit})[0].s;f.src=hit;
    if(!a.imp&&!f.o.flat){var c=new Image();c.className='cast';c.src=P+hit+'.webp';c.alt='';e.appendChild(c);f.cast=c}
    a.l.forEach(function(l,i){
      var n;
      if(l.sh){n=document.createElement('div');n.className='sh';n.style.background=l.c;n.style.webkitMaskImage=n.style.maskImage='url("'+new URL(P+l.sh+'.webp',document.baseURI)+'")'}
      else{n=new Image();n.alt='';n.draggable=false;n.decoding='async';n.src=P+l.s+'.webp';if(l.hit){n.onload=function(){map(hit,n)};if(n.complete)map(hit,n)}}
      if(l.cl)n.style.clipPath=l.cl;if(l.o)n.style.transformOrigin=l.o;
      e.appendChild(n);f.L.push({n:n,l:l,z:(i+1)/a.l.length});
    });
    if(a.imp)e.insertAdjacentHTML('beforeend','<svg class="ray" viewBox="0 0 100 100"><path d="M12 62 22 18M34 74 66 30M46 90 92 70"/></svg>');
    box.appendChild(e);figs.push(f);place(f);return f;
  }
  // scene positions in % of the box: x, y, width, depth, exit direction
  var HERO=[['wave',[1,45,36,.6,-1,.5],[-22,30,78,.6,-1,.4]],['bust',[15,11,18.6,.45,-.7,-.6],[0,13,36,.45,-.8,-.5]],['sunflower',[72,35,27,.65,1,.5],[58,44,58,.65,1,.5]],['skull',[63.5,5,21,.5,.8,-.6],[60,11,40,.5,.9,-.5]],
    ['mona',[33,9.5,32,.95,0,1.25],[17,22,70,.95,0,1.1]],['leopard',[49,60,43,1.35,1,1],[28,69,84,1.3,1,.9]],
    ['d-climb',[30.3,20,4.4,1.1,-.6,-.5],[17,20,10,1.1,-.6,-.5]],['d-surf',[11,42.5,9.5,1.2,-.9,-.2],[6,35,24,1.2,-.9,-.2]],['d-red',[63,49,8.5,1.5,.5,.8],[66,61,23,1.5,.6,.8]],['d-wave',[86.5,23,6.4,1.1,1,-.4],[80,36,17,1.1,1,-.4]],['d-purple',[43,76,9,1.8,-.2,1.2],[4,62,20,1.8,-.7,.8]]];
  var END=[['sunflower',[1,30,24,.6],[-20,20,62,.6]],['skull',[30,7,21,.6],[46,9,48,.6]],['leopard',[46,38,50,1.2],[12,42,92,1.2]],['d-blue',[58,28,9,1.4],[50,38,24,1.4]],['d-wave',[86,17,7.5,1.2],[10,10,20,1.2]],['d-pink',[22,60,9,1.5],[6,52,24,1.5]]];
  var CARD={change:[['mona',[24,5,50,1],[22,4,54,1]]],fast:[['wave',[8,10,80,.7],[8,8,82,.7]],['d-surf',[46,3,31,1.4],[46,2,32,1.4]]],style:[['bust',[4,9,38,.7],[3,8,38,.7]],['sunflower',[48,8,48,1],[46,9,50,1]]],price:[['d-pink',[10,22,38,1],[6,24,40,1]],['d-red',[53,30,38,1.2],[52,32,40,1.2]]]};
  Object.assign(CARD,{
    work:[['sunflower',[78,8,21,.5],[62,4,44,.5]],['skull',[54,6,21,.7],[30,5,38,.7]],['leopard',[37,46,56,1.1],[4,40,100,1.1]],['d-wave',[46,17,7,1.4],[6,14,18,1.4]],['d-climb',[75.2,12,4.6,1.4],[66,8,11,1.4]],['d-purple',[89,50,10,1.6],[78,66,22,1.6]]],
    wave:[['wave',[42,5,44,.7],[14,5,80,.7]],['d-surf',[62,1,14,1.5],[50,1,30,1.5]],['d-blue',[87,55,11,1.3],[72,60,26,1.3]]],
    skull:[['bust',[52,7,19,.6],[4,5,42,.6]],['skull',[72,6,22,1],[48,4,48,1]],['d-red',[60,62,13,1.5],[34,44,28,1.5]]],
    studio:[['bust',[4,6,42,.8],[4,5,46,.8]],['d-climb',[43,12,12,1.4],[46,10,13,1.4]]],
    contact:[['mona',[16,1,64,1],[17,1,66,1]],['d-wave',[2,12,17,1.5],[1,10,19,1.5]],['d-red',[76,52,23,1.5],[77,50,22,1.5]]],
    film:[['d-climb',[91,20,5.6,1.4],[80,22,17,1.4]],['d-blue',[58,74,9,1.4],[58,62,26,1.4]],['d-peek',[76,82,11,1.6],[4,52,24,1.6]]],
    make:[['skull',[53,4,40,.8],[50,6,42,.8]],['sunflower',[4,13,47,1],[2,8,48,1]],['d-purple',[41,46,20,1.5],[38,46,24,1.5]]],
    how:[['mona',[27,4,50,1],[26,4,50,1]],['d-surf',[4,20,25,1.5],[2,20,27,1.5]]],
    journal:[['wave',[58,12,40,.6],[34,12,66,.6]],['mona',[40,14,23,1],[4,6,46,1]],['d-surf',[78,4,14,1.5],[68,2,28,1.5]],['d-pink',[89,64,10,1.4],[76,62,22,1.4]]]
  });
  function place(f){
    var o=f.o,p=small.matches&&o.m?o.m:o.d;if(!p)return;f.p=p;f.e.style.left=p[0]+'%';f.e.style.top=p[1]+'%';f.e.style.width=p[2]+'%';f.e.style.aspectRatio=f.a.w+'/'+f.a.h;
  }
  var hero=document.getElementById('hero'),fin=document.getElementById('finale'),dive=document.getElementById('dive'),nav=document.querySelector('.nav'),film=document.querySelector('.film');
  if(hero)HERO.forEach(function(h){fig(hero,h[0],{d:h[1],m:h[2],hero:1})});
  if(fin)END.forEach(function(h){fig(fin,h[0],{d:h[1],m:h[2]})});
  document.querySelectorAll('[data-scene]').forEach(function(b){CARD[b.dataset.scene].forEach(function(h){fig(b,h[0],{d:h[1],m:h[2],flat:1})})});
  document.querySelectorAll('[data-imp]').forEach(function(b){var f=fig(b,'d-'+b.dataset.imp,{});f.e.style.inset='0'});
  small.addEventListener('change',function(){figs.forEach(place)});

  // pointer: pick the top figure whose painted pixels are under the cursor
  var mx=-1,my=-1,px=0,py=0,cx=0,cy=0,cur=null,last=0,demo=null,demoT=0;
  function pick(x,y){
    var el=document.elementFromPoint(x,y);if(!el||el.closest('.nav,.tag,.cb,[class*=chat]'))return null;
    for(var i=figs.length-1;i>=0;i--){var f=figs[i];if(!f.on)continue;var b=f.box.getBoundingClientRect();if(!f.box.contains(el)&&!(f.o.hero||f.box===fin)&&!f.box.parentNode.contains(el))continue;
      var r=f.e.getBoundingClientRect();if(x<r.left||x>r.right||y<r.top||y>r.bottom)continue;
      var m=maps[f.src];if(m===1||!m)return f;
      var u=Math.min(95,(x-r.left)/r.width*96|0),v=Math.min(95,(y-r.top)/r.height*96|0);if(m[(v*96+u)*4+3]>60)return f}
    return null;
  }
  function enter(f){if(f===cur)return;if(cur)cur.t=0;cur=f;document.documentElement.classList.toggle('hot',!!f);if(f){f.t=1;if(f.a.imp){f.e.classList.remove('boo');void f.e.offsetWidth;f.e.classList.add('boo');f.hop=performance.now()}}}
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;last=performance.now()},{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){mx=-1;enter(null)});
  addEventListener('pointerdown',function(e){if(e.pointerType!=='touch')return;var f=pick(e.clientX,e.clientY);last=performance.now();if(f){px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;enter(f);setTimeout(function(){if(cur===f)enter(null)},1300)}},{passive:true});

  // flames: the painting is redrawn in rows, each one swaying a little more toward the tips
  var fl=new Image();fl.src=P+'flames.webp';
  var fc=[].map.call(document.querySelectorAll('[data-flames]'),function(c){return{c:c,x:c.getContext('2d')}});
  function flames(t){
    if(!fl.naturalWidth)return;
    fc.forEach(function(o){
      var c=o.c,r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
      var W=Math.round(Math.min(r.width,1600)),H=Math.round(W*r.height/r.width);if(c.width!==W||c.height!==H){c.width=W;c.height=H}
      var dw=Math.max(W*.62,700),k=dw/fl.naturalWidth,vis=Math.min(697*k*.72,H*.8),top=H-vis,x=o.x,n=Math.ceil(W/dw/2+.5);x.clearRect(0,0,W,H);
      // neighbours are mirrored so the row has no seam
      for(var i=-n;i<=n;i++){var cx0=W/2+i*dw,flip=Math.abs(i)%2;if(cx0+dw/2<-60||cx0-dw/2>W+60)continue;
        for(var y=0;y<697;y+=5){var u=1-y/697,s=(Math.sin(u*7-t*5.5)*u*24+Math.sin(u*17-t*9)*u*6)*k*1.3,q=Math.sin(t*3.1+u*3)*u*12*k;
          if(top+y*k>H)break;x.setTransform(flip?-1:1,0,0,1,cx0+s,top+y*k+q);x.drawImage(fl,0,y,fl.naturalWidth,5,-dw/2-.5,0,dw+1,5*k+1.5)}}
      x.setTransform(1,0,0,1,0,0);
    });
  }
  var ft=-1,prev=0;
  function frame(now){
    if(!document.contains(nav))return;
    var dt=Math.min(.033,(now-prev)/1000||.016),t=now/1000;prev=now;
    if(mx>=0){px=mx/innerWidth*2-1;py=my/innerHeight*2-1;enter(pick(mx,my))}
    cx+=(px-cx)*Math.min(1,dt*5);cy+=(py-cy)*Math.min(1,dt*5);
    var H=innerHeight,dr=dive?dive.getBoundingClientRect():{top:0,bottom:-1,height:H+1},p=still?0:Math.min(1,Math.max(0,-dr.top/(dr.height-H))),e=p*p*(3-2*p);
    if(film)nav.classList.toggle('solid',film.getBoundingClientRect().bottom<90);else nav.classList.toggle('solid',dr.bottom<90);
    // nobody touching: one figure at a time opens by itself
    if(!still&&now-last>3500&&now-demoT>2300){demoT=now;if(demo&&demo!==cur)demo.t=0;var v=figs.filter(function(f){return f.on&&f!==demo&&f!==cur&&f.inn});demo=v[Math.random()*v.length|0];if(demo)demo.t=1;var dd=demo;setTimeout(function(){if(dd&&dd!==cur)dd.t=0},1250)}
    if(dr.bottom>0){
      hero.firstElementChild.style.transform='translate3d('+(-cx*.7)+'%,'+(-cy*.5+e*17)+'%,0) scale('+(1+e*e*5.2)+')';
      var op=Math.max(0,(p-.74)/.22);document.querySelector('.light').style.opacity=Math.min(1,op);
      var tt=document.querySelector('.view .title');tt.style.transform='translate3d(0,'+(e*130)+'%,0)';tt.style.opacity=Math.max(0,1-p*2.6);tt.style.visibility=p>.4?'hidden':'visible';
      fc[0].c.style.transform='translate3d(0,'+(e*150)+'%,0)';
    }
    var step=Math.floor(t*7);
    figs.forEach(function(f){
      var b=f.box.getBoundingClientRect();f.on=b.bottom>-80&&b.top<H+80;f.inn=b.top<H*.6&&b.bottom>H*.4;if(!f.on)return;
      f.v+=((f.t-f.s)*150-f.v*15)*dt;f.s+=f.v*dt;if(still)f.s=f.t;
      var s=f.s,o=f.o,dp=f.p?f.p[3]:1,w=f.e.offsetWidth,X=0,Y=0,S=1,Rt=0;
      if(o.hero){X=-cx*dp*22;Y=-cy*dp*13;var q=e*(.6+dp*.75);X+=f.p[4]*q*innerWidth*.8;Y+=f.p[5]*q*H*.95;S=1+q*1.7;f.e.style.visibility=p>.86?'hidden':'visible'}
      else if(f.p){X=-cx*dp*13;Y=-cy*dp*8}
      if(!still){
        if(f.a.imp){var j=Math.sin((step+f.ph*7)*2.4);Rt=j*1.7;Y+=Math.cos((step+f.ph*5)*1.7)*1.5;if(f.hop){var h=(now-f.hop)/460;if(h<1){Y-=Math.sin(h*Math.PI)*w*.3;Rt+=Math.sin(h*Math.PI*2)*13}else f.hop=0}}
        else{Y+=Math.sin(t*.9+f.ph)*3;Rt=Math.sin(t*.6+f.ph)*.5}
      }
      f.e.style.transform='translate3d('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px,0) rotate('+Rt.toFixed(2)+'deg) scale('+(S+s*.035).toFixed(3)+')';
      var lx=cx*s,ly=cy*s,bl=1;
      if(f.a===A.mona&&!still){var m=(t+f.ph)%4.2;if(m<.28)bl=Math.abs(m/.14-1)}
      if(f.cast)f.cast.style.transform='translate('+(1.5+s*3)+'%,'+(2+s*4)+'%)';
      f.L.forEach(function(L){
        var l=L.l,ax=l.x*s+lx*L.z*2.5,ay=l.y*s+ly*L.z*2.5,r=(l.r||0)*s,sc='';
        if(l.k==='eyes'){ax+=cx*.9;ay+=cy*.45;if(bl<1)sc=' scaleY('+Math.max(.04,bl).toFixed(2)+')'}
        if(l.k==='tongue'&&!still)r+=Math.sin(t*2.6+f.ph)*3.2;
        L.n.style.transform='translate3d('+ax.toFixed(2)+'%,'+ay.toFixed(2)+'%,0) rotate('+r.toFixed(2)+'deg)'+sc;
      });
    });
    var fi=Math.floor(t*14);if(fc.length&&fi!==ft&&(!still||ft<0||!fc[0].done)){ft=fi;flames(still?0:t);if(fl.naturalWidth)fc[0].done=1}
    requestAnimationFrame(frame);
  }
  // photos open full screen; the picture itself is never altered
  var lb=document.querySelector('.lb');
  if(lb){
    var ph=[].slice.call(document.querySelectorAll('.ph[data-lb]')),at=0,im=lb.querySelector('img'),cap=lb.querySelector('p');
    var go=function(i){at=(i+ph.length)%ph.length;var s=ph[at].querySelector('img');im.src=s.currentSrc||s.src;im.alt=s.alt;cap.textContent=ph[at].parentNode.querySelector('figcaption').textContent};
    ph.forEach(function(a,i){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();go(i);lb.showModal()})});
    lb.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.dataset.go)go(at+ +b.dataset.go);else if(e.target!==im)lb.close()});
    lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(at+1);if(e.key==='ArrowLeft')go(at-1)});
  }
  window.__pop={figs:figs,enter:enter};
  requestAnimationFrame(frame);
})();
