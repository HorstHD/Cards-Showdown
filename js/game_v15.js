// Cards Showdown v14 – game.js: Kampf-Logik, KI, Zeichnen, Steuerung im Match (nach data.js laden)
let W=1100,H=860,CX=550,CY=430,MS=1,WY=0,YS=.85;
const C=document.getElementById('c'),X=C.getContext('2d'),R=366,AP=R*.866,VX=R/2,VY=AP*.85,NEED=2.5;
let P,E,zones,ps,pops,bursts,zt,win,run=0,last=0,tm=0,cdT=0,goT=0,pt=0,HV=[],shk=0,FX=[],PORT={},WL=[],BRK=[],FL={t:'',e:'',s:''},TS={l:null,r:null},HOLD=null,FR=null,RT=[],WV=[],LH=0,SST=0,JF=[],PZ=0,TRN=[],DIFF=1,LDR=[],GZ=0,QF=[],TRL=[],WH=[];
let FO=null,FOK='';
function floors(){const fs=[P,E].filter(h=>h.fld);if(!fs.length)return 1;if(fs.some(h=>!gi('m:fl_'+h.fld.def.k)))return 0;
const L=E.fld,Rr=P.fld,key=(L?L.def.k:'-')+(Rr?Rr.def.k:'-')+W+'x'+H;
if(!FO||FOK!=key){FOK=key;FO=FO||document.createElement('canvas');FO.width=W;FO.height=H;const g=FO.getContext('2d'),pf=(c,k)=>{c.fillStyle=c.createPattern(gi('m:fl_'+k),'repeat');c.fillRect(0,0,W,H)};
if(L&&Rr){pf(g,L.def.k);const t=document.createElement('canvas');t.width=W;t.height=H;const g2=t.getContext('2d');pf(g2,Rr.def.k);g2.globalCompositeOperation='destination-in';const gr=g2.createLinearGradient(CX-60,0,CX+60,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');g2.fillStyle=gr;g2.fillRect(0,0,W,H);g.drawImage(t,0,0)}else pf(g,(L||Rr).def.k)}
X.globalAlpha=.8;X.drawImage(FO,0,0);X.globalAlpha=1;return 1}
function obstK(o){const im=gi('m:'+o.k);if(!im)return 0;const x=CX+o.x,y=CY+o.y*YS,w=o.sw||im.naturalWidth;
const dr=(px,py,ww)=>{const h2=ww*im.naturalHeight/im.naturalWidth;X.fillStyle='rgba(0,0,0,.25)';X.beginPath();X.ellipse(px,py+2,ww*.32,ww*.2*YS,0,0,7);X.fill();X.drawImage(im,px-ww/2,py+4-h2,ww,h2)};
if(o.r)dr(x,y+o.r*YS*.5,w);else if(o.w>=o.h)dr(x,y+o.h*YS/2,w);else{const n=Math.max(2,Math.round(o.h/38));for(let q=0;q<n;q++)dr(x,CY+(o.y-o.h/2+o.h*(q+.5)/n)*YS+10,w)}return 1}
let OB=[];
const solid=(x,y,m=0)=>OB.some(o=>o.r?Math.hypot(x-o.x,y-o.y)<o.r+m:Math.abs(x-o.x)<o.w/2+m&&Math.abs(y-o.y)<o.h/2+m);
const los=(a,b,c,d)=>{for(let i=1;i<8;i++)if(solid(lerp(a,c,i/8),lerp(b,d,i/8)))return false;return true};
function layout(){const ka=E.fld?E.fld.def.k:0,kb=P.fld?P.fld.def.k:0,L=k=>TH[k].o.concat(TH[k].o.map(o=>({...o,x:-o.x}))).map(o=>({...o,c:TH[k].c,t:TH[k].t,a:TH[k].a}));
OB=(ka&&kb?L(ka).filter(o=>o.x<0).concat(L(kb).filter(o=>o.x>0)):L(ka||kb||'base')).filter(o=>!BRK.some(b=>Math.hypot(o.x-b.x,o.y-b.y)<b.r)).concat(...WL.map(w=>w.o))}
function push(h){OB.forEach(o=>{if(o.r){const dx=h.x-o.x,dy=h.y-o.y,d=Math.hypot(dx,dy),m=o.r+16;if(d<m&&d>0){h.x=o.x+dx/d*m;h.y=o.y+dy/d*m}}
else{const cx=Math.max(o.x-o.w/2,Math.min(h.x,o.x+o.w/2)),cy=Math.max(o.y-o.h/2,Math.min(h.y,o.y+o.h/2)),dx=h.x-cx,dy=h.y-cy,d=Math.hypot(dx,dy);if(d<16){if(d>0){h.x=cx+dx/d*16;h.y=cy+dy/d*16}else h.x+=16}}})}
function obst(o){if(obstS(o))return;const x=CX+o.x,y=CY+o.y*YS,H=o.r?o.r*.9:28;X.fillStyle='rgba(0,0,0,.35)';
if(o.r){const r=o.r;X.beginPath();X.ellipse(x+4,y+4,r+3,(r+3)*YS,0,0,7);X.fill();X.fillStyle=o.c;X.beginPath();X.ellipse(x,y,r,r*YS,0,0,7);X.fill();X.fillRect(x-r,y-H,2*r,H);
X.fillStyle=o.t;X.beginPath();X.ellipse(x,y-H,r,r*YS,0,0,7);X.fill();
if(o.a){X.fillStyle=o.a;X.globalAlpha=.55+.2*Math.sin(tm*4+o.x);X.beginPath();X.ellipse(x,y-H,r*.55,r*.55*YS,0,0,7);X.fill();X.globalAlpha=1}}
else{const w=o.w,h=o.h*YS;X.fillRect(x-w/2+4,y-h/2+4,w,h);X.fillStyle=o.c;X.fillRect(x-w/2,y-h/2-H,w,h+H);X.fillStyle=o.t;X.fillRect(x-w/2,y-h/2-H,w,h)}}
const keys={},mouse={x:0,y:0,l:0,r:0};
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code=='Space')e.preventDefault()});
addEventListener('keyup',e=>keys[e.code]=0);
C.addEventListener('mousemove',e=>{const r=C.getBoundingClientRect();mouse.x=(e.clientX-r.left)*W/r.width;mouse.y=(e.clientY-r.top)*W/r.width});
C.addEventListener('mousedown',e=>{if(e.button==0)mouse.l=1;if(e.button==2)mouse.r=1});
addEventListener('mouseup',e=>{if(e.button==0)mouse.l=0;if(e.button==2)mouse.r=0});
C.addEventListener('contextmenu',e=>e.preventDefault());
function mk(hd,x,y,side,dk){return{hd:(hd.n=='Jelly'||hd.n=='Koro')?{...hd}:hd,x,y,side,hp:hd.hp,mhp:hd.hp,face:side?-Math.PI/2:Math.PI/2,
deck:shuf(dk.map(i=>({def:CARDS[i],lv:1,cd:0}))),disc:[],bs:[null,null,null,null,null],sp:[null,null,null],fld:null,
ly:null,lyT:0,cd:0,rcd:0,roll:0,rdx:0,rdy:0,bl:0,sw:0,shield:0,slow:0,mud:0,kx:0,ky:0,aiB:0,strafe:1,dead:0,hits:[],stun:0,qt:0,qs:0,qd:0,ring:0,rt:0,rdmg:0,bliz:0,hot:0,hotv:0,stl:0,ung:0,hold:0,holdG:0,pull:0,keelB:0,st:{}}}
function tgt(h){const o=h.o;let b=o,bd=Math.hypot(o.x-h.x,o.y-h.y)-20;JF.forEach(j=>{if(j.o==o&&j.hp>0){const d=Math.hypot(j.x-h.x,j.y-h.y);if(d<bd){b=j;bd=d}}});return b}
function start(i){seedRng(NEXTSEED!=null?NEXTSEED:Math.random()*4294967296);NEXTSEED=null;setLay();shk=0;FX=[];RT=[];WV=[];BRK=[];JF=[];TRN=[];WL=[];LDR=[];GZ=0;QF=[];TRL=[];WH=[];P=mk(HEROES[i],0,170,1,fixDeck(deck).concat(CARDS.findIndex(x=>x.h==HEROES[i].n)>=0?[CARDS.findIndex(x=>x.h==HEROES[i].n)]:[]));const eh=HEROES[RND()*HEROES.length|0],hcI=hn=>CARDS.findIndex(x=>x.h==hn);E=mk(eh,0,-170,0,aiDeck().concat(hcI(eh.n)>=0?[hcI(eh.n)]:[]));P.o=E;E.o=P;[P,E].forEach(heroCard);
zones=[{x:-210,y:-10,r:46,ow:null,t:0},{x:210,y:10,r:46,ow:null,t:0}];ps=[];pops=[];bursts=[];zt=0;win=null;tm=0;calc();
document.getElementById('ov').style.display='none';run=0;cdT=3;goT=0;layout();panel()}
function calc(){const hs=[P,E];hs.forEach(h=>{h.st={atk:0,spd:0,mag:0,roll:0,wall:0,arm:0,hp:0,aspd:0,pw:0,ea:0,es:0,crit:0,cdm:0,rr:0,rc:0};h.rfx=[]});
hs.forEach(h=>h.bs.forEach(c=>c&&(c.off=0)));hs.forEach(h=>h.bs.forEach(c=>{if(c&&c.def.s=='chain'){let n=c.lv>1?2:1;h.o.bs.filter(x=>x&&x.def.s!='chain'&&!x.off).sort((p,q)=>(q.def.r||1)-(p.def.r||1)||(q.lv||1)-(p.lv||1)).forEach(x=>{if(n>0){x.off=1;n--}})}}));
hs.forEach(h=>h.bs.concat(h.tb||[]).forEach(c=>{if(c&&!c.off&&c.def.s=='bann')h.o.st.pw+=c.def.v*(c.lv>1?1.5:1)}));
hs.forEach(h=>h.bs.concat(h.tb||[]).forEach(c=>{if(!c||c.off||c.def.s=='bann'||c.def.s=='chain')return;const d=c.def,p=d.v*(c.lv>1?1.5:1)*hm(d.e,h.hd.el)*em(d.e,h.o.hd.el)*(1-Math.min(.6,h.st.pw));
if(d.s=='eatk')h.o.st.ea+=p;else if(d.s=='espd')h.o.st.es+=p;else if(d.s=='rfx')h.rfx.push({k:d.k,m:c.lv>1?1.5:1});else h.st[d.s]+=p}));
hs.forEach(h=>{if(h.hd.n=='Jelly'&&h.jel){const e=h.jel,n=[...h.bs,...h.sp,h.fld].filter(c=>c&&c.def.e==e&&!c.off).length,b=.08*Math.max(1,n);if(e=='Feuer')h.st.atk+=b;else if(e=='Blitz')h.st.aspd+=b;else if(e=='Eis')h.st.hp+=h.hd.hp*b;else if(e=='Erde')h.st.arm+=b;else if(e=='Luft')h.st.spd+=b;h.jreg=e=='Wasser'?5+n:0}else h.jreg=0});hs.forEach(h=>{if(h.hd.n=='Merana')h.st.atk+=.15*JF.filter(j=>j.o==h).length;if(h.hd.n=='Varo')h.st.spd+=.4*(h.ws||0)});hs.forEach(h=>{const e=h.hd.el,S={Feuer:'atk',Wasser:'hp',Blitz:'aspd',Luft:'spd',Erde:'arm',Eis:'crit'}[e];h.eset=0;if(!S||h.hd.n=='Jelly')return;const n=[...h.bs,...h.sp,h.fld].filter(c=>c&&!c.off&&c.def.e==e).length,b=[0,0,.02,.03,.04,.05][Math.min(5,n)];if(b){h.eset=n;h.st[S]+=S=='hp'?h.hd.hp*b:S=='crit'?b*.5:b}})}
function place(h,c,si){const d=c.def;if(h===P)sfx('place');c.pl=.8;c.ow=h;if(d.h&&d.h==h.hd.n){const o=h.sp[1];if(o&&o.def==d&&o.lv==1){o.lv=2;o.pl=.9}else h.disc.push(c);return}if(si!=null&&d.t=='b'){const o=h.bs[si];if(o&&o.def==d&&o.lv==1){o.lv=2;o.pl=.9;return}if(o)h.disc.push(o);h.bs[si]=c;return}if(d.t=='s'){c.cd=.5;c.tw=0;if(si!=null){const o=h.sp[si];if(o&&o.def==d&&o.lv==1){o.lv=2;o.pl=.9;return}if(o)h.disc.push(o);h.sp[si]=c;return}}
if(d.t=='i'){{const q=hm(d.e,h.hd.el);if(d.k=='heal')h.hp=Math.min(h.mhp,h.hp+d.v*q);else if(d.k=='healp')h.hp=Math.min(h.mhp,h.hp+h.mhp*d.v*q);else if(d.k=='push')instPush(h,d,q);else if(d.k=='root')instRoot(h,d);else if(d.k=='burn')instBurn(h,d);else if(d.k=='arrow')proj(h,d.v*q,d.e,Math.atan2(h.o.y-h.y,h.o.x-h.x),1100),ps[ps.length-1].k='arrow';else if(d.k=='hot'){h.hot=3;h.hotv=d.v*q}else if(d.k=='die'){const x=h.deck.pop();if(x)h.disc.push(x)}else if(d.k=='revive'){const x=h.disc[h.disc.length-1];if(x&&(x.def.t=='b'?h.bs.includes(null):x.def.t=='s'?h.sp.includes(null):x.def.t=='f'?!h.fld:true)){h.disc.pop();x.lv=1;place(h,x)}}else{hit(h.o,h,d.v*q,d.e);if(d.k=='bolt')QF.push({x:h.o.x,y:h.o.y,t:.55,tt:.55,k:'bolt',s:150})}}h.disc.push(c);return}
if(d.t=='f'){if(h.fld&&h.fld.def==d&&h.fld.lv==1){h.fld.lv=2;h.fld.pl=.9;return}if(!h.fld){h.fld=c;return}if(si=='rep'){h.disc.push(h.fld);h.fld=c;return}h.disc.push(c);return}
const a=d.t=='b'?h.bs:h.sp,m=a.find(s=>s&&s.def==d&&s.lv==1);
if(m){m.lv=2;m.pl=.9;return}const i=a.indexOf(null);if(i>=0){a[i]=c;return}h.disc.push(c)}
function drawCard(h){if(h===P)sfx('card');if(h.ly)place(h,h.ly);let c;if(h.hd.n=='Dealer'&&RND()<.15){const t=h.o.deck[h.o.deck.length-1];if(t&&!t.def.h){c=h.o.deck.pop();c.lv=1;pops.push({x:h.x,y:h.y-60,v:'Quick Draw!',c:'#ffd24a',t:1.1,k:0})}}if(!c)c=h.deck.pop();if(!c){h.ly=null;return}if(h.hd.n=='Nero'){const x=h.deck.pop();if(x)h.disc.push(x)}if(h.hd.n=='Jelly'&&!h.jel&&c.def.e&&c.def.e!='Neutral'){h.jel=c.def.e;h.hd.el=c.def.e}h.ly=c;if(h.hd.n=='Kenta'){h.hp=Math.min(h.mhp,h.hp+40);pops.push({x:h.x,y:h.y-50,v:'+40',c:'#7dff9a',t:.9,k:0})}h.lyT=h.lyM=h.side?(c.def.t=='s'||c.def.t=='f'&&h.fld&&h.fld.def!=c.def||c.def.t=='b'&&h.bs.every(x=>x)&&!h.bs.some(x=>x.def==c.def&&x.lv==1)?2.4:1.4):.9}
function hit(t,s,b,el,kx,ky){if(t.roll>0||t.dead||win||t.stl>0)return;
const ef=cm(CLS[s.hd.c],CLS[t.hd.c])*em(el||s.hd.el,t.hd.el);
let m=b*Math.max(.3,1+s.st.atk-s.st.ea)*ef*(1-Math.min(.7,t.st.arm))*(1-(t.st.wall>0&&solid(t.x,t.y,38)?t.st.wall:0));
if(s===E)m*=AIDM[DIFF];
{const sn=s.hd.n;if(sn=='Kael')m*=1+.3*(1-s.hp/s.mhp);if(sn=='Nyx'&&t.hp<t.mhp*.4)m*=1.4;if(t.hd.n=='Brom')m*=.88}
let crit=0;if(s.mainA&&!s.jf&&s.hd&&s.hd.n!='Qualle'){const cc=CR0(s.hd)+(s.st.crit||0);if(RND()<cc){crit=1;m*=(s.ung>0?3:2)+(s.st.cdm||0);if(s.hd.n=='Hedi'&&!(s.stl>0))s.stl=1.2}}
if(t.shield>0)m*=.2;if(t.keelB>0)m*=.5;if(t.rk>0)m*=1-.2*(t.rkm||1);if(s.hd.n=='Nova')t.slow=Math.max(t.slow,.8);
t.hp-=m;LH=m;sfx('hit',m);if(t===P)vib(Math.min(60,15+(m/2|0)));if(s.hd.n=='Merana'&&s.mainA)merHit(s);if(s.ls>0&&s.mainA)s.hp=Math.min(s.mhp,s.hp+m*.5);spark(t.x,t.y,el||s.hd.el,6+Math.min(10,m/6|0));shk=Math.max(shk,Math.min(10,m/5));

pops.push({x:t.x,y:t.y-30,v:Math.round(m),c:ef>1?'#7dff9a':ef<1?'#9aa6ba':'#fff',t:crit?1.1:.8,k:crit});if(crit){shk=Math.max(shk,8);spark(t.x,t.y,'Feuer',6)}
if(t.hp<=0){t.hp=0;t.dead=1;if(!t.jf)win=s}}
function proj(h,dmg,el,ang,spd){sfx('shot');ps.push({main:h.mainA,x:h.x+Math.cos(ang)*20,y:h.y+Math.sin(ang)*20,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,s:h,dmg,el,l:1.4})}
function attack(h){h.mainA=1;attack2(h);h.mainA=0}
function attack2(h){if(h.cd>0||h.roll>0||h.bl)return;const hd=h.hd,o=h.o;h.cd=hd.cd/(1+h.st.aspd+.1*(h.ra||0)+(h.ung>0&&h.wl2?.4:0)+(h.keelB>0?.2:0))/(h.bliz>0?.6:1);
if(hd.pat=='axe'){const st=h.cmb||0,S=[['axl',14,.6],['axr',14,.6],['spin',22,1]][st];h.hits.push({d:0,t:.28,tt:.28,pat:S[0],dm:S[1]});h.cd=S[2]/(1+h.st.aspd+.1*(h.ra||0))/(h.bliz>0?.6:1);h.cmb=(st+1)%3;h.cmT=1.4;return}
if(hd.pat=='koro'){const st=h.cmb||0,sp=1+h.st.aspd+.1*(h.ra||0),bz=h.bliz>0?.6:1;if(st<2){h.hits.push({d:0,t:.2,tt:.2,pat:'fst',dm:12,sg:st?-1:1});h.cd=1/1.56/sp/bz}else{h.hits.push({d:.32,t:.3,tt:.3,pat:'slam',dm:23});h.cd=1/sp/bz}h.cmb=(st+1)%3;h.cmT=1.4;h.sw=.18;return}
if(hd.pat=='kenta'){const st=h.cmb||0,S=[['arc',16,1],['arc',16,-1],['stab',19,1]][st];h.sw=.18;h.hits.push({d:0,t:st==2?.2:.28,tt:st==2?.2:.28,pat:S[0],dm:S[1],sg:S[2]});h.cmb=(st+1)%3;h.cmT=1.4;return}
if(hd.pat=='root'){const dx=h.ax-h.x,dy=h.ay-h.y,dd=Math.min(500,Math.hypot(dx,dy)||1),a=Math.atan2(dy,dx);h.cd=(.5+dd/500)/(1+h.st.aspd)/(h.bliz>0?.6:1);RT.push({h,x:h.x+Math.cos(a)*dd,y:h.y+Math.sin(a)*dd,d:.2+.6*dd/500,t:.3,tt:.3,dm:hd.dmg});return}
if(hd.pat=='dealer'){const cs=h.sp.filter(Boolean),n=Math.max(1,Math.min(3,cs.length)),ar=cs.length?cs.slice(0,3):[{lv:1}];h.sw=.18;ar.forEach((c,k)=>{proj(h,hd.dmg*(c.lv>1?1.5:1),'Neutral',h.face+(k-(ar.length-1)/2)*.12,560);const p=ps[ps.length-1];p.k='card';p.gold=c.lv>1});return}if(hd.n=='Nero'){const s=Math.min(1,h.disc.length/15);h.cd=(1.2-.7*s)/(1+h.st.aspd)/(h.bliz>0?.6:1);proj(h,10+50*s,'Neutral',h.face,380+220*s);ps[ps.length-1].big=s;ps[ps.length-1].k='shadow';return}h.sw=.18;
if(hd.rng){h.ssg=-(h.ssg||1);(hd.pat=='dagger'?[0,.16]:[hd.pat=='hammer'?.3:hd.pat=='spear'?.1:0]).forEach(d=>h.hits.push({d,t:hd.pat?.2:.32,tt:hd.pat?.2:.32,pat:hd.pat||'arc',sg:h.ssg}))}
else{proj(h,hd.dmg*(h.pb?1.6:1),hd.el,h.face,hd.ps||520);ps[ps.length-1].k=hd.n=='Merana'?'water':hd.pl?'ice':hd.n=='Koro'?'rock':'arrow';if(hd.n=='Merana')ps[ps.length-1].big=.7;if(hd.pl){const p=ps[ps.length-1];p.l=hd.pl;p.cr=1;p.a=h.face}h.pb=0}}
function actv(c){const o=c.ow;if(!o)return 0;const k=c.def.k,m=c.lv>1?1.5:1;if(k=='ladder'){const e=LDR.find(q=>q.h==o&&q.live);return e?Math.max(0,e.t)/(8*(e.lv>1?1.25:1)):0}return k=='leech'?(o.ls>0?o.ls/(5*m):0):k=='ring'?(o.ring>0?o.ring/5:0):k=='shield'?(o.shield>0?o.shield/(3*m):0):k=='rasant'?(o.ras>0?o.ras/(4*m):0):k=='wind'?(o.ung>0?o.ung/(5.5*(c.lv>1?1.3:1)):0):0}
let MOB=(()=>{try{const q=new URLSearchParams(location.search).get('handy');if(q!=null)return q=='1'}catch(e){}try{return matchMedia('(pointer:coarse)').matches}catch(e){return false}})();
document.body.classList.toggle('mob',MOB);
const inSlot=(p,x,y)=>{const dx=x-p.x,dy=y-p.y,c=Math.cos(p.r),s=Math.sin(p.r);return Math.abs(dx*c+dy*s)<p.w/2&&Math.abs(-dx*s+dy*c)<p.h/2};
const tp=t=>{const r=C.getBoundingClientRect();return[(t.clientX-r.left)*W/r.width,(t.clientY-r.top)*W/r.width]},pulse=(f,ms=160)=>{f(1);setTimeout(()=>f(0),ms)};
C.addEventListener('touchstart',e=>{if(!MOB||!P)return;e.preventDefault();for(const t of e.changedTouches){const[x,y]=tp(t);
if(Math.hypot(x-745,y-815)<42){keys[KB.roll]=1;TS.rid=t.identifier;continue}
let hit=0;for(let i=0;i<3;i++)if(inSlot(slot(1,'s',i),x,y)){pulse(v=>keys[KB['sp'+i]]=v);hit=1}
if(!hit&&P.ly&&x<190&&y>590&&y<830){pulse(v=>mouse.l=v);hit=1}
if(hit)continue;const k=x<W/2?'l':'r';if(!TS[k])TS[k]={id:t.identifier,ox:x,oy:y,dx:0,dy:0}}},{passive:false});
C.addEventListener('touchmove',e=>{if(!MOB)return;e.preventDefault();for(const t of e.changedTouches)for(const k of['l','r']){const s=TS[k];if(s&&s.id==t.identifier){const[x,y]=tp(t);s.dx=x-s.ox;s.dy=y-s.oy;const m=Math.hypot(s.dx,s.dy);if(m>60){s.ox+=s.dx*(1-60/m);s.oy+=s.dy*(1-60/m);s.dx*=60/m;s.dy*=60/m}}}},{passive:false});
const tend=e=>{for(const t of e.changedTouches){for(const k of['l','r'])if(TS[k]&&TS[k].id==t.identifier)TS[k]=null;if(TS.rid==t.identifier){keys[KB.roll]=0;TS.rid=null}}};
C.addEventListener('touchend',tend);
C.addEventListener('touchcancel',tend);
const tz=document.createElement('div');
tz.id='tz';
tz.innerHTML="<div class='sk' id='skl'><i></i></div><div class='sk' id='skr'><i></i></div><div id='tb'></div>";
document.body.appendChild(tz);
const TB=[['roll','Rolle']].map(([k,t])=>{const b=document.createElement('button');b.textContent=t;b.dataset.k=k;const on=v=>e=>{e.preventDefault();e.stopPropagation();if(k=='rep'){if(v)pulse(x=>mouse.l=x,250)}else keys[KB[k]]=v};b.addEventListener('touchstart',on(1),{passive:false});['touchend','touchcancel'].forEach(n=>b.addEventListener(n,on(0),{passive:false}));$('tb').appendChild(b);return b});
tz.addEventListener('touchstart',e=>{e.preventDefault();const rc=C.getBoundingClientRect();for(const t of e.changedTouches){const cx=(t.clientX-rc.left)*W/rc.width,cy=(t.clientY-rc.top)*W/rc.width;
if(cx<290&&(cy<40||SST&&cy<190)){SST=SST?0:1;continue}let bs=-1;if(P.ly&&P.ly.def.t=='b')for(let i=0;i<5;i++)if(inSlot(slot(1,'b',i),cx,cy))bs=i;if(bs>=0){P.bsel=bs;continue}
let sp=-1;for(let i=0;i<3;i++)if(inSlot(slot(1,'s',i),cx,cy))sp=i;const hv=HV.find(v=>inSlot(v.p,cx,cy));
if(sp>=0||hv){const o={id:t.identifier,sp,at:Date.now(),c:hv&&hv.c};TS.h=o;setTimeout(()=>{if(TS.h==o&&o.c)HOLD={c:o.c}},250);continue}
const k=t.clientX<innerWidth/2?'l':'r';if(!TS[k])TS[k]={id:t.identifier,ox:t.clientX,oy:t.clientY,dx:0,dy:0,t0:Date.now()}}},{passive:false});
tz.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)for(const k of['l','r']){const s=TS[k];if(s&&s.id==t.identifier){s.dx=t.clientX-s.ox;s.dy=t.clientY-s.oy;const m=Math.hypot(s.dx,s.dy);if(m>75){s.ox+=s.dx*(1-75/m);s.oy+=s.dy*(1-75/m);s.dx*=75/m;s.dy*=75/m}}}},{passive:false});
const tz2=e=>{for(const t of e.changedTouches){for(const k of['l','r'])if(TS[k]&&TS[k].id==t.identifier){if(k=='r'){const s=TS.r,m=Math.hypot(s.dx,s.dy);FR=m>14?{a:Math.atan2(s.dy/YS,s.dx),d:Math.min(1,m/50),at:performance.now()}:{auto:1,at:performance.now()}}TS[k]=null}
const h=TS.h;if(h&&h.id==t.identifier){TS.h=null;HOLD=null;if(h.sp>=0&&Date.now()-h.at<250)pulse(v=>keys[KB['sp'+h.sp]]=v)}}};
tz.addEventListener('touchend',tz2);
tz.addEventListener('touchcancel',tz2);
function tbu(){const on=MOB&&P&&(run==1||run==2);tz.style.display=on?'block':'none';rot.style.display='none';if(!on)return;const ls=innerWidth>innerHeight;
['l','r'].forEach(k=>{const el=$('sk'+k),s=TS[k],x=s?s.ox:k=='l'?90:innerWidth-100,y=s?s.oy:innerHeight-90;el.style.left=x+'px';el.style.top=y+'px';el.style.opacity=s?.9:.2;el.style.transform=s?'none':'scale(.5)';el.firstChild.style.transform=s?`translate(${s.dx}px,${s.dy}px)`:'none'});
const pd=P.ly&&P.ly.def.t=='s';TB.forEach(b=>{const k=b.dataset.k,i=+k[2];let t;if(k=='roll')t=P.rcd>0?P.rcd.toFixed(1):'Rolle';else if(k=='rep'){b.style.display=P.ly&&P.ly.def.t=='f'&&P.fld&&P.fld.def!=P.ly.def?'block':'none';return}else{const c=P.sp[i];t=(pd?'Slot '+'QEF'[i]+': ':'')+(c?c.def.n+(c.cd>0?' '+Math.ceil(c.cd):''):'–')}if(b.textContent!=t)b.textContent=t;b.classList.toggle('pd',pd&&k!='roll')})}
const rot=document.createElement('div');
rot.id='rot';
rot.textContent='📱 Bitte das Handy drehen (Querformat)';
document.body.appendChild(rot);
function setLay(){if(MOB){W=1500;H=700;CX=750;CY=350;YS=.75;MS=1.24;WY=362}else{W=1100;H=860;CX=550;CY=430;YS=.85;MS=1;WY=430}C.width=W;C.height=H;C.style.width=MOB?'min(100vw,calc(100vh*1500/700))':'';document.body.classList.toggle('mob',MOB)}
function mslot(sd,k,i){const L=sd?1214:6;let x,y,w,h;
if(k=='b'){w=48;h=58;x=L+28+i*56;y=161}
else if(k=='s'){w=86;h=130;x=L+43+i*97;y=265}
else{w=86;h=70;x=L+43+({k:0,a:1,f:2}[k]||0)*97;y=87}
return{x,y,w,h,r:0}}
function mstats(){[[E,6,'#ff6a6a'],[P,1214,'#5aa8ff']].forEach(([h,x,c])=>{const w=280;X.fillStyle='#2a3144';X.fillRect(x,8,w,28);X.fillStyle='#4be07a';X.fillRect(x,8,w*Math.max(0,h.hp)/h.mhp,28);X.fillStyle=c;X.fillRect(x,8,4,28);X.fillStyle='#fff';X.font='bold 14px system-ui';X.textAlign='left';X.fillText(h.hd.n,x+10,27);X.textAlign='right';X.fillText(Math.ceil(h.hp)+' / '+h.mhp,x+w-90,27);if(h==E){X.fillStyle='rgba(20,26,40,.5)';X.strokeStyle='rgba(255,255,255,.45)';X.lineWidth=2;X.fillRect(x+w-84,10,78,24);X.strokeRect(x+w-84,10,78,24);X.textAlign='center';X.fillStyle='#e6ecf5';X.font='12px system-ui';X.fillText(SST?'Stats \u25B4':'Stats \u25BE',x+w-45,27)}});
if(SST){const a=rows(P),b=rows(E),x=6,y=44,w=280,rh=18;X.fillStyle='rgba(10,13,20,.92)';X.fillRect(x,y,w,rh*(a.length+1)+10);X.font='bold 12px system-ui';X.textAlign='right';X.fillStyle='#5aa8ff';X.fillText(P.hd.n,x+190,y+rh);X.fillStyle='#ff6a6a';X.fillText(E.hd.n,x+w-8,y+rh);X.font='12px system-ui';
a.forEach((r,i)=>{const yy=y+rh*(i+2);X.textAlign='left';X.fillStyle='#9aa6ba';X.fillText(r[0],x+8,yy);X.textAlign='right';X.fillStyle='#8fc4ff';X.fillText(r[1],x+190,yy);X.fillStyle='#ff9a9a';X.fillText(b[i][1],x+w-8,yy)})}X.textAlign='left'}
function lasers(){[P,E].forEach(h=>{const z=h.lz;if(z&&z.t>0){X.save();X.translate(CX+h.x,CY+h.y*YS-14);X.scale(1,YS);X.rotate(h.face);X.globalAlpha=Math.min(1,z.t/.3)*(.75+.25*Math.sin(tm*40));X.shadowColor='#b07cff';X.shadowBlur=24;X.fillStyle='rgba(176,124,255,.55)';X.fillRect(0,-30,950,60);X.fillStyle='#fff';X.fillRect(0,-10,950,20);X.restore()}})}
function aimPrev(){if(run!=1||P.dead||(MOB&&!P.aimOn))return;const hd=P.hd,sx=CX+P.x,sy=CY+P.y*YS,fl='rgba(210,215,225,.16)',sk='rgba(210,215,225,.4)';X.save();X.fillStyle=fl;X.strokeStyle=sk;X.lineWidth=2;
const sc=P.sp[P.sel];if(sc&&(sc.def.k=='muddy'||sc.def.k=='whirl')){const wh=sc.def.k=='whirl',mx=wh?420:300,rr=wh?(sc.lv>1?150:110):34;let dx=(P.ax==null?P.x:P.ax)-P.x,dy=(P.ay==null?P.y:P.ay)-P.y;const dd=Math.hypot(dx,dy);if(dd>mx){dx=dx/dd*mx;dy=dy/dd*mx}X.fillStyle='rgba(77,255,122,.2)';X.strokeStyle='rgba(77,255,122,.6)';X.beginPath();X.ellipse(CX+P.x+dx,CY+(P.y+dy)*YS,rr,rr*YS,0,0,7);X.fill();X.stroke();X.restore();return}if(sc&&sc.def.k=='ladder'){ldPrev();X.restore();return}if(sc&&AIM.includes(sc.def.k)){X.fillStyle='rgba(77,255,122,.2)';X.strokeStyle='rgba(77,255,122,.6)';X.translate(sx,sy);X.scale(1,YS);X.rotate(P.face);const k=sc.def.k;if(k=='cone'){X.beginPath();if(sc.lv>1)X.arc(0,0,430,0,7);else{X.moveTo(0,0);X.arc(0,0,320,-.7,.7)}X.fill();X.stroke()}else if(k=='wall')X.fillRect(60,-57,30,114);else X.fillRect(0,k=='tornado'?-24:-12,k=='tele'?450:k=='keel'?520:600,k=='tornado'?48:24);X.restore();return}
if(hd.pat=='root'){const dx=(P.ax||P.x)-P.x,dy=(P.ay||P.y)-P.y,d=Math.min(500,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),tx=CX+P.x+Math.cos(a)*d,ty=CY+(P.y+Math.sin(a)*d)*YS;X.setLineDash([6,6]);X.beginPath();X.moveTo(sx,sy);X.lineTo(tx,ty);X.stroke();X.setLineDash([]);X.beginPath();X.ellipse(tx,ty,55,55*YS,0,0,7);X.fill();X.stroke();X.restore();return}
X.translate(sx,sy);X.scale(1,YS);X.rotate(P.face);
if(hd.pat=='hammer'){X.fillRect(0,-50,105,100)}
else if(hd.pat=='spear'){X.fillRect(0,-26,hd.rng+8,52)}else if(hd.pat=='dealer'){X.beginPath();X.moveTo(0,0);const ha=(Math.max(1,Math.min(3,P.sp.filter(Boolean).length))-1)/2*.12+.04;X.arc(0,0,560,-ha,ha);X.closePath();X.fill();X.stroke()}
else if(hd.rng){const a=hd.pat=='dagger'||hd.pat=='axe'?.75:hd.pat=='stab'?.55:1.1;X.beginPath();X.moveTo(0,0);X.arc(0,0,hd.rng,-a,a);X.fill();X.stroke()}
else{const L=hd.n=='Nero'?(380+220*Math.min(1,P.disc.length/15))*1.4:(hd.ps||520)*(hd.pl||1.4),wd=hd.n=='Nero'?9+9*Math.min(1,P.disc.length/15):hd.n=='Merana'?22:9;X.fillRect(0,-wd,L,2*wd);X.strokeRect(0,-wd,L,2*wd)}
X.restore()}
function rootAssist(ax,ay){try{const lv=typeof SET!='undefined'&&SET.aim!=null?SET.aim:1,st=[0,.3,.55][lv]||0;if(!st)return[ax,ay];const o=E;if(o.dead)return[ax,ay];const d=Math.hypot(o.x-P.x,o.y-P.y),dl=.2+.6*Math.min(500,d)/500,px=o.x+(o.vx||0)*dl,py=o.y+(o.vy||0)*dl,dd=Math.hypot(ax-px,ay-py),R0=190;if(dd<R0){const k=st*(1-dd/R0);let tx=ax+(px-ax)*k,ty=ay+(py-ay)*k;const q=Math.hypot(tx-P.x,ty-P.y);if(q>500){tx=P.x+(tx-P.x)/q*500;ty=P.y+(ty-P.y)/q*500}return[tx,ty]}}catch(e){}return[ax,ay]}
function mobIn(){const l=TS.l,r=TS.r,mg=v=>v?Math.min(1,Math.hypot(v.dx,v.dy)/50):0,lm=mg(l),rm=mg(r);P.aimOn=!!(r&&rm>.15);let f=P.mf==null?P.face:P.mf,dd=Math.max(.2,rm),atk=0;if(r&&rm>.15){P.mf=f=Math.atan2(r.dy/YS,r.dx);dd=rm}if(FR&&performance.now()-FR.at<250){atk=1;const o=tgt(P);if(FR.auto){f=Math.atan2(o.y-P.y,o.x-P.x);dd=Math.min(1,Math.hypot(o.x-P.x,o.y-P.y)/500)}else{f=FR.a;dd=FR.d}}
if(r&&rm<.28&&Date.now()-(r.t0||0)>250){atk=1;const o=tgt(P);f=Math.atan2(o.y-P.y,o.x-P.x);dd=Math.min(1,Math.hypot(o.x-P.x,o.y-P.y)/500)}
const AX=P.x+Math.cos(f)*500*dd,AY=P.y+Math.sin(f)*500*dd,RA=P.hd.pat=='root'?rootAssist(AX,AY):[AX,AY];return{mx:l&&lm>.15?l.dx/Math.hypot(l.dx,l.dy):0,my:l&&lm>.15?l.dy/Math.hypot(l.dx,l.dy):0,aim:f,ax:RA[0],ay:RA[1],atk,blk:0,roll:keys[KB.roll],sp:[keys[KB.sp0],keys[KB.sp1],keys[KB.sp2]]}}
function tui(){X.save();X.globalAlpha=.5;const st=(s,x,y)=>{X.strokeStyle='#fff';X.lineWidth=3;X.beginPath();X.arc(s?s.ox:x,s?s.oy:y,60,0,7);X.stroke();X.fillStyle='rgba(255,255,255,.35)';X.beginPath();X.arc(s?s.ox+s.dx:x,s?s.oy+s.dy:y,26,0,7);X.fill()};st(TS.l,150,660);st(TS.r,950,660);X.beginPath();X.arc(745,815,32,0,7);X.stroke();X.fillStyle='#fff';X.font='bold 13px system-ui';X.textAlign='center';X.fillText('Rolle',745,820);X.restore()}
function spark(x,y,el,n){for(let i=0;i<n;i++){const a=RND()*6.3,v=60+RND()*160;FX.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:.4+RND()*.3,c:ELC[el]||'#fff'})}}
function big(c,mx,my,ab,bw){if(bigNew(c,mx,my,ab,bw))return;const w=160,h=224,x=ab?mx:Math.min(W-w-10,mx+24),y=ab?my:Math.max(10,Math.min(H-10-h,my-h/2)),d=c.def,col=c.lv>1?'#ffd24a':(d.h?'#2a5db8':TCOL[d.t]),ec=ELC[d.e]||col;
X.save();X.shadowColor=col;X.shadowBlur=c.lv>1?24:10;X.fillStyle='#1b2234';X.strokeStyle=col;X.lineWidth=4;X.beginPath();X.roundRect(x,y,w,h,10);X.fill();X.stroke();X.shadowBlur=0;
X.lineWidth=1;X.strokeStyle=col+'88';X.beginPath();X.roundRect(x+6,y+6,w-12,h-12,7);X.stroke();
X.fillStyle='#2a3550';X.fillRect(x+7,y+7,w-14,40);X.textAlign='center';X.fillStyle='#fff';X.font='bold 16px system-ui';X.fillText(d.n,x+w/2,y+33);
const gr=X.createLinearGradient(0,y+47,0,y+150);gr.addColorStop(0,'#232c44');gr.addColorStop(1,ec+'55');X.fillStyle=gr;X.fillRect(x+7,y+47,w-14,103);
X.fillStyle=col;X.beginPath();X.moveTo(x+7,y+47);X.arc(x+7,y+47,32,0,Math.PI/2);X.fill();X.beginPath();X.moveTo(x+w-7,y+47);X.arc(x+w-7,y+47,32,Math.PI/2,Math.PI);X.fill();
X.fillStyle='#10141c';if(!dIco(X,d.h?'h':d.t,'t',x+19,y+64,26))tsym(X,d.t,x+19,y+66,9);if(!dIco(X,d.e||'Neutral','e',x+w-19,y+64,26)){X.font='15px system-ui';X.fillText(d.e?EI[d.e]:'○',x+w-20,y+72)}
if(d.t=='f'){X.fillStyle='#ddd';X.font='10px system-ui';X.fillText('Spielfeld',x+w/2,y+62)}
art(X,c,x+w/2,y+100,78);
X.strokeStyle=col;X.lineWidth=2;X.beginPath();X.moveTo(x+7,y+150);X.lineTo(x+w-7,y+150);X.stroke();
X.fillStyle='#e6ecf5';X.font='13px system-ui';d.d.split('|').forEach((l,i)=>X.fillText(l,x+w/2,y+176+i*16));X.fillStyle=col;X.font='10px system-ui';X.fillText((d.h?d.h+'-Sonder':TN[d.t])+(c.lv>1?' · Stufe 2 (+50%)':''),x+w/2,y+h-14);X.restore()}
function hover(){if(MOB){if(HOLD)big(HOLD.c,CX-95,CY-148,1,190);return}for(const v of HV){const p=v.p,dx=mouse.x-p.x,dy=mouse.y-p.y,c=Math.cos(p.r),s=Math.sin(p.r),lx=dx*c+dy*s,ly=-dx*s+dy*c;if(Math.abs(lx)<p.w/2&&Math.abs(ly)<p.h/2){big(v.c,mouse.x,mouse.y);return}}}
function sOK(h,x,px,py){const hd=h.hd,dx=px-h.x,dy=py-h.y,c=Math.cos(h.face),s=Math.sin(h.face),f=dx*c+dy*s,l=-dx*s+dy*c;return hd.pat=='kenta'&&x.pat=='stab'?f>0&&f<hd.rng+10&&Math.abs(l)<32:x.pat=='slam'?f>0&&f<110&&Math.abs(l)<55:x.pat=='spin'?Math.hypot(dx,dy)<hd.rng+22:hd.pat=='spear'?f>0&&f<hd.rng+8&&Math.abs(l)<26:hd.pat=='hammer'?f>0&&f<105&&Math.abs(l)<50:Math.hypot(dx,dy)<hd.rng+16&&Math.abs(angd(Math.atan2(dy,dx),h.face))<(x.pat=='axl'||x.pat=='axr'?.75:hd.pat=='dagger'?.7:hd.pat=='stab'?.55:1.1)}
function strike(h,x){h.rh=0;h.rT=[];strike1(h,x);if(h.hd.n=='Raika')rkCombo(h)}
function strike1(h,x){strike0(h,x);JF.forEach(j=>{if(j.o==h.o&&j.hp>0&&sOK(h,x,j.x,j.y)&&los(h.x,h.y,j.x,j.y)){h.mainA=1;LH=0;hit(j,h,x.dm||h.hd.dmg);h.mainA=0;if(LH>0){h.rh=1;h.rT.push(j)}if(LH>0&&x.pat=='slam')j.stun=Math.max(j.stun,.4);if(LH>0&&h.hd.pat=='spear'){const dd=Math.hypot(j.x-h.x,j.y-h.y)||1;j.kx+=(j.x-h.x)/dd*560;j.ky+=(j.y-h.y)/dd*560}}})}
function merHit(s){s.hc=(s.hc||0)+1;if(s.hc%5==0&&JF.filter(j=>j.o==s).length<5)JF.push({o:s,jf:1,hd:{n:'Qualle',el:'Wasser',c:0},st:{arm:0,wall:0,atk:0,ea:0,aspd:0},roll:0,dead:0,shield:0,slow:0,stun:0,bliz:0,burn:0,asl:0,mud:0,kx:0,ky:0,x:s.x+Math.cos(s.face)*28,y:s.y+Math.sin(s.face)*28,hp:70,mhp:70,cd:.4,at:0,thr:0,fl:0,id:RND()*9,f:s.face,buff:0,bm:0,hbuf:0})}
function jEach(h,fn){JF.slice().forEach(j=>{if(j.o==h.o&&j.hp>0){const ex=j.x-h.x,ey=j.y-h.y;fn(j,ex,ey,Math.hypot(ex,ey)||1)}})}
function jUpd(j,dt){const h=j.o,o=h.o;j.cd-=dt;j.buff-=dt;j.fl-=dt;j.thr-=dt;j.stun-=dt;j.slow-=dt;j.bliz-=dt;if(j.asl>0)j.asl-=dt;if(j.burn>0){j.burn-=dt;j.hp-=16*dt}
if(j.buff<=0&&j.hbuf){j.hbuf=0;j.mhp=70;j.hp=Math.min(j.hp,70)}
j.x+=j.kx*dt;j.y+=j.ky*dt;j.kx*=Math.pow(.02,dt);j.ky*=Math.pow(.02,dt);
if(!o.dead&&!win){const bm=j.buff>0?j.bm:0,dx=o.x-j.x,dy=o.y-j.y,d=Math.hypot(dx,dy)||1;if(j.stun>0)j.at=0;
if(j.at>0){j.at-=dt;if(j.at<=0){const c=Math.cos(j.f),s=Math.sin(j.f),fw=dx*c+dy*s,l=-dx*s+dy*c;j.thr=.25;if(fw>0&&fw<75&&Math.abs(l)<30&&los(j.x,j.y,o.x,o.y)){const fk={hd:{c:0,el:j.hd.el,n:'Qualle'},st:{atk:bm,ea:h.st.ea},ls:0,hp:1,mhp:1,mainA:0};hit(o,fk,j.gl?j.gdm:6);if(win===fk)win=h}}}
else if(j.stun<=0){j.f=Math.atan2(dy,dx);const sp=(j.gl?j.gsp:170)*(1+bm)*(j.slow>0||j.bliz>0?.6:1)*(1-(j.mud||0));if(d>50){j.x+=dx/d*sp*dt;j.y+=dy/d*sp*dt}else if(j.cd<=0&&!(o.roll>0)){j.cd=(j.gl?1/j.gas:.909)/(1+bm)*(j.asl>0?1.6:1);j.at=.22}}}
JF.forEach(k=>{if(k!==j){const ex=j.x-k.x,ey=j.y-k.y,e=Math.hypot(ex,ey);if(e<22&&e>0){j.x+=ex/e*30*dt;j.y+=ey/e*30*dt}}});clampH(j);push(j)}
function tnDraw(t){const q=Math.min(1,t.age/5),r=26+64*q,H=70+110*q,sx=CX+t.x,sy=CY+t.y*YS;X.save();X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(sx,sy+4,r*.6,r*.6*YS,0,0,7);X.fill();
const ti=gi('o:tornado');if(ti){const hh=H*1.25,ww=hh*ti.naturalWidth/ti.naturalHeight;X.save();X.translate(sx,sy+6);X.transform(1,0,.07*Math.sin(tm*7),1,0,0);X.scale(1+.04*Math.sin(tm*9),1);X.globalAlpha=.95;X.drawImage(ti,-ww/2,-hh,ww,hh);X.restore();X.restore();return}
for(let i=0;i<10;i++){const u=i/9,w=r*(.22+.78*u),yy=sy-u*H,xo=Math.sin(tm*9+u*6)*w*.22;X.fillStyle='rgba(160,235,225,'+(.1+.1*u)+')';X.strokeStyle='rgba(205,250,240,'+(.35+.3*u)+')';X.lineWidth=3;X.beginPath();X.ellipse(sx+xo,yy,w,w*.3,0,0,7);X.fill();X.stroke()}
X.restore()}
function jfDraw(j){if(j.gl)return golemDraw(j);const sx=CX+j.x,sy=CY+j.y*YS,by=sy-16,w=Math.sin(tm*8+j.id)*3,b=j.buff>0;X.save();X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(sx,sy+4,12,5,0,0,7);X.fill();
if(j.thr>0){X.strokeStyle='rgba(190,235,255,'+Math.min(1,j.thr*4)+')';X.lineWidth=5;X.beginPath();X.moveTo(sx,by);X.lineTo(sx+Math.cos(j.f)*70,by+Math.sin(j.f)*70*YS);X.stroke()}
const sj=gi(b?'o:qualleG':'o:qualle');if(sj){const hh=46,ww=hh*sj.naturalWidth/sj.naturalHeight,bob=Math.sin(tm*5+j.id)*2,sq=1+Math.sin(tm*8+j.id)*.04;X.save();X.translate(sx,sy-hh/2-8+bob);X.scale(1/sq,sq);if(b){X.shadowColor='#ffd24a';X.shadowBlur=18}X.drawImage(sj,-ww/2,-hh/2,ww,hh);if(j.fl>0){X.globalCompositeOperation='lighter';X.globalAlpha=.7;X.shadowBlur=0;X.drawImage(sj,-ww/2,-hh/2,ww,hh)}X.restore();X.fillStyle='#2a3144';X.fillRect(sx-14,by-30,28,4);X.fillStyle='#4be07a';X.fillRect(sx-14,by-30,28*Math.max(0,j.hp)/j.mhp,4);X.restore();return}
X.shadowColor=b?'#ffd24a':'#7fd8ff';X.shadowBlur=b?20:8;X.strokeStyle='rgba(200,240,255,.8)';X.lineWidth=2;for(let k=-1;k<=1;k++){X.beginPath();X.moveTo(sx+k*6,by);X.quadraticCurveTo(sx+k*6+w,by+9,sx+k*6-w*.5,by+18);X.stroke()}
X.fillStyle=j.fl>0?'#fff':b?'rgba(255,225,140,.95)':'rgba(120,205,255,.92)';X.beginPath();X.arc(sx,by,13,Math.PI,0);X.lineTo(sx+13,by+2);X.lineTo(sx-13,by+2);X.closePath();X.fill();X.shadowBlur=0;X.fillStyle='#10303f';X.beginPath();X.arc(sx-4,by-3,1.8,0,7);X.arc(sx+4,by-3,1.8,0,7);X.fill();
X.fillStyle='#2a3144';X.fillRect(sx-14,by-24,28,4);X.fillStyle='#4be07a';X.fillRect(sx-14,by-24,28*Math.max(0,j.hp)/j.mhp,4);X.restore()}
function strike0(h,x){const o=h.o,hd=h.hd,dx=o.x-h.x,dy=o.y-h.y,c=Math.cos(h.face),s=Math.sin(h.face),f=dx*c+dy*s,l=-dx*s+dy*c;
const ok=hd.pat=='kenta'&&x.pat=='stab'?f>0&&f<hd.rng+10&&Math.abs(l)<32:x.pat=='slam'?f>0&&f<110&&Math.abs(l)<55:x.pat=='spin'?Math.hypot(dx,dy)<hd.rng+22:hd.pat=='spear'?f>0&&f<hd.rng+8&&Math.abs(l)<26:hd.pat=='hammer'?f>0&&f<105&&Math.abs(l)<50:Math.hypot(dx,dy)<hd.rng+16&&Math.abs(angd(Math.atan2(dy,dx),h.face))<(x.pat=='axl'||x.pat=='axr'?.75:hd.pat=='dagger'?.7:hd.pat=='stab'?.55:hd.pat=='ice'?.8:1.1);
if(hd.pat=='hammer'||x.pat=='slam'){QF.push({x:h.x+c*60,y:h.y+s*60,t:.5,tt:.5,k:'sq',s:125,col:'#e0c08a'});shk=Math.max(shk,8);for(let i=0;i<10;i++)spark(h.x+c*70+(RND()-.5)*60,h.y+s*70+(RND()-.5)*60,'Erde',1)}
if(ok&&los(h.x,h.y,o.x,o.y)){h.mainA=1;LH=0;hit(o,h,x.dm||hd.dmg);h.mainA=0;if(LH>0){h.rh=1;h.rT.push(o)}if(LH>0&&hd.pat=='spear'){const dd=Math.hypot(dx,dy)||1;o.kx+=dx/dd*560;o.ky+=dy/dd*560}if(LH>0&&x.pat=='slam')o.stun=Math.max(o.stun||0,.4);if(LH>0&&x.pat=='spin'&&hd.n=='Mael'){h.ra=Math.min(5,(h.ra||0)+1);h.raT=4}}}
function cast(h,i){const c=h.sp[i];if(!c||c.cd>0)return;if(c.def.k=='sea'&&!JF.some(j=>j.o==h))return;if(c.def.k=='muddy'&&JF.some(j=>j.gl&&j.o==h))return;if(c.def.k=='allin'&&!allCand(h).length)return;const d=c.def,l=(c.lv>1?1.5:1)*hm(d.e,h.hd.el);c.cd=d.k=='muddy'?0:d.k=='ladder'?.35:d.k=='tele'&&c.lv>1&&!(c.tw>0)?.2:d.cd;if(d.k=='tele'&&c.lv>1)c.tw=c.tw>0?0:1.3;if(d.k=='discharge'&&!h.jel){c.cd=0;return}sfx('cast');if(h===P)vib(18);
{const o=h.o,dx=o.x-h.x,dy=o.y-h.y,dd=Math.hypot(dx,dy)||1;
if(d.k=='gust'){bursts.push({x:h.x,y:h.y,t:.4});if(dd<360){o.kx+=dx/dd*1500*l;o.ky+=dy/dd*1500*l;hit(o,h,d.v,d.e)}}
if(d.k=='ring'){h.ring=5;h.rdmg=d.v*l;h.rr=c.lv>1?170:125}
if(d.k=='quake'){h.qt=.5;h.qs=1;h.qd=d.v*l;h.qr=c.lv>1?260:210}
if(d.k=='dart'){proj(h,d.v*l,d.e,h.face,620);ps[ps.length-1].st=c.lv>1?3:2;ps[ps.length-1].k='dart'}
if(d.k=='bliz')WV.push({x:h.x,y:h.y,h,r:0,k:'bliz',sp:650,mx:700,dm:5*l});
if(d.k=='cone'){bursts.push({x:h.x+Math.cos(h.face)*80,y:h.y+Math.sin(h.face)*80,t:.4});if(dd<(c.lv>1?430:320)&&(c.lv>1||Math.abs(angd(Math.atan2(dy,dx),h.face))<.7)){const kb=900*l*(c.lv>1?1.3:1);o.kx+=dx/dd*kb;o.ky+=dy/dd*kb;hit(o,h,d.v,d.e)}}}
if(d.k=='gust')jEach(h,(j,ex,ey,e)=>{if(e<360){j.kx+=ex/e*1500*l;j.ky+=ey/e*1500*l;hit(j,h,d.v,d.e)}});
if(d.k=='cone')jEach(h,(j,ex,ey,e)=>{if(e<(c.lv>1?430:320)&&(c.lv>1||Math.abs(angd(Math.atan2(ey,ex),h.face))<.7)){const kb=900*l*(c.lv>1?1.3:1);j.kx+=ex/e*kb;j.ky+=ey/e*kb;hit(j,h,d.v,d.e)}});
if(d.k=='nova')jEach(h,(j,ex,ey,e)=>{if(e<180){hit(j,h,d.v*l,d.e);j.slow=3;if(c.lv>1)j.stun=1}});
if(d.k=='axe')jEach(h,(j,ex,ey,e)=>{if(e<280){hit(j,h,(130*(1-e/330)+10)*l,'Feuer');if(e<110)j.stun=1.5}});
if(d.k=='shock')WV.push({x:h.x,y:h.y,h,r:0,k:'shock',sp:700,mx:c.lv>1?380:280,dm:d.v*l});
if(d.k=='wall'){WL=WL.filter(w=>w.h!=h);const c0=Math.cos(h.face),s0=Math.sin(h.face);WL.push({h,t:c.lv>1?11.5:10,o:(c.lv>1?[-1.5,-.5,.5,1.5]:[-1,0,1]).map(k=>({x:h.x+c0*75-s0*k*38,y:h.y+s0*75+c0*k*38,r:22,c:'#8a6a3a',t:'#b08a55'}))})}
if(d.k=='leech')h.ls=d.v*l;
if(d.k=='rasant')h.ras=4*l;
if(d.k=='tornado')TRN.push({h,x:h.x+Math.cos(h.face)*40,y:h.y+Math.sin(h.face)*40,dx:Math.cos(h.face),dy:Math.sin(h.face),age:c.lv>1?5:0,life:9,hh:0,hj:[]});
if(d.k=='sea'){WV.push({x:h.x,y:h.y,h,r:0,k:'disc',sp:620,mx:950,col:h.hd.col+'aa',done:1,dm:0});shk=Math.max(shk,4);JF.forEach(j=>{if(j.o==h){j.buff=10;j.bm=.15*l;if(!j.hbuf){j.hbuf=1;j.mhp=70*(1+j.bm);j.hp+=70*j.bm}}})}
if(d.k=='ichain')h.o.nosp=Math.max(h.o.nosp||0,4*l);
if(d.k=='wind'){const du=d.v*(c.lv>1?1.3:1);h.stl=Math.max(h.stl||0,du);h.ung=du;h.wl2=c.lv>1;spark(h.x,h.y,'Luft',14)}
if(d.k=='tele'){const o=h.o,a=Math.atan2(o.y-h.y,o.x-h.x);spark(h.x,h.y,'Blitz',14);QF.push({x:h.x,y:h.y,t:.45,tt:.45,k:'zap',s:46});if(Math.abs(angd(h.face,a))<1){h.x=o.x-Math.cos(a)*38;h.y=o.y-Math.sin(a)*38;hit(o,h,d.v*l,'Blitz')}else{h.x+=Math.cos(h.face)*380;h.y+=Math.sin(h.face)*380}clampH(h);push(h);spark(h.x,h.y,'Blitz',18);QF.push({x:h.x,y:h.y,t:.45,tt:.45,k:'zap',s:46});shk=Math.max(shk,8)}
if(d.k=='axe'){const o=h.o,dx=o.x-h.x,dy=o.y-h.y,dd=Math.hypot(dx,dy)||1;shk=Math.max(shk,12);WV.push({x:h.x,y:h.y,h,r:0,k:'disc',sp:520,mx:280,col:'#ff9a4d',done:1,dm:0});for(let i=0;i<18;i++)spark(h.x+(RND()-.5)*160,h.y+(RND()-.5)*160,'Erde',1);BRK.push({x:h.x,y:h.y,r:105});QF.push({x:h.x,y:h.y,t:.6,tt:.6,k:'rd',s:380,col:'#ff9a4d'});if(dd<280&&!(o.roll>0)){hit(o,h,(130*(1-dd/330)+10)*l,'Feuer');if(dd<110)o.stun=1.5}}
if(d.k=='discharge'){const o=h.o,dx=o.x-h.x,dy=o.y-h.y,dd=Math.hypot(dx,dy)||1,e=h.jel||'Neutral',n=[...h.bs,...h.sp,h.fld].filter(x=>x&&x.def.e==e).length,k=1+.15*n;WV.push({x:h.x,y:h.y,h,r:0,k:'disc',sp:520,mx:280,col:ELC[e]||'#fff',done:1,dm:0});shk=Math.max(shk,12);for(let i=0;i<16;i++)spark(h.x+(RND()-.5)*120,h.y+(RND()-.5)*120,e,1);
if(dd<230&&!(o.roll>0)){hit(o,h,85*k*l,e=='Neutral'?null:e);const kb=e=='Luft'?1500:250;o.kx+=dx/dd*kb;o.ky+=dy/dd*kb;if(e=='Luft')hit(o,h,30*k,'Luft');if(e=='Feuer')o.burn=2.5+.5*n;if(e=='Blitz')o.asl=3+n;if(e=='Wasser')o.slow=3+n;if(e=='Eis')o.nosp=2+.5*n;if(e=='Erde')o.stun=1.2+.3*n}
jEach(h,(j,ex,ey,dj)=>{if(dj<230){hit(j,h,85*k*l,e=='Neutral'?null:e);const kb=e=='Luft'?1500:250;j.kx+=ex/dj*kb;j.ky+=ey/dj*kb;if(e=='Luft')hit(j,h,30*k,'Luft');if(e=='Feuer')j.burn=2.5+.5*n;if(e=='Blitz')j.asl=3+n;if(e=='Wasser')j.slow=3+n;if(e=='Erde')j.stun=1.2+.3*n}});h.jel=null;h.hd.el='Neutral'}
if(d.k=='muddy'){const tx=h.ax==null?h.x+Math.cos(h.face)*120:h.ax,ty=h.ay==null?h.y+Math.sin(h.face)*120:h.ay;let dx=tx-h.x,dy=ty-h.y;const dd=Math.hypot(dx,dy)||1;if(dd>300){dx=dx/dd*300;dy=dy/dd*300}const q=c.lv>1?1.1:1,S=h.kb?{hp:550,sp:90,dm:20,as:.69}:{hp:400,sp:110,dm:14,as:.94},j={o:h,jf:1,gl:1,card:c,q,kb:h.kb?1:0,hd:{n:'Muddy',el:'Erde',c:0},st:{arm:0,wall:0,atk:0,ea:0,aspd:0},roll:0,dead:0,shield:0,slow:0,stun:0,bliz:0,burn:0,asl:0,mud:0,kx:0,ky:0,x:h.x+dx,y:h.y+dy,hp:S.hp*q,mhp:S.hp*q,gsp:S.sp*q,gdm:S.dm*q,gas:S.as*q,cd:.6,at:0,thr:0,fl:0,id:RND()*9,f:h.face,buff:0,bm:0,hbuf:0};clampH(j);JF.push(j);shk=Math.max(shk,6);spark(j.x,j.y,'Erde',14);QF.push({x:j.x,y:j.y,t:.5,tt:.5,k:'rd',s:200,col:'#e0c08a'});if(c.lv>1){const o=h.o;if(!o.dead&&Math.hypot(o.x-j.x,o.y-j.y)<230)o.stun=Math.max(o.stun,.8);jEach(h,(e,ex,ey,ed)=>{if(Math.hypot(e.x-j.x,e.y-j.y)<230)e.stun=Math.max(e.stun,.8)})}}
if(d.k=='ladder')ldCast(h,c,l);
if(d.k=='allin')allIn(h,c);
if(d.k=='keel'){proj(h,0,d.e,h.face,760);const p=ps[ps.length-1];p.k='anchor';p.keel=c.lv>1?1:0;p.l=.72;p.anc=1}
if(d.k=='whirl'){let tx=h.ax==null?h.x+Math.cos(h.face)*200:h.ax,ty=h.ay==null?h.y+Math.sin(h.face)*200:h.ay;const dx=tx-h.x,dy=ty-h.y,dd=Math.hypot(dx,dy)||1;if(dd>420){tx=h.x+dx/dd*420;ty=h.y+dy/dd*420}const q={x:tx,y:ty};clampH(q);WH.push({h,x:q.x,y:q.y,r:c.lv>1?150:110,t:c.lv>1?4:3,tt:c.lv>1?4:3,pw:c.lv>1?190:120});shk=Math.max(shk,4);spark(q.x,q.y,'Wasser',12)}
if(d.k=='wald')WV.push({x:h.x,y:h.y,h,r:0,k:'wald',dm:d.v*l});
if(d.k=='decay'){let n=0;h.bs.forEach((x,i)=>{if(x){h.disc.push(x);h.bs[i]=null;n++}});h.sp.forEach((x,i)=>{if(x&&x!=c){h.disc.push(x);h.sp[i]=null;n++}});if(h.fld){h.disc.push(h.fld);h.fld=null;n++}h.lz={t:(1+.2*n)*l,tt:(1+.2*n)*l,dps:(40+12*n)*l,k:0}}
if(d.k=='fire'){proj(h,d.v*l,d.e,h.face,c.lv>1?560:420);ps[ps.length-1].k='fire';if(c.lv>1)ps[ps.length-1].big=.8}
if(d.k=='heal')h.hp=Math.min(h.mhp,h.hp+d.v*l);
if(d.k=='shield')h.shield=d.v*l;
if(d.k=='nova'){bursts.push({x:h.x,y:h.y,t:.4});if(Math.hypot(h.o.x-h.x,h.o.y-h.y)<180){hit(h.o,h,d.v*l,d.e);h.o.slow=3;if(c.lv>1)h.o.stun=1}}}
function allCand(h){const o=h.o,r=[];o.bs.forEach(c=>c&&r.push(c));o.sp.forEach(c=>c&&!c.def.h&&r.push(c));if(o.fld)r.push(o.fld);return r}
function allIn(h,c){const n=c.lv>1?3:2,L=shuf(allCand(h)).slice(0,n);spark(h.x,h.y,'Neutral',16);pops.push({x:h.x,y:h.y-60,v:'All-In!',c:'#ffd24a',t:1.2,k:0});
L.forEach(s=>{const d=s.def,lv=c.lv>1?2:s.lv,nc={def:d,lv,cd:0,ow:h},arr=d.t=='b'?h.bs:d.t=='s'?h.sp:null,
fuse=d.t=='f'?!!(h.fld&&h.fld.def==d&&h.fld.lv==1):arr.some(x=>x&&x.def==d&&x.lv==1),free=d.t=='f'?!h.fld:arr.includes(null);
if(fuse||free){place(h,nc);return}
if(d.t=='b'){h.tb=h.tb||[];h.tb.push({def:d,lv,t:10})}
else if(d.t=='s'){h.sp[3]=nc;try{cast(h,3)}catch(e){}h.sp.length=3}
else{const q=lv>1?1.5:1;if(d.k=='regen')h.hp=Math.min(h.mhp,h.hp+30*q);else if(d.k=='lava')hit(h.o,h,20*q,d.e)}})}
function rkCombo(h){if(h.rh){h.cc=(h.cc||0)+1;h.ccT=2;if(h.cc>=3){h.cc=0;h.rT.forEach(t=>{t.stun=Math.max(t.stun||0,.75);spark(t.x,t.y,'Blitz',16);pops.push({x:t.x,y:t.y-52,v:'⚡',c:'#ffe45c',t:.8,k:0})});shk=Math.max(shk,6)}}else h.cc=0}
const TINT={};
function tinted(key,el){const k2=key+el;if(TINT[k2])return TINT[k2];const im=gi('f:'+key);if(!im)return null;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.fillStyle=ELC[el]||'#fff';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);g.globalCompositeOperation='multiply';g.drawImage(im,0,0);return TINT[k2]=c}
function slashFX(h,k){const im=tinted('slash',h.hd.el);if(!im)return 0;if(k.d>0)return 1;const u=1-k.t/k.tt,hh=(h.hd.rng+10)*2.1,w=hh*im.width/im.height,sg=k.sg||1;X.translate(14,0);X.rotate(sg*(-.55+.9*u));X.scale(.8+.3*u,sg*(.8+.3*u));X.globalAlpha=Math.max(0,1-u*u);X.drawImage(im,-w/2,-hh/2,w,hh);return 1}
function thrustFX(h,k){const im=tinted('thrust',h.hd.el);if(!im)return 0;if(k.d>0)return 1;const u=1-k.t/k.tt,tip=22+(h.hd.rng+8)*Math.min(1,u*2.2),w=(h.hd.rng+34)*1.15,hh=Math.max(10,w*im.height/im.width*1.3);X.globalAlpha=Math.max(0,1-u*.7);X.drawImage(im,tip-w,-hh/2,w,hh);return 1}
function zoneFX(z){const rg=gi(z.gold?'f:ringG':'f:ringS'),cd=gi(z.gold?'f:cardG':'f:cardS');if(!rg||!cd)return 0;
const sx=CX+z.x,sy=CY+z.y*YS,w=z.r*2.4,hh=w*rg.naturalHeight/rg.naturalWidth,nd=z.gold?3.5:NEED,col=z.ow?z.ow.hd.col:(z.gold?'#ffd24a':'#bfe6ff'),pr=z.ow?Math.min(1,z.t/nd):0,pu=.5+.5*Math.sin(tm*3+z.x);
X.save();X.save();X.translate(sx,sy);X.scale(1,hh/w);const gl=X.createRadialGradient(0,0,w*.25,0,0,w*.85);gl.addColorStop(0,col+'00');gl.addColorStop(.62,col+(z.ow?'66':'33'));gl.addColorStop(1,col+'00');X.fillStyle=gl;X.beginPath();X.arc(0,0,w*.85,0,7);X.fill();X.restore();
X.drawImage(rg,sx-w/2,sy-hh/2,w,hh);X.globalCompositeOperation='lighter';X.globalAlpha=.1+.14*pu;X.drawImage(rg,sx-w/2,sy-hh/2,w,hh);X.globalAlpha=1;X.globalCompositeOperation='source-over';
if(pr>0){X.lineWidth=6;X.strokeStyle=col;X.shadowColor=col;X.shadowBlur=14;X.beginPath();X.ellipse(sx,sy,w*.46,hh*.44,0,-Math.PI/2,-Math.PI/2+pr*6.2832);X.stroke();X.shadowBlur=0}
const ch=z.r*.9,cw=ch*cd.naturalWidth/cd.naturalHeight,bob=Math.sin(tm*2.4+z.y)*3,cy0=sy-hh*.08-ch*.62-bob-4;
X.fillStyle='rgba(0,0,0,'+(.22-.05*Math.sin(tm*2.4+z.y))+')';X.beginPath();X.ellipse(sx,sy+hh*.04,cw*.5,cw*.17,0,0,7);X.fill();
X.shadowColor=col;X.shadowBlur=z.ow?18:10;X.drawImage(cd,sx-cw/2,cy0-ch/2,cw,ch);X.shadowBlur=0;
for(let i=0;i<4;i++){const t=(tm*.45+i/4)%1,fx=sx+Math.cos(i*2.4+z.x)*w*.3,fy=sy-t*hh*.9;X.globalAlpha=Math.max(0,1-t)*.9;X.fillStyle=z.gold?'#fff2a0':'#e8fbff';X.fillRect(fx-1.5,fy-1.5,3,3)}
X.restore();return 1}
function ldN(c){return c.lv>1?4:3}
function ldBuild(c){return LDR.some(q=>q.c==c&&!q.live)}
function ldRem(c){const e=LDR.find(q=>q.c==c&&!q.live);return e?e.N-e.rods.length:ldN(c)}
function hull(P){const p=P.slice().sort((a,b)=>a.x-b.x||a.y-b.y);if(p.length<3)return p;const cr=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x),lo=[];for(const q of p){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}const up=[];for(let i=p.length-1;i>=0;i--){const q=p[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}lo.pop();up.pop();return lo.concat(up)}
function ldPos(h,rods,lv){const L2=lv>1,RL=L2?240:170,SM=L2?400:300,N=L2?4:3;let tx=h.ax==null?h.x:h.ax,ty=h.ay==null?h.y:h.ay;if(!h.side){const a=rods.length*6.2832/N+1,rr=L2?130:100;tx=h.x+Math.cos(a)*rr;ty=h.y+Math.sin(a)*rr}
const dx=tx-h.x,dy=ty-h.y,dd=Math.hypot(dx,dy);if(dd>RL){tx=h.x+dx/dd*RL;ty=h.y+dy/dd*RL}
const p={x:tx,y:ty};
for(let k=0;k<4;k++)rods.forEach(r=>{const ex=p.x-r.x,ey=p.y-r.y,ed=Math.hypot(ex,ey)||1,m=ed>SM?SM:ed<80?80:ed;p.x=r.x+ex/ed*m;p.y=r.y+ey/ed*m});
if(rods.length==2){const a=rods[0],b=rods[1],ux=b.x-a.x,uy=b.y-a.y,ul=Math.hypot(ux,uy)||1,nx=-uy/ul,ny=ux/ul,sd=(p.x-a.x)*nx+(p.y-a.y)*ny;if(Math.abs(sd)<60){const mv=(sd<0?-60:60)-sd;p.x+=nx*mv;p.y+=ny*mv}}
clampH(p);return p}
function ldCast(h,c,l){const d=c.def;let e=LDR.find(q=>q.h==h&&!q.live);
if(!e){LDR=LDR.filter(q=>q.h!=h);e={h,c,rods:[],live:0,bt:14,lv:c.lv,N:ldN(c),dps:d.v*l,t:0,tk:.3};LDR.push(e)}
const p=ldPos(h,e.rods,e.lv);p.t0=tm;e.rods.push(p);spark(p.x,p.y,'Blitz',12);spark(p.x,p.y,'Erde',6);shk=Math.max(shk,4);
if(e.rods.length>=e.N){e.live=1;e.poly=hull(e.rods);e.t=8*(e.lv>1?1.25:1);c.cd=d.cd;shk=Math.max(shk,9);e.rods.forEach(r=>spark(r.x,r.y,'Blitz',10))}}
function ldIn(Pg,x,y){const n=Pg.length;if(n<3)return false;let neg=0,pos=0;for(let i=0;i<n;i++){const a=Pg[i],b=Pg[(i+1)%n],s=(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);if(s<0)neg=1;if(s>0)pos=1}if(!(neg&&pos))return true;
let md=1e9;for(let i=0;i<n;i++){const p=Pg[i],q=Pg[(i+1)%n],dx=q.x-p.x,dy=q.y-p.y,t=Math.max(0,Math.min(1,((x-p.x)*dx+(y-p.y)*dy)/(dx*dx+dy*dy||1)));md=Math.min(md,Math.hypot(x-p.x-dx*t,y-p.y-dy*t))}return md<14}
function ldUpd(dt){[P,E].forEach(h=>h.lm=1);
LDR=LDR.filter(e=>{const h=e.h;
if(!e.live){e.bt-=dt;if(e.bt<=0){e.c.cd=Math.max(e.c.cd,e.c.def.cd);return false}return true}
e.t-=dt;if(e.t<=0)return false;
const o=h.o,Pg=e.poly,k=e.lv>1?.4:.3;
if(!h.dead&&ldIn(Pg,h.x,h.y))h.lm*=1+k;
if(!o.dead&&ldIn(Pg,o.x,o.y))o.lm*=1-k;
JF.forEach(j=>{if(j.o==o&&j.hp>0&&ldIn(Pg,j.x,j.y))j.mud=Math.max(j.mud||0,k)});
e.tk-=dt;if(e.tk<=0){e.tk=.5;if(!win){if(!o.dead&&ldIn(Pg,o.x,o.y))hit(o,h,e.dps*.5,'Blitz');jEach(h,j=>{if(ldIn(Pg,j.x,j.y))hit(j,h,e.dps*.5,'Blitz')})}}
if(RND()<dt*12&&Pg.length>2){const i=1+(RND()*(Pg.length-2)|0);let u=RND(),v=RND();if(u+v>1){u=1-u;v=1-v}const a=Pg[0],b=Pg[i],c2=Pg[i+1];spark(a.x+(b.x-a.x)*u+(c2.x-a.x)*v,a.y+(b.y-a.y)*u+(c2.y-a.y)*v,'Blitz',1)}
return true})}
function bolt(a,b,s){const x0=CX+a.x,y0=CY+a.y*YS-12,x1=CX+b.x,y1=CY+b.y*YS-12,dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,N=Math.max(6,L/22|0),ph=Math.floor(tm*20),pts=[[x0,y0]];
for(let i=1;i<N;i++){const v=Math.sin(ph*7+i*13.7+s*31.1)*43758.5453,o=(v-Math.floor(v)-.5)*26,t=i/N;pts.push([x0+dx*t+nx*o,y0+dy*t+ny*o])}pts.push([x1,y1]);
X.save();X.lineJoin='round';X.shadowColor='#ffe45c';X.shadowBlur=14;for(let pass=0;pass<2;pass++){X.strokeStyle=pass?'#ffffff':'#ffd83d';X.lineWidth=pass?1.5:4;X.beginPath();pts.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke()}X.restore()}
function ldFloor(){LDR.forEach(e=>{try{const R=e.rods;if(!R.length)return;const fade=e.live?Math.min(1,e.t/.8):.7,pg=e.live?e.poly:R,n=pg.length;X.save();
if(e.live&&n>2){X.beginPath();pg.forEach((q,i)=>{const x=CX+q.x,y=CY+q.y*YS;i?X.lineTo(x,y):X.moveTo(x,y)});X.closePath();const fl=.7+.3*Math.sin(tm*18);X.fillStyle='rgba(255,215,60,'+(.16*fade*fl)+')';X.fill();X.strokeStyle='rgba(255,230,90,'+(.3*fade)+')';X.lineWidth=14;X.stroke()}
X.globalAlpha=fade;for(let i=0;i<(e.live?n:n-1);i++)bolt(pg[i],pg[(i+1)%n],i);X.restore()}catch(err){X.restore()}})}
function zig(x0,y0,x1,y1,s){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,pt=[[x0,y0]];for(let i=1;i<4;i++){const v=Math.sin(s*12.9+i*78.2)*43758.5453,o=(v-Math.floor(v)-.5)*10;pt.push([x0+dx*i/4+nx*o,y0+dy*i/4+ny*o])}pt.push([x1,y1]);X.beginPath();pt.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]));X.stroke()}
function rodDraw(r,e){const sx=CX+r.x,sy=CY+r.y*YS,u=Math.min(1,(tm-r.t0)*6),al=e.live?Math.min(1,e.t/.5):1,im=gi('o:rod'),f=.75+.25*Math.sin(tm*14+r.x);X.save();X.globalAlpha=al;
X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(sx,sy+3,12,5,0,0,7);X.fill();
if(im){const H=56,w=H*im.naturalWidth/im.naturalHeight,drop=(1-u)*36;X.shadowColor='#ffe45c';X.shadowBlur=14*f;X.drawImage(im,sx-w/2,sy+3-H-drop,w,H);X.shadowBlur=0;
if(u>=1){const ph=Math.floor(tm*14);X.lineJoin='round';X.shadowColor='#ffe45c';X.shadowBlur=10;for(let k=0;k<3;k++){const sd=k%2?1:-1,yy=sy+3-H*(.3+.22*k),xx=sx+sd*(w/2-1),ex=xx+sd*(14+6*((ph+k)%3)),ey=yy-6-4*((ph*2+k)%3);X.strokeStyle='#ffd83d';X.lineWidth=3;zig(xx,yy,ex,ey,ph*3.7+k+r.x);X.strokeStyle='#fff';X.lineWidth=1.2;zig(xx,yy,ex,ey,ph*3.7+k+r.x)}X.shadowBlur=0}}
else{const H=46*u;X.fillStyle='#3a3f4f';X.fillRect(sx-3,sy-H,6,H);X.fillStyle='#ffd24a';X.fillRect(sx-4.5,sy-H+9,9,3);X.fillRect(sx-4.5,sy-H+21,9,3);X.shadowColor='#ffe45c';X.shadowBlur=16*f;X.fillStyle='#fff4a0';X.beginPath();X.arc(sx,sy-H-4,6,0,7);X.fill()}
X.restore()}
function ldPrev(){const sc=P.sp[P.sel],lv=sc?sc.lv:1,e=LDR.find(q=>q.h==P&&!q.live),L=e?e.lv:lv,R=e?e.rods:[],p=ldPos(P,R,L),rr=L>1?240:170,N=e?e.N:(L>1?4:3);X.setLineDash([8,8]);X.strokeStyle='rgba(255,220,60,.55)';X.lineWidth=2;X.beginPath();X.ellipse(CX+P.x,CY+P.y*YS,rr,rr*YS,0,0,7);X.stroke();X.setLineDash([]);
X.fillStyle='rgba(255,220,60,.22)';X.strokeStyle='rgba(255,230,90,.9)';const pts=R.concat([p]),pg=pts.length>2?hull(pts):pts;if(pg.length>1){X.beginPath();pg.forEach((q,i)=>{const x=CX+q.x,y=CY+q.y*YS;i?X.lineTo(x,y):X.moveTo(x,y)});if(pg.length>2){X.closePath();if(pts.length>=N)X.fill()}X.stroke()}
X.fillStyle='rgba(255,230,90,.5)';X.beginPath();X.arc(CX+p.x,CY+p.y*YS,9,0,7);X.fill();X.stroke()}
function clampH(h){for(let k=0;k<2;k++)for(let i=0;i<6;i++){const a=(30+60*i)*Math.PI/180,nx=Math.cos(a),ny=Math.sin(a),e=h.x*nx+h.y*ny-(AP-(gi('m:arena')?46:18));if(e>0){h.x-=e*nx;h.y-=e*ny}}}
function inHex(x,y,m){for(let i=0;i<6;i++){const a=(30+60*i)*Math.PI/180;if(x*Math.cos(a)+y*Math.sin(a)>AP-m)return false}return true}
function quake(h){const o=h.o,dx=o.x-h.x,dy=o.y-h.y,dd=Math.hypot(dx,dy)||1;shk=Math.max(shk,10);QF.push({x:h.x,y:h.y,t:.6,tt:.6,k:'rd',s:2*(h.qr||210),col:'#e0c08a'});bursts.push({x:h.x,y:h.y,t:.4});for(let i=0;i<14;i++)spark(h.x+(RND()-.5)*160,h.y+(RND()-.5)*160,'Erde',1);
if(dd<(h.qr||210)&&!(o.roll>0)){hit(o,h,h.qd,'Erde');o.kx+=dx/dd*700;o.ky+=dy/dd*700;o.stun=1.5}
jEach(h,(j,ex,ey,e)=>{if(e<(h.qr||210)){hit(j,h,h.qd,'Erde');j.kx+=ex/e*700;j.ky+=ey/e*700;j.stun=1.5}})}
function upd(h,dt,it){if(h.dead)return;if(h.hd.n=='Koro'&&!h.kb&&h.hp<=h.mhp*.5)koroBreak(h);
h.stun-=dt;h.air-=dt;h.rk-=dt;h.bliz-=dt;h.qt-=dt;h.stl-=dt;h.ung-=dt;h.hold-=dt;h.keelB-=dt;
if(h.pull>0){h.pull-=dt;const b=h.pullBy;if(b&&!b.dead){const a=Math.atan2(h.y-b.y,h.x-b.x),tx=b.x+Math.cos(a)*56,ty=b.y+Math.sin(a)*56,k=Math.min(1,dt*6);h.x+=(tx-h.x)*k;h.y+=(ty-h.y)*k;clampH(h);push(h)}}
if(h.qs&&h.qt<=0){h.qs=0;quake(h)}
const rg=(h.hd.reg||0)+(h.jreg||0);if(rg)h.hp=Math.min(h.mhp,h.hp+rg*dt);h.ls-=dt;
if(h.raT>0){h.raT-=dt;if(h.raT<=0)h.ra=0}if(h.ccT>0){h.ccT-=dt;if(h.ccT<=0)h.cc=0}if(h.cmT>0){h.cmT-=dt;if(h.cmT<=0)h.cmb=0}if(h.ras>0)h.ras-=dt;
if(h.burn>0){h.burn-=dt;h.hp-=16*dt;if(h.hp<=0&&!win){h.hp=0;h.dead=1;win=h.o}}if(h.asl>0)h.asl-=dt;
if(h.hot>0){h.hot-=dt;h.hp=Math.min(h.mhp,h.hp+h.hotv*dt)}
if(h.ring>0){h.ring-=dt;h.rt-=dt;if(h.rt<=0){h.rt=.25;const o=h.o;if(Math.hypot(o.x-h.x,o.y-h.y)<(h.rr||125))hit(o,h,h.rdmg/4,'Feuer');jEach(h,(j,ex,ey,e)=>{if(e<(h.rr||125))hit(j,h,h.rdmg/4,'Feuer')})}}
if(h.lz&&h.lz.t>0){h.lz.t-=dt;h.lz.k-=dt;if(h.lz.k<=0){h.lz.k=.15;const o=h.o,c=Math.cos(h.face),s=Math.sin(h.face),dx=o.x-h.x,dy=o.y-h.y;if(dx*c+dy*s>0&&Math.abs(-dx*s+dy*c)<42&&!o.dead)hit(o,h,h.lz.dps*.15,'Neutral');jEach(h,(j,ex,ey)=>{if(ex*c+ey*s>0&&Math.abs(-ex*s+ey*c)<42)hit(j,h,h.lz.dps*.15,'Neutral')})}it={mx:0,my:0,aim:it.aim,atk:0,blk:0,roll:0,sp:[0,0,0]}}
if(h.nosp>0){h.nosp-=dt;it={...it,sp:[0,0,0]}}
if(h.stun>0||h.qt>0)it={mx:0,my:0,aim:it.aim,atk:0,blk:0,roll:0,sp:[0,0,0]};
if(h.hold>0)it={...it,mx:0,my:0,roll:0};
h.cd-=dt*(h.asl>0?.6:1)*(h.ras>0?2.2:1)*(h.lm||1)*(h.hold>0&&h.holdG?.5:1);h.rcd-=dt;h.sw-=dt;h.shield-=dt;h.slow-=dt;h.roll=Math.max(0,h.roll-dt);
h.sp.forEach(c=>{if(c){c.cd-=dt;if(c.tw>0){c.tw-=dt;if(c.tw<=0){c.tw=0;c.cd=Math.max(c.cd,c.def.cd);if(h.sp[h.sel]==c)h.sel=-1}}}});
h.hits.forEach(x=>{x.d-=dt;if(x.d<=0){if(!x.done){x.done=1;strike(h,x)}x.t-=dt}});h.hits=h.hits.filter(x=>x.t>0);
h.mhp=h.hd.hp+h.st.hp;h.hp=Math.min(h.hp,h.mhp);
if(h.ly){h.lyT-=dt;let si=null;if(h.side&&h.ly.def.t=='s')for(let i=0;i<3;i++)if(keys[KB['sp'+i]])si=i;if(si==1&&!h.ly.def.h)si=null;if(h.side&&h.ly.def.t=='f'&&h.fld&&h.fld.def!=h.ly.def&&mouse.l&&!MOB)si='rep';if(h.side&&h.ly.def.t=='b'){if(mouse.l&&!MOB)for(let i=0;i<5;i++)if(inSlot(slot(1,'b',i),mouse.x,mouse.y))si=i;if(h.bsel!=null){si=h.bsel;h.bsel=null}}if(si!=null||h.lyT<=0){place(h,h.ly,si);h.ly=null}}
h.bs.concat(h.sp,[h.fld]).forEach(c=>c&&c.pl>0&&(c.pl-=dt));
h.bl=!!it.blk&&h.roll<=0;h.face=it.aim;if(it.ax!=null){h.ax=it.ax;h.ay=it.ay}
if(it.roll&&h.rcd<=0&&h.roll<=0){if(h===P)sfx('roll');h.roll=.22;h.rcd=2/(1+h.st.rc);h.pb=h.hd.n=='Sylra';const a=(it.mx||it.my)?Math.atan2(it.my,it.mx):h.face;h.rdx=Math.cos(a);h.rdy=Math.sin(a);h.rtp=0;rollFx(h)}
let vx,vy;
if(h.roll>0){const rv=h.rtp?0:470*(1+h.st.rr);vx=h.rdx*rv;vy=h.rdy*rv}
else{const l=Math.hypot(it.mx,it.my)||1,sp=h.hd.sp*Math.max(.3,1+h.st.spd-h.st.es)*(h.slow>0||h.bliz>0?.6:1)*(1-h.mud)*(h.bl?.4:1)*(h.lm||1);vx=it.mx/l*sp;vy=it.my/l*sp}
h.mv=Math.hypot(vx,vy)>10;h.vx=vx+h.kx;h.vy=vy+h.ky;if(h.hd.n=='Varo'){if(h.mv){h.ws=Math.min(1,(h.ws||0)+dt/5);h.wi=0}else{h.wi=(h.wi||0)+dt;if(h.wi>1)h.ws=Math.max(0,(h.ws||0)-dt/3)}}h.x+=(vx+h.kx)*dt;h.y+=(vy+h.ky)*dt;h.kx*=Math.pow(.02,dt);h.ky*=Math.pow(.02,dt);
clampH(h);push(h);clampH(h);
if(!it.atk)h.noAtk=0;if(it.atk&&!h.noAtk){const sc=h.sp[h.sel];if(h.sel>=0&&sc&&sc.cd<=0){cast(h,h.sel);h.sel=sc.tw>0?h.sel:-1;h.noAtk=1}else attack(h)}
h.pk=h.pk||[];it.sp.forEach((p,i)=>{if(p&&!h.pk[i]){const c=h.sp[i];if(c&&AIM.includes(c.def.k)&&h.side&&c.cd<=0)h.sel=h.sel==i?-1:i;else cast(h,i)}h.pk[i]=!!p})}
function humanIn(){if(MOB)return mobIn();return{mx:(keys[KB.right]?1:0)-(keys[KB.left]?1:0),my:(keys[KB.down]?1:0)-(keys[KB.up]?1:0),
aim:Math.atan2((mouse.y-CY)/YS-P.y,mouse.x-CX-P.x),ax:mouse.x-CX,ay:(mouse.y-CY)/YS,atk:mouse.l,blk:0,roll:keys[KB.roll],sp:P.ly&&P.ly.def.t=='s'?[0,0,0]:[keys[KB.sp0],keys[KB.sp1],keys[KB.sp2]]}}
function aiIn(h,dt){const o=tgt(h),hd=h.hd,dx=o.x-h.x,dy=o.y-h.y,d=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx);
let aa=a;if(DIFF>=2&&o.vx!=null){const tt=Math.min(.8,d/520)*(DIFF==3?1:.5);aa=Math.atan2(o.y+o.vy*tt-h.y,o.x+o.vx*tt-h.x)}
const RE=hd.pat=='root'?[150,80,45,20][DIFF]:0,it={mx:0,my:0,ax:o.x+(RE?(RND()-.5)*2*RE:0),ay:o.y+(RE?(RND()-.5)*2*RE:0),aim:aa+Math.sin(tm*2.1)*AE[DIFF],atk:0,blk:0,roll:0,sp:[0,0,0]};
h.strafe=Math.sin(tm*.7)>0?1:-1;
let z=null,zd=1e9;zones.forEach(q=>{if(q.ow&&q.ow!=h)return;const e=Math.hypot(q.x-h.x,q.y-h.y);if(e<zd){zd=e;z=q}});
const want=z&&h.hp>h.mhp*.35&&(zd<d+220||d>260);let tx,ty;
if(want){tx=z.x-h.x;ty=z.y-h.y}
else{const rg=hd.rng?hd.rng*.8:280;if(d>rg+20){tx=dx;ty=dy}else if(!hd.rng&&d<200){tx=-dx;ty=-dy}else{tx=-dy*h.strafe;ty=dx*h.strafe}}
const l=Math.hypot(tx,ty);if(l>(want?10:1)){it.mx=tx/l;it.my=ty/l}
if(solid(h.x+it.mx*45,h.y+it.my*45,18)){const q=it.mx;it.mx=-it.my*h.strafe;it.my=q*h.strafe}
if(d<(hd.rng?hd.rng+14:hd.pl?300:480)&&los(h.x,h.y,o.x,o.y))it.atk=1;
if(DIFF==0&&((tm*1.5)|0)%3)it.atk=0;

