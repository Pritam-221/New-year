const $=s=>document.querySelector(s),show=e=>e.classList.remove('h'),hide=e=>e.classList.add('h');
const done=()=>{const l=$('#load');if(!l)return;l.style.opacity=0;setTimeout(()=>l.remove(),1000)};
addEventListener('load',done);setTimeout(done,5000);

/* music: uses music.mp3 if you add one, otherwise a soft built-in melody */
let on=false,ac,timer,n=0,mp3=new Audio('music.mp3'),noFile=false;mp3.loop=true;mp3.onerror=()=>noFile=true;
const notes=[261.6,329.6,392,523.3,220,261.6,329.6,440,174.6,220,261.6,349.2,196,246.9,293.7,392];
function tone(){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=notes[n++%16];
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+1.8);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+2)}
function synth(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();clearInterval(timer);timer=setInterval(tone,520)}
function music(v){on=v;$('#music').textContent=v?'⏸ Music':'▶ Music';
if(!v){mp3.pause();clearInterval(timer)}else if(noFile)synth();else mp3.play().catch(()=>{noFile=true;if(on)synth()})}
$('#music').onclick=()=>music(!on);

$('#see').onclick=()=>{music(true);['#ih','#msg','#see'].forEach(s=>hide($(s)));show($('#face'))};
$('#begin').onclick=()=>{hide($('#intro'));show($('#main'));scrollTo(0,0);resize()};

/* love counter, from 4 Feb 2025 00:00 India time */
const IST=19800000,S=new Date(Date.UTC(2025,1,4));
const add=m=>{const d=new Date(S);d.setUTCMonth(d.getUTCMonth()+m);return d};
function count(){const now=new Date(Date.now()+IST);let m=(now.getUTCFullYear()-2025)*12+now.getUTCMonth()-1;if(add(m)>now)m--;
let s=Math.floor((now-add(m))/1000);const v=[m/12|0,m%12,s/86400|0,s/3600%24|0,s/60%60|0,s%60];
$('#count').innerHTML=['Years','Months','Days','Hours','Minutes','Seconds'].map((l,i)=>`<div><b>${v[i]}</b>${l}</div>`).join('')}
count();setInterval(count,1000);

const caps=["Your smile is my favourite view.","Every picture holds a memory I never want to lose.","You make even my ordinary days extraordinary.","Every moment with you is a beautiful memory."];
for(let i=1;i<=12;i++)$('#garden').insertAdjacentHTML('beforeend',`<div class="mem"><div class="frame"><img loading="lazy" src="photo${String(i).padStart(2,'0')}.jpg" alt="Memory ${i}"></div><p class="s" style="font-size:2rem">${caps[(i-1)%4]}</p></div>`);
const io=new IntersectionObserver(a=>a.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{threshold:.2});
document.querySelectorAll('.mem').forEach(e=>io.observe(e));

/* letter */
const text=`My Dearest Gelhu,

As another year begins, I just want you to know that you are not simply a part of my life; you are one of the most beautiful reasons my life feels complete.

I don't know what the future has written for us, but I know what my heart wishes for. I want to see you smile in every chapter of my life. I want to hold your hand through every difficulty, celebrate every little happiness with you, and stand beside you even when the whole world feels difficult.

I don't promise that every day will be perfect, but I promise that my love will never stop trying to make your days beautiful.

I dream of building a beautiful home with you, a place where your laughter fills every corner, where your happiness matters the most, and where we create thousands of memories together.

I want to be your safe place when you are tired, your biggest supporter when you chase your dreams, and the shoulder you can always rest on.

Your smile is my favourite happiness. Your hand is where I find comfort. And your presence is something I never want to take for granted.

If I could make one wish for this New Year, it would be simple: May I get to love you in every season, through every change, and in every chapter that life gives us.

I don't just want another year with you, Gelhu. I want countless years, countless memories, countless smiles, and a lifetime of choosing you again and again.

Thank you for being my beautiful story.

Happy New Year, My Sweetheart, My Darling, My Gelhu.

I LOVE YOU MORE THAN WORDS COULD EVER EXPLAIN. ❤️

Forever Yours.

With all my love,
Your Forever Person ❤️`;
let i=0,tw;const chars=[...text];
function finish(){clearInterval(tw);$('#letter').textContent=text;hide($('#skip'));show($('#final'));resize()}
$('#env').onclick=()=>{if($('#env').classList.contains('open'))return;$('#env').classList.add('open');hide($('#tap'));
setTimeout(()=>{show($('#letter'));show($('#skip'));tw=setInterval(()=>{$('#letter').textContent+=chars[i++];if(i>=chars.length)finish()},40)},1300)};
$('#skip').onclick=finish;
$('#more').onclick=()=>{hide($('#more'));show($('#ans'));for(let k=0;k<8;k++)setTimeout(burst,k*300)};

