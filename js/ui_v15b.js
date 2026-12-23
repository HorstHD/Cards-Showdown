// Cards Showdown v14 – ui.js: Menüs, Deckbau, Einstellungen, Sound, Start (zuletzt laden)
(function(){const nz=e=>e.preventDefault();['gesturestart','gesturechange','gestureend'].forEach(n=>document.addEventListener(n,nz,{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1||!(e.target.closest&&e.target.closest('.scr,#pool,#dk,#hs,#sp,#pb,#mpb')))e.preventDefault()},{passive:false})})();
const ALLE_FREI=true;
let OWN={};
try{OWN=JSON.parse(localStorage.getItem('cso')||'{}')}catch(e){}
const owned=i=>ALLE_FREI||!!OWN[CARDS[i].n],RN=['Gewöhnlich','Mythisch','Legendär'];
function isSp(i){const t=CARDS[i].t;return t=='s'||t=='f'}
function fixDeck(a){let s=0,b=0,r=[];a.forEach(i=>{if(!CARDS[i]||CARDS[i].h||CARDS[i].x)return;if(isSp(i)){if(s<5){s++;r.push(i)}}else if(b<15){b++;r.push(i)}});for(let k=0;k<2;k++)CARDS.forEach((c,i)=>{if(c.h||c.x)return;const sp=isSp(i);if((sp?s>=5:b>=15)||r.filter(x=>x==i).length>=2)return;r.push(i);sp?s++:b++});return r}
let sel=0,deck=(()=>{const k=[...CARDS.keys()].filter(i=>!CARDS[i].h&&!CARDS[i].x);return k.filter(i=>!isSp(i)).slice(0,15).concat(k.filter(isSp).slice(0,5))})();
try{const s=JSON.parse(localStorage.getItem('cs')||'{}');if(s.deck&&s.deck.length==20)deck=fixDeck(s.deck);if(s.sel>=0&&s.sel<HEROES.length)sel=s.sel}catch(e){}
const sv_=()=>{try{localStorage.setItem('cs',JSON.stringify({deck,sel}))}catch(e){}};
function chipH(c,i,src,badge,lv){const tip=`${c.h?'Helden-Sonderkarte ('+c.h+')':TL[c.t]}${c.e?' · '+c.e:''}${c.cd?' · CD '+c.cd+'s':''}${lv>1?' · Stufe 2 (+50 %)':''}<br>${c.d.replace('|',' ')}`;
return `<div class="chip t${c.h?'h':c.t}${lv>1?' g':''}" draggable="${src!='x'&&!MOB}" data-i="${i}" data-s="${src}" onclick="clk(${i},'${src}')">${c.e?icoEH(c.e,14):''}${svg(c,16)}${c.n}${badge?` <small>${badge}</small>`:''}<span class="tip"><span style="display:block;text-align:center">${svg(c,84)}</span><b>${c.n}</b><br>${tip}</span></div>`}
function slotH(i){const u=cardURL(i,1,150);if(u)return `<div class="dcard" draggable="${!MOB}" data-i="${i}" data-s="d" onclick="clk(${i},'d')" style="border:0;background:none;aspect-ratio:auto;overflow:visible"><img draggable="false" src="${u}" style="width:100%;display:block;pointer-events:none"></div>`;const c=CARDS[i],col=c.h?'#2a5db8':TCOL[c.t],ec=ELC[c.e]||col;return `<div class="dcard" draggable="${!MOB}" data-i="${i}" data-s="d" onclick="clk(${i},'d')" style="border-color:${col};box-shadow:0 0 8px ${col}66;background:linear-gradient(#232c44,${ec}55)"><div class="dn">${c.n}</div><div class="di">${svg(c,40)}</div><span class="ds">${icoTH(c,15,col)}</span><span class="de">${icoEH(c.e,15)}</span></div>`}
function addC(i){if(CARDS[i].h||CARDS[i].x||!owned(i))return;if(CARDS[i].h&&deck.includes(i))return;const sp=isSp(i);if(deck.filter(x=>isSp(x)==sp).length>=(sp?5:15))return;if(deck.length<20&&deck.filter(x=>x==i).length<2){deck.push(i);sv_();renderDeck()}}
function delC(i){const k=deck.indexOf(i);if(k>=0){deck.splice(k,1);sv_();renderDeck()}}
function clk(i,s){if(s=='p')addC(i);else if(s=='d')delC(i)}
function poolCard(i,k){const u=cardURL(i,1,150);if(!u)return chipH(CARDS[i],i,'p',k+'/2');return `<div class="dcard" draggable="${!MOB}" data-i="${i}" data-s="p" onclick="clk(${i},'p')" style="border:0;background:none;aspect-ratio:auto;overflow:visible;opacity:${k>=2?.4:1}"><img draggable="false" src="${u}" style="width:100%;display:block;pointer-events:none">${k?`<span style="position:absolute;right:4px;bottom:4px;background:#000b;color:#fff;font:bold 11px system-ui;padding:1px 5px;border-radius:8px">${k}/2</span>`:''}</div>`}
function poolH(n){const L=CARDS.map((c,i)=>i).filter(i=>{const c=CARDS[i];return !c.h&&!c.x&&(!FL.t||c.t==FL.t)&&(!FL.e||(FL.e=='Neutral'?!c.e||c.e=='Neutral':c.e==FL.e))}),m=FL.s,
gk=i=>{const c=CARDS[i];if(m=='e')return[EO.indexOf(c.e||'Neutral'),c.e||'Neutral'];if(m=='t')return['bisf'.indexOf(c.t),{b:'Basiskarten',i:'Sofortkarten',s:'Sonderkarten',f:'Spielfeldkarten'}[c.t]];if(m=='n')return[0,''];return c.t=='b'?[SGO.indexOf(c.s),SG[c.s]||'Basis']:[100+'isf'.indexOf(c.t),{i:'Sofortkarten',s:'Sonderkarten',f:'Spielfeldkarten'}[c.t]]};
L.sort((a,b)=>m=='n'?CARDS[a].n.localeCompare(CARDS[b].n):gk(a)[0]-gk(b)[0]||(CARDS[a].e||'~').localeCompare(CARDS[b].e||'~')||(CARDS[a].r||0)-(CARDS[b].r||0)||CARDS[a].n.localeCompare(CARDS[b].n));
let o='<div class="dg" style="grid-template-columns:repeat(auto-fill,minmax(92px,1fr))">',last=null;
L.forEach(i=>{const lb=gk(i)[1];if(m!='n'&&lb!==last){o+=`<div style="grid-column:1/-1;font-size:12px;color:#9aa6ba;margin:8px 0 0;border-bottom:1px solid #2a3144">${lb}</div>`;last=lb}o+=owned(i)?poolCard(i,n[i]||0):'<div class="dsl" style="display:grid;place-items:center;color:#4a5570;font-size:22px">?</div>'});return o+'</div>'}
function renderDeck(){const n={};deck.forEach(i=>n[i]=(n[i]||0)+1);
$('pool').innerHTML=poolH(n);
{const L=[...deck].sort((a,b)=>a-b),ba=L.filter(i=>!isSp(i)),sp=L.filter(isSp),cell=(a,n)=>Array.from({length:n},(_,k)=>a[k]!=null?slotH(a[k]):'<div class="dsl"></div>').join('');
$('dk').innerHTML=`<div class="dlb">Basis &amp; Sofort · ${ba.length}/15</div><div class="dg">${cell(ba,15)}</div><div class="dsp"><div class="dlb" style="color:#d9b8ff">Sonder &amp; Spielfeld · ${sp.length}/5</div><div class="dg">${cell(sp,5)}</div></div>`}$('dc').textContent=deck.length}
let drag=null;
addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('.chip,.dcard');if(c){drag={i:+c.dataset.i,s:c.dataset.s};e.dataTransfer.setData('text','x')}});
['pool','dk'].forEach(id=>{const z=$(id);z.ondragover=e=>e.preventDefault();z.ondrop=e=>{e.preventDefault();if(!drag)return;if(id=='dk'&&drag.s=='p')addC(drag.i);if(id=='pool'&&drag.s=='d')delC(drag.i);drag=null}});
function icon(cv,h){const g=cv.getContext('2d');g.setTransform(cv.width/90,0,0,cv.height/90,0,0);const si=gi('s:'+h.n);if(si){g.drawImage(si,0,0,90,90);return}
const e=ELC[h.el],c=h.col,n=h.n,f=(x,y,r,k)=>{g.fillStyle=k;g.beginPath();g.arc(x,y,r,0,7);g.fill()},hood=k=>{g.fillStyle=k;g.beginPath();g.arc(45,40,19,Math.PI,0);g.fill()};
const gr=g.createLinearGradient(0,0,0,90);gr.addColorStop(0,e+'66');gr.addColorStop(1,'#10141c');g.fillStyle=gr;g.fillRect(0,0,90,90);
g.fillStyle=c;g.beginPath();g.ellipse(45,92,36,26,0,Math.PI,0);g.fill();
if(n=='Brom'){f(22,66,21,'#7a5a34');f(22,66,15,'#a8844f');f(22,66,5,'#d8c18a')}
f(45,42,15,'#f1d3b3');g.lineWidth=4;
if(n=='Sylra'){hood(c);g.strokeStyle='#d9c08a';g.beginPath();g.arc(28,46,36,-.8,.8);g.stroke();g.lineWidth=1;g.beginPath();g.moveTo(53,20);g.lineTo(53,72);g.stroke()}
if(n=='Kael'){hood('#8a93a8');g.fillStyle=e;g.beginPath();g.moveTo(38,25);g.lineTo(45,5);g.lineTo(52,25);g.fill();g.strokeStyle='#e6ecf5';g.beginPath();g.moveTo(70,82);g.lineTo(78,36);g.stroke();g.strokeStyle='#ffd24a';g.beginPath();g.moveTo(66,68);g.lineTo(82,64);g.stroke()}
if(n=='Brom'){g.fillStyle='#6b7285';g.fillRect(30,30,30,8);g.fillStyle='#7a5a34';g.fillRect(36,48,18,12)}
if(n=='Nyx'){hood('#1c1f2e');g.fillRect(26,40,38,18);f(45,45,10,'#0a0c14');f(41,45,2,e);f(49,45,2,e);g.strokeStyle=e;g.lineWidth=3;g.beginPath();g.moveTo(72,8);g.lineTo(63,30);g.lineTo(73,32);g.lineTo(63,58);g.stroke()}
if(n=='Nova'){hood('#cfeeff');g.fillStyle=e;g.beginPath();g.moveTo(30,26);g.lineTo(34,8);g.lineTo(40,24);g.lineTo(45,4);g.lineTo(50,24);g.lineTo(56,8);g.lineTo(60,26);g.fill();g.strokeStyle='#e6fbff';g.lineWidth=3;g.beginPath();g.moveTo(68,10);g.lineTo(76,52);g.stroke()}
if(n=='Root'){hood('#3b6b3a');g.strokeStyle='#8ee07a';g.lineWidth=4;[[32,24,24,8],[58,24,66,8],[36,22,34,6],[54,22,56,6]].forEach(a=>{g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(a[2],a[3]);g.stroke()})}
if(n=='Nero'){hood('#2a1f3d');f(45,43,10,'#d8d0e8');f(41,42,3,'#2a1f3d');f(49,42,3,'#2a1f3d')}
if(n=='Jelly'){f(45,52,30,'#4aa3ff');f(45,46,26,'#6cc0ff');f(36,42,5,'#fff');f(54,42,5,'#fff');f(37,43,2.5,'#10141c');f(53,43,2.5,'#10141c')}
if(n=='Mael'){hood('#7a2f1a');g.strokeStyle='#d0d6e0';g.lineWidth=5;g.beginPath();g.moveTo(66,14);g.lineTo(66,56);g.stroke();g.fillStyle='#c9ced9';g.beginPath();g.moveTo(66,16);g.lineTo(80,22);g.lineTo(66,34);g.fill()}
if(n=='Merana'){g.fillStyle='#1d5fb5';g.beginPath();g.arc(45,40,20,Math.PI,0);g.fill();g.fillRect(25,40,9,32);g.fillRect(56,40,9,32);g.fillStyle='#7fe3ff';g.beginPath();g.moveTo(24,36);g.lineTo(13,27);g.lineTo(26,47);g.fill();g.beginPath();g.moveTo(66,36);g.lineTo(77,27);g.lineTo(64,47);g.fill();f(45,19,4,'#fff')}
if(n=='Varo'){hood('#2c8fa8');g.fillStyle='#bff3ff';g.beginPath();g.moveTo(40,24);g.lineTo(45,6);g.lineTo(50,24);g.fill();g.strokeStyle='#e8f6ff';g.lineWidth=4;g.beginPath();g.moveTo(70,86);g.lineTo(74,12);g.stroke()}}
function heroes(){$('hs').innerHTML=HEROES.map((h,i)=>`<div class="hc${i==sel?' on':''}" onclick="sel=${i};sv_();heroes()"><canvas width="180" height="180" id="ic${i}"></canvas>${PL(h)?'':'<b>'+h.n+'</b> '}<small>${CLS[h.c]} · ${icoEH(h.el,14)}<span style="color:${ELC[h.el]}">${h.el}</span></small><p>${h.txt}</p>${hcImg(h.n,110)}<table><tr><td>LP</td><td>${h.hp}</td></tr><tr><td>Schaden</td><td>${h.dm||(h.pat=='dagger'?'2× '+h.dmg:h.dmg)}</td></tr><tr><td>Angr./s</td><td>${h.as||(1/h.cd).toFixed(2)}</td></tr><tr><td>Tempo</td><td>${h.sp}</td></tr><tr><td>Krit</td><td>${Math.round(CR0(h)*100)} %</td></tr><tr><td>Reichweite</td><td>${h.rng>100||h.pl||h.pat=='dealer'?'Mittel':h.rng?'Nah':'Fern'}</td></tr></table><p class="ps"><b>${h.pas.n}</b><br>${h.pas.d}</p></div>`).join('');HEROES.forEach((h,i)=>icon($('ic'+i),h))}
function show(n){$('ov').style.display='flex';$('ov').classList.toggle('opq',n!='end');$('bk').style.display=['hero','deck','keys','mode','set','stats'].includes(n)?'block':'none';$('mmb').style.display=n=='main'?'flex':'none';['main','hero','deck','keys','end','mode','set','stats'].forEach(k=>$('s-'+k).classList.toggle('on',k==n));
if(n=='main'){hubUI();$('bdk').textContent='Deck '+deck.length+'/20'+(deck.length==20?'':' ⚠');$('bdk').style.borderColor=deck.length==20?'':'#ff6a6a';$('gb').disabled=deck.length!=20}
if(n=='hero')heroes();if(n=='deck')renderDeck();if(n=='keys')keysUI();if(n=='mode')modeUI();if(n=='set')setUI();if(n=='stats')stUI()}
function go(){deck=fixDeck(deck);sv_();if(deck.length!=20)return show('deck');DIFF=CFG.df<0?1:CFG.df;SER={bo3:CFG.mode==1?1:0,pw:0,ew:0,rd:1,t:0};start(sel)}
function nextRound(){SER.rd++;start(sel)}
function endScr(){const w=win==P;let ttl=w?'Sieg!':'Niederlage',fin=1;SER.t+=tm;
if(SER.bo3){if(w)SER.pw++;else SER.ew++;fin=SER.pw>=2||SER.ew>=2;ttl=(fin?(w?'Serie gewonnen ':'Serie verloren '):(w?'Runde gewonnen ':'Runde verloren '))+SER.pw+':'+SER.ew}
if(fin)recStat(SER.bo3?SER.pw>SER.ew:w);
sfx(w?'win':'lose');vib(w?[60,40,60]:[140]);
$('et').textContent=ttl;$('et').style.color=w?'#7dff9a':'#ff6a6a';$('eb1').textContent=fin?'Nochmal':'Nächste Runde';$('eb1').onclick=fin?go:nextRound;
$('build').innerHTML=`<h3>Dein Build (${P.hd.n})</h3><div class="row">`+[...P.bs,...P.sp,P.fld].map(c=>c?chipH(c.def,CARDS.indexOf(c.def),'x','',c.lv):'<div class="chip" style="opacity:.4">leer</div>').join('')+'</div>';show('end')}
const rows=h=>{const s=h.st,d=h.hd;return[['LP',Math.ceil(h.hp)+' / '+h.mhp],['Schaden',(d.pat=='dagger'?'2× ':'')+(d.dmg*Math.max(.3,1+s.atk-s.ea)).toFixed(1)],['Angr./s',((1+s.aspd)/d.cd).toFixed(2)],['Tempo',Math.round(d.sp*Math.max(.3,1+s.spd-s.es))],['Rüstung',Math.round(Math.min(.7,s.arm)*100)+' %'],['Krit',Math.round(Math.min(1,CR0(d)+s.crit)*100)+' %'],['Krit-Schaden','×'+(2+s.cdm).toFixed(2).replace('.',',')],['Kartenstärke',Math.round((1-Math.min(.6,s.pw))*100)+' %'],['Elementset',h.eset?h.eset+' Karten':'–']]};
function panel(){const a=rows(P),b=rows(E);$('sp').innerHTML=`<table><tr><th></th><th>${P.hd.n}<br><small>Du</small></th><th>${E.hd.n}<br><small>KI</small></th></tr>`+a.map((r,i)=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${b[i][1]}</td></tr>`).join('')+`</table><p><b>${P.hd.pas.n}:</b> ${P.hd.pas.d}</p><p class="e"><b>${E.hd.pas.n}:</b> ${E.hd.pas.d}</p>`}
let SER={bo3:0,pw:0,ew:0,rd:1,t:0},SET={snd:1,vol:.7,vib:1,aim:1},ST={g:0,w:0,t:0,h:{},d:[[0,0],[0,0],[0,0],[0,0]],b:[0,0]},CFG={df:-1,mode:-1};
try{Object.assign(SET,JSON.parse(localStorage.getItem('css')))}catch(e){}
try{const q=JSON.parse(localStorage.getItem('cst'));if(q)Object.assign(ST,q)}catch(e){}
try{Object.assign(CFG,JSON.parse(localStorage.getItem('csc')))}catch(e){}
const svSet=()=>{try{localStorage.setItem('css',JSON.stringify(SET))}catch(e){}},svSt=()=>{try{localStorage.setItem('cst',JSON.stringify(ST))}catch(e){}},svCfg=()=>{try{localStorage.setItem('csc',JSON.stringify(CFG))}catch(e){}};
let AC=null;
const lastS={};
function acx(){if(!SET.snd)return null;if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C()}catch(e){return null}}if(AC.state=='suspended')AC.resume();return AC}
function tone(f0,f1,d,ty,v,dl){const a=acx();if(!a)return;const t=a.currentTime+(dl||0),o=a.createOscillator(),g=a.createGain();o.type=ty;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v*SET.vol),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.03)}
function nz(d,v,fc){const a=acx();if(!a)return;const n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);const q=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();q.buffer=b;f.type='lowpass';f.frequency.value=fc;g.gain.value=v*SET.vol;q.connect(f);f.connect(g);g.connect(a.destination);q.start()}
function sfx(n,x){if(!SET.snd||SET.vol<=0)return;const now=performance.now();if(now-(lastS[n]||0)<(n=='hit'?50:80))return;lastS[n]=now;
try{switch(n){case 'click':tone(520,760,.07,'square',.12);break;case 'hit':nz(.09,.35,1400+Math.min(2500,(x||10)*30));tone(180,70,.1,'triangle',.3);break;case 'shot':tone(700,300,.08,'sawtooth',.08);break;case 'cast':tone(300,900,.22,'sawtooth',.14);nz(.18,.12,2500);break;case 'card':tone(660,990,.12,'sine',.2);tone(990,1320,.14,'sine',.15,.08);break;case 'place':tone(300,200,.08,'triangle',.2);break;case 'roll':nz(.14,.15,900);break;case 'beep':tone(660,660,.12,'square',.14);break;case 'go':tone(880,1320,.28,'square',.16);break;case 'win':[523,659,784,1046].forEach((f,i)=>tone(f,f,.22,'triangle',.22,i*.13));break;case 'lose':[392,330,262,196].forEach((f,i)=>tone(f,f*.95,.28,'triangle',.22,i*.16));break}}catch(e){}}
function vib(p){if(SET.vib&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
addEventListener('pointerdown',()=>{acx()});
addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))sfx('click')});
function recStat(w){ST.g++;if(w)ST.w++;ST.t+=Math.round(SER.t);const h=ST.h[P.hd.n]=ST.h[P.hd.n]||[0,0];h[0]++;if(w)h[1]++;const d=ST.d[DIFF];d[0]++;if(w)d[1]++;if(SER.bo3){ST.b[0]++;if(w)ST.b[1]++}svSt()}
const fmtT=q=>{const m=Math.floor(q/60);return m>=60?Math.floor(m/60)+' Std '+m%60+' Min':m+' Min '+q%60+' s'};
function stUI(){const g=ST.g,hs=Object.entries(ST.h).sort((a,b)=>b[1][0]-a[1][0]),pc=(a,b)=>a?Math.round(b/a*100)+' %':'–';
$('stc').innerHTML=`<table style="margin:0 auto;text-align:left;border-spacing:10px 4px"><tr><td>Spiele</td><td>${g}</td></tr><tr><td>Siege</td><td>${ST.w}</td></tr><tr><td>Niederlagen</td><td>${g-ST.w}</td></tr><tr><td>Siegquote</td><td>${pc(g,ST.w)}</td></tr><tr><td>Spielzeit</td><td>${fmtT(ST.t)}</td></tr><tr><td>Best-of-3-Serien</td><td>${ST.b[1]} gewonnen / ${ST.b[0]}</td></tr></table>
<h3>Schwierigkeit</h3><table style="margin:0 auto;text-align:left;border-spacing:10px 4px">${ST.d.map((d,i)=>`<tr><td>${DFI[i]} ${DFN[i]}</td><td>${d[1]} / ${d[0]}</td><td>${pc(d[0],d[1])}</td></tr>`).join('')}</table>
<h3>Helden</h3><table style="margin:0 auto;text-align:left;border-spacing:10px 4px">${hs.length?hs.map(([n,v])=>`<tr><td>${n}</td><td>${v[1]} / ${v[0]}</td><td>${pc(v[0],v[1])}</td></tr>`).join(''):'<tr><td>noch keine Spiele</td></tr>'}</table>
<button class="big" onclick="resetSt()">Statistik zurücksetzen</button>`}
function resetSt(){if(confirm('Statistik wirklich löschen?')){ST={g:0,w:0,t:0,h:{},d:[[0,0],[0,0],[0,0],[0,0]],b:[0,0]};svSt();stUI()}}
function setUI(){$('setc').innerHTML=`<button class="big" onclick="SET.snd=SET.snd?0:1;svSet();setUI();sfx('click')">Sound: ${SET.snd?'An':'Aus'}</button><div style="margin:10px"><label>Lautstärke <input type="range" min="0" max="100" value="${Math.round(SET.vol*100)}" oninput="SET.vol=this.value/100;svSet()" onchange="sfx('card')"></label></div><button class="big" onclick="SET.vib=SET.vib?0:1;svSet();vib(40);setUI()">Vibration: ${SET.vib?'An':'Aus'}</button><button class="big" onclick="SET.aim=((SET.aim==null?1:SET.aim)+1)%3;svSet();setUI()">Zielhilfe (Root, Handy): ${['Aus','Leicht','Mittel'][SET.aim==null?1:SET.aim]}</button>${navigator.vibrate?'':'<p><small>Dieses Gerät bzw. dieser Browser unterstützt keine Vibration (z. B. iPhone-Safari).</small></p>'}`}
function modeUI(){$('dfr').innerHTML=DFN.map((n,i)=>`<button class="dfb${CFG.df==i?' on':''}" title="${n}" onclick="setD(${i})">${DFI[i]}</button>`).join('');$('dfl').textContent=CFG.df>=0?DFN[CFG.df]:'Schwierigkeit wählen';$('m0').classList.toggle('on',CFG.mode==0);$('m1').classList.toggle('on',CFG.mode==1);$('mgo').disabled=CFG.df<0||CFG.mode<0||deck.length!=20}
function setD(i){CFG.df=i;svCfg();modeUI()}
function setM(i){CFG.mode=i;svCfg();modeUI()}
const mpo=v=>{$('mp').style.display=v?'flex':'none'};
const IMG={};
function gi(k){const i=IMG[k];return i&&i.complete&&i.naturalWidth?i:null}
(function(){if(typeof ASSETS=='undefined')return;const add=(k,src)=>{const i=new Image();i.onload=()=>{if(k[0]=='s'||k[0]=='i'||k[0]=='h'||k.slice(0,4)=='m:hu'||k.slice(0,4)=='f:cf'||k.slice(0,3)=='cb:'||k.slice(0,4)=='f:mo'){clearTimeout(RFT);RFT=setTimeout(rfMenus,80)}};i.src=src;IMG[k]=i};Object.entries(ASSETS.heroes||{}).forEach(([n,v])=>add('h:'+n,v));Object.entries(ASSETS.sel||{}).forEach(([n,v])=>add('s:'+n,v));Object.entries(ASSETS.map||{}).forEach(([n,v])=>add('m:'+n,v));Object.entries(ASSETS.fx||{}).forEach(([n,v])=>add('f:'+n,v));Object.entries(ASSETS.obj||{}).forEach(([n,v])=>add('o:'+n,v));Object.entries(ASSETS.cbg||{}).forEach(([n,v])=>add('cb:'+n,v));if(ASSETS.icons){Object.entries(ASSETS.icons.t).forEach(([n,v])=>add('it:'+n,v));Object.entries(ASSETS.icons.e).forEach(([n,v])=>add('ie:'+n,v))}})();
function aIco(k,n){return typeof ASSETS!='undefined'&&ASSETS.icons&&ASSETS.icons[k][n]}
function icoTH(c,sz,col){const u=aIco('t',c.h?'h':c.t);return u?`<img src="${u}" width="${sz}" height="${sz}" style="vertical-align:middle;object-fit:contain;margin-right:3px">`:tsymH(c.t,sz,col)}
function icoEH(e,sz){const u=aIco('e',e||'Neutral');return u?`<img src="${u}" width="${sz}" height="${sz}" style="vertical-align:middle;object-fit:contain;margin-right:3px">`:(e?EI[e]:'')}
function dIco(g,key,kind,x,y,sz){const i=gi((kind=='t'?'it:':'ie:')+key);if(!i)return 0;const r=Math.min(sz/i.naturalWidth,sz/i.naturalHeight);g.drawImage(i,x-i.naturalWidth*r/2,y-i.naturalHeight*r/2,i.naturalWidth*r,i.naturalHeight*r);return 1}
show('main');
document.getElementById('hs').innerHTML=HEROES.map((h,i)=>`<button onclick="start(${i})"><b>${h.n}</b><br>${CLS[h.c]} · ${h.el}<br><small>LP ${h.hp}</small></button>`).join('');
const port=hd=>PORT[hd.n]||(PORT[hd.n]=(()=>{const c=document.createElement('canvas');c.width=c.height=90;icon(c,hd);return c})());
(()=>{const ord=['Feuer','Eis','Luft','Erde','Blitz','Wasser'],Pt=(t,r)=>[300+Math.cos(t)*r,300+Math.sin(t)*r];let s=`<svg viewBox='0 0 600 600' style='position:absolute;z-index:-1;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92vmin,760px);height:min(92vmin,760px);opacity:.2;pointer-events:none'><defs><marker id='ar' viewBox='0 0 10 10' refX='6' refY='5' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0L10 5 0 10z' fill='#fff'/></marker></defs><circle cx='300' cy='300' r='230' fill='none' stroke='#fff' stroke-width='2' stroke-dasharray='4 8'/>`;
ord.forEach((e,i)=>{const a=-Math.PI/2+i*Math.PI/3,b=a+Math.PI/3,[x,y]=Pt(a,230),a1=Pt(a+.3,230),b1=Pt(b-.3,230);s+=`<path d='M${a1[0]} ${a1[1]}A230 230 0 0 1 ${b1[0]} ${b1[1]}' fill='none' stroke='#fff' stroke-width='5' marker-end='url(#ar)'/><circle cx='${x}' cy='${y}' r='46' fill='${ELC[e]}'/>${aIco('e',e)?`<image href='${aIco('e',e)}' x='${x-32}' y='${y-32}' width='64' height='64'/>`:`<text x='${x}' y='${y+11}' font-size='34' text-anchor='middle'>${EI[e]}</text>`}<text x='${x}' y='${y+74}' fill='#fff' font-size='20' text-anchor='middle'>${e}</text>`});
$('ov').insertAdjacentHTML('afterbegin',s+'</svg>')})();
function art(g,c,x,y,s){const d=c.def||c,p=artp(d);if(!p)return;const col=ELC[d.e]||TCOL[d.t];g.save();g.translate(x-s/2,y-s/2);g.scale(s/24,s/24);const gr=g.createLinearGradient(0,0,0,24);gr.addColorStop(0,'#fff');gr.addColorStop(1,col);g.fillStyle=gr;g.shadowColor=col;g.shadowBlur=10;g.fill(ARTC[d.n]||(ARTC[d.n]=new Path2D(p)),'evenodd');g.restore()}
const svg=(c,s=16)=>artp(c)?`<svg viewBox='0 0 24 24' width='${s}' height='${s}' style='vertical-align:middle;margin-right:4px'><path d='${artp(c)}' fill='${ELC[c.e]||TCOL[c.t]}' fill-rule='evenodd'/></svg>`:'';
let KB={...KDEF},rb=null;
try{Object.assign(KB,JSON.parse(localStorage.getItem('csk')))}catch(e){}
const KN=c=>c=='Space'?'Leertaste':c.replace(/^Key|^Digit/,''),svk=()=>{try{localStorage.setItem('csk',JSON.stringify(KB))}catch(e){}};
function keysUI(){$('kb').innerHTML=Object.keys(KL).map(k=>`<div class='row' style='margin:4px'><span style='width:120px;text-align:left'>${KL[k]}</span><button style='min-width:130px' onclick="rb='${k}';keysUI()">${rb==k?'Taste drücken…':KN(KB[k])}</button></div>`).join('')+`<button onclick="Object.assign(KB,KDEF);svk();keysUI()">Standard</button><br><br>`}
addEventListener('keydown',e=>{if(rb){KB[rb]=e.code;rb=null;svk();keysUI();e.preventDefault();e.stopImmediatePropagation()}},true);
function pend(){const c=P.ly;if(!c)return;X.save();if(MOB)X.translate(0,-143);X.globalAlpha=Math.min(1,(P.lyM-P.lyT)*6);big(c,14,598,1);X.globalAlpha=1;if(c.def.t=='s'){X.fillStyle='#ffd24a';X.font='bold 12px system-ui';X.textAlign='left';X.fillText(KN(KB.sp0)+' / '+KN(KB.sp1)+' / '+KN(KB.sp2)+' = Slot wählen',16,592)}if(!MOB&&c.def.t=='f'&&P.fld&&P.fld.def!=c.def){X.fillStyle='#ffd24a';X.font='bold 12px system-ui';X.textAlign='left';X.fillText('Linksklick: ersetzen · sonst Ablage',16,592)}if(c.def.t=='b'&&P.bs.every(x=>x)&&!P.bs.some(x=>x.def==c.def&&x.lv==1)){X.fillStyle='#ffd24a';X.font='bold 12px system-ui';X.textAlign='left';X.fillText('Basis-Slot wählen: ersetzen · sonst Ablage',16,592)}X.restore()}
$('mb').insertAdjacentHTML('afterend',"<div id='rotI' style='font-size:22px;margin:8px'></div>");
const mbT=()=>{{const b2=$('mb2');if(b2)b2.textContent='📱 Handy-Modus: '+(MOB?'An':'Aus')}$('mb').textContent='📱 Handy-Modus: '+(MOB?'An':'Aus');$('rotI').innerHTML=MOB?'📱 ⟳ <small>Handy quer halten</small>':''};
mbT();
function togM(){}
$('pool').insertAdjacentHTML('beforebegin',`<div style='margin:6px 0'><select onchange="FL.t=this.value;renderDeck()"><option value=''>Alle Typen</option><option value='b'>Basis</option><option value='i'>Sofort</option><option value='s'>Sonder</option><option value='f'>Spielfeld</option></select> <select onchange="FL.e=this.value;renderDeck()"><option value=''>Alle Elemente</option>${Object.keys(ELC).map(e=>`<option>${e}</option>`).join('')}</select> <select onchange="FL.s=this.value;renderDeck()"><option value=''>Gruppe: Stat</option><option value='e'>Gruppe: Element</option><option value='t'>Gruppe: Typ</option><option value='n'>Name A–Z</option></select></div>`);
const bc=document.createElement('div');
bc.id='bigc';
bc.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:50;display:none;pointer-events:none';
document.body.appendChild(bc);
let bt=null;
function cardHTML(i){const u=cardURL(i,1,210);if(u)return `<img src="${u}" style="width:210px;display:block">`;const c=CARDS[i],col=c.h?'#2a5db8':TCOL[c.t];return `<div style='width:170px;height:236px;border:4px solid ${col};border-radius:12px;background:#1b2234;box-shadow:0 0 24px ${col};color:#e6ecf5;text-align:center;font-family:system-ui;overflow:hidden;position:relative'><span style='position:absolute;left:7px;top:9px;line-height:0'>${icoTH(c,24,col)}</span><span style='position:absolute;right:4px;top:9px;line-height:0'>${icoEH(c.e,24)}</span><div style='background:#2a3550;padding:10px 4px;font-weight:bold;font-size:15px'>${c.n}</div><div style='height:112px;display:flex;align-items:center;justify-content:center;background:linear-gradient(#232c44,${ELC[c.e]||col}55)'>${svg(c,84)}</div><div style='border-top:2px solid ${col};padding:10px;font-size:14px'>${c.d.replace('|','<br>')}</div><div style='font-size:11px;color:${col}'>${c.h?c.h+'-Sonder':TN[c.t]}${c.e?' · '+c.e:''}</div></div>`}
addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('.chip[data-i],.dcard[data-i]');if(!c)return;clearTimeout(bt);bt=setTimeout(()=>{bc.innerHTML=cardHTML(+c.dataset.i);bc.style.display='block'},350)});
['pointerup','touchend','touchcancel','dragstart'].forEach(n=>addEventListener(n,()=>{clearTimeout(bt);bc.style.display='none'}));
addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.chip,.dcard'))e.preventDefault()});
let DECKS=[],dcur=-1;
try{const s=JSON.parse(localStorage.getItem('csd'));if(s){DECKS=s.l||[];dcur=s.c??-1}}catch(e){}
const svDs=()=>{try{localStorage.setItem('csd',JSON.stringify({l:DECKS,c:dcur}))}catch(e){}};
function dsel(){$('dsel').innerHTML='<option value="-1">(ungespeichert)</option>'+DECKS.map((d,i)=>`<option value="${i}"${i==dcur?' selected':''}>${d.name}</option>`).join('')}
function ldD(v){dcur=+v;if(dcur>=0){deck=fixDeck(DECKS[dcur].cards);sv_()}svDs();renderDeck()}
function svD(nw){const nm=$('dnm').value.trim();if(nw||dcur<0){DECKS.push({name:(nm||'Deck '+(DECKS.length+1)).slice(0,24),cards:[...deck]});dcur=DECKS.length-1}else DECKS[dcur].cards=[...deck];$('dnm').value='';svDs();dsel()}
function rnD(){const nm=$('dnm').value.trim();if(dcur>=0&&nm){DECKS[dcur].name=nm.slice(0,24);$('dnm').value='';svDs();dsel()}}
function dlD(){if(dcur<0)return;DECKS.splice(dcur,1);dcur=-1;svDs();dsel()}
document.querySelector('#s-deck .dh').insertAdjacentHTML('beforeend',"<div id='dm'><select id='dsel' onchange='ldD(this.value)'></select> <input id='dnm' placeholder='Deckname' maxlength='24' style='width:130px'> <button onclick='svD(1)'>💾 Neu</button> <button onclick='svD(0)'>Überschreiben</button> <button onclick='rnD()'>✏ Umbenennen</button> <button onclick='dlD()'>🗑</button></div>");
dsel();
function tsym(g,t,x,y,r){g.beginPath();if(t=='s')g.arc(x,y,r,0,7);else{const n=t=='b'?3:t=='f'?6:4,o=t=='f'?0:-Math.PI/2;for(let k=0;k<n;k++){const a=o+k*2*Math.PI/n,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;k?g.lineTo(px,py):g.moveTo(px,py)}g.closePath()}g.fill()}
function tsymH(t,s,col){let d;if(t=='s')d='<circle cx="12" cy="12" r="9"/>';else{const n=t=='b'?3:t=='f'?6:4,o=t=='f'?0:-Math.PI/2;d='<polygon points="'+Array.from({length:n},(_,k)=>(12+Math.cos(o+k*2*Math.PI/n)*10).toFixed(1)+','+(12+Math.sin(o+k*2*Math.PI/n)*10).toFixed(1)).join(' ')+'"/>'}return `<svg viewBox="0 0 24 24" width="${s||14}" height="${s||14}" fill="${col||'#cfd8e8'}" style="vertical-align:middle">${d}</svg>`}
var RFT,HUBP={};
function hcImg(n,w){try{const i=CARDS.findIndex(c=>c.h==n);if(i<0)return '';const u=cardURL(i,1,w);return u?`<img src="${u}" style="width:${Math.round(w*1.1)}px;display:block;margin:4px auto 0">`:''}catch(e){return ''}}
function hubP(h){if(HUBP[h.n])return HUBP[h.n];try{const c=document.createElement('canvas');c.width=c.height=240;icon(c,h);const u=c.toDataURL();if(gi('s:'+h.n))HUBP[h.n]=u;return u}catch(e){return ''}}
function hubUI(){const el=$('bh');if(!el)return;try{const x=HEROES[sel],c=ELC[x.el]||'#b9b3c9',im=gi('h:'+x.n),src=im?im.src:hubP(x),i=CARDS.findIndex(q=>q.h==x.n),u=i>=0?cardURL(i,1,110):'';el.style.borderColor=c;{const bg=gi('m:hubbg_'+x.el);el.style.background=bg?'linear-gradient(#0006,#0002),url('+bg.src+') center/cover':'radial-gradient(ellipse at 35% 75%,'+c+'99,'+c+'33 45%,#10141c 88%)'}el.innerHTML=`<img class="sp" src="${src}"><div class="nm"><b style="font-size:clamp(16px,4.5vh,26px)">${x.n}</b><small>${CLS[x.c]} · ${icoEH(x.el,14)}<span style="color:${c}">${x.el}</span></small><small style="color:#9aa6ba">Tippen zum Wechseln ▸</small></div>${u?`<img class="hk" src="${u}">`:''}`}catch(e){el.textContent='Held: '+HEROES[sel].n+' ▸'}}
function rfMenus(){try{HUBP={};PORT={};if($('s-hero').classList.contains('on'))heroes();else if($('s-main').classList.contains('on'))hubUI();else if($('s-deck').classList.contains('on'))renderDeck()}catch(e){}}
function legFx(g,p,w,h,s){try{g.save();const gr=g.createLinearGradient(p,p,p+w,p+h);gr.addColorStop(0,'#f4f7fb');gr.addColorStop(.3,'#ffd86a');gr.addColorStop(.5,'#fff7d0');gr.addColorStop(.7,'#ffc83a');gr.addColorStop(1,'#e6ebf2');g.strokeStyle=gr;g.lineWidth=Math.max(2,11*s);g.shadowColor='#ffe27a';g.shadowBlur=Math.max(4,24*s);g.globalAlpha=.95;g.beginPath();g.roundRect(p+7*s,p+7*s,w-14*s,h-14*s,50*s);g.stroke();g.shadowBlur=0;g.globalAlpha=.95;g.fillStyle='#fff';
[[.13,.06,1],[.9,.2,.75],[.86,.94,1.1],[.1,.78,.7]].forEach(q=>{const cx=p+w*q[0],cy=p+h*q[1],R=34*s*q[2],t=.2;g.beginPath();[[0,-1],[t,-t],[1,0],[t,t],[0,1],[-t,t],[-1,0],[-t,-t]].forEach((v,i)=>{const x=cx+v[0]*R,y=cy+v[1]*R;i?g.lineTo(x,y):g.moveTo(x,y)});g.closePath();g.fill()});g.restore()}catch(e){try{g.restore()}catch(_){}}}
function cardCvOld(c,lv,w,nt){try{const fr=gi('f:cframe');if(!fr)return null;const d=c.def||c,k=d.n+'|'+lv+'|'+w+(nt?'n':'');if(CC[k])return CC[k];
const s=w/CF.w,h=Math.round(CF.h*s),pad=Math.round(w*.05),cv=document.createElement('canvas');cv.width=w+2*pad;cv.height=h+2*pad;const g=cv.getContext('2d');let ok=1;
const P=(x,y)=>[pad+(x-CF.ox)*s,pad+(y-CF.oy)*s],tint=lv>1?'#ffd24a':d.h?'#8fb4ff':d.t=='s'?'#c9a8ff':d.t=='f'?'#ffb36b':d.r==2?'#ff7070':d.r==3?'#f8e9a8':null,fim=tint?(tc('f:cframe',tint)||fr):fr;
const lg=d.r==3&&lv<=1;if(tint){g.shadowColor=lg?'#fff1b8':tint;g.shadowBlur=pad*(lg?1.5:.9)}g.drawImage(fim,pad,pad,w,h);g.shadowBlur=0;if(lg)legFx(g,pad,w,h,s);
const ec=ELC[d.e]||'#b9b3c9',[bx,by]=P(125,125),[mx,my]=P(512,420);g.save();g.globalCompositeOperation='source-atop';const rg=g.createRadialGradient(mx,my,10,mx,my,420*s);rg.addColorStop(0,ec+'77');rg.addColorStop(1,ec+'00');g.fillStyle=rg;g.fillRect(bx,by,780*s,645*s);g.restore();
const mk=d.t=='b'?MOT[d.s]:(d.k=='heal'||d.k=='healp'||d.k=='hot')?'trank':null,[cx,cy]=P(512,490),bs=450*s;let drawn=0;
if(mk){const im=gi('f:mo_'+mk);if(im){const t=d.e&&d.e!='Neutral'?tc('f:mo_'+mk,ELC[d.e]):im,q=Math.min(bs/iw(im),bs/ih(im));g.drawImage(t||im,cx-iw(im)*q/2,cy-ih(im)*q/2,iw(im)*q,ih(im)*q);drawn=1}else ok=0}
if(!drawn)art(g,{def:d},cx,cy,bs*.7);
const tk=d.h?'h':d.t,ek=d.e||'Neutral',[tx,ty]=P(185,185),[ex,ey]=P(839,185);
if(aIco('t',tk)&&!gi('it:'+tk))ok=0;if(aIco('e',ek)&&!gi('ie:'+ek))ok=0;
if(!dIco(g,tk,'t',tx,ty,112*s)){g.fillStyle='#cfd8e8';tsym(g,d.t,tx,ty,36*s)}
if(!dIco(g,ek,'e',ex,ey,112*s)){g.font=Math.round(60*s)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(d.e?EI[d.e]:'○',ex,ey)}
g.textAlign='center';g.textBaseline='middle';const [nx,ny]=P(512,850);let fz=Math.round(66*s);g.font='bold '+fz+'px system-ui';while(fz>6&&g.measureText(d.n).width>630*s){fz--;g.font='bold '+fz+'px system-ui'}
if(!nt||fz>=10){g.lineWidth=Math.max(2,fz*.18);g.lineJoin='round';g.strokeStyle='#10141c';g.strokeText(d.n,nx,ny);g.fillStyle='#fff';g.fillText(d.n,nx,ny)}
const ls=[];if(!nt)d.d.split('|').forEach(t=>{g.font=Math.round(62*s)+'px system-ui';let cur='';t.split(' ').forEach(wd=>{const tr=cur?cur+' '+wd:wd;if(cur&&g.measureText(tr).width>700*s){ls.push(cur);cur=wd}else cur=tr});ls.push(cur)});
const lh=76*s,[tx0,ty0]=P(512,1135);g.fillStyle='#e6ecf5';ls.forEach((t,i)=>g.fillText(t,tx0,ty0+(i-(ls.length-1)/2)*lh));
const inf=(d.h?d.h+'-Sonder':TN[d.t]+(d.r?' · '+RN[d.r-1]:''))+(d.e?' · '+d.e:'')+(d.cd?' · CD '+d.cd+' s':'')+(lv>1?' · Gold +50 %':''),[ix,iy]=P(512,1352);let f2=Math.round(40*s);g.font=f2+'px system-ui';while(f2>6&&g.measureText(inf).width>720*s){f2--;g.font=f2+'px system-ui'}if(!nt){g.fillStyle=tint||'#9aa6ba';g.fillText(inf,ix,iy)}
cv._pad=pad;if(ok)CC[k]=cv;return cv}catch(e){return null}}