if(d<120&&h.hp<h.mhp*.5&&RND()<dt*2){it.roll=1;it.mx=-dx/d;it.my=-dy/d}
if(DIFF>=2&&h.rcd<=0&&!it.roll){for(const p of ps){if(p.s==h)continue;const rx=h.x-p.x,ry=h.y-p.y,dd=Math.hypot(rx,ry);if(dd<260){const sp=Math.hypot(p.vx,p.vy)||1,dot=(rx*p.vx+ry*p.vy)/sp;if(dot>0){const cr=Math.abs(rx*p.vy-ry*p.vx)/sp;if(cr<34&&RND()<dt*(DIFF==3?9:4)){it.roll=1;const nx=-p.vy/sp,ny=p.vx/sp,sg=(rx*nx+ry*ny)>=0?1:-1;it.mx=nx*sg;it.my=ny*sg;break}}}}}
h.sp.forEach((c,i)=>{if(!c||c.cd>0)return;const k=c.def.k;if(k=='fire'&&d<450||k=='heal'&&h.hp<h.mhp*.6||k=='shield'&&d<140&&h.hp<h.mhp*.7||k=='nova'&&d<160||k=='gust'&&d<260||k=='ring'&&d<140||k=='quake'&&d<170||k=='dart'&&d<480||k=='bliz'&&d<420||k=='cone'&&d<250||k=='wald'&&d<450||k=='shock'&&d<250||k=='wall'&&d<300&&h.hp<h.mhp*.6||k=='leech'&&d<200||k=='discharge'&&d<220||k=='axe'&&d<260||k=='decay'&&d<500||k=='sea'&&JF.some(j=>j.o==h)||k=='tornado'&&d<520||k=='wind'&&d<320||k=='ladder'&&d<380||k=='muddy'&&d<520||k=='allin'&&d<520||k=='keel'&&d<480||k=='whirl'&&d<400)it.sp[i]=1});
if(DIFF==0)for(let i=0;i<3;i++)if(it.sp[i]&&RND()>dt*1.2)it.sp[i]=0;
return it}
const reg=(h,t)=>!h.o.fld||(h.side?t.x>0:t.x<0);
function fields(dt){[P,E].forEach(h=>h.mud=0);JF.forEach(j=>j.mud=0);
[P,E].forEach(h=>{const f=h.fld;if(!f)return;const d=f.def,l=(f.lv>1?1.5:1)*hm(d.e,h.hd.el),o=h.o;
if(d.k=='regen'&&reg(h,h))h.hp=Math.min(h.mhp,h.hp+d.v*l*dt);
if(d.k=='mud'&&reg(h,o))o.mud=Math.max(o.mud,d.v*l);
if(d.k=='mud')JF.forEach(j=>{if(j.o==o&&reg(h,j))j.mud=Math.max(j.mud||0,d.v*l)});
if(d.k=='lava')JF.forEach(j=>{if(j.o==o&&reg(h,j))j.hp-=d.v*l*dt});
if(d.k=='lava'&&reg(h,o)&&!o.dead&&!win){o.hp-=d.v*l*dt;if(o.hp<=0){o.hp=0;o.dead=1;win=h}}})}
function zonesUpd(dt){zones.forEach(z=>{const ins=[P,E].filter(h=>!h.dead&&Math.hypot(h.x-z.x,h.y-z.y)<z.r+8);
if(z.ow&&!ins.includes(z.ow)){z.ow=null;z.t=0}
if(!z.ow&&ins.length)z.ow=ins[0];
if(z.ow){z.t+=dt*(z.ow.hd.n=='Dealer'?1/.6:1);if(z.t>=(z.gold?3.5:NEED)){z.done=1;drawCard(z.ow);if(z.gold)z.ow.dq=(z.ow.dq||0)+1}}});[P,E].forEach(q=>{if(q.dq>0&&!q.ly&&!q.dead&&!win){q.dq--;drawCard(q)}});GZ+=dt;if(GZ>=30&&!zones.some(q=>q.gold)){GZ=0;let gx=0,gy=0;if(solid(0,0,70)){for(let n=0;n<40;n++){const x=(RND()*2-1)*R,y=(RND()*2-1)*AP;if(inHex(x,y,80)&&!solid(x,y,70)){gx=x;gy=y;break}}}zones.push({x:gx,y:gy,r:52,ow:null,t:0,gold:1});pops.push({x:gx,y:gy-50,v:'Goldener Kreis!',c:'#ffd24a',t:1.8,k:0});sfx('card')}
zones=zones.filter(z=>!z.done);zt+=dt;
if(zt>=8){zt=0;if(zones.length<4){for(let n=0;n<30;n++){const x=(RND()*2-1)*R,y=(RND()*2-1)*AP;if(inHex(x,y,70)&&!solid(x,y,60)){zones.push({x,y,r:46,ow:null,t:0});break}}}}}
function step(dt){layout();upd(P,dt,humanIn());upd(E,dt,aiIn(E,dt));JF.forEach(j=>jUpd(j,dt));JF=JF.filter(j=>{if(j.hp<=0){spark(j.x,j.y,j.gl?'Erde':'Wasser',10);if(j.gl){j.card.cd=j.card.def.cd;QF.push({x:j.x,y:j.y,t:.5,tt:.5,k:'rd',s:160,col:'#e0c08a'})}return false}return true});[P,E].forEach(h=>{if(h.tb)h.tb=h.tb.filter(b=>(b.t-=dt)>0)});calc();TRN.forEach(t=>{t.age+=dt;t.life-=dt;t.x+=t.dx*150*dt;t.y+=t.dy*150*dt;const q=Math.min(1,t.age/5),r=26+64*q,o=t.h.o,dm=50+70*q,sn=1+2.2*q;
if(!t.hh&&!o.dead&&!win&&!(o.roll>0)&&Math.hypot(o.x-t.x,o.y-t.y)<r+14){t.hh=1;hit(o,t.h,dm,'Luft');o.stun=Math.max(o.stun,sn);o.air=o.airT=Math.min(sn,1.6);o.kx+=t.dx*200;o.ky+=t.dy*200}
JF.slice().forEach(j=>{if(j.o==o&&j.hp>0&&!t.hj.includes(j)&&Math.hypot(j.x-t.x,j.y-t.y)<r+6){t.hj.push(j);hit(j,t.h,dm,'Luft');j.stun=Math.max(j.stun,sn)}})});TRN=TRN.filter(t=>t.life>0&&inHex(t.x,t.y,-90));
fields(dt);trlUpd(dt);ldUpd(dt);zonesUpd(dt);whirlUpd(dt);
RT.forEach(r=>{r.d-=dt;if(r.d<=0){if(!r.done){r.done=1;const o=r.h.o;if(!o.dead&&Math.hypot(o.x-r.x,o.y-r.y)<55){r.h.mainA=1;hit(o,r.h,r.dm,'Erde');r.h.mainA=0}JF.slice().forEach(j=>{if(j.o==r.h.o&&j.hp>0&&Math.hypot(j.x-r.x,j.y-r.y)<55){r.h.mainA=1;hit(j,r.h,r.dm,'Erde');r.h.mainA=0}})}r.t-=dt}});RT=RT.filter(r=>r.t>0);
WV.forEach(w=>{w.r+=(w.sp||260)*dt;const o=w.h.o;if(!w.done&&!o.dead&&!(o.roll>0)){const d=Math.hypot(o.x-w.x,o.y-w.y);if(Math.abs(d-w.r)<40){w.done=1;LH=0;if(w.k=='wald'){hit(o,w.h,w.dm*(.6+d/250),'Erde');w.h.hp=Math.min(w.h.mhp,w.h.hp+LH*.5)}else if(w.k=='bliz'){o.stun=.8;o.bliz=w.dm}else hit(o,w.h,w.dm,w.k=='shock'?'Blitz':'Neutral')}}
if(w.k!='disc'){w.hj=w.hj||[];JF.slice().forEach(j=>{if(j.o==w.h.o&&j.hp>0&&!w.hj.includes(j)){const dj=Math.hypot(j.x-w.x,j.y-w.y);if(Math.abs(dj-w.r)<40){w.hj.push(j);LH=0;if(w.k=='wald'){hit(j,w.h,w.dm*(.6+dj/250),'Erde');w.h.hp=Math.min(w.h.mhp,w.h.hp+LH*.5)}else if(w.k=='bliz'){j.stun=.8;j.bliz=w.dm}else hit(j,w.h,w.dm,w.k=='shock'?'Blitz':'Neutral')}}})}});WV=WV.filter(w=>w.r<(w.mx||760));WL.forEach(w=>w.t-=dt);WL=WL.filter(w=>w.t>0);
if(tm>180&&!win)[P,E].forEach(h=>{if(!h.dead&&!win){h.hp-=(4+(tm-180)*.8)*dt;if(h.hp<=0){h.hp=0;h.dead=1;win=h.o}}});
ps=ps.filter(p=>{(p.tr=p.tr||[]).push([p.x,p.y]);if(p.tr.length>7)p.tr.shift();p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;const o=p.s.o;
if(p.anc){const ok=p.l>0&&inHex(p.x,p.y,-20)&&!solid(p.x,p.y,4);if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<30&&!(o.roll>0||o.stl>0)){keelHit(p.s,o,p.keel);return false}return ok}if(p.s.st.mag>0&&!o.dead){const a=Math.atan2(o.y-p.y,o.x-p.x),c=Math.atan2(p.vy,p.vx),df=angd(a,c),sp=Math.hypot(p.vx,p.vy),na=c+Math.sign(df)*Math.min(Math.abs(df),Math.min(p.s.st.mag,.4)*2.2*dt);p.vx=Math.cos(na)*sp;p.vy=Math.sin(na)*sp}
{const jh=JF.find(j=>j.o==o&&Math.hypot(j.x-p.x,j.y-p.y)<16+(p.big||0)*16);if(jh){p.s.mainA=p.main;hit(jh,p.s,p.dmg,p.el);p.s.mainA=0;if(p.st)jh.stun=p.st;return false}}
if(!o.dead&&Math.hypot(o.x-p.x,o.y-p.y)<22+(p.big||0)*16){if(o.roll>0||o.stl>0)return true;p.s.mainA=p.main;hit(o,p.s,p.dmg,p.el,p.vx*.15,p.vy*.15);p.s.mainA=0;if(p.st)o.stun=p.st;return false}
return p.l>0&&inHex(p.x,p.y,-20)&&!solid(p.x,p.y,4)});
const dx=P.x-E.x,dy=P.y-E.y,d=Math.hypot(dx,dy);if(d<32&&d>0){const k=(32-d)/2;P.x+=dx/d*k;P.y+=dy/d*k;E.x-=dx/d*k;E.y-=dy/d*k}
pops.forEach(p=>{p.t-=dt;p.y-=30*dt});FX.forEach(f=>{f.t-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92});FX=FX.filter(f=>f.t>0);shk=Math.max(0,shk-dt*30);pops=pops.filter(p=>p.t>0);bursts.forEach(b=>b.t-=dt);bursts=bursts.filter(b=>b.t>0);QF.forEach(q=>q.t-=dt);QF=QF.filter(q=>q.t>0)}
function hexPath(oy,s=1){X.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3,x=CX+R*s*Math.cos(a),y=CY+oy+R*s*Math.sin(a)*YS;k?X.lineTo(x,y):X.moveTo(x,y)}X.closePath()}
function arena(im){const M=ASSETS.meta,sx=2*R/(M.rimR-M.rimL),sy=2*AP*YS/(2*(M.rimMid-M.rimT)),x0=CX-R-M.rimL*sx,y0=CY-AP*YS-M.rimT*sy;X.drawImage(im,x0,y0,im.naturalWidth*sx,im.naturalHeight*sy)}
function obstS(o){if(o.k&&obstK(o))return 1;const pl=gi('m:pillarL'),ps=gi('m:pillarS'),wa=gi('m:wallA');if(!pl||!ps||!wa)return 0;const x=CX+o.x,y=CY+o.y*YS;
const pil=(px,py,r)=>{const im=r>=24?pl:ps,w=r*2.1,hh=w*im.naturalHeight/im.naturalWidth*.8;X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(px+3,py+3,r+2,(r+2)*YS,0,0,7);X.fill();X.drawImage(im,px-w/2,py+r*YS*.8-hh,w,hh)};
if(o.r)pil(x,y,o.r);
else if(o.w>=o.h){const w=o.w*1.15,hh=w*wa.naturalHeight/wa.naturalWidth*.8;X.fillStyle='rgba(0,0,0,.3)';X.fillRect(x-w/2+3,y-3,w,o.h*YS+6);X.drawImage(wa,x-w/2,y+o.h*YS/2+4-hh,w,hh)}
else{const n=Math.max(2,Math.round(o.h/38));for(let k=0;k<n;k++)pil(x,CY+(o.y-o.h/2+o.h*(k+.5)/n)*YS,13)}
return 1}
function mapBase(){hexPath(26);X.fillStyle='#1a1d27';X.fill();hexPath(14);X.fillStyle='#2a2f3e';X.fill();hexPath(0);X.fillStyle='#4b536b';X.fill();hexPath(3,.935);X.fillStyle='#202a3b';X.fill();
X.save();hexPath(3,.935);X.clip();
X.strokeStyle='rgba(255,255,255,.05)';X.lineWidth=1;X.beginPath();
for(let x=-R;x<=R;x+=56){X.moveTo(CX+x,CY-VY);X.lineTo(CX+x,CY+VY)}
for(let y=-AP;y<=AP;y+=56){X.moveTo(CX-R,CY+y*YS+3);X.lineTo(CX+R,CY+y*YS+3)}X.stroke();
X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=1.5;
[[-210,-90,-180,-60,-190,-20],[170,110,205,90,190,60,220,40],[-130,140,-105,170,-120,195],[100,-150,120,-120,105,-95]].forEach(a=>{X.beginPath();for(let i=0;i<a.length;i+=2)X.lineTo(CX+a[i],CY+a[i+1]*YS);X.stroke()});
const e=(r,o,c)=>{X.fillStyle=c;X.beginPath();X.ellipse(CX,CY+o,r,r*YS,0,0,7);X.fill()};
e(110,12,'#141a27');e(110,5,'#2c374d');e(110,0,'#334058');
X.strokeStyle='rgba(255,210,74,.35)';X.lineWidth=2;[90,62].forEach(r=>{X.beginPath();X.ellipse(CX,CY,r,r*YS,0,0,7);X.stroke()});
for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;X.beginPath();X.moveTo(CX+Math.cos(a)*62,CY+Math.sin(a)*62*YS);X.lineTo(CX+Math.cos(a)*90,CY+Math.sin(a)*90*YS);X.stroke()}
hexPath(3,.935);X.strokeStyle='rgba(0,0,0,.35)';X.lineWidth=14;X.stroke();X.restore()}
function mapTop(){X.strokeStyle='rgba(0,0,0,.4)';X.lineWidth=2;X.beginPath();
for(let k=0;k<6;k++){const a=k*Math.PI/3,b=a+Math.PI/3;for(let i=1;i<9;i++){const t=i/9,x=lerp(Math.cos(a),Math.cos(b),t),y=lerp(Math.sin(a),Math.sin(b),t);X.moveTo(CX+x*R,CY+y*R*YS);X.lineTo(CX+x*R*.935,CY+3+y*R*YS*.935)}}X.stroke();
hexPath(0);X.strokeStyle='#8a94b0';X.lineWidth=2;X.stroke()}
function pillarsS(front){const tl=gi('m:torchL'),tsm=gi('m:torchS');for(let k=0;k<6;k++){const a=k*Math.PI/3,y0=Math.sin(a);if((y0>.1)!=front)continue;const x=CX+R*Math.cos(a),y=CY+R*y0*YS,bk=y0<-.1,ts=bk?tsm:tl,w=bk?34:44,hh=w*ts.naturalHeight/ts.naturalWidth,fy=y+6-hh*.8,f=.75+.25*Math.sin(tm*9+k*2);
X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(x,y+4,w*.45,6,0,0,7);X.fill();X.drawImage(ts,x-w/2,y+6-hh,w,hh);
const g=X.createRadialGradient(x,fy,2,x,fy,34*f);g.addColorStop(0,'rgba(255,190,90,.55)');g.addColorStop(1,'rgba(255,120,40,0)');X.save();if(MOB&&Math.abs(Math.cos(a))>.9){X.beginPath();if(Math.cos(a)>0)X.rect(-1e4,-1e4,CX+R+14+1e4,2e4);else X.rect(CX-R-14,-1e4,2e4,2e4);X.clip()}X.fillStyle=g;X.beginPath();X.arc(x,fy,34*f,0,7);X.fill();X.restore()}}
function pillars(front){if(gi('m:torchL')&&gi('m:torchS'))pillarsS(front);else pillars0(front)}
function pillars0(front){for(let k=0;k<6;k++){const a=k*Math.PI/3,y0=Math.sin(a);if((y0>.1)!=front)continue;const x=CX+R*Math.cos(a),y=CY+R*y0*YS;
X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(x,y+4,17,7,0,0,7);X.fill();
X.fillStyle='#5a627c';X.fillRect(x-11,y-40,22,44);X.fillStyle='#6c7592';X.beginPath();X.ellipse(x,y-40,13,5,0,0,7);X.fill();
const f=.75+.25*Math.sin(tm*9+k*2),g=X.createRadialGradient(x,y-52,2,x,y-52,38*f);g.addColorStop(0,'rgba(255,190,90,.9)');g.addColorStop(1,'rgba(255,120,40,0)');
X.save();if(MOB&&Math.abs(Math.cos(a))>.9){X.beginPath();if(Math.cos(a)>0)X.rect(-1e4,-1e4,CX+R+14+1e4,2e4);else X.rect(CX-R-14,-1e4,2e4,2e4);X.clip()}
X.fillStyle=g;X.beginPath();X.arc(x,y-52,38*f,0,7);X.fill();X.restore();
const fl=(c,w,h,o)=>{X.fillStyle=c;X.beginPath();X.moveTo(x-w,y-42);X.quadraticCurveTo(x-w*.7,y-42-h*.55,x+Math.sin(tm*11+k+o)*w*.6,y-42-h);X.quadraticCurveTo(x+w*.7,y-42-h*.55,x+w,y-42);X.closePath();X.fill()};
fl('#ff7a1f',8,18*f,0);fl('#ffd24a',4.5,11*f,1.7)}}
function slot(side,kind,i){if(MOB)return mslot(side,kind,i);const s=side?-1:1;let x,y,w=58,h=76,r=0;
if(kind=='b'){x=-120+i*60;y=-VY-58}
else if(kind=='s'){const t=.25+i*.25;x=lerp(-R,-VX,t)-.83*62;y=lerp(0,-VY,t)-.56*62;r=Math.atan2(-VY,VX)}
else if(kind=='f'){x=-R-75;y=0;w=76;h=62}
else{const t=kind=='k'?.65:.18;x=lerp(VX,R,t)+.83*62;y=lerp(-VY,0,t)-.56*62;r=Math.atan2(VY,VX)}
return{x:CX+s*x,y:CY+s*y,w,h,r:r+(side?Math.PI:0)}}
function box(p,c,lb,n,hl,key){if(c){HV.push({p,c});c.nj=c.def.k=='discharge'&&c.ow&&!c.ow.jel||c.def.k=='sea'&&c.ow&&!JF.some(j=>j.o==c.ow)||c.def.k=='muddy'&&c.ow&&JF.some(j=>j.gl&&j.o==c.ow);c.sl=!!(c.ow&&c.ow.sp[c.ow.sel]==c)}X.save();X.translate(p.x,p.y);X.rotate(p.r);
const g=c&&c.lv>1;X.fillStyle=c?'#2a3550':'#161b27';X.strokeStyle=c&&c.sl?'#4dff7a':g?'#ffd24a':c?(c.def.h?'#2a5db8':TCOL[c.def.t]):hl?'#fff':'#4a5570';X.lineWidth=g?4:2;
const pl=c&&c.pl>0;if(g||hl||pl||(c&&c.sl)){X.shadowColor=c&&c.sl?'#4dff7a':g?'#ffd24a':'#fff';X.shadowBlur=14+(pl?30*c.pl:0)+(c&&c.sl?10+8*Math.sin(tm*8):0)}
X.beginPath();X.roundRect(-p.w/2,-p.h/2,p.w,p.h,6);X.fill();X.stroke();const mini=c&&!p.r?miniDraw(c,p):0;
if(c){const ac=actv(c);if(ac>0){X.shadowBlur=0;X.fillStyle='rgba(60,220,110,.4)';X.fillRect(-p.w/2,p.h/2-p.h*ac,p.w,p.h*ac)}}
if(c&&(c.cd>((c.def.k=='ladder'&&ldBuild(c)||c.tw>0)?.5:0)||c.off||c.nj)){X.shadowBlur=0;X.fillStyle='rgba(0,0,0,.55)';X.fill()}
X.restore();X.textAlign='center';
if(c){const sm=p.w<50,bg=p.h>=110;if(mini){if(key){X.fillStyle='#ffd24a';X.strokeStyle='#10141c';X.lineWidth=3;X.font='bold 12px system-ui';X.strokeText('['+key+']',p.x,p.y-p.h/2+13);X.fillText('['+key+']',p.x,p.y-p.h/2+13)}}else{art(X,c,p.x,p.y-(bg?40:sm?12:27),bg?34:sm?24:18);if(!p.r){const o=sm?7:10,z=sm?10:14;dIco(X,c.def.h?'h':c.def.t,'t',p.x-p.w/2+o,p.y-p.h/2+o,z);dIco(X,c.def.e||'Neutral','e',p.x+p.w/2-o,p.y-p.h/2+o,z)}X.fillStyle=ELC[c.def.e]||'#fff';X.font=sm?'bold 8px system-ui':bg?'bold 11px system-ui':'bold 10px system-ui';{let fz=sm?8:bg?11:10;while(fz>6&&X.measureText(c.def.n).width>p.w-6){fz--;X.font='bold '+fz+'px system-ui'}}X.fillText(c.def.n,p.x,p.y+(sm?14:-10));X.fillStyle='#b9c4d8';X.font=bg?'10px system-ui':'9px system-ui';
const ls=sm?[]:c.def.d.split('|'),ly=bg?8:3,lh=bg?13:11;ls.forEach((l,i)=>X.fillText(l,p.x,p.y+ly+i*lh));
if(key){X.fillStyle='#ffd24a';if(bg)X.font='bold 12px system-ui';X.fillText('['+key+']',p.x,p.y+ly+ls.length*lh)}}
if(c.def.k=='ladder'&&c.cd<=.5){X.fillStyle='#ffd24a';X.font='bold 13px system-ui';X.fillText('⚡×'+ldRem(c),p.x,p.y+p.h/2-8)}else if(c.tw>0&&c.cd<=.5){X.fillStyle='#ffd24a';X.font='bold 12px system-ui';X.fillText('2. Ladung',p.x,p.y+p.h/2-8)}else if(c.cd>0){X.fillStyle='#fff';X.font='bold 14px system-ui';X.fillText(Math.ceil(c.cd),p.x,p.y+p.h/2-8)}
if(c.off){X.fillStyle='#fff';X.font='16px system-ui';X.fillText('⛓',p.x,p.y+p.h/2-8)}}
else{X.fillStyle='#5d6985';X.font='11px system-ui';X.fillText(lb,p.x,p.y-2)}
if(n!==undefined){X.fillStyle='#e6ecf5';X.font='bold 12px system-ui';X.fillText(n,p.x,p.y+(c?p.h/2-5:14))}}
function ui(h){const sd=h.side,k=sd?['Q','E','F']:[];
h.bs.forEach((c,i)=>box(slot(sd,'b',i),c,'Basis'));
h.sp.forEach((c,i)=>box(slot(sd,'s',i),c,sd?'QEF'[i]:'Sonder',undefined,0,k[i]));
box(slot(sd,'f',0),h.fld,'Spielfeld');
box(slot(sd,'a',0),h.disc[h.disc.length-1]||null,'Ablage',h.disc.length);
box(slot(sd,'k',0),h.side?null:h.ly,'Deck',h.deck.length,!!h.ly)}
function hero(h){const sx=CX+h.x,sy=CY+h.y*YS,by=sy-14,ay=h.air>0?-Math.sin(Math.PI*Math.max(0,1-h.air/h.airT))*50:0;X.save();X.globalAlpha=h.dead?.3:h.roll>0?.45:h.stl>0?(h.side?.4:.22):1;
X.fillStyle='rgba(0,0,0,.35)';X.beginPath();X.ellipse(sx,sy+4,17,7,0,0,7);X.fill();
h.hits.forEach(k=>{X.save();X.translate(sx,by);X.scale(1,YS);X.rotate(h.face);X.globalAlpha=k.d>0?.2:.6*k.t/k.tt;X.fillStyle=(k.pat=='hammer'||k.pat=='slam')?'#ffb35c':'#fff';X.strokeStyle='#fff';
if(k.pat=='hammer'||k.pat=='slam'){X.fillRect(0,-50,105,100);if(k.d<=0){X.lineWidth=4;X.strokeRect(0,-50,105,100)}}
else if(k.pat=='ice'){X.globalAlpha=1-(1-k.t/k.tt)*.7;X.shadowColor='#9fe0ff';X.shadowBlur=16;[-.6,-.3,0,.3,.6].forEach((a,i)=>{const L=h.hd.rng*(i==2?1:.82);X.fillStyle=i==2?'#fff':'#bfeaff';X.beginPath();X.moveTo(18,0);X.lineTo(Math.cos(a-.09)*L,Math.sin(a-.09)*L);X.lineTo(Math.cos(a)*(L+14),Math.sin(a)*(L+14));X.lineTo(Math.cos(a+.09)*L,Math.sin(a+.09)*L);X.fill()})}
else if(k.pat=='axl'||k.pat=='axr'){const u=1-k.t/k.tt,r=k.pat=='axl'?1:-1,a=r*(-.7+1.4*u);X.globalAlpha=1-u*.5;X.shadowColor='#ff8a3d';X.shadowBlur=16;X.strokeStyle='#ffd9a0';X.lineWidth=10;X.beginPath();X.arc(0,0,h.hd.rng-6,r>0?-.7:.7,a,r<0);X.stroke();X.strokeStyle='#fff';X.lineWidth=5;X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a)*(h.hd.rng+10),Math.sin(a)*(h.hd.rng+10));X.stroke()}
else if(k.pat=='spin'){X.globalAlpha=1-(1-k.t/k.tt)*.6;X.rotate(-h.face+(1-k.t/k.tt)*12);X.strokeStyle='#ffb35c';X.lineWidth=8;X.shadowColor='#ff8a3d';X.shadowBlur=16;for(let i=0;i<3;i++){X.rotate(2.094);X.beginPath();X.arc(0,0,h.hd.rng+14,-.5,.5);X.stroke()}}
else if((k.pat=='spear'||k.pat=='stab')&&thrustFX(h,k)){}else if(k.pat=='spear'||k.pat=='stab'){const u=1-k.t/k.tt,L=18+(h.hd.rng+6)*Math.min(1,u*2.2);X.globalAlpha=1-u*.5;X.shadowColor='#9be8d0';X.shadowBlur=14;X.strokeStyle='#e6ffff';X.lineWidth=7;X.beginPath();X.moveTo(10,0);X.lineTo(L,0);X.stroke();X.fillStyle='#fff';X.beginPath();X.moveTo(L,-8);X.lineTo(L+16,0);X.lineTo(L,8);X.fill()}
else if(k.pat=='dagger'){X.lineWidth=6;X.beginPath();X.arc(0,0,h.hd.rng,-.7,.7);X.stroke()}
else if(slashFX(h,k)){}else{const u=1-k.t/k.tt,a=-1.1+2.2*u,c=ELC[h.hd.el];X.globalAlpha=1-u*.6;X.shadowColor=c;X.shadowBlur=18;X.fillStyle=c+'aa';X.beginPath();X.moveTo(0,0);X.arc(0,0,h.hd.rng,-1.1,a);X.fill();X.strokeStyle='#fff';X.lineWidth=6;X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a)*(h.hd.rng+12),Math.sin(a)*(h.hd.rng+12));X.stroke();X.lineWidth=4;X.strokeStyle=c;X.beginPath();X.arc(0,0,h.hd.rng,-1.1,a);X.stroke()}X.restore()});
const spr=(h.kb&&gi('h:'+h.hd.n+'B'))||gi('h:'+h.hd.n);let ty=by-24;
if(spr){const K=.25,w=spr.naturalWidth*K,hh=spr.naturalHeight*K,cf=Math.cos(h.face);ty=sy+6-hh+ay;if(cf<-.25)h.fx=-1;else if(cf>.25)h.fx=1;
const bob=h.mv&&h.roll<=0?-Math.abs(Math.sin(tm*11))*3:0,lunge=h.sw>0?h.sw/.18*5*cf:0,rl=h.roll>0?(1-h.roll/.22)*6.283*(h.rdx>=0?1:-1):0;
X.strokeStyle=ELC[h.hd.el];X.lineWidth=3;X.beginPath();X.ellipse(sx,sy+4,21,8.5,0,0,7);X.stroke();
X.save();X.translate(sx+lunge,sy+6+bob+ay-hh/2);if(rl)X.rotate(rl);X.scale((h.fx||1)*(h.hd.flip?-1:1)*(1+Math.sin(tm*3)*.01),1-Math.sin(tm*3)*.015);X.drawImage(spr,-w/2,-hh/2,w,hh);X.restore();
X.strokeStyle='rgba(255,255,255,.8)';X.lineWidth=3;X.beginPath();X.moveTo(sx,sy+3);X.lineTo(sx+cf*30,sy+3+Math.sin(h.face)*YS*30);X.stroke()}
else{const pc=port(h.hd);X.save();X.beginPath();X.arc(sx,by,20,0,7);X.clip();X.drawImage(pc,sx-26,by-27,52,52);X.restore();X.strokeStyle=ELC[h.hd.el];X.lineWidth=4;X.beginPath();X.arc(sx,by,20,0,7);X.stroke();
X.strokeStyle='#fff';X.lineWidth=3;X.beginPath();X.moveTo(sx,by);X.lineTo(sx+Math.cos(h.face)*26,by+Math.sin(h.face)*YS*26);X.stroke()}
if(h.bl){X.strokeStyle='#9cd0ff';X.lineWidth=6;X.beginPath();X.arc(sx,by,30,h.face-1,h.face+1);X.stroke()}
if(h.shield>0){const sb=tc('o:water','#ffd24a');if(sb){X.save();X.globalAlpha=.4+.1*Math.sin(tm*6);X.drawImage(sb,sx-34,by-36,68,68);X.restore()}X.strokeStyle='#ffd24a';X.lineWidth=3;X.beginPath();X.arc(sx,by,24,0,7);X.stroke()}
if(h.slow>0){X.strokeStyle='#7fd0ff';X.lineWidth=2;X.beginPath();X.arc(sx,by,21,0,7);X.stroke()}if(h.hold>0){X.strokeStyle='#c49a55';X.lineWidth=3;X.beginPath();X.arc(sx,by,25,0,7);X.stroke()}
if(h.stun>0){X.font='20px system-ui';X.textAlign='center';X.fillText('💫',sx,ty-24)}
if(h.ring>0&&!ringSpr(h,sx,sy)){X.strokeStyle='rgba(255,120,40,'+(.55+.3*Math.sin(tm*12))+')';X.lineWidth=8;X.beginPath();X.ellipse(sx,sy,(h.rr||125)*.92,(h.rr||125)*.92*YS,0,0,7);X.stroke()}
if(h.bliz>0){X.font='16px system-ui';X.textAlign='center';X.fillText('❄',sx+24,ty-6)}
X.fillStyle='#2a3144';X.fillRect(sx-24,ty-14,48,6);X.fillStyle='#4be07a';X.fillRect(sx-24,ty-14,48*h.hp/h.mhp,6);
if(h==P){X.fillStyle='#fff';X.font='11px system-ui';X.textAlign='center';X.fillText('▼',sx,ty-20)}if(h.cc>0){X.fillStyle='#ffe45c';for(let q=0;q<h.cc;q++){X.beginPath();X.arc(sx+30+q*9,ty-11,3.5,0,7);X.fill()}}X.restore()}
function hud(h,x,y){X.textAlign='left';X.fillStyle='#e6ecf5';X.font='bold 14px system-ui';X.fillText(`${h.hd.n} · ${CLS[h.hd.c]} · ${h.hd.el}`,x,y);
X.fillStyle='#2a3144';X.fillRect(x,y+6,260,12);X.fillStyle='#4be07a';X.fillRect(x,y+6,260*h.hp/h.mhp,12);
X.fillStyle='#9aa6ba';X.font='11px system-ui';X.fillText(`${Math.ceil(h.hp)}/${h.mhp}`+(h==P?`   Rolle: ${h.rcd>0?h.rcd.toFixed(1)+'s':'bereit'}`:''),x+270,y+16)}
function render(){HV=[];X.clearRect(0,0,W,H);X.fillStyle='#10141c';X.fillRect(0,0,W,H);
if(!P)return;X.save();if(shk>0)X.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);
if(MOB){X.save();X.translate(CX,WY);X.scale(MS,MS);X.translate(-CX,-CY)}
{const ar=gi('m:arena');if(ar)arena(ar);else mapBase()}
X.save();hexPath(gi('m:arena')?0:3,gi('m:arena')?.9:.935);X.clip();
if(!floors())[P,E].forEach(h=>{if(!h.fld)return;X.fillStyle=TH[h.fld.def.k].fl+'88';const full=!h.o.fld;X.fillRect(full?CX-R:h.side?CX:CX-R,CY-AP,full?2*R:R,2*AP)});
X.restore();
if(!gi('m:arena'))mapTop();
X.strokeStyle='rgba(120,255,160,.25)';X.setLineDash([8,8]);X.beginPath();X.moveTo(CX-R,CY);X.lineTo(CX+R,CY);X.stroke();X.setLineDash([]);
zones.forEach(z=>{if(zoneFX(z))return;X.save();X.translate(CX+z.x,CY+z.y*YS);X.scale(1,YS);
X.fillStyle='rgba(255,255,255,.1)';X.strokeStyle=z.ow?z.ow.hd.col:'#e6ecf5';X.lineWidth=3;X.setLineDash(z.ow?[]:[6,6]);
X.beginPath();X.arc(0,0,z.r,0,7);X.fill();X.stroke();
if(z.ow){X.lineWidth=8;X.setLineDash([]);X.beginPath();X.arc(0,0,z.r-8,-Math.PI/2,-Math.PI/2+z.t/NEED*Math.PI*2);X.stroke()}
X.restore();X.fillStyle='#e6ecf5';X.font='bold 16px system-ui';X.textAlign='center';X.fillText('🃏',CX+z.x,CY+z.y*YS+6)});
bursts.forEach(b=>{if(burstSpr(b))return;X.strokeStyle='#7fd0ff';X.lineWidth=4;X.beginPath();X.ellipse(CX+b.x,CY+b.y*YS,180*(1-b.t/.4),180*(1-b.t/.4)*YS,0,0,7);X.stroke()});
ldFloor();trlDraw();aimPrev();lasers();keelDraw();whirlDraw();pillars(0);[P,E].map(h=>({y:h.y,f:()=>hero(h)})).concat(JF.map(j=>({y:j.y,f:()=>jfDraw(j)}))).concat(OB.map(o=>({y:o.r?o.y:o.y+o.h/2,f:()=>obst(o)}))).concat(LDR.flatMap(e=>e.rods.map(r=>({y:r.y,f:()=>rodDraw(r,e)})))).sort((a,b)=>a.y-b.y).forEach(d=>d.f());keelTop();pillars(1);
ps.forEach(p=>{const c=ELC[p.el]||'#fff';if(pSpr(p,c))return;(p.tr||[]).forEach((q,i,a)=>{X.globalAlpha=.5*i/a.length;X.fillStyle=c;X.beginPath();X.arc(CX+q[0],CY+q[1]*YS-14,2+4*i/a.length,0,7);X.fill()});X.globalAlpha=1;X.shadowColor=c;X.shadowBlur=14;if(p.cr){X.save();X.translate(CX+p.x,CY+p.y*YS-14);X.rotate(p.a);X.scale(1,YS);X.fillStyle='#e8fbff';X.beginPath();X.arc(0,0,28,-1.1,1.1);X.arc(-11,0,32,1.1,-1.1,true);X.fill();X.restore();X.shadowBlur=0;return}X.fillStyle='#fff';X.beginPath();X.arc(CX+p.x,CY+p.y*YS-14,5+(p.big||0)*9,0,7);X.fill();X.fillStyle=c;X.beginPath();X.arc(CX+p.x,CY+p.y*YS-14,3.5+(p.big||0)*6,0,7);X.fill();X.shadowBlur=0});
TRN.forEach(tnDraw);
RT.forEach(r=>{const sx=CX+r.x,sy=CY+r.y*YS;X.save();if(r.d>0){X.strokeStyle='rgba(120,200,90,.7)';X.lineWidth=2;X.beginPath();X.ellipse(sx,sy,50,50*YS,0,0,7);X.stroke()}else if(rootSpr(r,sx,sy)){}else{const u=r.t/r.tt;X.fillStyle='#5aa83c';X.globalAlpha=u;for(let i=0;i<7;i++){const a=i*.9,ox=Math.cos(a)*30*(i%2?.5:1),oy=Math.sin(a)*30*(i%2?.5:1)*YS,hg=28+((i*7)%5)*6;X.beginPath();X.moveTo(sx+ox-7,sy+oy);X.lineTo(sx+ox,sy+oy-hg*(1-(1-u)*.6));X.lineTo(sx+ox+7,sy+oy);X.fill()}}X.restore()});
QF.forEach(qDraw);WV.forEach(w=>{if(waveSpr(w))return;X.save();X.translate(CX+w.x,CY+w.y*YS);X.scale(1,YS);const wd=w.k=='wald';X.strokeStyle=w.col||(wd?'rgba(90,200,90,.85)':w.k=='shock'?'rgba(255,230,80,.9)':w.k=='bliz'?'rgba(150,220,255,.9)':'rgba(170,120,255,.85)');X.shadowColor=X.strokeStyle;X.shadowBlur=14;X.lineWidth=wd?18:26;X.globalAlpha=Math.max(0,1-w.r/(w.mx||760));if(wd)X.setLineDash([10,8]);X.beginPath();X.arc(0,0,w.r,0,7);X.stroke();X.restore()});
function exh(){if(run!=1)return;X.textAlign='center';X.font='bold 14px system-ui';const t=Math.floor(tm),s=t>=180;X.fillStyle=s?'#ff5a5a':'#9aa6ba';X.fillText((SER.bo3?'Runde '+SER.rd+' · '+SER.pw+':'+SER.ew+'   ':'')+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+(s?'  ·  ERSCHÖPFUNG '+(4+(tm-180)*.8).toFixed(0)+' Schaden/s':''),CX,24);if(s){const g=X.createRadialGradient(CX,CY,300,CX,CY,700);g.addColorStop(0,'rgba(255,0,0,0)');g.addColorStop(1,'rgba(255,0,0,'+Math.min(.35,(tm-180)/120)+')');X.fillStyle=g;X.fillRect(0,0,W,H)}}
FX.forEach(f=>{X.globalAlpha=Math.min(1,f.t*2.5);X.fillStyle=f.c;X.fillRect(CX+f.x-2,CY+f.y*YS-14,4,4)});X.globalAlpha=1;
pops.forEach(p=>{if(p.k){const j=(Math.random()-.5)*4,j2=(Math.random()-.5)*4;X.save();X.font='bold 26px system-ui';X.textAlign='center';X.lineWidth=4;X.strokeStyle='#300';X.strokeText(p.v+'!',CX+p.x+j,CY+p.y*YS+j2);X.fillStyle='#ff3b3b';X.fillText(p.v+'!',CX+p.x+j,CY+p.y*YS+j2);X.restore();return}X.fillStyle=p.c;X.font='bold 16px system-ui';X.textAlign='center';X.fillText(p.v,CX+p.x,CY+p.y*YS)});
if(MOB)X.restore();
ui(E);ui(P);if(MOB)mstats();else{hud(E,20,28);hud(P,20,838)}pend();exh();if(MOB)tbu();X.restore();hover();
if(cdT>0||goT>0){X.save();X.textAlign='center';X.font='bold 130px system-ui';X.shadowColor='#000';X.shadowBlur=20;X.fillStyle='#ffd24a';X.globalAlpha=cdT>0?1:Math.max(0,goT/.9);X.fillText(cdT>0?Math.ceil(cdT):'LOS!',CX,CY+45);X.restore()}}
const TC={},PS={arrow:['o:arrow',48],fire:['o:fire',46],water:['o:water',34],shadow:['o:shadow',40],ice:['o:ice',54],rock:['o:rock',30],dart:['o:arrow',44],card:['f:cardS',17],anchor:['o:anchor',130]};
function tc(key,col){const k=key+col;if(TC[k])return TC[k];const im=gi(key);if(!im)return null;const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);g.globalCompositeOperation='multiply';g.drawImage(im,0,0);return TC[k]=c}
const iw=i=>i.naturalWidth||i.width,ih=i=>i.naturalHeight||i.height;
function heroCard(h){const c=CARDS.find(x=>x.h==h.hd.n);if(c)h.sp[1]={def:c,lv:1,cd:c.cd,ow:h}}
function koroBreak(h){h.kb=1;const d=h.hd;d.sp=177;d.dmg=15;d.cd=1/1.2;d.rng=0;d.pat='kororng';d.ps=500;d.dm='15';d.as='1,2';h.hits=[];h.cmb=0;spark(h.x,h.y,'Erde',24);shk=Math.max(shk,12);pops.push({x:h.x,y:h.y-60,v:'Rüstung zerbricht!',c:'#ffd24a',t:1.4,k:0});QF.push({x:h.x,y:h.y,t:.6,tt:.6,k:'rd',s:300,col:'#e0c08a'});JF.forEach(j=>{if(j.gl&&j.o==h){const q=j.q||1;j.hp+=(550-400)*q;j.mhp=550*q;j.gsp=90*q;j.gdm=20*q;j.gas=.69*q;j.kb=1}})}
function golemDraw(j){try{const sx=CX+j.x,sy=CY+j.y*YS,im=gi(j.kb?'o:muddyB':'o:muddy'),hh=im?ih(im)*.235:60,bob=Math.sin(tm*5+j.id)*1.5;X.save();X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(sx,sy+4,22,8,0,0,7);X.fill();
if(j.thr>0){X.strokeStyle='rgba(255,235,190,'+Math.min(1,j.thr*4)+')';X.lineWidth=6;X.beginPath();X.moveTo(sx,sy-24);X.lineTo(sx+Math.cos(j.f)*60,sy-24+Math.sin(j.f)*60*YS);X.stroke()}
if(im){const w=hh*iw(im)/ih(im),fl=Math.cos(j.f)<0?-1:1;X.save();X.translate(sx,sy+6+bob-hh/2);X.scale(fl,1);X.drawImage(im,-w/2,-hh/2,w,hh);X.restore()}else{X.fillStyle='#8a6a45';X.beginPath();X.arc(sx,sy-20,18,0,7);X.fill()}
X.fillStyle='#2a3144';X.fillRect(sx-20,sy-hh-10,40,5);X.fillStyle='#4be07a';X.fillRect(sx-20,sy-hh-10,40*Math.max(0,j.hp)/j.mhp,5);X.restore()}catch(e){}}
function pSpr(p,c){try{const d=PS[p.k];if(!d)return 0;let im=gi(p.k=='card'&&p.gold?'f:cardG':d[0]);if(!im){if(p.k=='card'){X.save();X.translate(CX+p.x,CY+p.y*YS-14);X.rotate(tm*10);X.fillStyle=p.gold?'#ffd24a':'#dfe8f5';X.strokeStyle='#222';X.lineWidth=2;X.fillRect(-5,-7,10,14);X.strokeRect(-5,-7,10,14);X.restore();return 1}return 0}if(p.k=='dart')im=tc(d[0],'#ffd83d')||im;const w=d[1]*(1+(p.big||0)*.5),h2=w*ih(im)/iw(im),ang=p.k=='rock'?tm*9:p.k=='card'?tm*14+p.vx*.01:p.cr?Math.atan2(Math.sin(p.a)*YS,Math.cos(p.a)):Math.atan2(p.vy*YS,p.vx);if(p.k=='anchor')ropeFx(p);X.save();X.translate(CX+p.x,CY+p.y*YS-14);X.rotate(ang);X.shadowColor=c;X.shadowBlur=12;X.drawImage(im,-w/2,-h2/2,w,h2);X.shadowBlur=0;
if(p.k=='dart'){X.strokeStyle='#fff7a0';X.lineWidth=2;for(let i=0;i<3;i++){const s=i%2?-1:1;zig(-w*.4+i*w*.3,s*5,-w*.4+i*w*.3+6,s*(14+i*2),Math.floor(tm*18)+i)}}X.restore();return 1}catch(e){return 0}}
function rootSpr(r,sx,sy){try{const im=gi('o:roots');if(!im)return 0;const u=r.t/r.tt,rise=Math.min(1,(1-u)*6+.15),w=120,h2=w*ih(im)/iw(im);X.save();X.globalAlpha=Math.min(1,u*2.5+.2);X.drawImage(im,sx-w/2,sy+h2*.12-h2*rise,w,h2*rise);X.restore();return 1}catch(e){return 0}}
function waveSpr(w){try{const col=w.k=='shock'?'#ffe45c':w.k=='bliz'?'#9fe0ff':w.k=='wald'?'#7bd45a':w.col?w.col.slice(0,7):'#b07cff',im=tc('f:shockw',col);if(!im)return 0;const D=w.r*2.25,a=Math.max(0,1-w.r/(w.mx||760)),hh=D*ih(im)/iw(im);X.save();X.translate(CX+w.x,CY+w.y*YS);X.scale(1,YS);X.globalAlpha=a;X.drawImage(im,-D/2,-hh/2,D,hh);X.globalCompositeOperation='lighter';X.globalAlpha=a*.35;X.drawImage(im,-D/2,-hh/2,D,hh);X.restore();return 1}catch(e){return 0}}
function burstSpr(b){try{const im=tc('f:shockw','#7fd0ff');if(!im)return 0;const u=1-b.t/.4,D=(40+140*u)*2.25,hh=D*ih(im)/iw(im);X.save();X.translate(CX+b.x,CY+b.y*YS);X.scale(1,YS);X.globalAlpha=Math.max(0,1-u);X.drawImage(im,-D/2,-hh/2,D,hh);X.restore();return 1}catch(e){return 0}}
function ringSpr(h,sx,sy){try{const im=tc('f:shockw','#ff7a2a');if(!im)return 0;const D=(h.rr||125)*2.3,hh=D*ih(im)/iw(im),f=.85+.15*Math.sin(tm*12);X.save();X.translate(sx,sy);X.scale(1,YS);X.globalAlpha=Math.min(1,h.ring)*f;X.drawImage(im,-D/2,-hh/2,D,hh);X.globalCompositeOperation='lighter';X.globalAlpha*=.5;X.rotate(tm*1.5);X.drawImage(im,-D/2,-hh/2,D,hh);X.restore();return 1}catch(e){return 0}}
function qDraw(q){try{const u=1-q.t/q.tt,x=CX+q.x,y=CY+q.y*YS;X.save();
if(q.k=='sq'||q.k=='rd'){const im=tc('f:'+(q.k=='sq'?'quakeS':'quakeR'),q.col||'#fff');if(im){const s=q.k=='sq'?q.s*(.85+.25*u):q.s*(.3+.8*u),hh=s*ih(im)/iw(im);X.translate(x+(q.k=='sq'?(Math.random()-.5)*4:0),y);X.scale(1,YS);X.globalAlpha=Math.max(0,1-u*u);X.drawImage(im,-s/2,-hh/2,s,hh);X.globalCompositeOperation='lighter';X.globalAlpha*=.4;X.drawImage(im,-s/2,-hh/2,s,hh)}}
else if(q.k=='bolt'){const im=gi('f:bolt');if(im){const w=q.s*.8,hh=w*ih(im)/iw(im);X.globalAlpha=Math.max(0,1-u*u);X.drawImage(im,x-w/2,y-hh+hh*.1,w,hh)}}
else if(q.k=='zap'){X.strokeStyle='#ffe45c';X.shadowColor='#ffe45c';X.shadowBlur=10;X.lineWidth=2;X.globalAlpha=Math.max(0,1-u);for(let i=0;i<8;i++){const a=i*.785+u*2,r0=14,r1=q.s*(.5+.7*u);zig(x+Math.cos(a)*r0,y-14+Math.sin(a)*r0*YS,x+Math.cos(a)*r1,y-14+Math.sin(a)*r1*YS,Math.floor(tm*18)+i)}}
X.restore()}catch(e){}}
function keelHit(h,o,g){const dur=g?3.5:2.5;o.pull=.6;o.pullBy=h;o.hold=dur+.6;o.holdG=g?1:0;h.keelB=dur+.6;spark(o.x,o.y,'Wasser',16);QF.push({x:o.x,y:o.y,t:.5,tt:.5,k:'rd',s:150,col:'#7fd0ff'});shk=Math.max(shk,6);sfx('hit',20)}
function whirlUpd(dt){WH.forEach(w=>{w.t-=dt;if(win)return;const o=w.h.o,pull=e=>{const dx=w.x-e.x,dy=w.y-e.y,d=Math.hypot(dx,dy);if(d<w.r&&d>6){const f=Math.min(d,w.pw*(.45+.55*(1-d/w.r))*dt);e.x+=dx/d*f;e.y+=dy/d*f;clampH(e);push(e)}};if(!o.dead&&!(o.pull>0))pull(o);JF.forEach(j=>{if(j.o==o&&j.hp>0)pull(j)})});WH=WH.filter(w=>w.t>0)}
function whirlDraw(){try{WH.forEach(w=>{const sx=CX+w.x,sy=CY+w.y*YS,u=Math.min(1,w.t/.4,(w.tt-w.t)/.25+.2),im=gi('o:vortex'),D=w.r*2.15;X.save();X.globalAlpha=Math.max(0,Math.min(1,u))*.92;X.translate(sx,sy);X.scale(1,YS);
if(im){X.rotate(-tm*1.8);X.drawImage(im,-D/2,-D/2,D,D)}else{X.strokeStyle='#5ab0ff';X.lineWidth=6;for(let i=0;i<3;i++){X.beginPath();X.arc(0,0,w.r*(.35+.25*i),tm*2+i,tm*2+i+4);X.stroke()}}X.restore()})}catch(e){}}
function ropeLine(x0,y0,x1,y1){X.save();X.lineCap='round';X.strokeStyle='#2a1d10';X.lineWidth=11;X.beginPath();X.moveTo(x0,y0);X.lineTo(x1,y1);X.stroke();X.strokeStyle='#9a7a45';X.lineWidth=8;X.stroke();X.setLineDash([6,7]);X.strokeStyle='#e0c185';X.lineWidth=5;X.stroke();X.restore()}
function ropeFx(p){try{const s=p.s,a=Math.atan2(p.vy*YS,p.vx),tail=-PS.anchor[1]*.44;ropeLine(CX+s.x,CY+s.y*YS-14,CX+p.x+Math.cos(a)*tail,CY+p.y*YS-14+Math.sin(a)*tail)}catch(e){}}
function keelTop(){try{const im=gi('o:anchor');if(!im)return;[P,E].forEach(h=>{if(h.hold>0&&h.pullBy&&!h.dead&&!(h.pull>0)){const b=h.pullBy,a=Math.atan2((h.y-b.y)*YS,h.x-b.x),w=92,hh=w*ih(im)/iw(im);X.save();X.translate(CX+h.x,CY+h.y*YS-16);X.rotate(a);X.drawImage(im,-w*.18,-hh/2,w,hh);X.restore()}})}catch(e){}}
function keelDraw(){try{[P,E].forEach(h=>{if(h.hold>0&&h.pullBy&&!h.dead){const b=h.pullBy;ropeLine(CX+b.x,CY+b.y*YS-14,CX+h.x,CY+h.y*YS-14)}})}catch(e){}}
function aiDeck(){const ok=[...CARDS.keys()].filter(i=>!CARDS[i].h&&!CARDS[i].x);return shuf(shuf(ok.filter(i=>!isSp(i))).slice(0,15).concat(shuf(ok.filter(isSp)).slice(0,5)))}
function instPush(h,d,q){const o=h.o,dx=o.x-h.x,dy=o.y-h.y,dd=Math.hypot(dx,dy)||1;bursts.push({x:h.x,y:h.y,t:.4});if(dd<320&&!o.dead){o.kx+=dx/dd*1000;o.ky+=dy/dd*1000;hit(o,h,d.v*q,d.e)}jEach(h,(j,ex,ey,e)=>{if(e<320){j.kx+=ex/e*1000;j.ky+=ey/e*1000}})}
function instRoot(h,d){const o=h.o;if(o.dead||win)return;o.stun=Math.max(o.stun,d.v);QF.push({x:o.x,y:o.y,t:.6,tt:.6,k:'rd',s:130,col:'#7bd45a'});spark(o.x,o.y,'Erde',12)}
function instBurn(h,d){const o=h.o;if(o.dead||win)return;o.burn=Math.max(o.burn||0,d.v);spark(o.x,o.y,'Feuer',14)}
function rollFx(h){try{const o=h.o,dx=o.x-h.x,dy=o.y-h.y,dd=Math.hypot(dx,dy)||1,L=470*(1+h.st.rr)*.22;(h.rfx||[]).forEach(f=>{const m=f.m;
if(f.k=='gust'){bursts.push({x:h.x,y:h.y,t:.4});if(dd<200){o.kx+=dx/dd*900*m;o.ky+=dy/dd*900*m}jEach(h,(j,ex,ey,e)=>{if(e<200){j.kx+=ex/e*900*m;j.ky+=ey/e*900*m}})}
else if(f.k=='tele'){spark(h.x,h.y,'Blitz',10);const D=190*(m>1?1.3:1);h.x+=h.rdx*D;h.y+=h.rdy*D;clampH(h);push(h);clampH(h);h.rtp=1;h.roll=.12;spark(h.x,h.y,'Blitz',12)}
else if(f.k=='heal')h.hp=Math.min(h.mhp,h.hp+5*m);
else if(f.k=='rock'){h.rk=1.5;h.rkm=m}
else if(f.k=='ice'||f.k=='fire'){for(let i=0;i<5;i++)TRL.push({x:h.x+h.rdx*L*i/4,y:h.y+h.rdy*L*i/4,t:2.5*m,tt:2.5*m,k:f.k,h,m})}})}catch(e){}}
function trlUpd(dt){TRL.forEach(z=>{z.t-=dt;if(win)return;const o=z.h.o,ap=e=>{if(z.k=='ice')e.slow=Math.max(e.slow||0,.3);else e.burn=Math.max(e.burn||0,1.2)};if(!o.dead&&Math.hypot(o.x-z.x,o.y-z.y)<34)ap(o);JF.forEach(j=>{if(j.o==o&&j.hp>0&&Math.hypot(j.x-z.x,j.y-z.y)<34)ap(j)})});TRL=TRL.filter(z=>z.t>0)}
function trlDraw(){try{TRL.forEach(z=>{X.save();X.globalAlpha=Math.max(0,Math.min(1,z.t/.8))*.55;X.fillStyle=z.k=='ice'?'#bfeaff':'#ff7a2a';X.beginPath();X.ellipse(CX+z.x,CY+z.y*YS,26,26*YS,0,0,7);X.fill();X.restore()})}catch(e){}}
const FD=1/60;
let ACC=0;
function tick(dt){if(cdT>0&&!PZ){const pc=Math.ceil(cdT);cdT-=dt;if(Math.ceil(cdT)<pc&&cdT>0)sfx('beep');if(cdT<=0){run=1;goT=.9;sfx('go')}}goT-=dt;
if(run&&!PZ){tm+=dt;step(dt);if(win){run=0;setTimeout(endScr,1100)}}}
function loop(t){const dt=Math.min(.1,(t-last)/1000||0);last=t;ACC+=dt;let ns=0;while(ACC>=FD&&ns<6){ACC-=FD;ns++;tick(FD)}if(ns>=6)ACC=0;shk=Math.max(0,shk-dt*30);if(P&&(pt+=dt)>.15){pt=0;panel()}
{const m=$('mn');if(m)m.style.display=P&&$('ov').style.display=='none'&&!win?'flex':'none'}render();requestAnimationFrame(loop)}