/* sparkles, hearts, petals, fireworks */
const fx=$('#fx'),c=fx.getContext('2d');let W,H,P=[],F=[];
const rnd=(a,b)=>a+Math.random()*(b-a);
for(let k=0;k<70;k++)P.push({x:Math.random(),y:Math.random(),v:rnd(.0003,.0012),s:rnd(1,3),t:k%7});
function burst(){const x=rnd(.15,.85)*W,y=rnd(.12,.55)*H,h=rnd(0,360);for(let k=0;k<50;k++){const a=k/50*6.283,v=rnd(1.5,4.5);F.push({x,y,dx:Math.cos(a)*v,dy:Math.sin(a)*v,l:1,h})}}
const seen=e=>{const r=e.getBoundingClientRect();return r.height&&r.top<H*.5&&r.bottom>H*.5};
let last=0;function draw(t){c.clearRect(0,0,W,H);
P.forEach(p=>{p.y=(p.y+p.v)%1;const x=p.x*W+Math.sin(t/900+p.s*9)*14,y=p.y*H;c.globalAlpha=.75;
if(p.t==0){c.font=p.s*6+'px serif';c.fillText('❤️',x,y)}else if(p.t==1){c.fillStyle='#d92b5c';c.beginPath();c.ellipse(x,y,p.s*3,p.s*1.6,t/700+p.s,0,7);c.fill()}else{c.fillStyle='#ffd27a';c.fillRect(x,y,p.s,p.s)}});
if(seen($('#ny'))&&t-last>700){burst();last=t;$('#ny h1').animate([{transform:'scale(1.08)'},{transform:'scale(1)'}],600)}
F=F.filter(f=>f.l>0);F.forEach(f=>{f.x+=f.dx;f.y+=f.dy;f.dy+=.04;f.l-=.014;c.globalAlpha=Math.max(f.l,0);c.fillStyle=`hsl(${f.h},95%,68%)`;c.beginPath();c.arc(f.x,f.y,2.4,0,7);c.fill()});
c.globalAlpha=1;g3&&g3(t);requestAnimationFrame(draw)}

/* 3D roses, butterflies and rose heart */
let g3,ren,cam;
function resize(){W=fx.width=innerWidth;H=fx.height=innerHeight;if(ren){ren.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}}
try{
const T=THREE,sc=new T.Scene();cam=new T.PerspectiveCamera(50,1,.1,100);cam.position.z=12;
ren=new T.WebGLRenderer({canvas:$('#three'),alpha:true,antialias:true});ren.setPixelRatio(Math.min(devicePixelRatio,1.5));
sc.add(new T.AmbientLight(0xffffff,.55));const l=new T.DirectionalLight(0xffe0c0,.9);l.position.set(3,5,6);sc.add(l);
const pg=new T.SphereGeometry(1,8,6,0,2.2,.5,1.5),mats=[0xc0103c,0xff6fa5,0xe63968].map(col=>new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.6}));
function rose(m){const g=new T.Group();for(let k=0;k<11;k++){const p=new T.Mesh(pg,mats[m]);p.scale.setScalar(.2+k*.075);p.rotation.y=k*2.4;g.add(p)}g.rotation.x=1;return g}
const garden=new T.Group(),hg=new T.Group();sc.add(garden,hg);
const R=[];for(let k=0;k<14;k++){const r=rose(k%3);r.userData={side:k%2?1:-1,y:(k/14)*12-6,z:rnd(-4,0)};garden.add(r);R.push(r)}
const wing=new T.CircleGeometry(.22,10);wing.translate(.22,0,0);const wm=new T.MeshBasicMaterial({color:0xffd27a,side:T.DoubleSide,transparent:true,opacity:.85});
const B=[0,1,2,3,4].map(k=>{const b=new T.Group(),a=new T.Mesh(wing,wm),d=new T.Mesh(wing,wm);d.scale.x=-1;b.add(a,d);garden.add(b);return b});
for(let k=0;k<44;k++){const a=k/44*6.283,r=rose(k%4?0:2);r.position.set(16*Math.sin(a)**3,13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)+2,0);r.scale.setScalar(1.3);hg.add(r)}
g3=t=>{const vh=2*12*Math.tan(25*Math.PI/180),vw=vh*cam.aspect,s=t/1000;
garden.visible=seen($('#garden'))||seen($('#journey'));const bloom=Math.min(1,.25+Math.max(0,-$('#garden').getBoundingClientRect().top+H)/(H*2));
if(garden.visible){R.forEach((r,k)=>{const u=r.userData;r.position.set(u.side*vw*.48,u.y+Math.sin(s+k)*.3,u.z);r.scale.setScalar(bloom*.9);r.rotation.y=s*.2+k});
B.forEach((b,k)=>{b.position.set(Math.sin(s*.4+k*2)*vw*.4,Math.cos(s*.55+k)*4,1);const f=Math.sin(s*12+k)*1.1;b.children[0].rotation.y=f;b.children[1].rotation.y=-f})}
hg.visible=seen($('#final'));if(hg.visible){const r=$('#final').getBoundingClientRect(),px=Math.min(W*.86,H*.5,460);
hg.position.y=-(r.top+r.height/2-H/2)*vh/H;hg.scale.setScalar(px*vh/H/32*(1+.05*Math.max(0,Math.sin(s*4))));$('#heart').style.width=px*.58+'px'}
ren.render(sc,cam)};
}catch(e){console.warn('3D unavailable',e)}
addEventListener('resize',resize);resize();requestAnimationFrame(draw);