const CL={win:[125, 122, 794, 669],ti:[208, 190],ei:[712, 189],mc:[459,396],nm:[459,735],tx:[459,1020],inf:[459,1236],ms:350,is:104},MOTX={espd:'netz',eatk:'horn',rr:'mensch',roll:'mensch',rc:'stoppuhr',bann:'karten'},MOTK={die:'totenkopf',revive:'faecher',arrow:'eispfeil',bolt:'blitz',root:'wurzel',burn:'flamme',push:'wirbel',healp:'ring'},MOTR={gust:'tornado',ice:'eiskristall',tele:'funke',heal:'welle',rock:'fels',fire:'flammenspur'},MOT3={atk:'atk',hp:'hp',spd:'spd',arm:'arm'},HEROART={Verfall:'cb:art_Verfall',Entladung:'cb:art_Entladung'};
function cardCv(c,lv,w,nt){return cardCvNew(c,lv,w,nt)||cardCvOld(c,lv,w,nt)}
function cardCvNew(c,lv,w,nt){try{const d=c.def||c,rar=d.r||0,fk=rar==2?2:rar==3?3:1,fr=gi('f:cf'+fk);if(!fr)return null;const k='N'+d.n+'|'+lv+'|'+w+(nt?'n':'');if(CC[k])return CC[k];
const s=w/918,h=Math.round(1425*s),pad=Math.round(w*.05),cv=document.createElement('canvas');cv.width=w+2*pad;cv.height=h+2*pad;const g=cv.getContext('2d');let ok=1;const P=(x,y)=>[pad+x*s,pad+y*s];
const El=d.e||'Neutral',bn=rar||(d.h?3:2),bg=gi('cb:'+El+'_'+bn),[wx0,wy0,wx1,wy1]=CL.win,[bx,by]=P(wx0,wy0),bw=(wx1-wx0)*s,bh=(wy1-wy0)*s;
g.save();g.beginPath();g.rect(bx,by,bw,bh);g.clip();
const [cx,cy]=P(CL.mc[0],CL.mc[1]),bsz=CL.ms*s;let drawn=0;
if(d.h&&HEROART[d.n]){const ha=gi(HEROART[d.n]);if(ha){const sc=Math.max(bw/iw(ha),bh/ih(ha)),dw=iw(ha)*sc,dh=ih(ha)*sc;g.drawImage(ha,bx+(bw-dw)/2,by+(bh-dh)/2,dw,dh)}else{ok=0;g.fillStyle='#2a1a3a';g.fillRect(bx,by,bw,bh)}drawn=1}
else{
if(bg){const sc=Math.max(bw/iw(bg),bh/ih(bg)),dw=iw(bg)*sc,dh=ih(bg)*sc;g.drawImage(bg,bx+(bw-dw)/2,by-(dh-bh)*.7,dw,dh)}else{ok=0;g.fillStyle=ELC[El]||'#445';g.fillRect(bx,by,bw,bh)}
const rg=g.createRadialGradient(cx,cy,bsz*.1,cx,cy,bsz*.62);rg.addColorStop(0,'rgba(8,12,24,.42)');rg.addColorStop(1,'rgba(8,12,24,0)');g.fillStyle=rg;g.fillRect(bx,by,bw,bh);
const m3=d.t=='b'&&rar&&MOT3[d.s]?'f:mo3_'+MOT3[d.s]+'_'+rar:null,mk=d.s=='rfx'?MOTR[d.k]:d.t=='b'?(MOTX[d.s]||MOT[d.s]):(MOTK[d.k]||((d.k=='heal'||d.k=='healp'||d.k=='hot')?'trank':null));
if(m3){const im=gi(m3);if(im){const q=Math.min(bsz*1.15/iw(im),bsz*1.15/ih(im));g.drawImage(im,cx-iw(im)*q/2,cy-ih(im)*q/2,iw(im)*q,ih(im)*q);drawn=1}else ok=0}
else if(mk){const im=gi('f:mo_'+mk);if(im){const t=d.e&&d.e!='Neutral'?tc('f:mo_'+mk,ELC[d.e]):im,q=Math.min(bsz/iw(im),bsz/ih(im));g.drawImage(t||im,cx-iw(im)*q/2,cy-ih(im)*q/2,iw(im)*q,ih(im)*q);drawn=1}else ok=0}
}
if(!drawn)art(g,{def:d},cx,cy,bsz*.62);g.restore();
const tint=rar?null:d.h?'#8fb4ff':d.t=='s'?'#c9a8ff':d.t=='f'?'#ffb36b':null,fim=tint?(tc('f:cf1',tint)||fr):fr;if(lv>1){g.shadowColor='#ffd24a';g.shadowBlur=pad*1.1}g.drawImage(fim,pad,pad,w,h);g.shadowBlur=0;
const tk=d.h?'h':d.t,ek=d.e||'Neutral',[tx,ty]=P(CL.ti[0],CL.ti[1]),[ex,ey]=P(CL.ei[0],CL.ei[1]),isz=CL.is*s;
if(aIco('t',tk)&&!gi('it:'+tk))ok=0;if(aIco('e',ek)&&!gi('ie:'+ek))ok=0;
if(!dIco(g,tk,'t',tx,ty,isz)){g.fillStyle='#cfd8e8';tsym(g,d.t,tx,ty,isz*.32)}
if(!dIco(g,ek,'e',ex,ey,isz)){g.font=Math.round(isz*.55)+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(d.e?EI[d.e]:'○',ex,ey)}
g.textAlign='center';g.textBaseline='middle';const [nx,ny]=P(CL.nm[0],CL.nm[1]);let fz=Math.round(72*s);g.font='bold '+fz+'px system-ui';while(fz>6&&g.measureText(d.n).width>520*s){fz--;g.font='bold '+fz+'px system-ui'}
if(!nt||fz>=10){g.lineWidth=Math.max(2,fz*.18);g.lineJoin='round';g.strokeStyle='#10141c';g.strokeText(d.n,nx,ny);g.fillStyle='#fff';g.fillText(d.n,nx,ny)}
const ls=[];if(!nt)d.d.split('|').forEach(t=>{g.font=Math.round(66*s)+'px system-ui';let cur='';t.split(' ').forEach(wd=>{const tr=cur?cur+' '+wd:wd;if(cur&&g.measureText(tr).width>610*s){ls.push(cur);cur=wd}else cur=tr});ls.push(cur)});
const lh=80*s,[ex0,ey0]=P(CL.tx[0],CL.tx[1]);g.fillStyle='#e6ecf5';g.font=Math.round(66*s)+'px system-ui';ls.forEach((t,i)=>g.fillText(t,ex0,ey0+(i-(ls.length-1)/2)*lh));
const inf=(d.h?d.h+'-Sonder':TN[d.t]+(d.r?' · '+RN[d.r-1]:''))+(d.e?' · '+d.e:'')+(d.cd?' · CD '+d.cd+' s':'')+(lv>1?' · Gold +50 %':''),[ix,iy]=P(CL.inf[0],CL.inf[1]);let f2=Math.round(42*s);g.font=f2+'px system-ui';while(f2>6&&g.measureText(inf).width>610*s){f2--;g.font=f2+'px system-ui'}
if(!nt){g.fillStyle=lv>1?'#ffd24a':'#9aa6ba';g.fillText(inf,ix,iy)}
cv._pad=pad;if(ok)CC[k]=cv;return cv}catch(e){return null}}
function miniDraw(c,p){try{let fw=(p.h-4)*CF.w/CF.h;if(fw>p.w-2)fw=p.w-2;const fh=fw*CF.h/CF.w,cv=cardCv(c,c.lv||1,Math.round(fw*2),1);if(!cv)return 0;const pd=cv._pad/2;X.shadowBlur=0;X.drawImage(cv,-fw/2-pd,-fh/2-pd,cv.width/2,cv.height/2);return 1}catch(e){return 0}}
function cardURL(i,lv,w){try{const cv=cardCv(CARDS[i],lv,w);return cv?(cv._u||(cv._u=cv.toDataURL())):null}catch(e){return null}}
function bigNew(c,mx,my,ab,bw){try{const w=bw||(ab?150:190),cv=cardCv(c,c.lv||1,w*2);if(!cv)return 0;const p=cv._pad/2,fh=cv.height/2-2*p;let x=ab?mx:Math.min(W-w-10,mx+24),y=ab?my:Math.max(10,Math.min(H-10-fh,my-fh/2));X.drawImage(cv,x-p,y-p,cv.width/2,cv.height/2);return 1}catch(e){return 0}}
document.body.insertAdjacentHTML('beforeend',"<button id='mn' onclick='pz(1)'><i></i><i></i><i></i></button><div id='pm'><div id='pb'><h3>Pause</h3><button class='big' onclick='rst()'>Neustart</button><button class='big' onclick='giveUp()'>Aufgeben</button><button class='big go' onclick='pz(0)'>Weiter</button></div></div>");
document.body.insertAdjacentHTML('beforeend',"<div id='mp'><div id='mpb'><h3>Menü</h3><button class='big' onclick='mpo(0);show(\"set\")'>Einstellungen</button><button class='big' onclick='mpo(0);show(\"stats\")'>Statistik</button><button class='big' onclick='mpo(0);show(\"keys\")'>Steuerung</button><button class='big go' onclick='mpo(0)'>Schließen</button></div></div>");
$('mp').onclick=e=>{if(e.target==$('mp'))mpo(0)};
mbT();
function pz(v){PZ=v?1:0;$('pm').style.display=v?'flex':'none'}
function rst(){pz(0);SER={bo3:SER.bo3,pw:0,ew:0,rd:1,t:0};start(sel)}
function giveUp(){pz(0);if(P&&!win){win=E;run=0;endScr()}}
$('pm').onclick=e=>{if(e.target==$('pm'))pz(0)};
addEventListener('keydown',e=>{if(e.code=='Escape'&&P&&$('ov').style.display=='none'&&!win)pz(PZ?0:1)});
try{hubUI()}catch(e){}
requestAnimationFrame(loop);
