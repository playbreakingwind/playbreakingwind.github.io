{
const $=i=>document.getElementById(i),R=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k;
const mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
let still=mem('bwa')?mem('bwa')=='0':matchMedia('(prefers-reduced-motion:reduce)').matches;const touch=matchMedia('(hover:none)').matches;
let lang='en',mOn=mem('bwm')!='0',sOn=mem('bws')!='0',up=false;
const on=()=>up&&(mOn||sOn);

// ---- what there is
const SIGNS='bowl launch whack golf conga hog dunk siege pools puck brick nap flush behind pinb derby hoops disc curl drop china skee roof gnm goose chick door four front crop hit ice land lawn omen pins pool8 fish soc splash stack sumo tpark valet volley wman wsec yell kick'.split(' '),SOON='big1 derb claw food tug atc pen dart'.split(' ');
const TOWNS=[['gust','Gustville',4120,12],['frost','Frostbite Falls',2206,3],['wages','Lost Wages',88400,41],['gulch','Dry Gulch',312,1],['wobbly','Wobbly World',19050,6],['yikes','New Yikes',804000,218],['area','Area 51½','???','??'],['atlan','Atlantish',5400,0],['grim','Grim Hollow',666,667],['moon','The Moon',14,2]];
const SONGS=['Half a Mind','The Way Back','Better Without You','Chevron Constellations','Midnight Arcade','Nothing Good After Midnight','Beautiful After Midnight','Silver in the Sun','Dead to Me','Don’t Need You (Tonight)','Stay Until Morning','Walk Away','Slow Collapse','I Almost Said It','Fuego & Fade','Luces & Sombras','Good For Nothing','No Plans (Sin Planes)','After Midnight','Kiss from the Creature'];
const SHOTS=['gbowl','gconga','gderby','ghog','gpinb','gsiege','gfront','ggoose'];
const CAST=[['cow','desk','right:3%;top:34px;width:clamp(120px,17vw,230px)',900],['gnome','games','left:2%;bottom:30%;width:clamp(56px,6vw,90px)',40],['porta','games','right:3%;top:40px;width:clamp(74px,9vw,130px)',1100],['penguin','towns','right:6%;top:60px;width:clamp(62px,7vw,104px)',350],['ufo','towns','right:22%;top:26px;width:clamp(84px,9vw,140px)',2400],['pig','stickers','right:4%;top:50px;width:clamp(92px,11vw,160px)',600],['sheep','music','right:4%;bottom:38%;width:clamp(70px,8vw,120px)',300],['taxi','trailer','left:4%;bottom:26px;width:clamp(100px,13vw,190px)',9800],['house','trailer','right:3%;top:34px;width:clamp(110px,13vw,190px)',240000],['cow2','price','right:5%;bottom:30px;width:clamp(120px,15vw,220px)',900],['piano','price','left:3%;top:26px;width:clamp(80px,9vw,130px)',4200],['loco','desk','left:44%;top:22px;width:clamp(90px,10vw,150px)',61000]];
const SAY={cow:269,cow2:269,penguin:5399,house:4765,porta:4509,piano:486,sheep:4251,pig:4252,ufo:964,letter:258,st:3288,sg:4745};

// ---- build it
const hang=(k,n)=>`<button class="sg" type="button" data-g="85" data-k="sg" style="--r:${R(-3.5,3.5).toFixed(1)}deg"><img src="a/s_${k}.webp" alt="" loading="lazy" width="380" height="330">${n?'<span class="soon" data-t="n_h"></span>':''}</button>`;$('signs').innerHTML=SIGNS.map(k=>hang(k)).join('');$('soon').innerHTML=SOON.map(k=>hang(k,1)).join('');
$('shots').innerHTML=SHOTS.map(k=>`<img src="a/g_${k}.webp" alt="" loading="lazy" width="440" height="956">`).join('');
$('sheet').innerHTML=Array.from({length:64},(_,i)=>`<div class="hole"><div class="st" data-g="5" data-k="st" style="--c:${i%8};--w:${i/8|0};--r:${R(-7,7).toFixed(1)}deg"></div></div>`).join('');
$('cov').innerHTML=SONGS.map((n,i)=>`<button type="button" aria-label="${n}" data-i="${i}" style="background-image:url(a/c${i}.webp)"></button>`).join('');
$('floor').innerHTML=['gnome','cow','penguin','mayor','pig','dave','bull'].map(k=>`<img src="a/o_${k}.webp" alt="" data-g="500" data-k="${k}">`).join('');
for(const[k,s,css,v]of CAST){const i=new Image();i.src=`a/o_${k}.webp`;i.alt='';i.className='prop';i.style.cssText=css;i.dataset.g=v;i.dataset.k=k;$(s).append(i)}
const wide=()=>innerWidth/innerHeight>=1;
const film=$('film');let fw=null;const reel=()=>{if(fw===wide())return;fw=wide();const n=fw?'hero_wide':'hero_tall';$('top').style.backgroundImage=`url(a/${n}.webp)`;film.poster=`a/${n}.webp`;if(!still){film.src=`a/${n}.mp4`;film.play().catch(()=>{})}};reel();

// ---- ten languages
const letters=(e,t)=>{e.setAttribute('aria-label',t);const cj=/[\u3040-\u30ff\u4e00-\u9fff]/.test(t);e.innerHTML='';for(const w of cj?[...t]:t.split(' ')){const s=document.createElement('span');s.className='wd';s.setAttribute('aria-hidden','true');for(const c of w){const l=document.createElement('span');l.className='l';l.textContent=c;l.dataset.g=18;l.dataset.k='letter';s.append(l)}e.append(s);if(!cj)e.append(' ')}};
const speak=l=>{lang=T[l]?l:'en';const t=T[lang];document.documentElement.lang=lang;drop_all();for(const e of document.querySelectorAll('[data-t]')){const v=t[e.dataset.t]??T.en[e.dataset.t];'letters'in e.dataset?letters(e,v):e.textContent=v}
 const c=t.cr.map(x=>{const s=document.createElement('span');s.textContent=x;return s.outerHTML}).join('');$('crawl').innerHTML=c+c+c+c;
 const row=([a,b])=>{const x=document.createElement('dt'),y=document.createElement('dd');x.textContent=a;y.textContent=b;return[x,y]};$('bill').replaceChildren(...t.bill.flatMap(row));$('tot').replaceChildren(...row(t.tot));
 const nf=new Intl.NumberFormat(lang);$('ts').innerHTML=TOWNS.map(([k,n,a,b])=>{const f=v=>typeof v=='number'?nf.format(v):v;return`<div class="tn" data-v="${k}" style="background-image:url(a/t_${k}.webp)"><div><b>${n}</b>${t.pop} <s>${f(a)}</s> <span>${f(b)}</span></div></div>`}).join('');for(const e of $('ts').children)io.observe(e);
 {const v=$('tv2'),u=`a/tr_${lang=='es'||T.es&&lang.startsWith('es')?'es':lang}.mp4`;if(v.getAttribute('src')!=u){v.pause();v.src=u;v.load()}}$('lang').value=lang;$('ty').textContent='';money();try{localStorage.setItem('bwl',lang)}catch(e){}};
$('lang').innerHTML=LANGS.map(([k,n])=>`<option value="${k}">${n}</option>`).join('');$('lang').onchange=e=>speak(e.target.value);

// one town at a time comes to life
const io=new IntersectionObserver(L=>{for(const x of L){const e=x.target,v=e.querySelector('video');if(x.isIntersecting&&!still){if(!v){const q=document.createElement('video');Object.assign(q,{muted:true,loop:true,playsInline:true,src:`a/t_${e.dataset.v}.mp4`});e.prepend(q);q.play().catch(()=>{})}else v.play().catch(()=>{})}else if(v)v.pause()}},{threshold:.6});

// ---- sound. A browser stays quiet until somebody touches the page, then Half a Mind starts and keeps going round
const au=new Audio(),mus=new Audio();let cur=0;
let ac=null,wg=null,fxb=null,fxl={},fxn=0,fxt=0;
const fxGo=()=>{if(ac){ac.state!='running'&&ac.resume();return}try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();ac.resume();
 fetch('a/fx.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((y,n)=>{const p=ac.decodeAudioData(b,y,n);p&&p.catch&&p.catch(n)})).then(b=>{fxb=b;wg=ac.createGain();wg.gain.value=0;wg.connect(ac.destination);const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopStart=FX.wind[0];s.loopEnd=FX.wind[0]+FX.wind[1];s.connect(wg);s.start(0,FX.wind[0])}).catch(()=>{})};
// one of the game's own sounds: never the same take twice, never a pile-up
const fx=(k,v=.6,rate=1)=>{if(!up||!sOn||!fxb||!FX[k]||fxn>8)return;const n=ac.currentTime;if(n-fxt<.05)return;fxt=n;const L=FX[k];let i=Math.random()*L.length|0;if(L.length>1&&i==fxl[k])i=(i+1)%L.length;fxl[k]=i;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=fxb;s.playbackRate.value=rate*R(.92,1.09);g.gain.value=v;s.connect(g);g.connect(ac.destination);fxn++;s.onended=()=>{fxn--;g.disconnect()};s.start(0,L[i][0],L[i][1])};
const SPK='<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>',ic=(h)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${h}</svg>`;
const snd=()=>{const o=on();$('snd').innerHTML=ic(SPK+(o?'<path d="M16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>':'<path d="M17 9.500l5 5M22 9.500l-5 5"/>'));$('snd').setAttribute('aria-pressed',o);$('snd').setAttribute('aria-label',o?'Turn sound off':'Turn sound on');
 $('mot').innerHTML=ic(`<path d="M3.500 5c5 2.800 12 2.800 17 0M6.500 10.300c3.500 1.900 8.500 1.900 11.500 0M9 15.300c2 1.100 4.500 1.100 6 0M11.300 19.800h1.700"/>${still?'<path d="M3 21L21 3"/>':''}`);$('mot').setAttribute('aria-pressed',!still);$('mot').setAttribute('aria-label',still?'Turn motion on':'Turn motion off');
 $('w_m').setAttribute('aria-pressed',mOn);$('w_s').setAttribute('aria-pressed',sOn);$('w_a').setAttribute('aria-pressed',!still)};
const begin=()=>{up=true;if(sOn)fxGo();if(mOn&&mus.paused)spin(cur);snd()};
const keep=()=>{mem('bwm',mOn?1:0);mem('bws',sOn?1:0)};
const hush=()=>{if(!mOn)stop();if(!sOn){au.pause();mus.volume=.8}};
const wake=e=>{if(up||!mOn&&!sOn||e.target.closest&&e.target.closest('#snd,#w_m,#w_s,#tv,#tv2,#cov,#disc,#hit'))return;if(e.type=='touchend'&&ac==null&&navigator.userActivation&&!navigator.userActivation.isActive)return;begin()};
addEventListener('click',wake);addEventListener('touchend',wake,{passive:true});addEventListener('keydown',wake);
$('snd').onclick=()=>{if(on()){mOn=sOn=false;keep();hush();snd()}else{mOn=sOn=true;keep();begin();say(0,1)}};
$('w_m').onclick=()=>{mOn=!mOn;keep();hush();mOn?begin():snd()};
$('w_s').onclick=()=>{sOn=!sOn;keep();hush();if(sOn){begin();setTimeout(fx,500,'duck',.7)}else snd()};
// ---- Gail and Buck. The words always show, the voice only when it is wanted
const cap=$('cap');let ct=0,last=0;
const say=(id,force)=>{const q=LINES[id];if(!q||!force&&performance.now()-last<5200)return;last=performance.now();const g=q[0]=='D';cap.firstElementChild.textContent=g?'GAIL WINDS, ANCHOR':'BUCK WILDER, SPORTS';cap.lastElementChild.textContent=q[1];cap.classList.add('on');clearTimeout(ct);const b=$(g?'gail':'buck');$('gail').classList.remove('talk');$('buck').classList.remove('talk');b.classList.add('talk');setTimeout(()=>b.classList.remove('talk'),q[2]*1000);ct=setTimeout(()=>cap.classList.remove('on'),q[2]*1000+1500);if(up&&sOn){au.src=`a/v${id}.mp3`;au.volume=1;mus.volume=.25;au.play().catch(()=>{});au.onended=()=>mus.volume=.8}};
const deck={};const line=w=>{const a=deck[w]&&deck[w].length?deck[w]:deck[w]=Object.keys(LINES).filter(k=>LINES[k][0]==w).sort(()=>Math.random()-.5);return a.pop()};
const ask=w=>{if(!sOn){sOn=true;keep()}if(!up)begin();else fxGo();snd();say(line(w),1)};
$('gail').onclick=$('askg').onclick=()=>ask('D');$('buck').onclick=$('askb').onclick=()=>ask('B');

// ---- the jukebox, and everybody on the floor
let bi=0;const lab=$('lab'),stop=()=>{mus.pause();$('disc').classList.remove('go')};
const show=i=>{cur=i;lab.style.backgroundImage=`url(a/c${i}.webp)`;$('song').textContent=SONGS[i];[...$('cov').children].forEach((b,k)=>b.classList.toggle('on',k==i))};
// Half a Mind plays whole, round and round. The rest are 30 second previews, then it's back to Half a Mind where it left off
let at0=0;const spin=i=>{up=true;if(i!=cur||!mus.src){if(cur==0&&mus.src)at0=mus.currentTime;show(i);mus.loop=i==0;mus.src=`a/m${i}.mp3`;if(i==0&&at0>1)mus.addEventListener('loadedmetadata',()=>{mus.currentTime=at0},{once:true})}bi=0;mus.volume=.8;const p=mus.play();p&&p.catch(()=>{if(mus.paused&&!mus.ended){$('disc').classList.remove('go')}});$('disc').classList.add('go')};show(0);
const pickS=i=>{if(!mOn){mOn=true;keep()}if(sOn)fxGo();spin(i);snd()};
mus.onended=()=>{bi=0;mOn?spin(0):$('disc').classList.remove('go')};
$('cov').onclick=e=>{const b=e.target.closest('button');b&&pickS(+b.dataset.i)};$('disc').onclick=()=>{if(mus.paused)pickS(cur);else{mOn=false;keep();stop();snd()}};$('disc').setAttribute('aria-label','Play or pause');
$('hit').onclick=()=>{!still&&$('disc').animate([{transform:'translate(0)'},{transform:'translate(-14px,6px) rotate(-4deg)'},{transform:'translate(9px,-4px) rotate(3deg)'},{transform:'none'}],280);let i;do i=Math.random()*20|0;while(i==cur);pickS(i);fx('crash',.55);setTimeout(()=>say(6315),500)};
const beat=n=>{if(still)return;const o={duration:300,easing:'cubic-bezier(.2,.7,.4,1)'};[...$('floor').children].forEach((e,i)=>{if(e.classList.contains('gone'))return;const s=(i+n)%2?1:-1;e.animate([{transform:'scale(1.07,.9)'},{transform:`translateY(-16%) rotate(${s*9}deg) scale(.96,1.06)`,offset:.45},{transform:`rotate(${s*3}deg)`}],o)});const c=$('cov').children[cur];c&&c.animate([{transform:'scale(1.16)'},{transform:'none'}],260);lab.animate([{transform:'scale(1.08)'},{transform:'none'}],240)};

// ---- the tornado. That's you
const sky=$('sky'),cv=$('tor'),W=touch?225:300,H=touch?322:430,SC=Math.min(1,devicePixelRatio||1);cv.width=W*SC||1;cv.height=H*SC||1;cv.style.width=W+'px';cv.style.height=H+'px';
const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});let uT,uL,uK;
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(o));return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform float t,k;uniform vec2 l;
 float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float f(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
 vec4 side(float dx,float y,float w,float d){float z=sqrt(max(0.,1.-dx*dx))*d,a=atan(dx,z),sp=t*(2.2+2.6*(1.-y)),q=f(vec2(a*1.25-sp+y*3.6,y*5.2+a*.55)),s=f(vec2(a*3.4-sp*1.5+y*8.,y*13.));float e=1.-smoothstep(.55+.35*q,1.,abs(dx));float lit=.5+.5*(-dx*.75+z*.45);vec3 c=mix(vec3(.05,.17,.38),vec3(.17,.50,.86),q*1.25);c=mix(c,vec3(.80,.94,1.),pow(s,2.2)*1.35*(.35+lit));c*=.50+.85*lit;float al=clamp(e*(.50+.95*q)*w,0.,1.);return vec4(c*al,al);}
 void main(){float y=v.y,x=(v.x-.5)*${(W/H).toFixed(3)}*2.;y=(y-.05)/.95;float bend=sin(y*3.4-t*1.7)*.055*y+sin(y*7.+t*2.3)*.012,c=bend+l.x*y*y*.42,r=.035+.10*y+.50*pow(clamp(y,0.,1.),2.35);r*=1.+.06*sin(y*16.-t*5.)+.09*(n(vec2(y*9.-t*3.,t))-.5);float top=1.-smoothstep(.80,1.,y+.10*n(vec2(x*7.+t*1.6,t))),bot=smoothstep(-.03,.05,y),dx=(x-c)/r;vec4 o=vec4(0);if(abs(dx)<1.){vec4 b=side(dx,y,top*bot*.75,-1.),a=side(dx,y,top*bot,1.);o=a+b*(1.-a.a);}
 float m=exp(-pow((x-c)/(r+.10),2.)*1.6)*(1.-smoothstep(.0,.9,y))*.18*top;o+=vec4(.30,.55,.85,1.)*m*(1.-o.a);
 float gx=(x-bend)*2.4,gy=(y+.01)*8.5,d=f(vec2(gx*2.6-t*2.6*sign(x+.001),gy*1.1-t*1.2)),g=smoothstep(1.,.15,length(vec2(gx*(.95),gy*.62-.30))+.75*(1.-d)-.25)*(.60+.4*k);o=mix(o,vec4(vec3(.50,.45,.40)*(.55+.8*d),1.)*g+o*(1.-g),step(0.,y+.06));gl_FragColor=o*smoothstep(0.,.045,v.y);}`));
 gl.linkProgram(pr);gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);uT=gl.getUniformLocation(pr,'t');uL=gl.getUniformLocation(pr,'l');uK=gl.getUniformLocation(pr,'k')}
