/* The pop studio: every figure is a stack of layers that peels apart under the pointer. */
(function(){
  var P='images/pop/',PK='#E3120B',YE='#FFD60A',BL='#1479C9';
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
  function slab(n,w,h,cuts,c1,c2){var ys=[0].concat(cuts,[100]),l=sheets(n,c1,c2,.9),k=ys.length-1;for(var i=k-1;i>=0;i--)l.push({s:n,x:(i%2?-1:1)*(k>2?5:2.5),y:(i-(k-1)/2)*7,r:(i%2?-1:1)*1.5,hit:i===k-1?1:0,cl:'polygon(0 '+ys[i]+'%,100% '+ys[i]+'%,100% '+(ys[i+1]+(i<k-1?.3:0))+'%,0 '+(ys[i+1]+(i<k-1?.3:0))+'%)'});A[n]={w:w,h:h,l:l}}
  slab('gorilla',900,1011,[47],YE,PK);slab('cobra',880,1023,[33,64],BL,PK);slab('pearl',860,1060,[35,62],PK,YE);slab('vincent',880,1063,[33],PK,BL);slab('pegasus',900,1069,[36,68],PK,YE);
  var D={can:[295,315],tube:[272,277],brush:[215,342],eye:[308,281],lips:[274,286],heart:[318,339],glove:[226,314],bolt:[235,320],red:[290,239],pink:[268,254],wave:[250,296],blue:[296,216],climb:[204,332],peek:[279,179],purple:[263,284],surf:[303,258]};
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
    if(f.o.nav){var la=document.createElement('a');la.className='lab';la.href=f.o.nav[1];la.textContent=f.o.nav[0];la.tabIndex=-1;e.appendChild(la);f.lab=la}
    box.appendChild(e);figs.push(f);place(f);return f;
  }
  // scene positions in % of the box: x, y, width, depth, exit direction
  var HERO=[['wave',[1,45,36,.6,-1,.5],[-22,30,78,.6,-1,.4]],['bust',[15,11,18.6,.45,-.7,-.6],[0,13,36,.45,-.8,-.5],['Studio','studio.html']],['sunflower',[72,35,27,.65,1,.5],[58,44,58,.65,1,.5]],['skull',[63.5,5,21,.5,.8,-.6],[60,11,40,.5,.9,-.5],['Journal','journal.html']],
    ['mona',[33,9.5,32,.95,0,1.25],[17,22,70,.95,0,1.1],['Contact','contact.html']],['leopard',[49,60,43,1.35,1,1],[28,69,84,1.3,1,.9],['Work','work.html']],
    ['d-climb',[30.3,20,4.4,1.1,-.6,-.5],[17,20,10,1.1,-.6,-.5]],['d-surf',[11,42.5,9.5,1.2,-.9,-.2],[6,35,24,1.2,-.9,-.2]],['d-red',[63,49,8.5,1.5,.5,.8],[66,61,23,1.5,.6,.8]],['d-wave',[86.5,23,6.4,1.1,1,-.4],[80,36,17,1.1,1,-.4]],['d-eye',[52,6,7,1.5,.2,-1],[4,9,17,1.5,-.4,-1]],['d-can',[43,74,9,1.8,-.2,1.2],[4,60,20,1.8,-.7,.8]]];
  var END=[['vincent',[1,15,27,.6],[-12,12,58,.6]],['pegasus',[35,8,26,.6],[44,10,60,.6]],['cobra',[70,10,27,1],[54,36,56,1]],['d-lips',[27,14,9,1.4],[36,12,20,1.4]],['d-bolt',[62,22,6,1.3],[6,44,16,1.3]],['d-heart',[60,56,9,1.5],[34,44,20,1.5]]];
  var CARD={
    k18:[],
    k19:[['d-brush',[84,62,7,1.2],[74,11,20,1.2]]],
    k0:[['d-glove',[84,62,7,1.2],[74,11,20,1.2]]],
    k1:[['gorilla',[75,42,19,1.2],[54,58,38,1.2]]],
    k2:[['d-eye',[84,62,7,1.2],[74,11,20,1.2]]],
    k3:[['d-lips',[84,62,7,1.2],[74,11,20,1.2]]],
    k4:[],
    k5:[['d-heart',[84,62,7,1.2],[74,11,20,1.2]]],
    k6:[['d-tube',[84,62,7,1.2],[74,11,20,1.2]]],
    k7:[['cobra',[2,14,17,1.2],[54,58,38,1.2]]],
    k8:[['d-red',[84,62,7,1.2],[74,11,20,1.2]]],
    k9:[],
    k10:[['d-can',[84,62,7,1.2],[74,11,20,1.2]]],
    k11:[['d-blue',[84,62,7,1.2],[74,11,20,1.2]]],
    k12:[['d-brush',[84,62,7,1.2],[74,11,20,1.2]]],
    k13:[['d-pink',[84,62,7,1.2],[74,11,20,1.2]]],
    k14:[['vincent',[78,36,18,1.2],[54,58,38,1.2]]],
    k15:[['d-wave',[84,62,7,1.2],[74,11,20,1.2]]],
    k16:[['pearl',[84,34,14,1.2],[70,9,26,1.2]]],
    k17:[],
    s1:[['gorilla',[73,24,25,.8],[46,60,50,.8]],['d-eye',[5,13,11,1.4],[3,50,22,1.4]],['d-can',[25,27,8,1.3],[30,56,17,1.3]],['d-heart',[64,60,8,1.5],[74,50,20,1.5]]],
    s2:[['cobra',[72,17,26,.8],[46,62,50,.8]],['d-glove',[20,14,10,1.4],[4,54,18,1.4]],['d-brush',[5,28,8,1.3],[28,58,14,1.3]]],
    s3:[['pearl',[28,26,21,.8],[50,59,44,.8]],['d-lips',[81,12,11,1.4],[5,52,22,1.4]],['d-tube',[80,62,11,1.4],[30,57,18,1.4]],['d-bolt',[4,13,8,1.3],[78,50,14,1.3]]],
    s4:[['pegasus',[74,9,22,.8],[48,59,48,.8]],['d-can',[2,66,9,1.4],[4,55,20,1.4]],['d-heart',[43,64,8,1.4],[30,55,18,1.4]],['d-surf',[22,70,12,1.5],[72,50,24,1.5]]],
    s5:[['vincent',[31,24,22,.8],[48,60,48,.8]],['d-eye',[86,14,10,1.4],[5,52,22,1.4]],['d-wave',[84,60,7,1.5],[32,56,16,1.5]]],
    work:[['sunflower',[78,8,21,.5],[62,4,44,.5]],['skull',[54,6,21,.7],[30,5,38,.7]],['leopard',[37,46,56,1.1],[4,40,100,1.1]],['d-wave',[46,17,7,1.4],[6,14,18,1.4]],['d-climb',[75.2,12,4.6,1.4],[66,8,11,1.4]],['d-can',[89,50,10,1.6],[78,66,22,1.6]]],
    w1:[['gorilla',[40,2,27,.7],[2,4,56,.7]],['pearl',[70,6,25,1],[46,10,52,1]],['d-glove',[62,58,9,1.4],[4,62,22,1.4]],['d-eye',[90,4,9,1.4],[74,2,22,1.4]]],
    w2:[['cobra',[42,4,26,.7],[0,6,54,.7]],['vincent',[70,3,27,1],[46,6,54,1]],['d-lips',[62,60,11,1.4],[34,58,26,1.4]]],
    film:[['d-climb',[91,20,5.6,1.4],[80,22,17,1.4]],['d-blue',[58,74,9,1.4],[58,62,26,1.4]],['d-peek',[76,82,11,1.6],[4,52,24,1.6]]],
    make:[['pegasus',[46,6,27,.8],[0,4,54,.8]],['gorilla',[70,20,28,1],[44,14,56,1]],['d-tube',[38,56,10,1.5],[4,58,22,1.5]]],
    how:[['pearl',[68,8,27,1],[42,6,56,1]],['cobra',[43,18,27,.8],[0,10,52,.8]],['d-brush',[64,56,8,1.5],[38,58,17,1.5]]],
    contact:[['mona',[16,1,64,1],[17,1,66,1]],['d-wave',[2,12,17,1.5],[1,10,19,1.5]],['d-red',[76,52,23,1.5],[77,50,22,1.5]]],
    journal:[['vincent',[70,8,26,.7],[48,6,52,.7]],['wave',[40,16,34,.6],[0,14,60,.6]],['mona',[52,14,21,1],[10,10,42,1]],['d-eye',[40,6,10,1.5],[60,2,24,1.5]],['d-pink',[89,64,10,1.4],[76,62,22,1.4]]]
  };
  function place(f){
    var o=f.o,p=small.matches&&o.m?o.m:o.d;if(!p)return;f.p=p;f.e.style.left=p[0]+'%';f.e.style.top=p[1]+'%';f.e.style.width=p[2]+'%';f.e.style.aspectRatio=f.a.w+'/'+f.a.h;
  }
  var hero=document.getElementById('hero'),fin=document.getElementById('finale'),dive=document.getElementById('dive'),nav=document.querySelector('.nav'),film=document.querySelector('.film');
  if(hero)HERO.forEach(function(h){fig(hero,h[0],{d:h[1],m:h[2],hero:1,nav:h[3]})});
  if(fin)END.forEach(function(h){fig(fin,h[0],{d:h[1],m:h[2]})});
  document.querySelectorAll('[data-scene]').forEach(function(b){CARD[b.dataset.scene].forEach(function(h,i){fig(b,h[0],{d:h[1],m:h[2],flat:1,i:i})})});
  document.querySelectorAll('[data-imp]').forEach(function(b){var f=fig(b,'d-'+b.dataset.imp,{});f.e.style.inset='0'});
  small.addEventListener('change',function(){figs.forEach(place)});

  // home: the commission button moves into the bar once the big one has scrolled away
  var cta=dive&&nav.querySelector('.right .btn');if(cta){cta.innerHTML='<span>Start a commission</span><span>Commission</span>';cta.setAttribute('aria-label','Start a commission');cta.classList.add('cta')}

  // ---- pinned scenes ----
  var loft=document.querySelector('.loft img'),root=document.documentElement,end=document.getElementById('end'),decks=[],slaps=[];
  function cl(v){return v<0?0:v>1?1:v} function ez(v){return 1-Math.pow(1-v,3)} function back(v){var c=1.55;return 1+(c+1)*Math.pow(v-1,3)+c*Math.pow(v-1,2)}
  var rnd=[];for(var ri=0,sd=7;ri<160;ri++){sd=(sd*9301+49297)%233280;rnd.push(sd/233280)}
  // wipe shapes, drawn in pixels: star burst, sea, ripped paper
  function shape(k,p,W,H){
    var a=[],i,n,x,y;
    if(k==='burst'){var R=p*Math.hypot(W,H)*.92;n=52;for(i=0;i<n;i++){var g=i/n*6.2832+p*.5,q=R*(i%2?.8+rnd[i]*.06:1+rnd[i]*.3);a.push([W*.58+Math.cos(g)*q,H*.54+Math.sin(g)*q])}}
    else if(k==='wave'){var A=Math.min(90,H*.11),y0=H+A*1.6-p*(H+A*3.2);n=64;for(i=0;i<=n;i++){x=i/n;y=y0+Math.sin(x*11+p*9)*A+Math.sin(x*27-p*14)*A*.34;a.push([x*W,y])}a.push([W,H+9],[0,H+9])}
    else if(k==='star'){var R2=p*Math.hypot(W,H)*1.5;for(i=0;i<10;i++){var g2=i/10*6.2832-1.57+(1-p)*2.6,q2=R2*(i%2?.46:1);a.push([W*.5+Math.cos(g2)*q2,H*.46+Math.sin(g2)*q2])}}
    else if(k==='comb'){n=7;a.push([0,0]);for(i=0;i<n;i++){var v0=cl(p*1.5-i*.5/(n-1)),xx0=i%2?0:0,e0=v0*v0*(3-2*v0)*(W+60);a.push([e0+18,i/n*H],[e0-18,(i+1)/n*H+.5])}a.push([0,H])}
    else if(k==='flame'){y=H-p*H*1.42;a=[[0,y],[W,y],[W,H],[0,H]]}
    else{var d=k==='tear2'?-1:1,sl=W*.16;x=-sl-40+p*(W+sl*2+80);n=46;for(i=0;i<=n;i++){y=i/n*H;var xx=x-sl*(i/n)+(rnd[i]-.5)*34+(rnd[i+60]>.8?22:0);a.push([d>0?xx:W-xx,y])}a.push([d>0?-9:W+9,H],[d>0?-9:W+9,0])}
    return 'polygon('+a.map(function(b){return b[0].toFixed(1)+'px '+b[1].toFixed(1)+'px'}).join()+')';
  }
  function torn(el,side,col,dx){
    var t=document.createElement('div'),a=[],n=70,i,o=side==='t';t.className='torn '+side;t.style.background=col;if(dx)t.style.transform='translate('+dx+'px,'+(o?-9:9)+'px)';
    for(i=0;i<=n;i++)a.push((i/n*100).toFixed(2)+'% '+((o?1:-1)*(rnd[i+(dx?30:0)]*62+(rnd[i+50]>.82?22:0))+(o?8:92)).toFixed(1)+'%');
    t.style.clipPath='polygon('+a.join()+(o?',100% 101%,0 101%':',100% -1%,0 -1%')+')';el.appendChild(t);
  }
  if(!still){
    root.classList.add('fx');
    document.querySelectorAll('.deck').forEach(function(el){
      if(el.dataset.flat!==undefined&&small.matches){el.classList.add('flat');return}
      var pin=el.querySelector('.pin'),D={el:el,pin:pin,q:null,sc:[]},at=0;
      pin.querySelectorAll(':scope>.scene').forEach(function(s,i){
        var o={el:s,a:at,w:+s.dataset.w||1,k:s.dataset.wipe,en:0,ed:[]};
        if(o.k!=='flame')[o.k==='wave'||o.k==='star'?YE:PK,'#15110f'].forEach(function(c){var d=document.createElement('div');d.className='ed';d.style.background=c;pin.insertBefore(d,s);o.ed.push(d)});
        if(o.k==='flame'){o.fl=document.createElement('canvas');o.fl.className='flames';o.fl.dataset.flames='';s.after(o.fl)}
        var sh=s.querySelector('.shot');if(sh)o.sh={i:sh,p:sh.dataset.p.split(',').map(Number),a:sh.getAttribute('width')/sh.getAttribute('height')};
        o.pan=[];var tk=s.querySelector('.track');
        if(tk){o.tk=tk;o.sl=[].map.call(tk.children,function(n){var m=n.firstElementChild;return{n:n,m:m,a:m.getAttribute('width')/m.getAttribute('height')}});o.no=s.querySelector('.mv span');
          var jump=function(d){var k=Math.max(0,Math.min(o.sl.length-1,(o.ix||0)+d)),y0=el.getBoundingClientRect().top+scrollY;scrollTo({top:y0+(o.a+.78+(o.w-.95)*(o.stop?o.stop[k]:0))*innerHeight,behavior:'smooth'})};
          s.querySelectorAll('.mv button').forEach(function(b){b.addEventListener('click',function(){jump(+b.dataset.go)})});
          // dragging sideways walks through the project, the same way scrolling does
          tk.addEventListener('dragstart',function(e){e.preventDefault()});var sx=0,dn=0,mv=0;tk.addEventListener('pointerdown',function(e){if(e.button)return;dn=1;mv=0;sx=e.clientX});
          addEventListener('pointermove',function(e){if(!dn||!o.trav)return;var dx=sx-e.clientX;if(Math.abs(dx)>2){mv+=Math.abs(dx);sx=e.clientX;scrollBy({top:dx/o.trav*(o.w-.95)*innerHeight,behavior:'instant'})}});
          addEventListener('pointerup',function(){dn=0});addEventListener('pointercancel',function(){dn=0});
          tk.addEventListener('click',function(e){if(mv>8){e.preventDefault();e.stopPropagation()}},true);
          s.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&o.trav){e.preventDefault();scrollBy({top:e.deltaX/o.trav*(o.w-.95)*innerHeight,behavior:'instant'})}},{passive:false})}
        s.__o=o;D.sc.push(o);at+=o.w;
      });
      D.total=at;D.under=el.classList.contains('under');
      el.style.height='calc('+((at+1+(D.under?1:0))*100).toFixed(0)+'svh)';decks.push(D);
    });
    document.querySelectorAll('.flat .pan,.row figure,.s1 figure,.s2 figure,.jr-item .ph').forEach(function(f,i){f.classList.add('slap');slaps.push({e:f,i:i,d:i%2?1:-1,q:0})});
  }
  var FROM=[[-1.15,.25,-26],[1.15,-.3,22],[-.25,1.3,-19],[1.1,.6,24]],REST=[[0,0,-1.2],[-5,1,1.6],[17,0,-2.2],[-1,1,1]];
  function stage(H,dt){
    var W=root.clientWidth;
    decks.forEach(function(D){
      var r=D.el.getBoundingClientRect();D.on=r.top<H&&r.bottom>0;if(!D.on){D.q=null;return}
      var raw=-r.top/H;D.q=D.q===null?raw:D.q+(raw-D.q)*Math.min(1,dt*10);var q=D.q;
      D.pin.style.pointerEvents=q>.3?'auto':'none';D.pin.classList.toggle('on',q>.25);
      D.sc.forEach(function(o,i){
        var t=o.t=q-o.a,p=cl(t/.6),nx=D.sc[i+1],cov=nx&&q-nx.a>=.6;o.vis=p>0&&!cov;
        o.el.style.visibility=o.vis?'visible':'hidden';
        o.el.style.clipPath=p>=1?'none':shape(o.k,p,W,H);
        o.ed.forEach(function(d,m){var on=p>0&&p<1;d.style.visibility=on?'visible':'hidden';if(on)d.style.clipPath=shape(o.k,Math.min(1.2,p+(m?.022:.05)),W,H)});
        if(o.fl){var f=p>0&&p<1;o.fl.style.visibility=f?'visible':'hidden';if(f)o.fl.style.transform='translate3d(0,'+(H-p*H*1.42-H*.46+10)+'px,0)'}
        var near=q>o.a-2.2&&q<o.a+o.w+1;if(near!==o.nr){o.nr=near;o.el.style.display=near?'':'none'}
        if(!o.vis){if(o.sl)o.sl.forEach(function(s){if(s.m.pause&&!s.m.paused)s.m.pause()});return}
        o.pan.forEach(function(n,m){var e=ez(cl((t-.06-m*.07)/.62)),im=n.querySelector('img');n.style.transform='translate3d(0,'+(m%2?-1:1)*(1-e)*H*.55+'px,0)';im.style.transform='scale('+(1.32-.3*e-.02*cl(t-.6)).toFixed(4)+')'});
        if(o.tk){
          // walk into the room, then along the wall from photo to photo
          var n=o.sl.length,tot=0;o.sl.forEach(function(s){tot+=s.a*H});
          var gp=n>1?Math.round(W*.012):0,k=1;tot+=gp*(n-1);if(tot<W&&W/tot<1.32)k=W/tot;
          var x=0,full=0;o.sl.forEach(function(s){s.w=s.a*H*k;s.x=x;x+=s.w+gp});full=x-gp;
          o.trav=Math.max(0,full-W);var off=o.trav?0:(W-full)/2;
          o.stop=o.sl.map(function(s){return o.trav?cl((s.x+s.w/2-W/2)/o.trav):0});
          var g=n>1?cl((t-.78)/(o.w-.95)):cl((t-.1)/(o.w+.3)),X=off-g*o.trav,en=cl((t-.02)/.8);en=1-Math.pow(1-en,3);
          var zm=1+(1-en)*.85+(n<2?.05*cl((o.w+.6-t)/1.6):0);
          o.tk.style.transform='translate3d(0,0,0) scale('+zm.toFixed(4)+')'+(small.matches?'':' rotateY('+(cx*1.6).toFixed(2)+'deg) rotateX('+(-cy*1.1).toFixed(2)+'deg)');
          var bi=0,bd=1e9;
          o.sl.forEach(function(s,i){var c=(X+s.x+s.w/2-W/2)/W,d=Math.abs(c);if(n>1&&(i===0&&g<.02||i===n-1&&g>.98))d-=.6;if(d<bd){bd=d;bi=i}
            s.n.style.width=s.w+'px';s.n.style.transform='translate3d('+(X+s.x).toFixed(1)+'px,0,'+(n>1?(-Math.min(1.2,Math.abs(c))*W*.09).toFixed(1):0)+'px) rotateY('+(n>1&&o.trav?(-Math.max(-1,Math.min(1,c))*13):0).toFixed(2)+'deg)';
          });
          o.sl.forEach(function(s){if(s.m.tagName!=='VIDEO')return;var l=X+s.x,on=l<W*.98&&l+s.w>W*.02&&!still;if(on){if(s.m.paused&&!s.pl){s.pl=1;var pr=s.m.play();if(pr)pr.then(function(){s.pl=0},function(){s.pl=0})}}else if(!s.m.paused)s.m.pause()});
          if(o.no&&o.ix!==bi){o.ix=bi;o.no.textContent=(bi+1)+' / '+n}
        }
        if(o.sh){
          // start inside the painting, then pull back until the whole room is there
          var g=o.sh,P=g.p,m=small.matches,vh=H,top=0,ph=Math.max(vh,m?0:W/g.a),pw=ph*g.a,fw=(P[2]-P[0])*pw,fh=(P[3]-P[1])*ph;
          fw=(P[2]-P[0])*pw;fh=(P[3]-P[1])*ph;var z0=Math.max(1.35,Math.min(2.6,Math.max(W/fw,vh/fh)*1.02)),e=cl((t-.05)/.8);e=e*e*(3-2*e);
          var z=Math.exp(Math.log(z0)*(1-e))*(1+.035*cl((1.5-t)/1.5)),cxp=(P[0]+P[2])/2*pw,cyp=(P[1]+P[3])/2*ph;
          var tx=W/2*(1-e)+(m?W/2:cxp+(W-pw)/2)*e-cxp*z,ty=(top+vh/2)*(1-e)+(m?top+cyp:H*.47)*e-cyp*z;
          if(m)tx+=Math.max(26,(fw-W*.9)/2)*(1-2*cl((t-.55)/1.25))*e;
          tx=Math.min(0,Math.max(W-pw*z,tx))+(m?0:-cx*6);ty=Math.min(0,Math.max(H-ph*z,ty));
          g.i.style.width=pw+'px';g.i.style.height=ph+'px';g.i.style.transform='translate3d('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px,0) scale('+z.toFixed(4)+')';
        }
        var lv2=cl((t-o.w-.12)/.24),v=1-back(cl((t-.42)/.28))+lv2*lv2*1.6,tx2=o.el.querySelector('.say');if(tx2){tx2.style.visibility=t>.42&&lv2<1?'inherit':'hidden';if(o.tk)tx2.firstElementChild.style.transform='scale('+(1-.42*cl((t-.95)/.3)).toFixed(3)+')';tx2.style.transform='translate3d('+(tx2.classList.contains('r')?1:-1)*v*70+'%,0,0) rotate('+v*-9+'deg)'}
      });
    });
    slaps.forEach(function(s){
      var b=s.b||0,top=s.e.offsetParent?0:0,r=s.e.getBoundingClientRect();
      if(r.top>H*1.5||r.bottom<-H*.5)return;
      if(!s.y)s.y=0;var t=cl((H*1.04-(r.top-s.y))/(H*.42)),z=Math.pow(1-t,2);s.y=z*H*.12;
      s.e.style.transform=z<.001?'':'translate3d('+s.d*z*W*.16+'px,'+s.y+'px,0) rotate('+s.d*z*15+'deg) scale('+(1+z*.18)+')';
    });
    if(end)end.__on=end.getBoundingClientRect().top<H;
    if(loft){var mx0=Math.max(1,root.scrollHeight-H),lp=scrollY/mx0;loft.style.transform='translate3d('+(Math.sin(lp*Math.PI*3)*W*.11-cx*10).toFixed(1)+'px,'+(-lp*H*.1-cy*6).toFixed(1)+'px,0) scale('+(1.3+.22*Math.sin(lp*Math.PI*2)).toFixed(4)+') rotate('+(Math.sin(lp*Math.PI*3)*-1.4).toFixed(2)+'deg)'}
  }

  // pointer: pick the top figure whose painted pixels are under the cursor
  var mx=-1,my=-1,px=0,py=0,cx=0,cy=0,cur=null,last=0,demo=null,demoT=0;
  function pick(x,y){
    var el=document.elementFromPoint(x,y);if(!el||el.closest('.nav,.tag,.cb,.lab,[class*=chat]'))return null;
    for(var i=figs.length-1;i>=0;i--){var f=figs[i];if(!f.on)continue;var ho=f.box.closest('section,.scene,figure,header')||f.box;if(!ho.contains(el)&&!(f.o.hero&&el.closest('.deck')))continue;
      var r=f.e.getBoundingClientRect();if(x<r.left||x>r.right||y<r.top||y>r.bottom)continue;
      var m=maps[f.src];if(m===1||!m)return f;
      var u=Math.min(95,(x-r.left)/r.width*96|0),v=Math.min(95,(y-r.top)/r.height*96|0);if(m[(v*96+u)*4+3]>60)return f}
    return null;
  }
  function enter(f){if(f===cur)return;if(cur)cur.t=0;cur=f;document.documentElement.classList.toggle('hot',!!f);if(f){f.t=1;if(f.a.imp){f.e.classList.remove('boo');void f.e.offsetWidth;f.e.classList.add('boo');f.hop=performance.now()}}}
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;last=performance.now()},{passive:true});
  document.documentElement.addEventListener('pointerleave',function(){mx=-1;enter(null)});
  addEventListener('pointerdown',function(e){if(e.pointerType!=='touch')return;var f=pick(e.clientX,e.clientY);last=performance.now();if(f){px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1;enter(f);clearTimeout(f.tm);f.tm=setTimeout(function(){if(cur===f)enter(null)},f.lab?3200:1300)}},{passive:true});

  addEventListener('click',function(e){if(e.detail===0||matchMedia('(hover:none)').matches||e.button)return;var f=pick(e.clientX,e.clientY);if(f&&f.o.nav)location.href=f.o.nav[1]});

  // flames: the painting is redrawn in rows, each one swaying a little more toward the tips
  var fl=new Image();fl.src=P+'flames.webp';
  var fc=[].map.call(document.querySelectorAll('[data-flames]'),function(c){return{c:c,x:c.getContext('2d')}});
  function flames(t){
    if(!fl.naturalWidth)return;
    fc.forEach(function(o){
      var c=o.c,r=c.getBoundingClientRect();var so=c.closest('.scene');so=so&&so.__o;if(r.bottom<0||r.top>innerHeight||!r.width||c.style.visibility==='hidden'||so&&!so.vis)return;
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
    var H=innerHeight,dr=dive?dive.getBoundingClientRect():{top:0,bottom:-1,height:H+1},p=still?0:Math.min(1,Math.max(0,-dr.top/(H*.75))),e=p*p*(3-2*p);
    if(film)nav.classList.toggle('solid',film.getBoundingClientRect().bottom<90);else nav.classList.toggle('solid',dr.bottom<90);
    // nobody touching: one figure at a time opens by itself
    if(!still&&now-last>3500&&now-demoT>2300){demoT=now;if(demo&&demo!==cur)demo.t=0;var v=figs.filter(function(f){return f.on&&f!==demo&&f!==cur&&f.inn});demo=v[Math.random()*v.length|0];if(demo)demo.t=1;var dd=demo;setTimeout(function(){if(dd&&dd!==cur)dd.t=0},1250)}
    if(cta)nav.classList.toggle('cta-on',-dr.top>H*(still?.8:.25));
    if(dr.bottom>0){
      hero.firstElementChild.style.transform='translate3d('+(-cx*.7)+'%,'+(-cy*.5+e*17)+'%,0) scale('+(1+e*e*5.2)+')';
      var tt=document.querySelector('.view .title');tt.style.transform='translate3d(0,'+(e*130)+'%,0)';tt.style.opacity=Math.max(0,1-p*2.6);tt.style.visibility=p>.4?'hidden':'visible';
      fc[0].c.style.transform='translate3d(0,'+(e*150)+'%,0)';
    }
    stage(H,dt);
    var step=Math.floor(t*7);
    figs.forEach(function(f){
      var b=f.box.getBoundingClientRect();f.on=b.bottom>-80&&b.top<H+80;f.inn=b.top<H*.6&&b.bottom>H*.4;var sc=f.sc===undefined?(f.sc=f.box.closest('.scene')):f.sc,so=sc&&sc.__o;if(so&&!so.vis||f.box===fin&&!end.__on||f.o.hero&&decks[0]&&decks[0].q>.62)f.on=false;if(!f.on)return;
      f.v+=((f.t-f.s)*150-f.v*15)*dt;f.s+=f.v*dt;if(still)f.s=f.t;
      var op=so?1-back(cl((so.t-.5-(f.o.i||0)*.09)/.24)):0,s=f.s+Math.max(0,op)*1.2,o=f.o,dp=f.p?f.p[3]:1,w=f.e.offsetWidth,X=0,Y=0,S=1,Rt=0;
      if(o.hero){X=-cx*dp*22;Y=-cy*dp*13;var q=e*(.6+dp*.75);X+=f.p[4]*q*innerWidth*.8;Y+=f.p[5]*q*H*.95;S=1+q*1.7;f.e.style.visibility=p>.97?'hidden':'visible'}
      else if(f.p){X=-cx*dp*13;Y=-cy*dp*8;if(op){var sd=f.p[0]+f.p[2]/2>50?1:-1;X+=sd*op*innerWidth*.55;Y+=op*H*.2;Rt=sd*op*40;S=1+Math.max(0,op)*.5}}
      if(!still){
        if(f.a.imp){var j=Math.sin((step+f.ph*7)*2.4);Rt+=j*1.7;Y+=Math.cos((step+f.ph*5)*1.7)*1.5;if(f.hop){var h=(now-f.hop)/460;if(h<1){Y-=Math.sin(h*Math.PI)*w*.3;Rt+=Math.sin(h*Math.PI*2)*13}else f.hop=0}}
        else{Y+=Math.sin(t*.9+f.ph)*3;Rt+=Math.sin(t*.6+f.ph)*.5}
      }
      f.e.style.transform='translate3d('+X.toFixed(1)+'px,'+Y.toFixed(1)+'px,0) rotate('+Rt.toFixed(2)+'deg) scale('+(S+s*.035).toFixed(3)+')';
      var lx=cx*s,ly=cy*s,bl=1;
      if(f.a===A.mona&&!still){var m=(t+f.ph)%4.2;if(m<.28)bl=Math.abs(m/.14-1)}
      if(f.lab){var ls=cl((f.s-.35)/.5);f.lab.style.transform='translate(-50%,-50%) rotate(-4deg) scale('+(ls?back(ls):0).toFixed(3)+')';f.lab.style.visibility=ls>.05?'visible':'hidden'}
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
    var ph=[].slice.call(document.querySelectorAll('[data-lb]')),at=0,im=lb.querySelector('img'),cap=lb.querySelector('p'),lv=lb.querySelector('video');lb.addEventListener('close',function(){lv.pause()});
    var go=function(i){at=(i+ph.length)%ph.length;var s=ph[at].firstElementChild,v=s.tagName==='VIDEO';im.hidden=v;lv.hidden=!v;if(v){lv.src=s.currentSrc||s.src;lv.play()}else{lv.pause();im.src=s.currentSrc||s.src;im.alt=s.alt}cap.textContent=ph[at].dataset.cap||''};
    ph.forEach(function(a,i){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();go(i);lb.showModal()})});
    lb.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&b.dataset.go)go(at+ +b.dataset.go);else if(e.target!==im&&e.target!==lv)lb.close()});
    lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(at+1);if(e.key==='ArrowLeft')go(at-1)});
  }
  window.__pop={figs:figs,enter:enter};
  requestAnimationFrame(frame);
})();