let tx=innerWidth*.16,ty=innerHeight*.80,vx=0,vy=0,lx=0,ly=0,mx=null,my=null,mt=-9,sy=scrollY,sv=0,t0=performance.now(),T_=0,nx=0,dmg=0,drag=null;
const AIR=[];let HID=[];
const fmt=()=>new Intl.NumberFormat(lang,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(dmg);
function money(){$('dmg').textContent=fmt()}
function drop_all(){for(const a of AIR)a.n.remove();AIR.length=0;for(const h of HID)h.e.classList.remove('gone');HID=[]}
const S_=e=>{let z=1;for(let p=e;p&&p!=document.body;p=p.parentElement)z=1;return z};
const NZ={cow:['moo',.85],cow2:['moo',.85],bull:['moo',.85,.8],pig:['pig',.6],sheep:['sheep',.7],penguin:['duck',.8],gnome:['bonk',.6],mayor:['bonk',.6],dave:['bonk',.6],house:['woodB',.8],porta:['splash',.6],taxi:['honk',.55],loco:['horn',.5],piano:['crash',.8],ufo:['zap',.4],st:['slap',.35]},noise=k=>{const z=NZ[k];if(z)return fx(...z);const q=Math.random();if(k=='letter')fx(...(q<.34?['wood',.45]:q<.56?['glass',.4]:q<.66?['duck',.55]:q<.8?['thock',.5]:['fling',.4]));else fx(...(q<.4?['metal',.45]:q<.75?['glass',.5]:['crash',.5]))};
const grab=e=>{const r=e.getBoundingClientRect();if(!r.width)return;const n=e.cloneNode(true),cs=getComputedStyle(e);n.removeAttribute('id');n.classList.add('fl');n.style.cssText+=`;width:${r.width}px;height:${r.height}px;font:${cs.font};color:${cs.color};text-shadow:${cs.textShadow};right:auto;bottom:auto;left:0;top:0;line-height:1`;
 sky.append(n);e.classList.add('gone');noise(e.dataset.k);const k=e.dataset.k,free=e.classList.contains('free');HID.push({e,t:T_+(k=='letter'?R(5,8):k=='sg'?R(9,14):free?1e9:R(14,20))});dmg+=+e.dataset.g;money();
 const big=Math.max(r.width,r.height);AIR.push({n,w:r.width,h:r.height,x:r.left+r.width/2,y:r.top+r.height/2,a:Math.atan2(0,r.left+r.width/2-tx),y0:r.top+r.height/2-ty,u:0,life:R(3.4,6.5),s:R(2.6,4.2),ht:R(.18,.80),rt:0,rs:R(-3,3),f:0,sc:Math.min(1,150/big),fo:0});
 if(SAY[k]!=null&&!grab['_'+k]&&dmg>60){grab['_'+k]=1;say(SAY[k])}else if(Math.random()<.05)say(pick([1,1654,258,669,2087,4745]))};
const hurl=(px,py)=>{if(AIR.length)fx('whoosh',.5);for(const a of AIR)if(!a.f){const d=Math.atan2(a.y-py||-1,a.x-px||1);a.f=1;a.vx=Math.cos(d)*R(700,1300);a.vy=-R(500,1100)}};
addEventListener('pointermove',e=>{if(e.pointerType=='touch'&&!e.isPrimary)return;mx=e.clientX;my=e.clientY;mt=T_},{passive:true});
addEventListener('touchmove',e=>{mx=e.touches[0].clientX;my=e.touches[0].clientY;mt=T_},{passive:true});
addEventListener('pointerdown',e=>{mx=e.clientX;my=e.clientY;mt=T_;if(e.target.closest('button,a,select,.st,video'))return;hurl(tx,ty-120)});
for(const w of['signs','soon'])$(w).addEventListener('click',e=>{const b=e.target.closest('.sg');if(!b||b.classList.contains('gone'))return;b.classList.remove('sw');void b.offsetWidth;b.classList.add('sw');fx('creak',.4);b.nn=(b.nn||0)+1;if(b.nn>1||Math.random()<.35){b.nn=0;setTimeout(()=>{const r=b.getBoundingClientRect();if(b.classList.contains('gone'))return;grab(b);const a=AIR[AIR.length-1];a.f=1;a.vx=R(-90,90);a.vy=R(-120,0);a.g=1},420)}});
const fin=(h)=>{h.e.classList.remove('gone');h.e.classList.add('bk');setTimeout(()=>h.e.classList.remove('bk'),600)};
$('fix').onclick=()=>{fx('cheer',.5);for(const a of AIR)a.n.remove();AIR.length=0;HID.forEach((h,i)=>setTimeout(fin,i*25,h));HID=[];for(const s of document.querySelectorAll('.free')){const o=s.home;s.classList.remove('free');s.style.left=s.style.top='';o.append(s)}const d0=dmg,q=performance.now(),f=()=>{const k=Math.min(1,(performance.now()-q)/1100);dmg=Math.round(d0*(1-k));money();k<1&&requestAnimationFrame(f)};f();$('ty').textContent=T[lang].ty;say(8663,1)};

// ---- it folds. Drag it shut or press the button, let go and it snaps open and throws something
{const F=$('fold'),[lh,rh]=F.querySelectorAll('.hf'),li=lh.firstElementChild,ri=rh.firstElementChild,lp=li.firstElementChild,rp=ri.firstElementChild,K=['cow','pig','sheep','cow2','penguin','gnome','bull'];let an=0,ca=0,n=-1,k=0,d=null,bs=0;
const scr=()=>{n=(n+1)%6;lp.style.backgroundImage=rp.style.backgroundImage=`url(a/d${n}.webp)`},set=v=>{an=v;lh.style.transform=`rotateY(${v*.5}deg)`;rh.style.transform=`rotateY(${-v*.5}deg)`;li.style.setProperty('--dk',Math.min(.75,v/190));ri.style.setProperty('--dk',Math.min(.75,v/190))};
const to=(v,ms,e)=>new Promise(y=>{const a0=an,q=performance.now(),my=++ca;(function f(){if(my!=ca)return y(0);const u=Math.min(1,(performance.now()-q)/ms);set(a0+(v-a0)*e(u));u<1?requestAnimationFrame(f):y(1)})()});
const snap=async()=>{const pw=Math.min(1,an/120);fx('whoosh',.6);fx('thock',.5);const p=to(0,still?1:230,u=>{const c=2.4;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)});if(pw>.25){const r=F.getBoundingClientRect(),c=K[k++%7],e=document.createElement('img');e.src=`a/o_${c}.webp`;e.alt='';if(still)return;const z=Math.min(170,r.width*.34);e.className='fl';e.style.cssText=`width:${z}px;height:${z}px;object-fit:contain`;sky.append(e);fx(...(NZ[c]||['bonk',.5]));
 AIR.push({n:e,w:z,h:z,x:r.left+r.width/2,y:r.top+r.height*.45,a:0,y0:0,u:0,life:5,s:3,ht:.4,rt:0,rs:R(4,8)*(Math.random()<.5?-1:1),f:1,sc:1,fo:0,vx:R(160,520)*(Math.random()<.5?-1:1)*pw,vy:-R(900,1250)*Math.max(.6,pw)})}await p};
const fold=async()=>{if(bs)return;bs=1;fx('creak',.5);if(still){scr();bs=0;return}await to(128,430,u=>u*u*(3-2*u));await new Promise(y=>setTimeout(y,170));scr();await snap();bs=0};
$('foldb').onclick=fold;F.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();fold()}};
F.addEventListener('pointerdown',e=>{if(bs)return;e.stopPropagation();const r=F.getBoundingClientRect();ca++;d={id:e.pointerId,x:e.clientX,s:e.clientX<r.left+r.width/2?1:-1,w:r.width,m:0};try{F.setPointerCapture(e.pointerId)}catch(_){}});
F.addEventListener('pointermove',e=>{if(!d||e.pointerId!=d.id)return;const q=(e.clientX-d.x)*d.s;if(!d.m&&q>8){d.m=1;fx('creak',.4)}if(d.m)set(Math.max(0,Math.min(150,q/d.w*330)))});
const end=e=>{if(!d||e.pointerId!=d.id)return;const m=d.m;d=null;if(!m){if(e.type=='pointerup')fold();return}bs=1;if(an>70)scr();snap().then(()=>bs=0)};F.addEventListener('pointerup',end);F.addEventListener('pointercancel',end);scr();set(0);
let once=0;new IntersectionObserver(L=>{if(L[L.length-1].isIntersecting&&!once&&!still){once=1;setTimeout(fold,700)}},{threshold:.75}).observe(F)}

// ---- peel a sticker, throw it, it sticks
$('sheet').addEventListener('pointerdown',down);document.addEventListener('pointerdown',e=>{if(e.target.classList.contains('free'))down(e)});
function down(e){const s=e.target.closest('.st');if(!s||s.classList.contains('gone')||drag)return;e.preventDefault();const r=s.getBoundingClientRect();if(!s.classList.contains('free')){s.home=s.parentElement;const z=s.offsetWidth;s.style.setProperty('--z',z+'px');document.body.append(s);s.classList.add('free')}
 const w=s.offsetWidth;s.classList.add('up');fx('thock',.35);drag={s,w,px:e.clientX,py:e.clientY,vx:0,vy:0,t:performance.now(),id:e.pointerId};put(s,e.clientX+scrollX-w/2,e.clientY+scrollY-w/2);s.style.transform=`rotate(${R(-14,14)}deg) scale(1.25)`;try{s.setPointerCapture(e.pointerId)}catch(_){}
 const mv=q=>{if(q.pointerId!=drag.id)return;const n=performance.now(),d=Math.max(8,n-drag.t);drag.vx=mix(drag.vx,(q.clientX-drag.px)/d*1000,.5);drag.vy=mix(drag.vy,(q.clientY-drag.py)/d*1000,.5);drag.px=q.clientX;drag.py=q.clientY;drag.t=n;put(s,q.clientX+scrollX-w/2,q.clientY+scrollY-w/2)},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);const d=drag;drag=null;let x=d.px+scrollX-w/2,y=d.py+scrollY-w/2,a=d.vx,b=d.vy,l=performance.now();const sp=Math.hypot(a,b),f=()=>{const n=performance.now(),q=Math.min(.04,(n-l)/1000);l=n;a*=Math.exp(-5*q);b*=Math.exp(-5*q);x+=a*q;y+=b*q;if(x<0||x>document.documentElement.clientWidth-w)a*=-.6;x=clamp(x,0,document.documentElement.clientWidth-w);y=clamp(y,70,document.documentElement.scrollHeight-w);put(s,x,y);s.style.transform=`rotate(${(x*.7)%40-20}deg) scale(${1+.25*Math.min(1,Math.hypot(a,b)/500)})`;if(Math.hypot(a,b)>25)requestAnimationFrame(f);else{s.classList.remove('up');s.style.transform=`rotate(${R(-16,16)}deg)`;dmg+=5;money();if(!down.n||Math.random()<.16)say(down.n?3308:3288);down.n=1;fx('slap',.6)}};f()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
function put(s,x,y){s.style.left=x+'px';s.style.top=y+'px'}

// ---- the sign at the bottom is the game's own: eighteen lights that catch, drop out and change gas by themselves. Tap it and lightning does
const logo=$('logo');let sgV=false,sgL=false;new IntersectionObserver(L=>{sgV=L[L.length-1].isIntersecting;if(sgV&&!sgL&&!still){sgL=true;const s=document.createElement('script');s.src='a/sign.js';s.onload=()=>{window.SIGN&&SIGN.mount(logo,{onBolt:k=>fx('zap',.25+.25*k),onCatch:()=>fx('thock',.12,1.5)})};document.head.append(s)}},{rootMargin:'300px'}).observe(logo);
logo.onclick=()=>{if(still||!window.SIGN||!SIGN.ok)return;SIGN.bolt(1)};
// ---- every frame
const near=()=>{if(AIR.length>=(touch?7:11)||drag)return;const act=T_-mt<2.2||Math.abs(sv)>260;if(!act)return;const B=ty,X=tx;let best=null,bd=1e9;for(const e of document.querySelectorAll('[data-g]:not(.gone)')){if(e.classList.contains('fl'))continue;const r=e.getBoundingClientRect();if(r.bottom<56||r.top>innerHeight||!r.width)continue;const x=r.left+r.width/2,y=r.top+r.height/2,d=Math.hypot(x-X,(y-(B-70))*.62)-Math.min(60,r.width*.3);if(d<(touch?82:96)&&d<bd){bd=d;best=e}}if(best)grab(best)};
const tick=n=>{const dt=Math.min(.05,(n-t0)/1000);t0=n;T_+=dt;const W0=innerWidth,H0=innerHeight;
 sv=mix(sv,(scrollY-sy)/Math.max(dt,.008),.25);sy=scrollY;$('nav').classList.toggle('on',scrollY>H0*.6);
 if(!mus.paused&&BEATS[cur]){const b=BEATS[cur],c=mus.currentTime*1000;if(c<(b[bi-1]||0)-200)bi=0;while(bi<b.length&&b[bi]<=c){if(c-b[bi]<160)beat(bi);bi++}}
 if(sgV&&!still&&window.SIGN&&!SIGN.dead)SIGN.step(dt);
 if(wg)wg.gain.value=mix(wg.gain.value,up&&sOn&&!still&&!document.hidden?.07+.55*Math.min(1,Math.hypot(vx,vy)/900+Math.abs(sv)/5000):0,1-Math.exp(-dt*5));
 if(gl&&!still){let gx,gy;if(T_-mt<(touch?1.5:4)&&mx!=null){gx=mx;gy=my+(touch?-10:46)}else{const s=Math.sin(T_*.5);gx=W0*(touch?.95:.90)+s*W0*.05;gy=H0*(scrollY<H0*.5&&!touch?.62:.90)+Math.sin(T_*.83)*16;if(touch&&scrollY+H0>document.documentElement.scrollHeight-60){gx=W0*.5+s*W0*.16;gy=H0-34}}gy=clamp(gy,190,H0+10);
  const k=touch?5:4.2;vx=mix(vx,(gx-tx)*k,1-Math.exp(-dt*9));vy=mix(vy,(gy-ty)*k,1-Math.exp(-dt*9));tx+=vx*dt;ty+=vy*dt;lx=mix(lx,clamp(-vx/1100,-.9,.9),1-Math.exp(-dt*6));cv.style.transform=`translate3d(${(tx-W/2).toFixed(1)}px,${(ty-H*.955).toFixed(1)}px,0)`;
  gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(uT,T_);gl.uniform2f(uL,lx,0);gl.uniform1f(uK,Math.min(1,Math.hypot(vx,vy)/500));gl.drawArrays(gl.TRIANGLES,0,3);
  if((nx-=dt)<0){nx=touch?.16:.11;near()}
  for(let i=AIR.length-1;i>=0;i--){const a=AIR[i];a.u=Math.min(1,a.u+dt*1.7);let z=1,s;if(a.f){a.vy+=1500*dt;a.x+=a.vx*dt;a.y+=a.vy*dt;a.rt+=a.rs*dt*2.4;z=9;s=a.sc*(a.g?1:1.05);if(a.g)s=1;if(a.y>H0+200||a.x<-300||a.x>W0+300){if(a.g||a.k)fx(pick(['crash','glass','wood','metal','moo','duck']),a.g?.7:.35);a.n.remove();AIR.splice(i,1);continue}}
   else{a.a+=a.s*dt*(1.5-.5*a.ht);const y=a.ht,r=W*.5*(.20+.34*y+.62*y*y)+a.w*a.sc*.16,px=tx+lx*-0+lx*y*y*H*.24+Math.cos(a.a)*r,py=ty-24-y*H*.80+Math.sin(a.a)*r*.20,e=a.u*a.u*(3-2*a.u);a.x=mix(a.x,px,e*.35+.02+(a.u>=1?.6:0));a.y=mix(a.y,py,e*.35+.02+(a.u>=1?.6:0));a.rt+=a.rs*dt;const q=Math.sin(a.a);z=q>0?9:2;s=mix(1,a.sc*(.86+.20*q),e);a.life-=dt;if(a.life<0){a.f=1;if(Math.random()<.5)fx('whoosh',.3);a.k=Math.random()<.45;a.vx=-Math.sin(a.a)*R(500,1000);a.vy=-R(350,850)}}
   a.n.style.zIndex=z;a.n.style.transform=`translate3d(${(a.x-a.w/2).toFixed(1)}px,${(a.y-a.h/2).toFixed(1)}px,0) rotate(${a.rt.toFixed(2)}rad) scale(${s.toFixed(3)})`}
  for(let i=HID.length-1;i>=0;i--)if(HID[i].t<T_&&!drag){const h=HID.splice(i,1)[0];if(!h.e.classList.contains('free'))fin(h)}}
 requestAnimationFrame(tick)};
const motion=v=>{still=!v;mem('bwa',v?1:0);document.documentElement.classList.toggle('still',still);if(still){drop_all();film.pause();for(const q of document.querySelectorAll('#ts video'))q.pause()}else{fw=null;reel();for(const e of $('ts').children){io.unobserve(e);io.observe(e)}}snd()};
$('mot').onclick=$('w_a').onclick=()=>motion(still);document.documentElement.classList.toggle('still',still);snd();
addEventListener('resize',reel);let held=false;document.addEventListener('visibilitychange',()=>{t0=performance.now();if(document.hidden){held=!mus.paused;mus.pause();au.pause();ac&&ac.suspend()}else{ac&&up&&sOn&&ac.resume();if(held)mus.play().catch(()=>{})}});
// the trailer speaks the page's language. One film at a time, and the music waits for both
let tvh=false;const TV=[$('tv'),$('tv2')];for(const v of TV){v.addEventListener('pause',()=>setTimeout(()=>{if(tvh&&mOn&&up&&TV.every(q=>q.paused)){tvh=false;spin(cur)}},60));v.addEventListener('play',()=>{for(const q of TV)if(q!=v)q.pause();tvh=tvh||!mus.paused;stop();au.pause();cap.classList.remove('on')})}
let l0='';try{l0=localStorage.getItem('bwl')||''}catch(e){}const nl=navigator.language||'en';speak(l0||(T[nl]?nl:/^zh/.test(nl)?(/TW|HK|Hant/.test(nl)?'zh-Hant':'zh-Hans'):/^pt/.test(nl)?'pt-BR':T[nl.slice(0,2)]?nl.slice(0,2):'en'));
requestAnimationFrame(tick);setTimeout(()=>say(0),1600);setTimeout(()=>say(1),7600);
}
