'use strict';
function PM(o){return new THREE.MeshPhongMaterial(Object.assign({shininess:0,specular:0x000000},o))}
const MP={on:0,host:0,id:'',hid:'',code:'',name:'Player',ws:null,peers:{},players:[],df:1,nid:1,adn:1,pt:0,zt:0,tt:0,ZM:{}};
const $=i=>document.getElementById(i),M=Math,R=M.random,cl=(v,a,b)=>M.max(a,M.min(b,v)),lp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},p2=n=>String(n).padStart(2,'0');
const LG=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},LS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let S=Object.assign({vol:.7,mus:.5,sfx:.8,sens:1,csens:1,pix:1,res:100,gfx:2,mob:0,fps:0},LG('dz_set2',{}));if(!LG('dz_set2',null)&&matchMedia('(pointer:coarse)').matches){S.pix=1;S.res=75;S.gfx=1}
let PR=Object.assign({lvl:1,xp:0,cl:{}},LG('dz_prof',{}));
const need=l=>500*l;
const DFS=[{ag:.8,hp:.7,rs:1.3,dr:.7,dm:.7,zs:.55},{ag:1,hp:1,rs:1,dr:1,dm:1,zs:.85},{ag:1.25,hp:1.5,rs:.7,dr:1.3,dm:1.4,zs:1.05}];
let G=null,D=DFS[1],mode='intro',UI=null,FB=0;
const isM=()=>S.mob==1||(S.mob==0&&matchMedia('(pointer:coarse)').matches);
// ---------- audio (procedural)
let AC,mg,mu,sf,nb;
function ainit(){if(AC){AC.state=='suspended'&&AC.resume();return}try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
mg=AC.createGain();mu=AC.createGain();sf=AC.createGain();mu.connect(mg);sf.connect(mg);mg.connect(AC.destination);
nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
const w=AC.createBufferSource();w.buffer=nb;w.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=380;const g=AC.createGain();g.gain.value=.1;w.connect(f);f.connect(g);g.connect(sf);w.start();
[55,58.3,82.4].forEach(fr=>{const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=fr;const l=AC.createBiquadFilter();l.frequency.value=170;const gg=AC.createGain();gg.gain.value=.12;o.connect(l);l.connect(gg);gg.connect(mu);o.start()});avol()}
function avol(){if(!AC)return;mg.gain.value=S.vol;mu.gain.value=S.mus;sf.gain.value=S.sfx}
function nz(d,fq,g,ty,fe){if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource();s.buffer=nb;const f=AC.createBiquadFilter();f.type=ty||'lowpass';f.frequency.setValueAtTime(fq,t);if(fe)f.frequency.exponentialRampToValueAtTime(fe,t+d);const v=AC.createGain();v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(v);v.connect(sf);s.start();s.stop(t+d)}
function tn(fr,d,g,ty,fe){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator();o.type=ty||'sine';o.frequency.setValueAtTime(fr,t);if(fe)o.frequency.exponentialRampToValueAtTime(fe,t+d);const v=AC.createGain();v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v);v.connect(sf);o.start();o.stop(t+d)}
const SSND=[[.18,3000],[.4,1500],[.15,4000],[.45,1800],[.1,3500],[.3,2200],[0,0],[.55,1100],[.17,2600],[.14,3300],[.09,3800]];
const SND={ui:()=>tn(660,.08,.15,'square'),shot:i=>{const s=SSND[i]||[.2,2500];if(s[0])nz(s[0],s[1],.7,'lowpass',200)},breath:b=>{nz(.3+.2*b,lp(900,1500,b),lp(.03,.16,b),'bandpass',lp(500,800,b));setTimeout(()=>nz(.4,700,lp(.02,.11,b),'bandpass',350),340)},rel:()=>{nz(.05,3000,.3,'highpass');setTimeout(()=>nz(.07,2000,.3,'highpass'),450)},step:()=>nz(.08,500,.14),door:()=>nz(.35,300,.4,'lowpass',80),boom:()=>nz(1.3,1200,1,'lowpass',40),grow:()=>tn(90+R()*40,.7,.25,'sawtooth',45),hit:()=>tn(200,.1,.3,'square',80),lvl:()=>[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tn(f,.35,.2,'triangle'),i*130)),loot:()=>tn(900,.1,.15,'triangle',1300),hurt:()=>nz(.2,800,.5)};
['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,ainit));
setInterval(()=>{if(!AC||mode!='play'||UI)return;if(dayF>.5){if(R()<.5){tn(2400+R()*900,.07,.05,'sine',3600);setTimeout(()=>tn(3000,.06,.05,'sine',3800),120)}}else if(R()<.6)for(let i=0;i<5;i++)setTimeout(()=>tn(4300,.03,.015,'square'),i*60)},1500);
// ---------- data
const WP=[{n:'COLT PISTOL',mg:12,dm:28,rt:.28,au:0,pl:1,sp:.012,rc:.5,rg:90,am:'ammo_p',rl:1.1},{n:'SHOTGUN',mg:6,dm:14,rt:.85,au:0,pl:8,sp:.07,rc:1.4,rg:35,am:'ammo_s',rl:2.2},{n:'ASSAULT RIFLE',mg:30,dm:20,rt:.1,au:1,pl:1,sp:.02,rc:.35,rg:110,am:'ammo_a',rl:1.8},{n:'SNIPER RIFLE',mg:5,dm:130,rt:1.1,au:0,pl:1,sp:.002,rc:1.2,rg:230,am:'ammo_h',rl:2.4},{n:'MACHINE PISTOL',mg:25,dm:13,rt:.07,au:1,pl:1,sp:.035,rc:.25,rg:70,am:'ammo_p',rl:1.5},{n:'MAGNUM',mg:6,dm:62,rt:.55,au:0,pl:1,sp:.01,rc:.9,rg:100,am:'ammo_p',rl:2},{n:'COMBAT KNIFE',mg:0,dm:40,rt:.5,au:0,pl:0,sp:0,rc:.3,rg:2.6,am:'none',rl:0,melee:1},{n:'DOUBLE-BARREL',mg:2,dm:20,rt:.45,au:0,pl:12,sp:.09,rc:2.0,rg:28,am:'ammo_s',rl:2.6},{n:'AK-47',mg:30,dm:28,rt:.12,au:1,pl:1,sp:.03,rc:.5,rg:120,am:'ammo_a',rl:2.0},{n:'GLOCK 17',mg:17,dm:20,rt:.14,au:0,pl:1,sp:.015,rc:.3,rg:80,am:'ammo_p',rl:1.0},{n:'MP5',mg:30,dm:15,rt:.075,au:1,pl:1,sp:.028,rc:.2,rg:80,am:'ammo_p',rl:1.7},{n:'RPG-7',mg:1,dm:0,rt:1.6,au:0,pl:1,sp:0,rc:1.5,rg:160,am:'ammo_r',rl:3,rpg:1},{n:'PICKAXE',mg:0,dm:0,rt:.45,au:0,pl:1,sp:0,rc:0,rg:3.5,am:'none',rl:0,melee:1,pick:1}];
const WI=['pistol','shotgun','rifle','hunter','smg','magnum','knife','dbl','ak','glock','mp5','rpg','pick_i'],AR=[{n:'BASIC VEST',r:.25,dur:60},{n:'TACTICAL VEST',r:.4,dur:100},{n:'MILITARY ARMOR',r:.55,dur:150},{n:'LEATHER CLOTHING',r:.2,dur:50},{n:'WOODEN ARMOR',r:.3,dur:80},{n:'IRON ARMOR',r:.5,dur:140}];
const IT={pistol:['Weapons','Colt Pistol','🔫','Reliable sidearm. 12-round magazine.'],shotgun:['Weapons','Shotgun','💥','Devastating up close. 6 shells.'],rifle:['Weapons','Assault Rifle','🔫','Automatic fire. 30 rounds.'],hunter:['Weapons','Sniper Rifle','🎯','Long-range sniper. 5 rounds. RIGHT MOUSE to zoom.'],
dbl:['Weapons','Double-Barrel','💥','Two huge blasts. 2 shells, slow reload.'],ak:['Weapons','AK-47','🔫','Hard-hitting assault rifle with strong recoil.'],glock:['Weapons','Glock 17','🔫','Fast semi-auto pistol. 17 rounds.'],mp5:['Weapons','MP5','🔫','Controllable SMG, uses pistol ammo.'],knife:['Weapons','Hands / Sword','✊','Punch with bare hands, or swing your best sword. Hits from behind deal triple damage. Key 7.'],smg:['Weapons','Machine Pistol','🔫','Rapid fire, uses pistol ammo. 25 rounds.'],magnum:['Weapons','Magnum','🔫','Heavy revolver, uses pistol ammo. 6 rounds.'],steak:['Food','Steak','🥩','Restores 40 hunger.'],chips:['Food','Chips','🍟','Restores 12 hunger.'],cola:['Water','Energy Drink','🥤','Restores 20 thirst and full stamina.'],adrenaline:['Medical Supplies','Adrenaline','⚡','+30 health and infinite stamina for 25s.'],repair:['Materials','Armor Repair Kit','🛠️','Repairs 50 armor durability.'],ammo_p:['Ammunition','Pistol Rounds','•','Ammo for Colt, Machine Pistol and Magnum.'],ammo_s:['Ammunition','Shotgun Shells','•','Ammo for the Shotgun.'],ammo_a:['Ammunition','Rifle Rounds','•','Ammo for the Assault Rifle.'],ammo_h:['Ammunition','Sniper Rounds','•','Ammo for the Sniper Rifle.'],
apple:['Food','Apple','🍎','Restores 15 hunger.'],banana:['Food','Banana','🍌','Restores 18 hunger.'],cake:['Food','Cake','🍰','Restores 30 hunger.'],bread:['Food','Bread','🍞','Restores 25 hunger.'],juice:['Water','Juice','🧃','Restores 28 thirst.'],syringe:['Medical Supplies','Healing Injection','💉','Restores 45 health instantly.'],food:['Food','Canned Food','🥫','Restores 35 hunger.'],water:['Water','Water Bottle','💧','Restores 40 thirst.'],bandage:['Medical Supplies','Bandage','🩹','Restores 25 health.'],medkit:['Medical Supplies','Medkit','🧰','Restores 70 health.'],
vest1:['Armor','Basic Vest','🦺','25% damage reduction, 60 durability.'],vest2:['Armor','Tactical Vest','🦺','40% damage reduction, 100 durability.'],vest3:['Armor','Military Armor','🛡️','55% damage reduction, 150 durability.'],
grenade:['Grenades','Grenade','💣','Area damage. G to equip, click to throw.'],battery:['Batteries','Battery','🔋','Restores 60 flashlight power.'],katana:['Weapons','Katana','⚔️','Premium blade. Melee 95 damage.'],rgb_knife:['Weapons','RGB Knife','🌈','Glowing RGB blade. Melee 120 damage.'],lancer:['Weapons','Lancer','🔱','Long lance. Melee 85 damage.'],spear_knife:['Weapons','Spear Knife','🔱','Spear-tip knife. Melee 80 damage.'],round_knife:['Weapons','Round-Grip Knife','🔪','Round grip. Melee 60 damage.'],scythe_m:['Weapons','Battle Scythe','🌾','Heavy scythe. Melee 75 damage.'],axe_m:['Weapons','Battle Axe','🪓','Heavy axe. Melee 88 damage.'],soup:['Food','Vegetable Soup','🍲','Restores hunger and thirst.'],stew:['Food','Hearty Stew','🥘','A big meal. Restores lots of hunger.'],rpg:['Weapons','RPG-7','🚀','Rocket launcher. Explodes and hurts zombies and animals in a wide area. Ammo: RPG rockets.'],ammo_r:['Ammunition','RPG Rocket','🚀','Ammo for the RPG-7.'],material:['Materials','Scrap Materials','🔩','Scrap metal. Used for crafting.'],wood:['Materials','Wood','🪵','Chopped from trees (face a tree, press E). Used for crafting.'],ore:['Materials','Iron Ore','⛏️','Mined from iron deposits with a stone pickaxe or better. Smelt it into ingots.'],stone:['Materials','Stone','🪨','Mined with a pickaxe. Used for stone tools.'],coal:['Materials','Coal','⚫','Fuel for smelting. Dug up with a shovel or mined.'],ingot:['Materials','Iron Ingot','🧱','Smelted from iron ore and coal.'],fiber:['Materials','Plant Fiber','🌿','Cut from tall grass with a scythe.'],leather:['Materials','Leather','🟫','From cows and pigs.'],chicken:['Food','Chicken Meat','🍗','Restores 22 hunger.'],pork:['Food','Pork','🥓','Restores 30 hunger.'],axe_w:['Tools','Wooden Axe','🪓','Chops trees faster (1 wood per swing).'],axe_s:['Tools','Stone Axe','🪓','2 wood per swing.'],axe_i:['Tools','Iron Axe','🪓','3 wood per swing.'],pick_w:['Tools','Wooden Pickaxe','⛏️','Mines stone.'],pick_s:['Tools','Stone Pickaxe','⛏️','Mines stone faster and iron ore.'],pick_i:['Tools','Iron Pickaxe','⛏️','Best mining yield.'],shovel_w:['Tools','Wooden Shovel','⚒️','Dig the ground (E) for coal and scrap. 40% success.'],shovel_s:['Tools','Stone Shovel','⚒️','Dig success 60%.'],shovel_i:['Tools','Iron Shovel','⚒️','Dig success 80%.'],sword_w:['Tools','Wooden Sword','🗡️','Melee damage 30. Used automatically in slot 7.'],sword_s:['Tools','Stone Sword','🗡️','Melee damage 46.'],sword_i:['Tools','Iron Sword','🗡️','Melee damage 70.'],scythe_s:['Tools','Stone Scythe','🌾','Cuts tall grass for plant fiber.'],scythe_i:['Tools','Iron Scythe','🌾','More fiber per cut.'],cloth_leather:['Armor','Leather Clothing','🧥','20% damage reduction, 50 durability.'],cloth_wood:['Armor','Wooden Armor','🪵','30% damage reduction, 80 durability.'],cloth_iron:['Armor','Iron Armor','🛡️','50% damage reduction, 140 durability.'],key:['Keys','Old Key','🗝️','Opens nothing you have found yet.']};
const CATS=['Weapons','Tools','Ammunition','Food','Water','Medical Supplies','Armor','Grenades','Batteries','Materials','Keys'];
const LT=[['food',8],['apple',12],['banana',12],['cake',6],['bread',10],['water',14],['juice',8],['steak',7],['chips',8],['cola',8],['bandage',10],['syringe',8],['adrenaline',3],['medkit',4],['battery',22],['ammo_p',16],['ammo_s',10],['ammo_a',14],['ammo_h',12],['material',18],['wood',9],['ore',9],['repair',4],['grenade',6],['vest1',4],['vest2',2],['vest3',1],['key',1]];
const AM={ammo_p:[12,20],ammo_s:[6,10],ammo_a:[25,40],ammo_h:[5,8],battery:[1,3]};
const LC=[['Village',0,0,40],['Hospital',-62,8,26],['Library',-30,-75,20],['Watchtower',80,-90,18],['Campsite',-70,-80,16],['Lake',180,-60,24],['Cave',-190,-30,14],['Old Bridge',60,0,14],['Trader',8,-10,9],['Police Station',-20,60,20],['Gas Station',45,-55,18],['Church',-120,60,20],['Farm',110,-20,22],['Bunker',-150,170,16],['Fire Station',-100,-20,20],['Bus Station',-30,115,22],['Metro Entrance A',30,40,14],['Metro Entrance B',-100,-90,14],['Metro Tunnels',540,0,45]];
const OB=[['LOOT 3 CONTAINERS',()=>G.lc>=3],['FIND THE LIBRARY',()=>G.disc.Library],['CRAFT A SHOTGUN OR RIFLE',()=>G.inv.shotgun||G.inv.rifle||G.inv.hunter],['KILL 10 ZOMBIES',()=>G.kills>=10],['REACH THE WATCHTOWER',()=>G.disc.Watchtower],['FIND THE CAMPSITE',()=>G.disc.Campsite],['KILL 25 ZOMBIES',()=>G.kills>=25],['EQUIP A TACTICAL VEST OR BETTER',()=>G.arm&&G.arm.t>=1],['EXPLORE THE CAVE',()=>G.disc.Cave],['SURVIVE THE FINAL NIGHT',()=>G.fin]];
const OBL=[0,'Library',0,0,'Watchtower','Campsite',0,0,'Cave',0];
const ZT={n:{hp:60,sp:1.8,dm:10,det:22,sc:1,c:0x5d6b4a},r:{hp:40,sp:4.4,dm:8,det:30,sc:.95,c:0x8a4a3a},b:{hp:260,sp:1.5,dm:28,det:20,sc:1.55,c:0x4a4e57,cd:1.7},h:{hp:90,sp:3.4,dm:16,det:34,sc:1.05,c:0x15181e},e:{hp:35,sp:3.0,dm:0,det:26,sc:1.15,c:0x6a9a3a},p:{hp:50,sp:2.0,dm:12,det:30,sc:1,c:0x8aa83a},c:{hp:30,sp:5.2,dm:9,det:24,sc:.62,c:0x5a4a3a},o:{hp:180,sp:2.3,dm:20,det:24,sc:1.1,c:0x3a4a30},y:{hp:1000,sp:2.7,dm:38,det:40,sc:2.1,c:0x4a1a1a,cd:1.5}};for(const k in ZT){ZT[k].hp=Math.round(ZT[k].hp*1.5);ZT[k].dm=Math.round(ZT[k].dm*1.3)}
// ---------- profile / xp
function addXP(n){PR.xp+=n;let up=0;while(PR.xp>=need(PR.lvl)){PR.xp-=need(PR.lvl);PR.lvl++;up=1}LS('dz_prof',PR);if(up){const e=$('lu');e.innerHTML='LEVEL UP!<br><small>LEVEL '+PR.lvl+'</small>';e.className='on';SND.lvl();setTimeout(()=>e.className='',3200)}}
function award(k,xp,l){const c=PR.cl[G.sid]||(PR.cl[G.sid]={});if(c[k])return;c[k]=1;G.xpe+=xp;addXP(xp);note('+'+xp+' XP  '+l,'x')}
function note(t,c){const d=document.createElement('div');d.textContent=t;if(c)d.className=c;const n=$('nt');n.appendChild(d);while(n.children.length>5)n.removeChild(n.firstChild);setTimeout(()=>d.remove(),3500)}
const op=i=>$(i).style.display='flex',cp=i=>$(i).style.display='none';
// ---------- state
const mk=d=>({v:2,sid:Date.now(),df:d,t:8,hp:100,sta:100,hun:90,thi:90,bat:100,arm:null,cur:6,fl:0,inv:{knife:1,pick_i:1},mag:[12,0,0,0,0,0,0,0,0,0,0,1,0],nav:null,disc:{},op:{},od:{},nd:0,kills:0,items:0,xpe:0,fin:0,lc:0,pos:null,sl:0});
const validG=s=>s&&typeof s=='object'&&s.v==2&&s.inv&&typeof s.t=='number'&&typeof s.hp=='number'&&Array.isArray(s.mag)&&s.mag.length>=4&&s.disc&&s.op&&s.od;
const dayN=()=>M.min(10,M.floor((G.t-6)/24)+1);
function showMenu(){mode='menu';UI=null;$('c').style.display='none';$('hud').style.display='none';$('vg').style.display='none';$('mc').style.display='none';op('menu');['pause','inv','map','vic','dead','set','shop','about','mp'].forEach(cp);const s=LG('dz_save',null),ok=validG(s);$('bc').textContent='CONTINUE GAME'+(ok?'  (DAY '+p2(M.min(10,M.max(1,M.floor((s.t-6)/24)+1)))+')':'');
$('pl').textContent='PLAYER LEVEL: '+p2(PR.lvl);$('px').textContent='XP: '+PR.xp+' / '+need(PR.lvl);$('pb').style.width=PR.xp/need(PR.lvl)*100+'%';$('pn').textContent='XP TO NEXT LEVEL: '+(need(PR.lvl)-PR.xp);$('ps').textContent='SURVIVAL PROGRESS: '+(ok?s.nd:0)+' / 10 DAYS';$('pc').textContent='CAMPAIGN: '+(!ok?'NOT STARTED':s.fin?'COMPLETED':'IN PROGRESS')}
function toMenu(){if(MP.on||MP.code)mpLeave();if(mode=='play'&&G&&G.hp>0&&UI!='dead')save(1);exitLock();cp('menu');showMenu()}
function startNew(d){cp('diff');G=mk(d);begin();setTimeout(()=>note('PUNCH TREES (E) FOR WOOD. PRESS X OR THE CRAFT BUTTON TO CRAFT.','l'),2500)}
function loadG(){const s=LG('dz_save',null);if(!validG(s)){localStorage.removeItem('dz_save');note(s?'OLD SAVE (INCOMPATIBLE). START A NEW GAME.':'NO SAVED GAME FOUND','w');showMenu();return}G=Object.assign(mk(s.df),s);while(G.mag.length<11)G.mag.push(0);if(!G.inv.knife)G.inv.knife=1;cp('dead');begin()}
function save(q){if(MP.on){if(!q)note('SAVING IS DISABLED IN MULTIPLAYER','w');return}G.pos=[pl.x,pl.y,pl.z,yaw,pit];LS('dz_save',G);if(!q)note('GAME SAVED')}
function begin(){try{if(isM()){const e=document.documentElement;(e.requestFullscreen?e.requestFullscreen():Promise.reject()).then(()=>screen.orientation.lock('landscape')).catch(()=>{})}}catch(e){}D=DFS[G.df];cp('menu');['pause','inv','map','vic','dead','set','shop','about','mp'].forEach(cp);ZS.slice().forEach(rmZ);FX.forEach(f=>scene.remove(f.m));FX.length=0;GR.forEach(g=>scene.remove(g.m));GR.length=0;ACID.forEach(a=>scene.remove(a.m));ACID.length=0;ADM.forEach(m=>scene.remove(m));ADM.length=0;AIRD.length=0;for(let i=IA.length-1;i>=0;i--)if(IA[i].ad)IA.splice(i,1);lastNT=NT;aim=0;crh=0;spB=0;dashT=0;tg('aim',0);tg('crouch',0);IA.forEach(a=>{if(a.t=='door'){a.o=0;a.g.rotation.y=0;a.c.on=true}});
pl.x=BS[0][0]-9;pl.z=BS[0][1]-1;yaw=M.PI;pit=0;if(G.pos){[pl.x,pl.y,pl.z,yaw,pit]=G.pos}pl.y=GY(pl.x,pl.z);pl.vy=0;rl=0;fcd=0;showGM();
$('c').style.display='block';$('vg').style.display='block';$('hud').style.display='block';mode='play';UI=null;mctl();rs();spawnAnimals();if(!MP.on||MP.host){for(let i=0;i<3;i++)spawnZ(true);for(const a of IZ)for(let i=0;i<M.round(a.n*D.ag*1.25);i++)spawnIn(a)}NAV=null;NB.forEach(m=>m.visible=false);if(NBM)NBM.visible=false;if(G.nav&&G.nav.length==2&&pl.x<=440)setNav(G.nav[0],G.nav[1],1);runT=0;bre=0;cs=4.2;reLock();ainit();if(!G.pos){note('YOU WAKE UP IN THE HOSPITAL. SEARCH THE BOXES!','x');note('THE VILLAGER SELLS SUPPLIES FOR BATTERIES.','x')}}
function mctl(){$('mc').style.display=(EDIT||(mode=='play'&&isM()))?'block':'none'}
function die(){if(UI=='dead')return;UI='dead';exitLock();if(MP.on){$('dl').textContent='RESPAWN';$('dl').disabled=false;$('dl').onclick=respawn}else{$('dl').textContent='LOAD LAST SAVE';$('dl').onclick=loadG;$('dl').disabled=!validG(LG('dz_save',null))}op('dead')}
function respawn(){G.hp=100;G.sta=100;G.hun=M.max(G.hun,50);G.thi=M.max(G.thi,50);const b=BS[0];pl.x=b[0]-9+R()*4;pl.z=b[1]-1+R()*4;pl.y=GY(pl.x,pl.z);pl.vy=0;UI=null;cp('dead');reLock();note('YOU RESPAWNED AT THE HOSPITAL','x')}
function quit(){try{window.close()}catch(e){}op('quit')}
// ---------- settings
const SET=[['vol','Master Volume',0,1,.05],['mus','Music Volume',0,1,.05],['sfx','Sound Effects Volume',0,1,.05],['sens','Mouse Sensitivity',.2,3,.1],['csens','Camera Sensitivity (touch)',.3,3,.1],['pix','Pixelation Level',1,6,1],['res','Resolution %',50,100,25]];
function sel(k,n,o){return '<label>'+n+'<select onchange="sv(\''+k+'\',this.value)">'+o.map((t,i)=>'<option value='+i+(S[k]==i?' selected':'')+'>'+t+'</option>').join('')+'</select></label>'}
function rSet(){let h='';for(const[k,n,a,b,s]of SET)h+='<label>'+n+' <b id=v_'+k+'>'+S[k]+'</b><input type=range min='+a+' max='+b+' step='+s+' value='+S[k]+' oninput="sv(\''+k+'\',this.value)"></label>';$('setbk').innerHTML=mode=='play'?'&#10005; BACK TO GAME':'&#10005; BACK';$('sl').innerHTML=h+sel('gfx','Graphics Quality',['LOW','MEDIUM','HIGH'])+sel('mob','Mobile Controls',['AUTO','ON','OFF'])+sel('fps','FPS Counter',['OFF','ON'])+'<button class=b onclick="openEd()">CUSTOMIZE MOBILE CONTROLS</button>'}
function applyFps(){$('fps').style.display=S.fps?'block':'none';$('hd').style.left=S.fps?'88px':'12px';$('hd').style.top='calc(8px + env(safe-area-inset-top,0px))'}
const LAYK='dz_lay_compact_v2',EDS=()=>[...document.querySelectorAll('#mc .mb'),$('joy'),$('sb')],lid=b=>b.dataset.a||b.id;
let selectedControl=null;
function setSelectedControl(b){if(selectedControl)selectedControl.classList.remove('selected');selectedControl=b;if(b)b.classList.add('selected')}
function setControlScale(b,v){const z=cl(+v||1,.76,1.36);b.dataset.scale=z.toFixed(2);b.style.transform='scale('+z.toFixed(2)+')';b.style.transformOrigin='center center'}
function resizeSelected(delta){if(!selectedControl){note('TAP A CONTROL FIRST');return}const z=cl((+(selectedControl.dataset.scale||1))+delta,.76,1.36);setControlScale(selectedControl,z);dirty=1}
function applyLay(l){for(const b of EDS()){const p=l[lid(b)];if(p){const x=Array.isArray(p)?p[0]:p.x,y=Array.isArray(p)?p[1]:p.y,z=Array.isArray(p)?1:(p.s||1);b.style.right='auto';b.style.bottom='auto';b.style.left=x+'%';b.style.top=y+'%';if(z!==1)setControlScale(b,z)}}clampB()}
function loadLay(){EDS().forEach(b=>{if(b.dataset.def===undefined)b.dataset.def=b.getAttribute('style')||''});const l=LG(LAYK,null);if(l)applyLay(l)}
function clampB(){const mc=$('mc'),W_=mc.clientWidth,H_=mc.clientHeight;if(!W_||!H_)return;for(const b of EDS()){if(!b.style.left)continue;const x=cl(b.offsetLeft,0,M.max(0,W_-b.offsetWidth)),y=cl(b.offsetTop,0,M.max(0,H_-b.offsetHeight));b.style.left=(x/W_*100)+'%';b.style.top=(y/H_*100)+'%'}}
function dragInit(){for(const b of EDS()){b.addEventListener('pointerdown',e=>{if(!EDIT)return;e.preventDefault();setSelectedControl(b);try{b.setPointerCapture(e.pointerId)}catch(_){}b._d={sx:e.clientX,sy:e.clientY,x:b.offsetLeft,y:b.offsetTop}});
b.addEventListener('pointermove',e=>{if(!EDIT||!b._d)return;const dx=e.clientX-b._d.sx,dy=e.clientY-b._d.sy,gx=ROT()?dy:dx,gy=ROT()?-dx:dy,mc=$('mc'),W_=mc.clientWidth,H_=mc.clientHeight,x=cl(b._d.x+gx,0,M.max(0,W_-b.offsetWidth)),y=cl(b._d.y+gy,0,M.max(0,H_-b.offsetHeight));b.style.right='auto';b.style.bottom='auto';b.style.left=(x/W_*100)+'%';b.style.top=(y/H_*100)+'%';dirty=1});
b.addEventListener('pointerup',()=>{b._d=null});b.addEventListener('pointercancel',()=>{b._d=null})}}
function askC(m,fn){$('cedm').textContent=m;$('cy').onclick=()=>{$('cedc').style.display='none';fn()};$('cedc').style.display='flex'}
function openEd(){if(EDIT)return;EDIT=1;dirty=0;cp('set');$('mc').style.display='block';$('mc').classList.add('edit');$('cedbar').style.display='block';clampB()}
function exitEd(){EDIT=0;$('mc').classList.remove('edit');$('cedbar').style.display='none';mctl();op('set')}
function revertLay(){for(const b of EDS()){b.removeAttribute('style');delete b.dataset.scale;b.classList.remove('selected')}setSelectedControl(null)}
function edSave(){const l={},mc=$('mc'),W_=mc.clientWidth||1,H_=mc.clientHeight||1;for(const b of EDS())l[lid(b)]={x:b.offsetLeft/W_*100,y:b.offsetTop/H_*100,s:+(b.dataset.scale||1)};LS(LAYK,l);dirty=0;applyLay(l);note('CONTROL LAYOUT SAVED','x')}
function edReset(){askC('RESET ALL CONTROLS TO THE COMPACT DEFAULT LAYOUT?',()=>{for(const b of EDS()){b.removeAttribute('style');delete b.dataset.scale;b.classList.remove('selected')}setSelectedControl(null);try{localStorage.removeItem(LAYK)}catch(e){}dirty=0;clampB();note('COMPACT DEFAULT LAYOUT RESTORED')})}
function edBack(){if(dirty)askC('LEAVE WITHOUT SAVING? YOUR CHANGES WILL BE LOST.',()=>{revertLay();dirty=0;exitEd()});else exitEd()}
function setBack(){if(mode=='play')closeUI();else cp('set')}
function sv(k,v){S[k]=+v;const e=$('v_'+k);if(e)e.textContent=v;LS('dz_set2',S);avol();applyFps();if(renderer){rs();applyQ()}mctl()}
// ---------- world data
let sd=(parseInt(localStorage.getItem('dz_seed')||'1337',10)||1337);const rr=()=>{sd=(sd+0x6D2B79F5)|0;let t=M.imul(sd^sd>>>15,1|sd);t=t+M.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const WR=300,VX=2.5,NC=240,RV=z=>60+35*M.sin(z/55);
const BS=[[-62,8,34,22,9,'hosp',4,12],[-30,-75,26,16,7,'lib',0,3],[-18,-12,7,6,3,'house',1,2],[15,-14,7,6,3,'house',1,2],[-14,18,7,6,3,'house',1,2],[18,16,7,6,3,'house',1,2],[0,-28,8,6,3,'house',1,2],[3,34,7,6,3,'house',0,2],[32,0,7,6,3,'house',1,2],[-34,-30,7,6,3,'house',0,2],
[-120,-40,7,6,3,'cabin',1,2],[110,60,7,6,3,'cabin',1,2],[160,30,7,6,3,'cabin',1,2],[-100,150,7,6,3,'cabin',1,2],[-170,-110,7,6,3,'cabin',1,2],[5,-130,7,6,3,'cabin',1,2],[110,-130,7,6,3,'cabin',1,2],[-150,100,7,6,3,'cabin',1,2],[130,140,7,6,3,'cabin',1,2],[-60,-170,7,6,3,'cabin',1,2],[150,-150,7,6,3,'cabin',1,2],[-190,-30,8,8,3.4,'cave',0,2],[-20,60,16,12,5,'police',0,5],[45,-55,14,10,4,'gas',0,3],[-120,60,14,18,8,'church',0,4],[110,-20,18,12,6,'farm',0,4],[-150,170,12,12,4,'bunker',0,5],[-100,-20,22,14,6,'fire',0,4],[-30,115,22,14,4,'bus',0,3],[30,40,8,8,3.5,'metro',0,1],[-100,-90,8,8,3.5,'metro',0,1]];
const FL=[[80,-90,8,8],[-70,-80,10,10],[60,0,22,4]],LK=[180,-60],TI=BS.length,TRX=8.5,TRZ=-10;
const ST=BS.map(b=>[b[0],b[1],b[2]+1,b[3]+1]).concat(FL);
const RDS=[[0,0,-62,12],[0,0,-30,-70],[0,0,60,0],[60,0,110,60],[60,0,160,30],[0,0,5,-130],[0,0,-120,-40],[-120,-40,-170,-110],[0,0,-100,150],[0,0,32,0],[110,60,130,140],[5,-130,110,-130]];
function bH(x,z){const r=M.hypot(x,z);let h=3+M.sin(x*.021)*M.cos(z*.026)*2.5+M.sin(x*.07+z*.05)*1.1+M.cos(z*.09-x*.04)*.8+M.sin(x*.008+1)*M.cos(z*.01)*3;h=lp(1.5,h,ss(28,55,r));return h+M.pow(M.max(0,(r-235)/50),2)*26}
ST.forEach(s=>s.y=M.round(bH(s[0],s[1])));
function H(x,z){let h=bH(x,z);for(const s of ST){const d=M.max(M.abs(x-s[0])-s[2]/2,M.abs(z-s[1])-s[3]/2);if(d<7)h=lp(h,s.y,1-ss(0,7,d))}h-=7*M.exp(-M.pow(x-RV(z),2)/30);const q=M.hypot(x-LK[0],z-LK[1]);return h-7*M.exp(-M.pow(q/22,2))}
const BR=ST[TI+2].y+.15,UGY=-40;let HQ;const gi=v=>cl(M.floor((v+WR)/VX),0,NC-1);
const GY=(x,z)=>{if(x>440)return UGY;let h=HQ[gi(z)*NC+gi(x)];if(x>49&&x<71&&M.abs(z)<2.1)h=M.max(h,BR);return ROCKH(x,z,h)};
function rd(x,z){let m=99;for(const[a,b,c,d]of RDS){const vx=c-a,vz=d-b,t=cl(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz),0,1);m=M.min(m,M.hypot(x-a-vx*t,z-b-vz*t))}return m}
function free(x,z,m){if(M.hypot(x,z)>WR-8||H(x,z)<-.6)return 0;for(const s of ST)if(M.abs(x-s[0])<s[2]/2+m&&M.abs(z-s[1])<s[3]/2+m)return 0;return 1}
const W=[],F=[],IA=[],IZ=[],ZS=[],ZG=[],FX=[],GR=[],ACID=[],ADM=[],AIRD=[];
const hit=(L,x,z,r)=>{for(let i=0;i<L.length;i++){const b=L[i];if(b.on!==false&&x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)return 1}return 0};
// ---------- three setup
let EDIT=0,dirty=0,runT=0,bre=0,brT=0,fc=0,fpsT=0,cs=4.2,crh=0,dashT=0,dashCD=0,spB=0,ar=0,eye=1.65,lastNT=0,lastW=0,ctrlC=0,FLB,fl2,WPM,hem,TN=0,TRG,izT=0,renderer,scene,cam,amb,sun,fl,ml,wg,GM=[],gren,mf,sunM,moonM,stars,LM,T1,T2,BG,CG,SKc,CN,CD,CK,CS,CM,dayF=1,NT=0,TL,TM,TC=[],WC,CID=0;const MC={};
const pl={x:0,y:0,z:8,vy:0,gr:1};let yaw=0,pit=0;
function ntex(r,k,s){s=s||16;const c=document.createElement('canvas');c.width=c.height=s;const x=c.getContext('2d');for(let i=0;i<s*s;i++){const px=i%s,py=(i/s)|0;let v=190+R()*60|0;if(k==1){const bh=s>>2;if(py%bh==0)v-=55;if(px==(((py/bh)|0)%2?s/2:0))v-=40;if(R()<.08)v-=35;if(R()<.03)v+=18}else if(k==2){if(R()<.18)v-=45;if(R()<.07)v+=22;if((px*5+py*3)%13==0)v-=22}x.fillStyle='rgb('+v+','+v+','+v+')';x.fillRect(px,py,1,1)}const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;t.minFilter=THREE.NearestMipmapLinearFilter;t.anisotropy=4;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(r,r);return t}
function mat(c,e){const k=c+(e?'e':'');return MC[k]||(MC[k]=e?new THREE.MeshBasicMaterial({color:c}):PM({color:c,map:T1}))}
function bx(w,h,d,x,y,z,c,k,e){const m=new THREE.Mesh(BG,mat(c,e));m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;scene.add(m);if(k)(k==1?W:F).push([x-w/2,z-d/2,x+w/2,z+d/2]);return m}
function sign(t,w,h,x,y,z,bg,fg){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,256,64);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(2,2,252,60);g.fillStyle=fg;g.font='bold 44px monospace';const tw=g.measureText(t).width;if(tw>236)g.font='bold '+(44*236/tw|0)+'px monospace';g.textAlign='center';g.fillText(t,128,48);const tx=new THREE.CanvasTexture(c);tx.magFilter=tx.minFilter=THREE.NearestFilter;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx}));m.position.set(x,y,z);scene.add(m);return m}
function mgeo(ps){const P=[],N=[],U=[];for(const[w,h,d,x,y,z]of ps){const g=new THREE.BoxGeometry(w,h,d).translate(x,y,z).toNonIndexed();for(const k of g.attributes.position.array)P.push(k);for(const k of g.attributes.normal.array)N.push(k);for(const k of g.attributes.uv.array)U.push(k)}const r=new THREE.BufferGeometry();r.setAttribute('position',new THREE.Float32BufferAttribute(P,3));r.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));r.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return r}
const CT=[['Cabinet',1.2,1.8,.5,0x5a4630],['Crate',.9,.9,.9,0x6b5a35],['Drawer',.55,.7,.5,0x4a3a28],['Shelf',1.4,1.9,.4,0x3f4348]];
const HN=['Medicine Box','Pharmacy Cabinet','Food Box','Supply Box'];
const HF=[[['hunter',1],['ammo_h',10],['syringe',2],['apple',2]],[['syringe',3],['bandage',2],['battery',3]],[['apple',3],['banana',3],['cake',2],['water',2]],[['bread',3],['juice',2],['food',2],['battery',2]],[['ammo_p',30],['ammo_s',12],['ammo_a',40],['battery',2]],[['medkit',2],['syringe',2],['vest1',1]],[['cake',3],['banana',2],['apple',2],['battery',3]],[['syringe',2],['water',3],['bread',2]],[['vest2',1],['grenade',2],['ammo_h',8]],[['battery',4],['food',3],['juice',2]],[['ammo_p',20],['ammo_a',30],['ammo_h',6],['ammo_s',8]],[['syringe',3],['medkit',1],['cake',2],['banana',2]]];
function cont(x,y,z,name,sp,fix){IA.push({t:'loot',x,y,z,name,id:CID++,sp,fix})}
const PF=[[['shotgun',1],['ammo_s',16],['battery',2]],[['smg',1],['ammo_p',40],['syringe',1]],[['vest2',1],['grenade',2],['bandage',2]],[['ammo_a',40],['ammo_h',8],['battery',3]],[['medkit',2],['apple',2],['water',2],['cola',2]]];
const GF=[[['chips',3],['cola',3],['battery',2]],[['food',2],['steak',1],['water',2]],[['repair',1],['battery',3],['ammo_p',20]]];
const CF=[[['syringe',2],['adrenaline',1],['battery',3],['apple',2]],[['water',2],['bread',2],['battery',2]],[['magnum',1],['ammo_p',24],['bandage',2]],[['cake',2],['juice',2],['battery',2]]];
const FF=[[['apple',3],['banana',3],['bread',2]],[['steak',2],['water',3],['cake',2]],[['chips',2],['juice',3],['battery',2]],[['ammo_p',20],['ammo_s',10],['battery',2],['bandage',2]]];
const BF=[[['hunter',1],['ammo_h',15]],[['rifle',1],['ammo_a',40],['grenade',3]],[['vest3',1],['medkit',2],['syringe',2]],[['ammo_p',40],['ammo_s',16],['battery',4]],[['steak',2],['cola',3],['adrenaline',1],['repair',2]]];
const FSF=[[['grenade',2],['medkit',2],['repair',2]],[['steak',2],['water',3],['cola',2]],[['ammo_s',12],['dbl',1],['battery',2]],[['syringe',2],['adrenaline',1],['bandage',3],['battery',3]]];
const BUSF=[[['chips',3],['cola',3],['battery',3]],[['ammo_p',20],['ammo_s',8],['battery',2],['glock',1]],[['food',3],['water',3],['bandage',2]]];
const FIXL={hosp:HF,police:PF,gas:GF,church:CF,farm:FF,bunker:BF,fire:FSF,bus:BUSF,metro:[[['chips',2],['cola',2],['battery',3]]]},IZN={hosp:5,lib:4,police:3,gas:2,church:4,farm:2,bunker:5,fire:3,bus:3};
const NMS={hosp:HN,police:['Evidence Locker','Weapon Rack','Gear Locker','Armory Box','First Aid Box'],gas:['Shelf','Fridge','Tool Box'],church:['Offering Box','Altar Chest','Wardrobe','Cupboard'],farm:['Hay Crate','Feed Box','Cooler','Tool Chest'],bunker:['Military Crate','Weapon Crate','Gear Crate','Ammo Crate','Ration Crate'],fire:['Equipment Locker','Fire Axe Cabinet','Hose Cabinet','Rescue Kit'],bus:['Ticket Desk','Luggage Locker','Vending Machine'],metro:['Ticket Machine']};
function bldg(b,i){const[x,z,w,d,h,ty,nb,nc]=b,y=ST[i].y,wc={hosp:0xf4f4f2,lib:0x8a5a3a,house:0x7a6a55,cabin:0x6a4a2c,cave:0x4c4c50,police:0x4a5a7a,gas:0xd8d0c0,church:0xe0dcd0,farm:0xa02a20,bunker:0x3a3f36,fire:0xc03a2a,bus:0x8aa0b0,metro:0x5a6a7a}[ty],big=['hosp','lib','police','church','farm','gas','fire','bus'].includes(ty),g=big?3:1.8,dh=big?3.2:2.4,sw=(w-g)/2;
bx(w+.4,.2,d+.4,x,y,z,0x3a3630);bx(w,h,.3,x,y+h/2,z-d/2,wc,1);bx(.3,h,d,x-w/2,y+h/2,z,wc,1);bx(.3,h,d,x+w/2,y+h/2,z,wc,1);bx(sw,h,.3,x-g/2-sw/2,y+h/2,z+d/2,wc,1);bx(sw,h,.3,x+g/2+sw/2,y+h/2,z+d/2,wc,1);bx(g,h-dh,.3,x,y+dh+(h-dh)/2,z+d/2,wc);
if(ty=='house'||ty=='cabin'){const rc=ty=='cabin'?0x3a2a1a:0x4a2a24;bx(w+.8,.6,d+.8,x,y+h+.3,z,rc);bx(w-.6,.6,d-.6,x,y+h+.9,z,rc);bx(w-2.2,.6,d-2.2,x,y+h+1.5,z,rc)}else bx(w+.6,.5,d+.6,x,y+h+.25,z,ty=='hosp'?0xc4c4c4:0x2c2e32);
const dg=new THREE.Group();dg.position.set(x-g/2,y,z+d/2);const dm=new THREE.Mesh(BG,mat(big?0x9aa0a8:0x3a2412));dm.scale.set(g,dh-.1,.12);dm.position.set(g/2,(dh-.1)/2,0);dm.castShadow=true;dg.add(dm);scene.add(dg);const dc=[x-g/2,z+d/2-.15,x+g/2,z+d/2+.15];dc.on=true;W.push(dc);IA.push({t:'door',x,y:y+1,z:z+d/2,g:dg,c:dc,o:0});
if(ty!='cave'&&ty!='bunker'){const wn=ty=='hosp'?8:ty=='lib'?5:big?4:2,rows=ty=='hosp'?[2.2,4.2]:ty=='lib'?[2.4]:[1.7];for(const ry of rows)for(let k=0;k<wn;k++){const wx=x-w/2+(k+.5)*w/wn;if(M.abs(wx-x)<g/2+.7&&ry<4)continue;const lit=rr()<.3;bx(1.2,1.2,.06,wx,y+ry,z+d/2+.16,lit?0x8a6a22:0x10161e,0,lit)}
const ns=big?3:1;for(const sx of[-1,1])for(let k=0;k<ns;k++)bx(.06,1.2,1.2,x+sx*(w/2+.16),y+(big?2.4:1.7),z+(k-(ns-1)/2)*(d/3.5),0x10161e)}
if(ty=='hosp'){sign('HOSPITAL',16,3.4,x,y+7,z+d/2+.2,'#ffffff','#e01010');for(const sx of[-1,1]){bx(3.4,1.1,.2,x+sx*11.5,y+7,z+d/2+.2,0xe01010,0,1);bx(1.1,3.4,.2,x+sx*11.5,y+7,z+d/2+.2,0xe01010,0,1)}
bx(.4,3,9,x-5,y+1.6,z-5,0xe4e4e4,1);bx(.4,3,9,x+5,y+1.6,z+5,0xe4e4e4,1);bx(5,1.1,1.2,x+9,y+.65,z+7,0x7a6a55,2);bx(1,h-.4,1,x-9,y+h/2,z+3,0xdadada,1);bx(1,h-.4,1,x+12,y+h/2,z-2,0xdadada,1)}
if(ty=='lib'){sign('LIBRARY',10,2.2,x,y+5.2,z+d/2+.2,'#3a2410','#ff2a2a');for(const rz of[-3,2])for(const sx of[-7,2.5]){bx(8,2.4,.7,x+sx,y+1.3,z+rz,0x5a3a20,2);cont(x+sx,y+1.4,z+rz+.9,'Bookshelf',0)}bx(3,1,1.2,x+9,y+.6,z+4,0x6a4a2c,2);cont(x+9,y+1,z+4.9,"Librarian's Desk",1,[['material',6],['ammo_a',40],['ammo_a',25],['battery',2]])}
const SG={police:['POLICE','#16243a','#7fb0ff'],gas:['GAS','#3a2410','#ff9a20'],church:['CHURCH','#e8e4d8','#3a3a3a'],farm:['FARM','#5a1a10','#f2e0a0'],bunker:['BUNKER','#101410','#ff3a3a'],fire:['FIRE STATION','#3a0a0a','#ffffff'],bus:['BUS STATION','#10243a','#ffe060'],metro:['METRO','#10243a','#44aaff']};
if(SG[ty])sign(SG[ty][0],ty=='bunker'?5:8,1.8,x,y+h+1.5,z+d/2-.3,SG[ty][1],SG[ty][2]);
if(ty=='police'){bx(.4,3,6,x-3,y+1.6,z-3,0xaab0c0,1);bx(.4,3,6,x+3,y+1.6,z+3,0xaab0c0,1);bx(4,1,1.2,x+4,y+.6,z+4,0x4a4e58,2)}
if(ty=='gas'){bx(12,.4,6,x,y+4.6,z+d/2+4,0xd04a20);for(const sx of[-5,5])bx(.4,4.6,.4,x+sx,y+2.3,z+d/2+6.5,0x888888,1);for(const sx of[-2,2])bx(.8,1.6,.6,x+sx,y+.8,z+d/2+4,0xc03030,1)}
if(ty=='church'){for(const rz of[-2,2.5])for(const sx of[-3.5,3.5])bx(5,.9,.8,x+sx,y+.6,z+rz,0x5a3a20,2);bx(3,5,3,x,y+h+2.5,z-d/2+2,wc);bx(.4,1.6,.4,x,y+h+6,z-d/2+2,0xd0b030);bx(1.2,.4,.4,x,y+h+5.8,z-d/2+2,0xd0b030);for(let k=0;k<14;k++){const tx=x-10+(k%7)*3.3,tz=z+d/2+6+(k>6?3.5:0);bx(.8,1.2,.3,tx,GY(tx,tz)+.6,tz,0x8a8a8a,2)}}
if(ty=='farm'){for(const hx of[-5,-2,2,5])bx(1.6,1.2,1.6,x+hx,y+.7,z+2,0xd8c060,2);for(let r=0;r<4;r++)for(let c=0;c<9;c++){const px=x+w/2+3+c*1.7,pz=z-6+r*3;bx(.5,.9+rr()*.4,.5,px,GY(px,pz)+.5,pz,0x4a9a2a)}}
if(ty=='bunker'){bx(1.4,1,1.4,x-3,y+.6,z+3,0x4a5a3a,2);bx(1.4,1,1.4,x+3,y+.6,z+3,0x4a5a3a,2)}
if(ty=='fire'){bx(6,2.4,2.6,x+5,y+1.4,z+2,0xc02020,1);bx(6.02,.3,2.64,x+5,y+1.4,z+2,0xf0f0f0);bx(3,.3,.6,x+5,y+2.8,z+2,0xb0b4bc);bx(.5,.5,.5,x+2.4,y+.5,z+3.3,0x222222);bx(.5,.5,.5,x+7.6,y+.5,z+3.3,0x222222);bx(.3,3,.3,x-6,y+1.6,z-1,0xd8d8d8);bx(4.5,3.4,.15,x-6,y+1.7,z+d/2+.12,0xb0b4bc);bx(4.5,3.4,.15,x+6,y+1.7,z+d/2+.12,0xb0b4bc)}
if(ty=='bus'){bx(.3,3,5,x-6,y+1.6,z-2,0x9aa6b0,1);for(const sx of[-1,3,7])bx(3,.5,.8,x+sx,y+.5,z+2.5,0x4a4e58,2);bx(22,.3,5,x,y+4.3,z+d/2+2.5,0x6a7a8a);for(const sx of[-10,10])bx(.4,4.3,.4,x+sx,y+2.1,z+d/2+4.8,0x888888,1);
for(let k=0;k<3;k++){const bxx=x-8+k*8,bz=z+d/2+10,by=GY(bxx,bz);bx(2.8,3,9,bxx,by+1.6,bz,k==1?0xc03a2a:0xe8b020,1);bx(2.84,.8,8,bxx,by+2.3,bz,0x10161e)}const lz=z+d/2+15.5,ly=GY(x-8,lz);bx(.9,.9,.9,x-8,ly+.5,lz,0x6b5a35,2);cont(x-8,ly+1,lz,'Bus Luggage',0,[['battery',3],['food',2],['ammo_p',20]])}
if(ty=='metro'){const k=x<0?1:0;bx(2.2,.12,3,x,y+.12,z-1.5,0x050505,0,1);for(let s=0;s<4;s++)bx(2.2,.1,.6,x,y+.2-s*.01,z-.4-s*.6,0x2a2a2a);IA.push({t:'stairs',x,y:y+1,z:z-1.5,tx:k?574:506,tz:-6,yaw:k?M.PI/2:-M.PI/2,dir:'down'})}
if(ty!='cave'){for(let k=0;k<nb;k++){const bz=z-d/2+1.5+k*2.6,bxx=x-w/2+1;bx(1.1,.45,2,bxx,y+.35,bz,ty=='hosp'?0xdfe6e8:0x5a3a3a,2);bx(.8,.15,.4,bxx,y+.65,bz-.7,0xcfcfc8);IA.push({t:'bed',x:bxx,y:y+.5,z:bz})}
if(ty=='house'||ty=='cabin'){bx(1.4,.8,.9,x+.5,y+.5,z+.3,0x6a4a2c,2);bx(.45,.5,.45,x+.5,y+.35,z+1.1,0x5a3a20);bx(.45,.5,.45,x+.5,y+.35,z-.5,0x5a3a20)}
for(const lx of big?[-9,0,9]:[0]){const lm=bx(.4,.3,.4,x+lx,y+h-.35,z,0xffd070,0,1);LM=lm.material}}
for(let k=0;k<nc;k++){const c=CT[(i+k)%4],cx=x+w/2-1.2-k*1.7,cz=z-d/2+.45,fl=FIXL[ty],hf=ty=='hosp';bx(c[1],c[2],c[3],cx,y+c[2]/2+.1,cz,hf?0xdfe6e8:c[4],2);cont(cx,y+1,cz,NMS[ty]?NMS[ty][k%NMS[ty].length]:c[0],hf&&k==0,fl?fl[k%fl.length]:null)}
if(IZN[ty])IZ.push({x,z,w:w-3,d:d-3,n:IZN[ty],boss:ty=='bunker',mil:ty=='bunker'})}
function buildMetro(){const Y=UGY,cx=540,wc=0x4a4e55;
bx(80,.6,24,cx,Y-.3,0,0x3a3c40);bx(80,.6,24,cx,Y+5.3,0,0x2a2c30);bx(80,5.6,.6,cx,Y+2.5,-12.3,wc,1);bx(80,5.6,.6,cx,Y+2.5,12.3,wc,1);bx(.6,5.6,24,500,Y+2.5,0,wc,1);bx(.6,5.6,8,580,Y+2.5,-8,wc,1);bx(.6,5.6,8,580,Y+2.5,8,wc,1);
bx(80,.15,6,cx,Y+.08,0,0x1a1a1c);for(let k=0;k<2;k++)bx(80,.12,.2,cx,Y+.2,-1.2+k*2.4,0x8a8a90);for(const z of[-3.6,3.6])bx(80,.04,.4,cx,Y+.03,z,0xf2c200,0,1);
for(let k=0;k<8;k++)for(const z of[-6,6])bx(1.6,.2,.6,cx-35+k*10,Y+5,z,0xfff0c0,0,1);
for(let k=0;k<7;k++)for(const z of[-7.5,7.5])bx(1,5.6,1,510+k*10,Y+2.5,z,0x5a5e66,1);
const car=(x,len,col)=>{const w=3.4,h=3.4,g=2.4;bx(len,.1,w,x,Y+.05,0,0x3a3a40);bx(len,.3,w,x,Y+h+.15,0,col);for(const sz of[-1,1]){bx((len-g)/2,h,.2,x-(len+g)/4,Y+h/2,sz*w/2,col,1);bx((len-g)/2,h,.2,x+(len+g)/4,Y+h/2,sz*w/2,col,1);for(const k of[-2,-1,1,2])bx(1.4,.9,.05,x+k*3.2,Y+2.2,sz*(w/2+.12),0x10161e)}bx(.2,h,w,x-len/2,Y+h/2,0,col,1);bx(.2,h,w,x+len/2,Y+h/2,0,col,1);for(const k of[-2,-1,1,2])bx(1.2,.5,.6,x+k*3,Y+.5,-1.1,0x3a4a7a,2)};
car(525,18,0x2a4a8a);car(547,18,0x8a2a2a);
cont(515,Y+1,-.9,'Train Luggage',0,[['material',6],['ammo_p',30],['steak',2],['battery',2]]);cont(554,Y+1,.9,'Train Luggage',0,[['battery',4],['syringe',2],['cola',2]]);bx(1,.9,1,515,Y+.5,-.9,0x6b5a35,2);bx(1,.9,1,554,Y+.5,.9,0x6b5a35,2);
const RM=[['Ticket Office',[['battery',4],['chips',3],['cola',2]]],['Control Room',[['smg',1],['ammo_p',30],['syringe',2]]],['Staff Lockers',[['vest1',1],['medkit',1],['repair',1],['battery',2]]]];
[512,540,568].forEach((rx,i)=>{bx(.3,3.2,5,rx-5,Y+1.6,-9.5,0x6a6e78,1);bx(.3,3.2,5,rx+5,Y+1.6,-9.5,0x6a6e78,1);bx(3.8,3.2,.3,rx-3.1,Y+1.6,-7,0x6a6e78,1);bx(3.8,3.2,.3,rx+3.1,Y+1.6,-7,0x6a6e78,1);bx(1.4,1.8,.5,rx,Y+1,-11.5,0x4a4e58,2);cont(rx,Y+1,-10.9,RM[i][0],0,RM[i][1])});
for(const sx of[524,556])bx(4,.5,.8,sx,Y+.5,9,0x4a4e58,2);
bx(60,.6,10,610,Y-.3,0,0x35373b);bx(60,.6,10,610,Y+5.3,0,0x2a2c30);bx(60,5.6,.5,610,Y+2.5,-5,wc,1);bx(60,5.6,.5,610,Y+2.5,5,wc,1);bx(.5,5.6,10,640,Y+2.5,0,wc,1);for(let k=0;k<5;k++)bx(1.6,.2,.6,590+k*12,Y+5,0,0xfff0c0,0,1);
bx(1.4,1.8,.5,636,Y+1,0,0x4a4e58,2);cont(635,Y+1,0,'Maintenance Locker',1,[['ore',8],['ammo_a',40],['battery',4],['adrenaline',1]]);bx(1.2,1.2,1.2,615,Y+.7,-3.5,0x4a5a3a,2);cont(615,Y+1,-2.7,'Supply Crate',0);bx(1.2,1.2,1.2,600,Y+.7,3.5,0x4a5a3a,2);cont(600,Y+1,2.7,'Supply Crate',0);
const sA=sign('EXIT A',3,.9,500.35,Y+3.2,-6,'#0a2a0a','#44ff44');sA.rotation.y=M.PI/2;const sB=sign('EXIT B',3,.9,579.65,Y+3.2,-9,'#0a2a0a','#44ff44');sB.rotation.y=-M.PI/2;
IA.push({t:'stairs',x:503,y:Y+1,z:-6,tx:30,tz:47,yaw:M.PI,dir:'up'},{t:'stairs',x:577,y:Y+1,z:-9,tx:-100,tz:-83,yaw:M.PI,dir:'up'});
IZ.push({x:540,z:0,w:70,d:20,n:6},{x:610,z:0,w:50,d:6,n:3})}
function build(){
HQ=new Int16Array(NC*NC);for(let j=0;j<NC;j++)for(let i=0;i<NC;i++)HQ[j*NC+i]=cl(M.round(H(-WR+(i+.5)*VX,-WR+(j+.5)*VX)),-8,70);
const TMt=PM({vertexColors:true,map:T2}),CHN=16,hq=(i,j)=>HQ[cl(j,0,NC-1)*NC+cl(i,0,NC-1)],AOF=[1,.9,.78,.62];
for(let cj=0;cj<NC/CHN;cj++)for(let ci=0;ci<NC/CHN;ci++){const P=[],N=[],C=[],U=[];
const Q=(v,n,c)=>{const a=v[0],b=v[1],d=v[2],e=v[3],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2],dt=(uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2],o=dt>=0?[a,b,d,a,d,e]:[a,d,b,a,e,d];for(const p of o){const q=p[5]||c;P.push(p[0],p[1],p[2]);N.push(n[0],n[1],n[2]);C.push(q[0],q[1],q[2]);U.push(p[3],p[4])}};
for(let j=cj*CHN;j<(cj+1)*CHN;j++)for(let i=ci*CHN;i<(ci+1)*CHN;i++){const h=HQ[j*NC+i],x0=-WR+i*VX,z0=-WR+j*VX,x1=x0+VX,z1=z0+VX;let c=[.14,.24,.09];
if(h<=-2)c=[.2,.17,.12];else if(h<=0)c=[.4,.35,.22];else if(h>19)c=[.85,.87,.95];else if(h>10)c=[.36,.36,.38];else if(rd(x0+VX/2,z0+VX/2)<3)c=[.3,.22,.13];else if(((i*7+j*13)&7)==0)c=[.17,.28,.1];
const n=.84+R()*.26,cc=[c[0]*n,c[1]*n,c[2]*n],dc=[.27*n,.19*n,.11*n],db=[dc[0]*.5,dc[1]*.5,dc[2]*.5];
const ao=(sx,sz)=>{const dx=sx?1:-1,dz=sz?1:-1,k=(hq(i+dx,j)>h)+(hq(i,j+dz)>h)+(hq(i+dx,j+dz)>h),f=AOF[k];return[cc[0]*f,cc[1]*f,cc[2]*f]};
Q([[x0,h,z0,0,0,ao(0,0)],[x0,h,z1,0,1,ao(0,1)],[x1,h,z1,1,1,ao(1,1)],[x1,h,z0,1,0,ao(1,0)]],[0,1,0],cc);
let o=i>0?HQ[j*NC+i-1]:h;if(o<h)Q([[x0,o,z0,0,0,db],[x0,o,z1,1,0,db],[x0,h,z1,1,h-o,dc],[x0,h,z0,0,h-o,dc]],[-1,0,0],dc);
o=i<NC-1?HQ[j*NC+i+1]:h;if(o<h)Q([[x1,o,z0,0,0,db],[x1,o,z1,1,0,db],[x1,h,z1,1,h-o,dc],[x1,h,z0,0,h-o,dc]],[1,0,0],dc);
o=j>0?HQ[(j-1)*NC+i]:h;if(o<h)Q([[x0,o,z0,0,0,db],[x1,o,z0,1,0,db],[x1,h,z0,1,h-o,dc],[x0,h,z0,0,h-o,dc]],[0,0,-1],dc);
o=j<NC-1?HQ[(j+1)*NC+i]:h;if(o<h)Q([[x0,o,z1,0,0,db],[x1,o,z1,1,0,db],[x1,h,z1,1,h-o,dc],[x0,h,z1,0,h-o,dc]],[0,0,1],dc)}
const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gg.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));gg.setAttribute('color',new THREE.Float32BufferAttribute(C,3));gg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));const tm=new THREE.Mesh(gg,TMt);tm.receiveShadow=true;scene.add(tm)}
const wp=new THREE.Mesh(new THREE.PlaneGeometry(700,700).rotateX(-M.PI/2),PM({color:0x1b3442,transparent:true,opacity:.8}));WPM=wp;wp.position.y=-1.2;scene.add(wp);
BS.forEach(bldg);buildMetro();
// bridge
bx(22,.3,4.2,60,BR-.15,0,0x4a3a28);bx(22,.8,.2,60,BR+.4,-2.1,0x3a2c1e,1);bx(22,.8,.2,60,BR+.4,2.1,0x3a2c1e,1);
for(let k=0;k<12;k++){const t=k/11,x=lp(0,-62,t),z=lp(0,12,t)-4,y=GY(x,z);bx(.25,3.2,.25,x,y+1.6,z,0x3a3a3a);bx(.6,.4,.6,x,y+3.4,z,0xffd070,0,1)}
for(let k=0,n=0;n<40&&k<600;k++){const r=RDS[(rr()*RDS.length)|0],t=rr(),x=lp(r[0],r[2],t)+(rr()-.5)*9,z=lp(r[1],r[3],t)+(rr()-.5)*9;if(!free(x,z,2))continue;bx(.8,1.1,.8,x,GY(x,z)+.55,z,rr()<.5?0xa02a20:0x3a5a8a,1);n++}
// tower
{const x=80,z=-90,y=ST[TI].y;for(const a of[-2.2,2.2])for(const b of[-2.2,2.2])bx(.4,8,.4,x+a,y+4,z+b,0x4a3a28,1);bx(6,.3,6,x,y+8,z,0x3a2c1e);bx(4,2,4,x,y+9.2,z,0x4a3a28);bx(1,.8,.06,x,y+9.4,z+2.04,0x8a6a22,0,1);bx(5,.6,5,x,y+10.5,z,0x2a1e14);bx(3,.6,3,x,y+11.1,z,0x2a1e14);bx(.9,.9,.9,x+3.5,y+.55,z+3.5,0x4a5a35,2);cont(x+3.5,y+1,z+3.5,'Supply Crate',1)}
// camp
{const x=-70,z=-80,y=ST[TI+1].y;bx(3.6,1.2,3.6,x,y+.7,z,0x44503a);bx(2.4,1.2,2.4,x,y+1.9,z,0x44503a);bx(1.2,1,1.2,x,y+2.9,z,0x44503a);F.push([x-1.8,z-1.8,x+1.8,z+1.8]);bx(.6,.3,.6,x+4,y+.2,z,0xff7a1a,0,1);bx(1.4,.25,.3,x+4,y+.15,z+1.4,0x4a3320);bx(.9,.9,.9,x-3,y+.55,z+3,0x4a5a35,2);cont(x-3,y+1,z+3,'Supply Cache',1)}
// trees & rocks (voxel)
const o=new THREE.Object3D(),tg1=mgeo([[.9,3.4,.9,0,1.7,0]]),tg3=mgeo([[4,1.6,4,0,3.8,0],[3,1.6,3,0,5.3,0],[1.8,1.6,1.8,0,6.8,0],[.8,1,.8,0,8,0]]);
TM=new THREE.InstancedMesh(tg1,mat(0x4a3320),1600);TL=new THREE.InstancedMesh(tg3,PM({color:0xffffff,map:T1}),1600);TM.frustumCulled=TL.frustumCulled=false;TM.castShadow=TL.castShadow=true;
let tn=0;const addTree=(x,z,s)=>{o.position.set(x,GY(x,z)-.1,z);o.scale.set(s,s,s);o.rotation.set(0,(rr()*4|0)*M.PI/2,0);o.updateMatrix();TM.setMatrixAt(tn,o.matrix);TL.setMatrixAt(tn,o.matrix);TL.setColorAt(tn,new THREE.Color(.04+rr()*.07,.16+rr()*.12,.06+rr()*.05));const b=[x-.6*s,z-.6*s,x+.6*s,z+.6*s];TC.push(b);F.push(b);tn++};
addTree(11,-10,1.1);
for(let k=0;tn<1600&&k<14000;k++){const x=(rr()-.5)*580,z=(rr()-.5)*580;if(M.hypot(x,z)<26||!free(x,z,4)||rd(x,z)<4||H(x,z)>15)continue;addTree(x,z,.8+rr()*.8)}
TN=tn;TM.count=TL.count=tn;scene.add(TM,TL);
const RKC=[],IRC=[],GRP=[];const RK=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0x6a6a6e),420);RK.frustumCulled=false;RK.castShadow=true;let rn=0;
for(let k=0;rn<420&&k<9000;k++){const x=(rr()-.5)*580,z=(rr()-.5)*580;if(!free(x,z,4))continue;const s=.8+rr()*1.7;o.position.set(x,GY(x,z)+s*.3,z);o.scale.set(s,s*.7,s*(.7+rr()*.6));o.rotation.set(0,(rr()*4|0)*M.PI/2,0);o.updateMatrix();RK.setMatrixAt(rn,o.matrix);F.push([x-s*.6,z-s*.6,x+s*.6,z+s*.6]);RKC.push([x,z]);rn++}
RK.count=rn;scene.add(RK);const IRM=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0x8a4a2a),150);IRM.frustumCulled=false;IRM.castShadow=true;let irn=0;for(let k=0;irn<150&&k<9000;k++){const x=(rr()-.5)*580,z=(rr()-.5)*580;if(!free(x,z,4))continue;const s=1+rr()*1.2;o.position.set(x,GY(x,z)+s*.45,z);o.scale.set(s,s*.9,s);o.rotation.set(0,(rr()*4|0)*M.PI/2,0);o.updateMatrix();IRM.setMatrixAt(irn,o.matrix);IRC.push([x,z]);F.push([x-s*.6,z-s*.6,x+s*.6,z+s*.6]);irn++}IRM.count=irn;scene.add(IRM);
const GRs=new THREE.InstancedMesh(new THREE.BoxGeometry(.25,.7,.25).translate(0,.35,0),PM({color:0xffffff}),5000);GRs.frustumCulled=false;let gn=0;
for(let k=0;gn<5000&&k<20000;k++){const x=(rr()-.5)*580,z=(rr()-.5)*580,hh=GY(x,z);if(hh<1||hh>9||!free(x,z,1)||rd(x,z)<2.5)continue;const s=.7+rr()*1.1;o.position.set(x,hh,z);o.scale.set(s,s*(.8+rr()*.8),s);o.rotation.set(0,0,0);o.updateMatrix();GRs.setMatrixAt(gn,o.matrix);GRP.push([x,z]);GRs.setColorAt(gn,rr()<.07?new THREE.Color(.95,.85-rr()*.3,.2+rr()*.5):new THREE.Color(.1+rr()*.08,.2+rr()*.15,.05+rr()*.05));gn++}
GRs.count=gn;scene.add(GRs);
// villagers
NPCS.forEach((n,k)=>{const g=new THREE.Group(),P=(w,h,d,px,py,pz,c,e)=>{const m=new THREE.Mesh(BG,mat(c,e));m.scale.set(w,h,d);m.position.set(px,py,pz);m.castShadow=true;g.add(m)};
P(.28,.8,.3,-.17,.4,0,n.c[1]);P(.28,.8,.3,.17,.4,0,n.c[1]);P(.72,.85,.42,0,1.22,0,n.c[0]);P(.2,.75,.22,-.48,1.2,0,n.c[0]);P(.2,.75,.22,.48,1.2,0,n.c[0]);P(.42,.42,.42,0,1.86,0,0xd9a27a);P(.7,.1,.7,0,2.1,0,n.c[2]);P(.44,.22,.44,0,2.25,0,n.c[2]);P(.4,.1,.04,0,1.72,.22,0x6a4a2a);P(.3,.3,.3,0,2.8,0,0xf2c200,1);
const y=GY(n.x,n.z);g.position.set(n.x,y,n.z);scene.add(g);n.g=g;const bb=[n.x-.5,n.z-.5,n.x+.5,n.z+.5];F.push(bb);W.push(bb);IA.push({t:'trader',x:n.x,y:y+1,z:n.z,k})})
// vehicles & crates
const cc2=[0x6a3b2a,0x44474c,0x2a3445,0x5a5a3a];
for(let k=0;k<18;k++){const r=RDS[k%RDS.length],t=.15+rr()*.7,x=lp(r[0],r[2],t)+(rr()<.5?-3.5:3.5),z=lp(r[1],r[3],t)+3.5;if(!free(x,z,3))continue;const y=GY(x,z),sw=rr()<.5,c=cc2[k%4];bx(sw?4.2:1.9,.9,sw?1.9:4.2,x,y+.7,z,c,1);bx(sw?2:1.6,.7,sw?1.6:2,x,y+1.5,z,0x222a30);if(k<9)cont(x,y+1.2,z,'Car Trunk',0)}
{const x=-62,z=32,y=GY(x,z);bx(5,2,2.3,x,y+1.2,z,0xcfcfcf,1);bx(5.02,.3,2.34,x,y+1.2,z,0xc02020);cont(x,y+1.5,z,'Ambulance',0)}
for(let k=0,n=0;n<30&&k<1200;k++){const x=(rr()-.5)*560,z=(rr()-.5)*560;if(!free(x,z,3)||H(x,z)<0)continue;const y=GY(x,z);bx(.9,.9,.9,x,y+.45,z,0x6b5a35,2);cont(x,y+.9,z,'Supply Crate',0);n++}
// sky
sunM=new THREE.Mesh(new THREE.BoxGeometry(12,12,12),new THREE.MeshBasicMaterial({color:0xfff2b0,fog:false}));moonM=new THREE.Mesh(new THREE.BoxGeometry(9,9,9),new THREE.MeshBasicMaterial({color:0xdfe6f5,fog:false}));
const sp=[];for(let i=0;i<500;i++){const a=R()*6.28,e=R()*1.4-.1;sp.push(M.cos(a)*M.cos(e)*180,M.sin(e)*180,M.sin(a)*M.cos(e)*180)}const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true,fog:false}));stars.frustumCulled=false;scene.add(sunM,moonM,stars);
// world map
WC=document.createElement('canvas');WC.width=WC.height=600;const wx=WC.getContext('2d'),im=wx.createImageData(600,600);
for(let py=0;py<600;py++)for(let px=0;px<600;px++){const x=px-WR,z=py-WR,h=HQ[gi(z)*NC+gi(x)];let c=[20,28,16];if(M.hypot(x,z)>WR+8)c=[0,0,0];else if(h<=-2)c=[25,60,85];else if(h<=0)c=[80,72,48];else if(h>19)c=[210,215,230];else if(h>10)c=[85,85,90];else if(rd(x,z)<2.5)c=[110,80,45];const q=(py*600+px)*4;im.data[q]=c[0];im.data[q+1]=c[1];im.data[q+2]=c[2];im.data[q+3]=255}wx.putImageData(im,0,0)}
let CHE;
// ---------- detailed first-person guns (parts: [w,h,d,x,y,z,color,name,rotX,emissive])
const GK={m:0x2b2d31,l:0x4a4d54,p:0x1c1d20,w:0x5a3a1e,b:0x15171a,s:0xb98a62,g:0x3a4a2a,br:0xb08d3a,st:0xcfd3da};
const gHd=(x,y,z)=>[.065,.07,.09,x,y,z,GK.s],gAm=(x,y,z,rx)=>[.07,.07,.4,x,y,z+.28,GK.g,'',rx||-.1],
gTg=(y,z)=>[[.012,.012,.09,0,y-.03,z,GK.m],[.012,.035,.012,0,y-.012,z-.04,GK.m],[.01,.03,.01,0,y,z+.02,GK.l]];
const GUNS=[
{oy:.06,mz:-.3,p:[[.052,.06,.26,0,.02,-.04,GK.l,'slide'],[.05,.04,.22,0,-.02,-.02,GK.m],[.05,.14,.07,0,-.1,.08,GK.w,'',.12],[.042,.03,.065,0,-.17,.09,GK.m,'mag'],[.012,.02,.012,-.014,.058,.07,GK.b,'slide'],[.012,.02,.012,.014,.058,.07,GK.b,'slide'],[.01,.022,.01,0,.06,-.15,GK.b,'slide'],...gTg(-.04,.0),gHd(0,-.09,.09),gAm(0,-.1,.1)]},
{oy:.06,mz:-.74,p:[[.06,.09,.3,0,0,.02,GK.m],[.035,.035,.62,0,.025,-.4,GK.b],[.03,.03,.5,0,-.02,-.33,GK.l],[.06,.055,.16,0,-.04,-.3,GK.w,'pump'],[.05,.12,.28,0,-.02,.33,GK.w],[.045,.1,.06,0,-.07,.14,GK.w],[.01,.015,.01,0,.05,-.7,GK.br],...gTg(-.045,.05),gHd(0,-.09,.15),gAm(0,-.1,.15),gHd(0,-.07,-.3)]},
{oy:.11,mz:-.72,p:[[.055,.09,.5,0,.01,-.1,GK.m],[.06,.07,.3,0,0,-.38,GK.p],[.02,.02,.12,0,.01,-.6,GK.b],[.03,.03,.05,0,.01,-.67,GK.b],[.055,.07,.22,0,-.06,.05,GK.m],[.045,.16,.08,0,-.15,-.02,GK.p,'mag',-.1],[.045,.1,.06,0,-.12,.14,GK.p,'',.3],[.05,.09,.28,0,-.03,.34,GK.p],[.03,.02,.4,0,.065,-.1,GK.l],[.04,.015,.07,0,.082,-.05,GK.b],[.008,.05,.05,-.022,.11,-.05,GK.b],[.008,.05,.05,.022,.11,-.05,GK.b],[.052,.01,.05,0,.138,-.05,GK.b],...gTg(-.095,.07),gHd(0,-.12,.14),gAm(0,-.12,.14),gHd(0,-.07,-.38)]},
{oy:.085,mz:-.98,p:[[.05,.09,.35,0,0,0,GK.m],[.03,.03,.8,0,.02,-.55,GK.b],[.055,.1,.5,0,-.03,.32,GK.w],[.05,.06,.35,0,-.04,-.3,GK.w],[.04,.06,.1,0,-.07,0,GK.l,'mag'],[.04,.04,.34,0,.085,-.02,GK.b],[.055,.055,.06,0,.085,-.2,GK.b],[.055,.055,.06,0,.085,.15,GK.b],[.02,.03,.04,0,.06,-.1,GK.b],[.02,.03,.04,0,.06,.05,GK.b],[.03,.03,.03,.045,.03,.1,GK.l,'bolt'],[.02,.02,.08,.03,.03,.08,GK.l,'bolt'],...gTg(-.075,.1),gHd(0,-.1,.12),gAm(0,-.1,.12),gHd(0,-.1,-.25)]},
{oy:.075,mz:-.33,p:[[.06,.09,.34,0,0,0,GK.m],[.05,.03,.3,0,.055,-.02,GK.l,'slide'],[.025,.025,.14,0,.02,-.24,GK.b],[.045,.16,.065,0,-.11,.08,GK.p,'',.1],[.04,.2,.055,0,-.14,-.06,GK.l,'mag'],[.03,.02,.01,0,.075,.1,GK.b],[.01,.025,.01,0,.075,-.15,GK.b],...gTg(-.05,.03),gHd(0,-.1,.08),gAm(0,-.1,.08),gHd(0,-.1,-.1)]},
{oy:.065,mz:-.52,p:[[.06,.09,.28,0,0,0,GK.l],[.075,.075,.09,0,0,-.02,GK.m,'cyl'],[.04,.04,.35,0,.03,-.3,0x8a8e98],[.02,.015,.35,0,.06,-.3,GK.m],[.05,.14,.08,0,-.1,.12,GK.w,'',.2],[.015,.025,.025,0,.06,.14,GK.l],[.03,.015,.01,0,.065,.12,GK.b],[.01,.02,.01,0,.065,-.46,GK.b],...gTg(-.05,.05),gHd(0,-.09,.12),gAm(0,-.1,.12)]},
{oy:.07,mz:-.4,rx:-.15,p:[[.018,.06,.36,0,0,-.28,GK.st,'blade'],[.006,.02,.34,0,-.03,-.28,0xf0f2f5,'blade'],[.02,.015,.34,0,.03,-.28,0x9aa0a8,'blade'],[.07,.025,.03,0,0,-.08,GK.l,'blade'],[.04,.045,.16,0,0,.02,GK.p,'blade'],[.045,.048,.02,0,0,-.01,GK.w,'blade'],[.05,.05,.03,0,0,.11,GK.l,'blade'],gHd(0,0,.03),[.075,.075,.4,0,-.02,.3,GK.g,'',-.1]]},
{oy:.07,mz:-.78,pz:-.05,p:[[.03,.03,.7,-.02,.03,-.4,GK.b,'bar'],[.03,.03,.7,.02,.03,-.4,GK.b,'bar'],[.01,.008,.7,0,.052,-.4,GK.l,'bar'],[.07,.045,.22,0,-.045,-.22,GK.w,'bar'],[.01,.012,.01,0,.06,-.74,GK.br,'bar'],[.07,.09,.2,0,-.02,.08,GK.m],[.06,.12,.3,0,-.03,.3,GK.w],[.045,.1,.06,0,-.08,.14,GK.w],[.01,.03,.01,-.01,-.05,.1,GK.l],[.01,.03,.01,.01,-.05,.1,GK.l],gHd(0,-.1,.13),gAm(0,-.1,.13),gHd(0,-.08,-.22)]},
{oy:.08,mz:-.7,p:[[.055,.09,.45,0,0,0,GK.m],[.05,.025,.42,0,.055,0,GK.l],[.06,.065,.26,0,-.005,-.35,GK.w],[.05,.03,.26,0,.045,-.35,GK.w],[.022,.022,.2,0,.02,-.55,GK.b],[.01,.04,.01,0,.065,-.64,GK.b],[.03,.03,.04,0,.02,-.66,GK.b],[.045,.2,.08,0,-.15,-.12,GK.p,'mag',.35],[.045,.1,.06,0,-.12,.15,GK.w,'',.25],[.05,.11,.3,0,-.03,.35,GK.w],[.03,.02,.04,0,.075,-.15,GK.l],...gTg(-.095,.08),gHd(0,-.12,.15),gAm(0,-.12,.15),gHd(0,-.06,-.35)]},
{oy:.06,mz:-.2,p:[[.048,.055,.24,0,.025,-.03,GK.b,'slide'],[.05,.045,.2,0,-.02,0,GK.p],[.048,.13,.07,0,-.1,.07,GK.p,'',.1],[.045,.015,.07,0,-.17,.08,GK.l,'mag'],[.03,.015,.01,0,.058,.08,GK.br,'slide'],[.01,.018,.01,0,.058,-.15,0xffffff,'slide'],...gTg(-.04,.0),gHd(0,-.09,.08),gAm(0,-.1,.08)]},
{oy:.07,mz:-.5,p:[[.06,.09,.36,0,0,0,GK.m],[.04,.04,.26,0,.015,-.3,GK.b],[.06,.06,.16,0,-.01,-.22,GK.p],[.04,.18,.06,0,-.14,-.03,GK.l,'mag',.2],[.045,.1,.06,0,-.12,.1,GK.p,'',.25],[.04,.08,.24,0,-.01,.3,GK.l],[.03,.03,.03,0,.06,.1,GK.b],[.01,.03,.01,0,.065,-.42,GK.b],...gTg(-.09,.06),gHd(0,-.12,.1),gAm(0,-.12,.1),gHd(0,-.07,-.22)]},{oy:.07,mz:-.5,p:[[.11,.11,.7,0,.01,-.2,GK.g],[.08,.08,.22,0,.02,.2,GK.m],[.05,.05,.24,0,.06,-.56,GK.b],[.06,.14,.1,0,-.1,.14,GK.p],[.05,.12,.07,0,-.08,.02,GK.m]]},{oy:.07,mz:-.42,p:[[.05,.05,.7,0,-.02,-.25,GK.w],[.28,.07,.07,0,.14,-.55,GK.m],[.1,.1,.1,0,.14,-.55,GK.p],[.08,.12,.08,0,.14,-.12,GK.l],[.06,.06,.06,0,.07,-.02,GK.b]]}];
function gunB(s){const g=new THREE.Group(),u=g.userData;u.oy=s.oy;u.mz=s.mz;let pv=null;
for(const[w,h,d,x,y,z,c,n,rx]of s.p){const m=new THREE.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);if(rx)m.rotation.x=rx;
if(n=='bar'){if(!pv){pv=new THREE.Group();pv.position.z=s.pz;g.add(pv);u.pv=pv}m.position.z-=s.pz;pv.add(m);continue}
g.add(m);if(n){(u[n]=u[n]||[]).push(m);m.userData.b=m.position.clone()}}
if(s.rx)g.rotation.x=s.rx;g.visible=false;wg.add(g);return g}
const cvq=q=>{const c=(a,b,x)=>M.max(0,M.min(1,(x-a)/(b-a)));return{u:q<.15?q/.15:q<.85?1:(1-q)/.15,b:M.sin(M.PI*c(.2,.8,q))}};
function gunAnim(g,i){const u=g.userData,w=WP[i],p=rl>0?1-rl/w.rl:-1;if(i==6){const t=swT();w.n=['BARE HANDS','WOODEN SWORD','STONE SWORD','IRON SWORD'][t];if(u.st!==t){u.st=t;const cs=G.inv.rgb_knife?RGB_COLS[(performance.now()/500|0)%RGB_COLS.length]:(MELEE_KEYS.some(k=>G.inv[k])&&!G.inv.sword_i&&!G.inv.sword_s&&!G.inv.sword_w?0x9aa0a8:[0xb8bec6,0x8a5a2a,0x8a8e96,0xcfd3da][t]);if(G.inv.rgb_knife||u.rgbT!==cs){u.rgbT=cs;const showB=true;(u.blade||[]).forEach((m,j)=>{m.visible=showB;if(j==0||j==2||G.inv.rgb_knife)m.material=mat(cs)})}if(0)(u.blade||[]).forEach((m,j)=>{m.visible=t>0;if(j==0||j==2)m.material=mat(cs)})}}mf.position.z=u.mz;
for(const m of u.mag||[]){let o=0;if(p>=0)o=p<.3?p/.3:p<.6?1:(1-p)/.4;m.position.y=m.userData.b.y-o*.3;m.position.z=m.userData.b.z+o*.03}
for(const m of u.slide||[])m.position.z=m.userData.b.z+rec*.045;
for(const m of u.cyl||[])m.position.x=m.userData.b.x-(p>=0?M.sin(M.PI*p):0)*.07;
for(const m of u.pump||[]){let o=0;if(p>=0)o=M.abs(M.sin(p*M.PI*3));else if(fcd>0)o=M.sin(M.PI*M.min(1,(1-fcd/w.rt)*1.4));m.position.z=m.userData.b.z+o*.14}
if(u.bolt){const q=p>=0?M.min(1,p*1.2):fcd>0?1-fcd/w.rt:-1;const c=q>=0?cvq(q):{u:0,b:0};for(const m of u.bolt){m.position.y=m.userData.b.y+c.u*.035;m.position.z=m.userData.b.z+c.b*.12}}
if(u.pv)u.pv.rotation.x=p>=0?-.55*M.sin(M.PI*M.min(1,p*1.15)):0}

function weapons(){wg=new THREE.Group();wg.position.set(.24,-.22,-.45);cam.add(wg);
const gun=ps=>{const g=new THREE.Group();for(const[w,h,d,x,y,z,c]of ps){const m=new THREE.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m)}g.visible=false;wg.add(g);return g};
CHE=document.getElementById("ch");GM=GUNS.map(gunB);
gren=new THREE.Mesh(new THREE.BoxGeometry(.13,.13,.13),mat(0x3a4a2a));gren.position.set(0,0,-.2);gren.visible=false;wg.add(gren);
mf=new THREE.Mesh(BG,mat(0xffe060,1));mf.scale.set(.14,.14,.02);mf.position.set(0,.03,-.85);mf.visible=false;wg.add(mf)}
function init(){if(!window.THREE){document.body.innerHTML='<p style="padding:20px">Three.js failed to load. An internet connection is needed.</p>';return}
renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});renderer.shadowMap.type=THREE.PCFSoftShadowMap;
scene=new THREE.Scene();scene.background=new THREE.Color();scene.fog=new THREE.Fog(0,5,100);
cam=new THREE.PerspectiveCamera(72,1,.1,270);cam.rotation.order='YXZ';scene.add(cam);
amb=new THREE.AmbientLight(0xffffff,.6);sun=new THREE.DirectionalLight(0xffffff,1);const sc=sun.shadow.camera;sc.left=sc.bottom=-45;sc.right=sc.top=45;sc.near=1;sc.far=200;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;hem=new THREE.HemisphereLight(0xbcd4ff,0x3a3020,.35);scene.add(amb,sun,sun.target,hem);
fl=new THREE.SpotLight(0xfff0c8,0,70,.62,.55,1.1);fl.position.set(.1,-.1,0);fl.target.position.set(0,0,-5);fl.shadow.mapSize.set(1024,1024);fl.shadow.camera.near=.4;fl.shadow.camera.far=60;fl.shadow.bias=-.001;cam.add(fl,fl.target);
fl2=new THREE.PointLight(0xfff0d0,0,9,1.5);fl2.position.set(0,.1,-.3);cam.add(fl2);
FLB=new THREE.Mesh(new THREE.ConeGeometry(5,18,24,1,true).translate(0,-9,0).rotateX(M.PI/2),new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.05,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));FLB.visible=false;FLB.frustumCulled=false;cam.add(FLB);ml=new THREE.PointLight(0xffaa44,0,12);ml.position.set(0,0,-1);cam.add(ml);
CN=new THREE.Color(0x03050a);CD=new THREE.Color(0x7d98a8);CK=new THREE.Color(0xc0653a);SKc=new THREE.Color();CS=new THREE.Color(0xfff2dc);CM=new THREE.Color(0x7f93c8);
BG=new THREE.BoxGeometry(1,1,1);CG=new THREE.ConeGeometry(1,1,4);T1=ntex(1,1,32);T2=ntex(1,2,32);
build();weapons();rs();applyQ();requestAnimationFrame(loop)}
const ROT=()=>matchMedia('(orientation:portrait) and (pointer:coarse)').matches;
function rs(){if(!renderer)return;const r=ROT(),W_=r?innerHeight:innerWidth,H_=r?innerWidth:innerHeight,k=S.res/100/S.pix*(window.ADR||1);renderer.setPixelRatio(M.min(window.devicePixelRatio||1,isM()?1.5:2));renderer.setSize(M.max(160,W_*k|0),M.max(90,H_*k|0),false);cam.aspect=W_/H_;cam.updateProjectionMatrix()}
function applyQ(){const q=S.gfx;renderer.shadowMap.enabled=q>0;sun.castShadow=q>0;const n=M.min(TN,[500,1000,1600][q]);TM.count=TL.count=n;TC.forEach((b,i)=>b.on=i<n);scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}
addEventListener('resize',()=>{rs();mctl();clampB()});addEventListener('orientationchange',()=>setTimeout(rs,250));
// ---------- day / night
function sky(){const hr=G.t%24,a=(hr-6)/12*M.PI,el=M.sin(a),d=ss(-.1,.28,el),dk=M.max(0,1-M.abs(el)*3.5)*.6;dayF=d;NT=d<.3;
SKc.copy(CN).lerp(CD,d).lerp(CK,dk*(d>.02?1:.4));scene.background.copy(SKc);scene.fog.color.copy(SKc);const q=[100,150,200][S.gfx];scene.fog.far=lp(q*.45,q,d);
amb.color.setHex(0x2c3a5a).lerp(new THREE.Color(0xffffff),d);hem.intensity=lp(.08,.42,d);const sx=M.cos(a),sy=el,sz=.35,l=M.hypot(sx,sy,sz),f=el>=0?1:-1;
sun.position.set(pl.x+sx/l*80*f,pl.y+M.abs(sy)/l*80+5,pl.z+sz/l*80*f);sun.target.position.set(pl.x,pl.y,pl.z);sun.intensity=lp(.35,1.05,d);sun.color.copy(CM).lerp(CS,d);
sunM.position.set(cam.position.x+sx/l*170,cam.position.y+sy/l*170,cam.position.z+sz/l*170);moonM.position.set(cam.position.x-sx/l*170,cam.position.y-sy/l*170,cam.position.z-sz/l*170);sunM.visible=el>-.1;moonM.visible=el<.1;stars.material.opacity=1-d;stars.position.copy(cam.position);if(WPM)WPM.position.y=-1.2+M.sin(performance.now()/900)*.06;if(LM)LM.color.setHex(R()<.03?0x332211:0xffd070);if(pl.x>440){scene.background.setHex(0x040506);scene.fog.color.setHex(0x040506);scene.fog.far=45;amb.intensity=.3;hem.intensity=.06;sun.intensity=0}else amb.intensity=.6}
function checkN(){while(G.nd<10&&G.t>=24*(G.nd+1)+6){G.nd++;award('day'+G.nd,200,'DAY '+G.nd+' SURVIVED');if(G.nd<10&&(!MP.on||MP.host))airdrop();save(1);if(G.nd==10)victory()}}
function victory(){if(G.fin)return;G.fin=1;G.od[9]=1;award('ob9',100,'OBJECTIVE COMPLETE');award('campaign',2000,'CAMPAIGN COMPLETED');save();UI='vic';exitLock();
$('vs').innerHTML='<p>FINAL PLAYER LEVEL: '+PR.lvl+'</p><p>TOTAL XP EARNED: '+G.xpe+'</p><p>DAYS SURVIVED: 10 / 10</p><p>LOCATIONS DISCOVERED: '+Object.keys(G.disc).length+' / '+LC.length+'</p><p>OBJECTIVES COMPLETED: '+Object.keys(G.od).length+' / 10</p><p>ITEMS COLLECTED: '+G.items+'</p>';op('vic')}
function vCont(){cp('vic');UI=null;reLock()}
// ---------- loot / inventory
const FDI=['food','apple','banana','cake','bread','water','juice','steak','chips','cola'];function roll(){const dn=dayN(),fm=dn>=5?2.2:dn>=3?1.7:dn>=2?1.25:1,W2=LT.map(([i,w])=>[i,FDI.includes(i)?w*fm:w]);let t=0;for(const[,w]of W2)t+=w;let r=R()*t;for(const[i,w]of W2)if((r-=w)<0)return i;return'food'}
function add(id,n){n=n||1;if(WI.includes(id)){const w=WP[WI.indexOf(id)];if(G.inv[id]){id=w.am;n=w.mg}else n=1}if(AM[id]&&n==1)n=AM[id][0]+(R()*(AM[id][1]-AM[id][0]+1)|0);G.inv[id]=(G.inv[id]||0)+n;G.items+=n;(G.sn||(G.sn={}))[id]=1;note('+ '+IT[id][1]+(n>1?' x'+n:''),'l')}
function lootC(c){const dn=dayN(),o=G.op[c.id];if(o!==undefined&&dn-o<3){note('CONTAINER EMPTY');return}
if(MP.on&&!MP.host){rel({t:'lq',id:c.id},MP.hid);return}
G.op[c.id]=dn;if(MP.on)rel({t:'lo',id:c.id,dn,by:MP.id});giveLoot(c)}
function giveLoot(c){const dn=dayN();G.lc++;SND.loot();const rf=D.rs*(dn>=6?.8:1),n=1+(R()<.55*rf?1:0)+(R()<.2*rf?1:0);if(c.fix)for(const[id,q]of c.fix)add(id,q);else for(let i=0;i<n;i++)add(roll());if(c.sp)award('sp'+c.id,75,'SUPPLY CACHE FOUND')}
function lootReq(from,id){const c=IA.find(a=>a.t=='loot'&&a.id==id);if(!c)return;const dn=dayN(),o=G.op[id];if(o!==undefined&&dn-o<3){rel({t:'ln'},from);return}G.op[id]=dn;rel({t:'lo',id,dn,by:from})}
function lootMark(id,dn,by){G.op[id]=dn;if(by===MP.id){const c=IA.find(a=>a.t=='loot'&&a.id==id);if(c)giveLoot(c)}}
function near(){let b=null,bd=2.8;const fx=-M.sin(yaw),fz=-M.cos(yaw);for(const a of IA){const dx=a.x-pl.x,dz=a.z-pl.z,d=M.hypot(dx,dz);if(d>.01&&d<bd&&(dx*fx+dz*fz)/d>.35&&M.abs(a.y-(pl.y+1))<2.4){bd=d;b=a}}return b}
function inter(){const a=near();if(!a){gather();return}if(a.t=='door'){a.o=a.o?0:1;a.g.rotation.y=a.o?-1.6:0;a.c.on=!a.o;SND.door();if(MP.on)rel({t:'dr',i:IA.indexOf(a),o:a.o})}else if(a.t=='loot')lootC(a);else if(a.t=='trader')shop(a.k);else if(a.t=='stairs')go(a);else sleep()}
function sleep(){if(MP.on){note('YOU CANNOT SLEEP IN MULTIPLAYER','w');return}if(zNear(30)){note('WARNING: AREA IS NOT SAFE','w');return}if(G.sl>0){note('YOU ARE NOT TIRED YET','w');return}let target=M.floor((G.t-6)/24+1)*24+6,a=target-G.t;if(a<=0)a=24;if(G.nd<10&&dayN()==10&&G.t>=234){note('CANNOT SLEEP: SURVIVE THE FINAL NIGHT','w');return}if(G.nd<10&&dayN()==10&&target>246){note('CANNOT SLEEP: SURVIVE THE FINAL NIGHT','w');return}UI='sleep';fire=0;exitLock();$('fd').style.transition='opacity .35s';$('fd').style.opacity=1;note('SLEEPING...');setTimeout(()=>{G.t+=a;checkN();G.hp=M.min(100,G.hp+25);G.sta=100;G.hun=M.max(5,G.hun-12);G.thi=M.max(5,G.thi-15);G.sl=120;sky();save(1);setTimeout(()=>{$('fd').style.opacity=0;if(UI=='sleep'){UI=null;note('GOOD MORNING! YOU RESTED UNTIL MORNING.','x');$('fd').style.transition='opacity 1s'}},400)},2600)}
const zNear=r=>ZS.some(z=>!z.dead&&M.hypot(z.x-pl.x,z.z-pl.z)<r);

// ---------- gathering, tools & crafting (hands -> wood -> stone -> iron)
let gT=0;const toolT=p=>{for(let t=3;t>0;t--)if(G.inv[p+'_'+'wsi'[t-1]])return t;return 0},swT=()=>G.inv.sword_i?3:G.inv.sword_s?2:G.inv.sword_w?1:(MELEE_KEYS.some(k=>G.inv[k])?3:0),meleeDm=()=>{let b=[14,30,46,70][swT()];for(const k of MELEE_KEYS)if(G.inv[k])b=M.max(b,MELEE_NEW[k]);return b};
function gather(){const now=performance.now();if(now-gT<450)return;const fx=-M.sin(yaw),fz=-M.cos(yaw);let best=null,bd=3.4;
const test=(x,z,k,ty,rg)=>{const dx=x-pl.x,dz=z-pl.z,d=M.hypot(dx,dz);if(d>.01&&d<(rg||bd)&&d<bd+(rg?0:0)&&(dx*fx+dz*fz)/d>.55){bd=d;best={k,ty}}};
for(const b of TC){const x=(b[0]+b[2])/2,z=(b[1]+b[3])/2;test(x,z,'t'+M.round(x)+','+M.round(z),'w')}
for(const r of RKC)test(r[0],r[1],'r'+M.round(r[0])+','+M.round(r[1]),'s');
for(const r of IRC)test(r[0],r[1],'i'+M.round(r[0])+','+M.round(r[1]),'i');
if(toolT('scythe'))for(const r of GRP)test(r[0],r[1],'g'+M.round(r[0])+','+M.round(r[1]),'g',2.6);
gT=now;if(!best){if(toolT('shovel'))dig();return}
const hv=G.hv||(G.hv={}),dn=dayN(),e=hv[best.k]||(hv[best.k]={n:0,d:0}),mxu=best.ty=='g'?4:8;
if(e.n>=mxu){if(dn-e.d<3){note('NOTHING LEFT HERE - COME BACK IN A FEW DAYS','w');return}e.n=0}
let ok=0;
if(best.ty=='w'){const t=toolT('axe');if(!t&&R()>.35){note('PUNCHING THE TREE...','l');SND.hit();return}add('wood',t||1);ok=1}
else if(best.ty=='s'){const p=toolT('pick');if(!p){note('YOU NEED A PICKAXE - CRAFT A WOODEN ONE FROM WOOD','w');return}add('stone',p);if(p>1&&R()<.2)add('coal');ok=1}
else if(best.ty=='i'){const p=toolT('pick');if(p<2){note(p?'IRON NEEDS A STONE PICKAXE OR BETTER':'YOU NEED A PICKAXE','w');return}add('ore',p-1);if(R()<.3)add('coal');ok=1}
else{add('fiber',toolT('scythe'));ok=1}
if(ok){e.n++;if(e.n>=mxu)e.d=dn;SND.loot()}}
function dig(){const c=[0,.4,.6,.8][toolT('shovel')];if(R()<c){const r=R();if(r<.5)add('coal');else if(r<.75)add('material');else add('stone')}else note('YOU DIG UP DIRT...','l');SND.step()}
const CR=['TOOLS - WOOD',['axe_w',1,{wood:5}],['shovel_w',1,{wood:4}],['sword_w',1,{wood:6}],
'TOOLS - STONE',['axe_s',1,{stone:4,wood:3}],['shovel_s',1,{stone:3,wood:2}],['sword_s',1,{stone:5,wood:2}],['scythe_s',1,{stone:4,wood:3,fiber:2}],
'SMELTING',['ingot',1,{ore:2,coal:1}],
'TOOLS - IRON',['axe_i',1,{ingot:3,wood:2}],['shovel_i',1,{ingot:2,wood:2}],['sword_i',1,{ingot:4,wood:2}],['scythe_i',1,{ingot:3,wood:2,fiber:2}],
'CLOTHING & ARMOR',['cloth_leather',1,{leather:5,fiber:3}],['cloth_wood',1,{wood:20,fiber:4}],['cloth_iron',1,{ingot:12,leather:4}],['vest1',1,{wood:2,material:8}],['repair',1,{ingot:2,material:4}],
'FIREARMS',['pistol',1,{wood:4,ingot:3,material:2}],['glock',1,{wood:4,ingot:5,material:4}],['shotgun',1,{wood:8,ingot:7,material:5}],['smg',1,{wood:4,ingot:8,material:8}],['mp5',1,{wood:6,ingot:9,material:8}],['magnum',1,{wood:6,ingot:10,material:8}],['dbl',1,{wood:10,ingot:11,material:6}],['rifle',1,{wood:8,ingot:14,material:12}],['hunter',1,{wood:14,ingot:15,material:12}],['ak',1,{wood:12,ingot:17,material:14}],
'AMMO & EXPLOSIVES',['ammo_p',12,{ingot:1,material:1}],['ammo_s',6,{ingot:2,material:2}],['ammo_a',25,{ingot:3,material:3}],['ammo_h',5,{ingot:3,material:3}],['grenade',1,{ingot:2,material:4}]];
const CI={water:'💧',apple:'🍎',banana:'🍌',steak:'🥩',wood:'🪵',ore:'⛏️',material:'🔩',stone:'🪨',coal:'⚫',ingot:'🧱',fiber:'🌿',leather:'🟫'},can=c=>ADMIN_ON||Object.keys(c).every(k=>(G.inv[k]||0)>=c[k]),single=id=>WI.includes(id)||IT[id][0]=='Tools';
const seen=k=>k=='wood'||(G.sn&&G.sn[k])||(G.inv[k]||0)>0,unl=c=>Object.keys(c).every(seen);
function craftH(){return '<h4 id=crh>CRAFTING</h4><p style="color:#aaa;font-size:12px">PUNCH TREES WITH YOUR HANDS (E / USE) FOR WOOD. A PICKAXE MINES STONE, A STONE PICKAXE MINES IRON. A SHOVEL DIGS COAL, A SCYTHE CUTS GRASS FOR FIBER. LEATHER COMES FROM COWS AND PIGS.</p>'+CR.map((r,i)=>{if(typeof r=='string')return '<h4 style="color:#ff2a2a">'+r+'</h4>';const[id,q,c]=r,own=single(id)&&G.inv[id],ok=can(c)&&!own;if(!unl(c)&&!own)return '<div class=ir style="opacity:.35"><span>🔒 '+IT[id][1]+'</span><b>FIND: '+Object.keys(c).filter(k=>!seen(k)).map(k=>CI[k]+' '+IT[k][1]).join(', ')+'</b></div>';return '<div class=ir style="opacity:'+(ok?1:.45)+'"><span>'+IT[id][2]+' '+IT[id][1]+(q>1?' x'+q:'')+(own?' [OWNED]':'')+'</span><b>'+Object.keys(c).map(k=>CI[k]+c[k]).join(' ')+'</b><b onclick="craftI('+i+')">CRAFT</b></div>'}).join('')}
function craftI(i){const[id,q,c]=CR[i];if(single(id)&&G.inv[id]){note('YOU ALREADY HAVE THIS','w');return}if(!can(c)){note('NOT ENOUGH MATERIALS','w');return}for(const k in c)G.inv[k]-=c[k];add(id,q);SND.loot();rInv()}
// ---------- animals (cows, pigs, chickens)
const AN=[],AG=[];let ANinit=0,anT=0;
const ANT={cow:{hp:60,sp:.9,dr:[['steak',2],['leather',2]]},pig:{hp:40,sp:1.3,dr:[['pork',2],['leather',1]]},chicken:{hp:12,sp:1.6,dr:[['chicken',2]]}};
function mkAn(k,x,z){const g=new THREE.Group(),P=(w,h,d,px,py,pz,c)=>{const m=new THREE.Mesh(BG,mat(c));m.scale.set(w,h,d);m.position.set(px,py,pz);g.add(m)};
if(k=='cow'){P(.8,.7,1.5,0,1,0,0xf2f2ee);P(.82,.4,.5,0,1.1,.3,0x2a2a2a);P(.5,.5,.5,0,1.25,.95,0xf2f2ee);P(.3,.2,.12,0,1.1,1.22,0xe0a8a0);P(.1,.2,.1,-.22,1.6,.9,0xdddddd);P(.1,.2,.1,.22,1.6,.9,0xdddddd);for(const[a,b]of[[-.28,-.55],[.28,-.55],[-.28,.55],[.28,.55]])P(.16,.65,.16,a,.32,b,0x2a2a2a)}
else if(k=='pig'){P(.6,.5,1,0,.6,0,0xf0a8a8);P(.4,.4,.4,0,.72,.65,0xf0a8a8);P(.22,.16,.1,0,.66,.88,0xd98a8a);P(.1,.12,.06,-.14,.95,.6,0xd98a8a);P(.1,.12,.06,.14,.95,.6,0xd98a8a);for(const[a,b]of[[-.2,-.35],[.2,-.35],[-.2,.35],[.2,.35]])P(.14,.32,.14,a,.16,b,0xd98a8a)}
else{P(.3,.3,.4,0,.4,0,0xffffff);P(.15,.18,.15,0,.62,.22,0xffffff);P(.06,.05,.1,0,.6,.33,0xe8b020);P(.05,.08,.1,0,.74,.22,0xd02020);P(.1,.2,.1,0,.5,-.22,0xeeeeee);P(.04,.2,.04,-.07,.1,0,0xe8b020);P(.04,.2,.04,.07,.1,0,0xe8b020)}
const a={k,g,x,z,hp:ANT[k].hp,tx:x,tz:z,tm:R()*4,fl:0,dead:0,dt:0};g.userData.an=a;g.position.set(x,GY(x,z),z);g.rotation.y=R()*6.28;scene.add(g);AN.push(a);AG.push(g);return a}
function spawnOne(far){const ks=['cow','cow','pig','pig','chicken','chicken','chicken'],k=ks[R()*ks.length|0];for(let t=0;t<30;t++){const x=(R()-.5)*440,z=(R()-.5)*440,h=GY(x,z);if(h<1||h>9||!free(x,z,2)||hit(F,x,z,1.2)||M.hypot(x-pl.x,z-pl.z)<(far?45:12))continue;return mkAn(k,x,z)}}
function spawnAnimals(){if(ANinit)return;ANinit=1;for(let i=0;i<30;i++)spawnOne(0)}
function hurtA(a,dm){if(a.dead)return;a.hp-=dm;a.fl=4;if(a.hp<=0){a.dead=1;a.dt=0;const j=AG.indexOf(a.g);if(j>=0)AG.splice(j,1);for(const[id,n]of ANT[a.k].dr)add(id,M.max(1,n-(R()<.4?1:0)));fxs('b',a.g.position,6,3,.6)}}
function updAnimals(dt){anT+=dt;if(anT>40){anT=0;if(AN.filter(a=>!a.dead).length<30)spawnOne(1)}
for(let i=AN.length-1;i>=0;i--){const a=AN[i],dx=a.x-pl.x,dz=a.z-pl.z,d=M.hypot(dx,dz);
if(a.dead){a.dt+=dt;a.g.rotation.z=M.min(1.5,a.dt*4);if(a.dt>8){scene.remove(a.g);AN.splice(i,1)}continue}
a.g.visible=d<95;if(d>70)continue;const T=ANT[a.k];a.tm-=dt;let mx=0,mz=0,s=0;
if(a.fl>0){a.fl-=dt;mx=dx;mz=dz;s=T.sp*2.6}else{if(a.tm<=0){a.tm=3+R()*6;if(R()<.6){a.tx=a.x+(R()-.5)*16;a.tz=a.z+(R()-.5)*16}else{a.tx=a.x;a.tz=a.z}}mx=a.tx-a.x;mz=a.tz-a.z;if(M.hypot(mx,mz)>.6)s=T.sp*.5}
const l=M.hypot(mx,mz);if(l>.01&&s){const vx=mx/l*s*dt,vz=mz/l*s*dt;a.g.rotation.y=M.atan2(mx,mz);if(!hit(W,a.x+vx,a.z,.5)&&!hit(F,a.x+vx,a.z,.4)&&free(a.x+vx,a.z,.6))a.x+=vx;if(!hit(W,a.x,a.z+vz,.5)&&!hit(F,a.x,a.z+vz,.4)&&free(a.x,a.z+vz,.6))a.z+=vz}
a.g.position.set(a.x,GY(a.x,a.z),a.z)}}
function rInv(){let h='';for(const c of CATS){const ids=Object.keys(IT).filter(i=>IT[i][0]==c&&G.inv[i]>0);if(!ids.length)continue;h+='<h4>'+c.toUpperCase()+'</h4>';for(const i of ids)h+='<div class=ir><span>'+IT[i][2]+' '+IT[i][1]+' x'+G.inv[i]+(G.cur==WI.indexOf(i)&&WI.includes(i)?' [EQUIPPED]':'')+'</span><b onclick="useI(\''+i+'\')">'+(WI.includes(i)||c=='Armor'?'EQUIP':'USE')+'</b><b onclick="dropI(\''+i+'\')">DROP</b><b onclick="insp(\''+i+'\')">INFO</b></div>'}
const A=G.arm;$('il').innerHTML=h+'<h4>EQUIPPED ARMOR</h4><p>'+(A?AR[A.t].n+' - durability '+M.ceil(A.dur)+' / '+AR[A.t].dur:'NONE')+'</p>'+craftH()}
function insp(i){$('idesc').textContent=IT[i][1]+': '+IT[i][3]}
const EF={food:[35,0,0],apple:[15,3,0],banana:[18,0,0],cake:[30,0,0],bread:[25,0,0],water:[0,40,0],juice:[5,28,0],bandage:[0,0,25],medkit:[0,0,70],syringe:[0,0,45],steak:[40,0,0],chips:[12,0,0],cola:[0,20,0],adrenaline:[0,0,30],chicken:[22,0,0],pork:[30,0,0],soup:[45,25,0],stew:[70,10,0]};
function useI(id){if(!G.inv[id])return;const t=IT[id][0],E=EF[id];let ok=1;
if(E){G.hun=M.min(100,G.hun+E[0]);G.thi=M.min(100,G.thi+E[1]);G.hp=M.min(100,G.hp+E[2]);if(id=='cola')G.sta=100;if(id=='adrenaline')G.boost=25}else if(id=='repair'){if(!G.arm){note('NO ARMOR EQUIPPED');return}G.arm.dur=M.min(AR[G.arm.t].dur,G.arm.dur+50)}else if(id=='battery')G.bat=M.min(100,G.bat+60);
else if(id.startsWith('cloth_')){const n={cloth_leather:3,cloth_wood:4,cloth_iron:5}[id];G.arm={t:n,dur:AR[n].dur}}else if(id.startsWith('vest')){const n=+id[4]-1;G.arm={t:n,dur:AR[n].dur}}else if(WI.includes(id)){setW(WI.indexOf(id));ok=0}else if(id=='grenade'){gEq();ok=0}else if(t=='Ammunition'){reload();ok=0}else if(t=='Tools'){note('TOOLS ARE USED AUTOMATICALLY WHEN YOU GATHER OR FIGHT','l');return}else{note('CANNOT USE THIS ITEM');return}
if(ok)G.inv[id]--;SND.ui();rInv()}
const GS=[['apple',1],['banana',1],['bread',1],['chips',1],['cake',2],['food',2],['steak',3],['water',1],['juice',1],['cola',2],['syringe',3],['bandage',1],['medkit',5],['ammo_p',2],['ammo_s',3],['ammo_a',4],['ammo_h',4],['grenade',5],['repair',3],['vest1',6],['vest2',12]];
const NPCS=[{n:'VILLAGE TRADER',x:TRX,z:TRZ,c:[0x6a7a3a,0x2a3a5a,0x5a3a1a],sh:GS},
{n:'DOCTOR',x:-56,z:26,c:[0xe8e8e8,0x2a3a5a,0xd02020],sh:[['syringe',2],['bandage',1],['medkit',4],['adrenaline',5],['apple',1],['water',1],['vest1',5],['repair',3]]},
{n:'GUNSMITH',x:56,z:-47,c:[0x3a3a3a,0x222222,0x6a6a6a],sh:[['ammo_p',2],['ammo_s',3],['ammo_a',4],['ammo_h',4],['grenade',5],['vest2',12],['vest3',22]]},
{n:'FARMER',x:110,z:-9,c:[0x4a6a2a,0x3a4a6a,0xd8c060],sh:[['apple',1],['banana',1],['bread',1],['chips',1],['steak',3],['cake',2],['water',1],['juice',1],['cola',2]]}];
let SHc=GS;
function shop(k){if(UI)return;const n=NPCS[k||0];SHc=n.sh;$('sht').textContent=n.n;UI='shop';exitLock();rShop();op('shop')}
function rShop(){$('shb').textContent='YOUR BATTERIES: '+(G.inv.battery||0);$('shl').innerHTML=SHc.map(([id,p],i)=>'<div class=ir><span>'+IT[id][2]+' '+IT[id][1]+'</span><b>'+p+' BAT</b><b onclick="buy('+i+')">BUY</b></div>').join('')}
function buy(i){const[id,p]=SHc[i];if((G.inv.battery||0)<p){note('NOT ENOUGH BATTERIES','w');return}G.inv.battery-=p;add(id,AM[id]?AM[id][0]:1);SND.loot();rShop()}
function dropI(id){if(WI.includes(id)&&WI.filter(w=>G.inv[w]).length<2){note('CANNOT DROP YOUR LAST WEAPON','w');return}G.inv[id]--;if(WI.includes(id)&&G.cur==WI.indexOf(id))setW(WI.findIndex(w=>G.inv[w]));note('DROPPED '+IT[id][1].toUpperCase());rInv()}
// ---------- weapons
let aim=0,fire=0,fp=0,fcd=0,rl=0,rlp=0,thT=0,rec=0,mfT=0,shk=0,dmT=0,spr=0,spT=0,jmp=0,bobT=0,stp=0,spn=0,tk=0,tm5=0,hudT=0,mmT=0;
function showGM(){GM.forEach((g,j)=>g.visible=!G.gren&&j==G.cur);gren.visible=!!G.gren}
function setW(i){if(!G.inv[WI[i]]){note('WEAPON NOT FOUND');return}if(G.cur!==i)lastW=G.cur;G.cur=i;G.gren=0;rl=0;rlp=0;showGM();SND.ui()}
function swapW(dir){dir=dir||1;for(let k=1;k<=WI.length;k++){const i=((G.cur+k*dir)%WI.length+WI.length)%WI.length;if(G.inv[WI[i]]){setW(i);return}}}
function gEq(){if(G.gren)G.gren=0;else if(G.inv.grenade>0){G.gren=1;rl=0}else{note('NO GRENADES','w');return}showGM()}
function reload(){const w=WP[G.cur];if(G.gren||rl>0||G.mag[G.cur]>=w.mg||!(G.inv[w.am]>0))return;rl=w.rl;rlp=1;SND.rel()}
function flash(){if(G.fl)G.fl=0;else if(G.bat>0)G.fl=1;else note('NO BATTERY','w');SND.ui()}
function melee(w){fcd=w.rt;rec=1.6;nz(.12,2600,.25,'highpass');const fx=-M.sin(yaw),fz=-M.cos(yaw);for(const z of ZS){if(z.dead)continue;const dx=z.x-pl.x,dz=z.z-pl.z,d=M.hypot(dx,dz);if(d<2.6*(ZT[z.t].sc>1.5?1.4:1)&&(dx*fx+dz*fz)/(d||1)>.4){const sn=z.pass||z.st!='c';dmgZ(z,meleeDm()*(sn?3:1));fxs('b',z.g.position,6,3,.6);SND.hit();if(sn)note('SNEAK ATTACK!','x')}}for(const a of AN){if(a.dead)continue;const dx=a.x-pl.x,dz=a.z-pl.z,d=M.hypot(dx,dz);if(d<2.8&&(dx*fx+dz*fz)/(d||1)>.4){hurtA(a,meleeDm());fxs('b',a.g.position,5,3,.5);SND.hit()}}}
function shoot(){const w=WP[G.cur];if(w.pick){PICKACT();return}if(w.melee){melee(w);return}if(G.mag[G.cur]<=0){if(G.inv[w.am]>0)reload();else{SND.ui();note('NO AMMO','w')}fcd=.3;return}
G.mag[G.cur]--;if(w.rpg){fcd=w.rt;rec=1;rpgFire();return}fcd=w.rt;rec=1;pit=M.min(1.4,pit+w.rc*.012);yaw+=(R()-.5)*w.rc*.006;mfT=.06;SND.shot(G.cur);if(MP.on)rel({t:'sh',w:G.cur});for(const z of ZS)if(!z.dead&&!z.pass&&M.hypot(z.x-pl.x,z.z-pl.z)<(G.cur==3?38:24)&&z.st!='c'){z.st='c';z.rt=.3}
const o=cam.position,f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),TG=ZG.concat(AG);for(let i=0;i<w.pl;i++){const d=f.clone();d.x+=(R()-.5)*w.sp*2*(aim?.15:1);d.y+=(R()-.5)*w.sp*2*(aim?.15:1);d.z+=(R()-.5)*w.sp*2*(aim?.15:1);d.normalize();const rc=new THREE.Raycaster(o,d,0,w.rg),h=rc.intersectObjects(TG,true);let hz=null;
if(h.length){let ob=h[0].object;const hd=ob.name=='head';while(ob&&!(ob.userData&&(ob.userData.z||ob.userData.an)))ob=ob.parent;if(ob&&ob.userData.an){hz=1;hurtA(ob.userData.an,w.dm);fxs('b',h[0].point,5,3,.5);SND.hit()}else if(ob){hz=ob.userData.z;dmgZ(hz,w.dm*(hd?2.2:1));fxs('b',h[0].point,6,3,.6);SND.hit()}}
if(!hz&&i==0)impact(o,d,w.rg)}}
function impact(o,d,r){const p=new THREE.Vector3();for(let t=1;t<r;t+=1.5){p.copy(o).addScaledVector(d,t);const g=GY(p.x,p.z);if(p.y<g||(p.y<g+3&&(hit(W,p.x,p.z,0)||hit(F,p.x,p.z,0)))){fxs('s',p,5,3,.3);fxs('d',p,4,2,.5);return}}}
const FMt={s:new THREE.MeshBasicMaterial({color:0xffd24a}),b:new THREE.MeshBasicMaterial({color:0x7a0d0d}),d:new THREE.MeshBasicMaterial({color:0x7a7468}),f:new THREE.MeshBasicMaterial({color:0xff7a1a})};
function fxs(k,p,n,sp,life){if(FX.length>160)return;for(let i=0;i<n;i++){const m=new THREE.Mesh(BG,FMt[k]);m.scale.setScalar(.06+R()*.08);m.position.copy(p);scene.add(m);FX.push({m,v:new THREE.Vector3((R()-.5)*sp,R()*sp*.8,(R()-.5)*sp),l:life})}}
function thr(){if(!G.inv.grenade||thT>0)return;G.inv.grenade--;thT=.6;const f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),m=new THREE.Mesh(new THREE.BoxGeometry(.22,.22,.22),mat(0x3a4a2a));m.position.copy(cam.position).addScaledVector(f,.6);scene.add(m);GR.push({m,v:f.multiplyScalar(15).add(new THREE.Vector3(0,3,0)),t:2.2});if(!G.inv.grenade){G.gren=0;showGM()}}
function boom(p){if(MP.on)rel({t:'bm',x:p.x,y:p.y,z:p.z});SND.boom();fxs('f',p,30,9,.7);fxs('d',p,12,6,1);const s=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.6,1.6),new THREE.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.8}));s.position.copy(p);scene.add(s);FX.push({m:s,v:new THREE.Vector3(),l:.35,sp:1});
for(const z of ZS.slice()){if(z.dead)continue;const d=M.hypot(z.x-p.x,z.z-p.z);if(d<9)dmgZ(z,170*(1-d/9))}const d=M.hypot(pl.x-p.x,pl.z-p.z);if(d<5){hurt(45*(1-d/5));shk=.6}}
// ---------- zombies
const HM=()=>mat(0x9aa88a);
function mkZ(t,px,pz,po){po=po||{};const T=ZT[t],g=new THREE.Group(),b=mat(T.c);const P=(w,h,d,x,y,z,m,n,par)=>{const o=new THREE.Mesh(BG,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.name=n||'';o.castShadow=S.gfx>1;(par||g).add(o);return o};
P(.6,.75,.35,0,1.15,0,b,'body');P(.62,.3,.37,0,1.32,0,mat(t=='h'?0x0a0a0d:0x2e3a55),'body');P(.22,.22,.02,.12,1.1,.19,mat(0x7a0d0d),'body');P(.2,.06,.3,0,1.6,.04,mat(0x5a0a0a),'body');P(.36,.36,.36,0,1.75,0,t=='h'?mat(0x2a2d34):HM(),'head');const ey=mat(po.pass?0x7fd0ff:t=='h'?0xff3020:0xffe9a0,1);P(.07,.07,.04,-.09,1.78,.19,ey);P(.07,.07,.04,.09,1.78,.19,ey);P(.17,.17,.7,-.4,1.5,.3,b,'arm');P(.17,.17,.7,.4,1.5,.3,b,'arm');if(t=='o')P(.46,.2,.46,0,1.98,0,mat(0x2a3a22),'helm');if(t=='y'){P(.12,.35,.12,-.18,2.05,0,mat(0xd8d0b0));P(.12,.35,.12,.18,2.05,0,mat(0xd8d0b0))}if(t=='e')P(.3,.3,.3,0,1.2,.2,mat(0xb6ff4a,1));if(G.df==2){P(.08,.1,1,.42,1.52,.85,mat(0xc8ccd4),'sw');P(.34,.08,.1,.42,1.52,.35,mat(0x4a3320),'sw')}
const l1=new THREE.Group(),l2=new THREE.Group();l1.position.set(-.16,.78,0);l2.position.set(.16,.78,0);P(.22,.78,.22,0,-.39,0,b,'leg',l1);P(.22,.78,.22,0,-.39,0,b,'leg',l2);g.add(l1,l2);g.scale.set(T.sc*(t=='e'?1.35:1),T.sc,T.sc*(t=='e'?1.35:1));
const z={t,hp:T.hp*(1+.07*(dayN()-1))*D.hp,x:px,z:pz,st:'w',tx:px,tz:pz,tm:0,ph:R()*6,cd:0,lx:px,lz:pz,g,l1,l2,dead:0,gt:0,pass:po.pass?1:0,ho:po.ho?1:0,rt:0,net:po.net?1:0,nid:MP.nid++};g.userData.z=z;g.position.set(px,GY(px,pz),pz);scene.add(g);ZS.push(z);ZG.push(g);return z}
function rmZ(z){delete MP.ZM[z.nid];scene.remove(z.g);let i=ZS.indexOf(z);if(i>=0)ZS.splice(i,1);i=ZG.indexOf(z.g);if(i>=0)ZG.splice(i,1)}
function dmgZ(z,d,by){if(z.dead)return;if(MP.on&&z.net){rel({t:'hz',id:z.nid,d:M.min(d,400)},MP.hid);return}z.by=by||'me';z.hp-=d;z.pass=0;if(z.st!='c'){z.st='c';SND.grow()}z.rt=0;if(z.hp<=0){z.dead=1;z.gt=0;const i=ZG.indexOf(z.g);if(i>=0)ZG.splice(i,1);if(z.t=='y')G.boss=1;fxs('b',z.g.position,10,4,.8);if(!z.by||z.by==='me')gotKill(z.t);else rel({t:'kl',zt:z.t},z.by)}}
function gotKill(t){G.kills++;drop({t});if(G.kills%10==0)award('k'+G.kills,50,G.kills+' ZOMBIES KILLED')}
function ztype(night,dn){const q=R();if(night){if(dn>=2&&q<.2)return'h';if(dn>=3&&q<.3)return'c';if(dn>=3&&q<.4)return'e';if(dn>=4&&q<.5)return'p';if(dn>=3&&q<.58)return'o';if(dn>=2&&q<.74)return'b';if(R()<.2+.03*dn)return'r'}return'n'}
function spawnZ(init){const dn=dayN(),day=!NT,np=MP.on?Object.keys(MP.peers).length+1:1,mx=M.round((day?8+dn*2:20+dn*3.5)*((D.ag+.4)/1.4)*(1+.6*(np-1)));if(ZS.filter(z=>!z.dead&&!z.ho).length>=M.min(M.floor([16,28,42][S.gfx]*PFq)*(1+.5*(np-1)),mx))return;
const c=pickP();for(let k=0;k<8;k++){const a=R()*6.28,r=38+R()*28,x=c.x+M.cos(a)*r,z=c.z+M.sin(a)*r;if(!free(x,z,1)||PL().some(p=>M.hypot(x-p.x,z-p.z)<25))continue;mkZ(day?'n':ztype(1,dn),x,z,{pass:day});return}}
function spawnIn(a){const dn=dayN();if(a.boss&&!G.boss&&!ZS.some(z=>z.t=='y'&&!z.dead)&&M.hypot(a.x-pl.x,a.z-pl.z)>10){mkZ('y',a.x,a.z,{ho:1});return}
for(let k=0;k<12;k++){const x=a.x+(R()-.5)*a.w,z=a.z+(R()-.5)*a.d;if(hit(F,x,z,.8)||hit(W,x,z,.8)||PL().some(p=>M.hypot(x-p.x,z-p.z)<7))continue;let t='n';if(a.mil)t=R()<.6?'o':'r';else if(R()<.25)t=ztype(1,M.max(dn,3));mkZ(t,x,z,{ho:1});return}}
function drop(z){if(z.t=='y'){add('vest3');add('battery',8);add('syringe',3);G.boss=1;award('boss',500,'TYRANT DEFEATED');return}const r=R();let it=null;if(r<.28)it='battery';else if(r<.4)it=['ammo_p','ammo_s','ammo_a','ammo_h'][R()*4|0];else if(r<.5)it=['apple','banana','bread','chips'][R()*4|0];else if(r<.55)it='bandage';else if(r<.65)it='material';else if(r<.57)it='syringe';if(it)add(it)}
function spit(z,tp){tp=tp||pl;const m=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0x9aff3a}));m.scale.setScalar(.28);m.position.set(z.x,GY(z.x,z.z)+1.6,z.z);scene.add(m);const v=new THREE.Vector3(tp.x-z.x,(tp.y||pl.y)+1.2-m.position.y,tp.z-z.z).normalize().multiplyScalar(14);if(MP.on)rel({t:'sp',o:[m.position.x,m.position.y,m.position.z],v:[v.x,v.y,v.z]});ACID.push({m,v,t:4});SND.hit()}
function explodeZ(z){const p=z.g.position;fxs('f',p,26,8,.7);fxs('d',p,10,5,.9);SND.boom();for(const q of PL()){const d=M.hypot(q.x-z.x,q.z-z.z);if(d<6)hitP(q,40*(1-d/6))}if(MP.on)rel({t:'bm',x:z.x,y:p.y,z:z.z});shk=.5;dmgZ(z,9999)}
function horde(){const dn=dayN();note('A HORDE IS COMING! RUN OR FIGHT!','w');SND.grow();for(let i=0,k=0;i<4+dn&&k<40;k++){const a=R()*6.28,r=32+R()*15,x=pl.x+M.cos(a)*r,z=pl.z+M.sin(a)*r;if(!free(x,z,1))continue;mkZ(ztype(1,dn),x,z,{});i++}}
function go(a){UI='sleep';$('fd').style.opacity=1;setTimeout(()=>{pl.x=a.tx;pl.z=a.tz;pl.y=GY(a.tx,a.tz);pl.vy=0;yaw=a.yaw;pit=0;setTimeout(()=>{$('fd').style.opacity=0;if(UI=='sleep')UI=null},500)},800)}
const CZ=6,CNN=100,PC=new Int8Array(CNN*CNN);let NAV=null,NB=[],NBM=null,navT=0;const cxo=i=>-WR+(i+.5)*CZ;
function passC(i,j){if(i<0||j<0||i>=CNN||j>=CNN)return 0;const k=j*CNN+i;if(PC[k])return PC[k]==1;const x=cxo(i),z=cxo(j),h=GY(x,z),ok=(h>-2||(x>49&&x<71&&M.abs(z)<2.5))&&M.hypot(x,z)<WR-8&&!hit(W,x,z,2.4);PC[k]=ok?1:2;return ok}
function astar(sx,sz,gx,gz){const si=cl(M.floor((sx+WR)/CZ),0,CNN-1),sj=cl(M.floor((sz+WR)/CZ),0,CNN-1);let ti=cl(M.floor((gx+WR)/CZ),0,CNN-1),tj=cl(M.floor((gz+WR)/CZ),0,CNN-1);
if(!passC(ti,tj)){let f=0;for(let r=1;r<8&&!f;r++)for(let a=-r;a<=r&&!f;a++)for(let b=-r;b<=r&&!f;b++)if(M.max(M.abs(a),M.abs(b))==r&&passC(ti+a,tj+b)){ti+=a;tj+=b;f=1}}
const N=CNN*CNN,g=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),dn=new Uint8Array(N),hp=[],hf=(i,j)=>M.hypot(i-ti,j-tj);
const push=(k,f)=>{hp.push([f,k]);let c=hp.length-1;while(c>0){const p=(c-1)>>1;if(hp[p][0]<=hp[c][0])break;const t=hp[p];hp[p]=hp[c];hp[c]=t;c=p}};
const pop=()=>{const t=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let c=0;for(;;){const a=c*2+1,b=a+1;let m=c;if(a<hp.length&&hp[a][0]<hp[m][0])m=a;if(b<hp.length&&hp[b][0]<hp[m][0])m=b;if(m==c)break;const t2=hp[m];hp[m]=hp[c];hp[c]=t2;c=m}}return t};
const s=sj*CNN+si;g[s]=0;push(s,hf(si,sj));let best=s,bh=hf(si,sj),it=0;
while(hp.length&&it++<9000){const k=pop()[1];if(dn[k])continue;dn[k]=1;const i=k%CNN,j=(k/CNN)|0,h0=hf(i,j);if(h0<bh){bh=h0;best=k}if(i==ti&&j==tj){best=k;break}
for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const ni=i+a,nj=j+b;if(!passC(ni,nj))continue;if(a&&b&&(!passC(i+a,j)||!passC(i,j+b)))continue;if(M.abs(GY(cxo(ni),cxo(nj))-GY(cxo(i),cxo(j)))>1.2)continue;const nk=nj*CNN+ni,ng=g[k]+(a&&b?1.41:1);if(ng<g[nk]){g[nk]=ng;from[nk]=k;push(nk,ng+hf(ni,nj)*1.05)}}}
const p=[];for(let k=best;k>=0;k=from[k])p.push([cxo(k%CNN),cxo((k/CNN)|0)]);return p.reverse()}
function bOf(x,z){for(const b of BS)if(M.abs(x-b[0])<b[2]/2&&M.abs(z-b[1])<b[3]/2)return b;return null}
function route(sx,sz,gx,gz){let pre=[],post=[];const bs=bOf(sx,sz),bg=bOf(gx,gz);if(bs&&bs===bg)return[[gx,gz]];
if(bs){const dx=bs[0],dz=bs[1]+bs[3]/2;pre=[[dx,dz-1.5],[dx,dz+2.5]];sx=dx;sz=dz+2.5}
if(bg){const dx=bg[0],dz=bg[1]+bg[3]/2;post=[[dx,dz+2.5],[dx,dz-1.5],[gx,gz]];gx=dx;gz=dz+2.5}
return pre.concat(astar(sx,sz,gx,gz),post)}
function navCalc(){if(NAV)NAV.p=route(pl.x,pl.z,NAV.x,NAV.z)}
function setNav(x,z,q){if(M.hypot(x,z)>WR-5)return;NAV={x,z,p:[],s:0};PC.fill(0);if(G)G.nav=[x,z];navCalc();if(!q)note('DESTINATION MARKED - FOLLOW THE CYAN BEACONS','x')}
function clearNav(q){NAV=null;if(G)G.nav=null;NB.forEach(m=>m.visible=false);if(NBM)NBM.visible=false;if(!q)note('DESTINATION REMOVED')}
function navBeacons(){if(!NB.length){for(let i=0;i<12;i++){const m=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0x40ffff}));m.scale.setScalar(.45);m.visible=false;scene.add(m);NB.push(m)}NBM=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0x40ffff,transparent:true,opacity:.55}));NBM.scale.set(.7,90,.7);NBM.visible=false;scene.add(NBM)}
if(!NAV||pl.x>440){NB.forEach(m=>m.visible=false);NBM.visible=false;return}
const P=NAV.p;let s=0,bd=1e9;for(let i=0;i<P.length;i++){const d=(P[i][0]-pl.x)**2+(P[i][1]-pl.z)**2;if(d<bd){bd=d;s=i}}NAV.s=s;const tt=performance.now()/300;
for(let i=0;i<12;i++){const p=P[s+2+i],m=NB[i];if(!p){m.visible=false;continue}m.visible=true;m.position.set(p[0],GY(p[0],p[1])+1.3+M.sin(tt+i)*.15,p[1]);m.rotation.y+=.05}
NBM.visible=true;NBM.position.set(NAV.x,GY(NAV.x,NAV.z)+45,NAV.z)}
function mapTap(e){if(UI!='map'||!G)return;const c=$('bm'),r=c.getBoundingClientRect();let u,v;if(ROT()){u=(e.clientY-r.top)/r.height;v=1-(e.clientX-r.left)/r.width}else{u=(e.clientX-r.left)/r.width;v=(e.clientY-r.top)/r.height}setNav((u*c.width-c.width/2)/1.2,(v*c.height-c.height/2)/1.2);drawMap(c,0,0,1.2,1)}
function mkDrop(x,z,id,q){const y=GY(x,z);ADM.push(bx(1.2,1.2,1.2,x,y+.6,z,0x2a4a8a),bx(1.3,.2,1.3,x,y+1.3,z,0xf2c200,0,1),bx(.5,40,.5,x,y+21,z,0xcccccc,0,1));cont(x,y+1,z,'Airdrop Crate',1,[['ammo_a',30],['ammo_h',8],['ammo_p',30],['syringe',2],['battery',4],['vest2',1],['steak',2]]);const c=IA[IA.length-1];c.ad=1;if(id)c.id=id;AIRD.push({x,z,id:c.id});if(!q)note('AIRDROP LANDED! CHECK THE MAP','x')}
function airdrop(){const c0=pickP();for(let k=0;k<30;k++){const a=R()*6.28,r=60+R()*60,x=c0.x+M.cos(a)*r,z=c0.z+M.sin(a)*r;if(!free(x,z,3)||rd(x,z)<3)continue;let id=0;if(MP.on)id=1e6+MP.adn++;mkDrop(x,z,id);if(MP.on)rel({t:'ad',x,z,id});return}}
let PFq=1,fe=.016,pfT=0;function perfAdj(dt){fe=fe*.95+M.min(dt,.1)*.05;pfT+=dt;if(pfT>2){pfT=0;if(fe>.034)PFq=M.max(.45,PFq-.12);else if(fe<.022)PFq=M.min(1,PFq+.06)}}
function updZ(z,dt){const T=ZT[z.t];if(z.dead){z.gt+=dt;z.g.rotation.x=M.min(1.5,z.gt*3);if(z.gt>4)rmZ(z);return}const tp=nearP(z);if(!tp)return;const dx=tp.x-z.x,dz=tp.z-z.z,d=M.hypot(dx,dz);const far=d>55;z.g.visible=d<120;if(far){z.fc=(z.fc||0)+1;z.ac=(z.ac||0)+dt;if(z.fc%3)return;dt=z.ac;z.ac=0}else z.ac=0;
if(d>130||(!z.ho&&((z.pass&&NT)||(!z.pass&&!NT))&&d>40)){rmZ(z);return}z.cd=M.max(0,z.cd-dt);const fy=z.g.rotation.y,toP=d>.01?(dx*M.sin(fy)+dz*M.cos(fy))/d:1;
let det=T.det*D.ag*(NT?1.2:1);if(z.t=='h'&&!NT)det*=.5;if(tp.fl)det*=z.t=='h'?2:1.3;if(tp.spr)det*=1.25;if(tp.crh)det*=.45;if(z.pass)det=0;
const sp=T.sp*D.zs*(z.t=='h'&&!NT?.5:1)*(NT&&z.t!='n'?1.1:1);let mx=0,mz=0,s=0;
if(z.st=='w'){if(d<det&&(toP>.26||(tp.spr&&d<11))){z.st='c';z.rt=.35+R()*.25;if(R()<.5)SND.grow()}else{z.tm-=dt;if(z.tm<=0){z.tx=z.x+(R()-.5)*30;z.tz=z.z+(R()-.5)*30;z.tm=4+R()*6}mx=z.tx-z.x;mz=z.tz-z.z;s=sp*.3;if(M.hypot(mx,mz)<1)z.tm=0}}
else if(z.st=='c'){z.lx=tp.x;z.lz=tp.z;mx=dx;mz=dz;if(d>det*1.7){z.st='s';z.tm=7}else if(z.t=='p'&&d<16&&d>4){s=0;if(z.cd<=0){z.cd=2.2;spit(z,tp)}}else if(z.t=='e'&&d<2.8){explodeZ(z);return}else if(d>1.7)s=sp;else{mx=dx;mz=dz;if(z.cd<=0&&z.rt<=0){z.cd=T.cd||1.1;hitP(tp,T.dm)}}}
else{z.tm-=dt;if(d<det&&(toP>.26||(tp.spr&&d<11))){z.st='c';z.rt=.3}else{mx=z.lx-z.x;mz=z.lz-z.z;s=sp*.6;if(M.hypot(mx,mz)<1.5||z.tm<=0){z.st='w';z.tm=0}}}
if(z.rt>0){z.rt-=dt;s=0}const l=M.hypot(mx,mz);if(l>.01){z.g.rotation.y=M.atan2(mx,mz);if(s){const vx=mx/l*s*dt,vz=mz/l*s*dt;if(!hit(W,z.x+vx,z.z,.5))z.x+=vx;if(!hit(W,z.x,z.z+vz,.5))z.z+=vz}}
z.g.position.set(z.x,GY(z.x,z.z),z.z);z.ph+=dt*s*2.4;z.l1.rotation.x=M.sin(z.ph)*.7;z.l2.rotation.x=-M.sin(z.ph)*.7}
// ---------- multiplayer (host-authoritative; the server only relays) ----------
const LP={id:'me',hp:100};let PLC=[LP];
function refP(){LP.x=pl.x;LP.y=pl.y;LP.z=pl.z;LP.spr=spr;LP.crh=crh;LP.fl=(G&&G.fl&&G.bat>0)?1:0;LP.hp=G?G.hp:100;PLC=MP.on?[LP,...Object.values(MP.peers)]:[LP];return PLC}
const PL=()=>refP();
function nearP(z){let b=null,bd=1e12;for(const p of PLC){if(p.hp<=0||(p.x>440)!=(z.x>440))continue;const d=(p.x-z.x)**2+(p.z-z.z)**2;if(d<bd){bd=d;b=p}}return b}
function pickP(){const L=PL().filter(p=>p.x<=440&&p.hp>0);return L.length?L[R()*L.length|0]:LP}
function hitP(p,d){if(p.id==='me')hurt(d);else rel({t:'dm',d},p.id)}
const r1=v=>M.round(v*10)/10,r2=v=>M.round(v*100)/100;
function mpSend(o){const w=MP.ws;if(w&&w.readyState===1)w.send(JSON.stringify(o))}
function rel(d,to){mpSend(to?{t:'r',to,d}:{t:'r',d})}
function mpSt(s){const e=$('mpst');if(e)e.textContent=s}
function mpUrl(){return ($('mps').value||'').trim()||''}
function mpName(){return ($('mpn').value||'Player').replace(/[^\p{L}\p{N} _\-]/gu,'').trim().slice(0,14)||'Player'}
function openMP(){const sv=LG('dz_mp',{});$('mps').value=sv.server||(location.protocol==='https:'?'wss://':'ws://')+location.host;$('mpn').value=sv.n||'';op('mp');if(MP.code)lobby();else{$('mp1').style.display='block';$('mp2').style.display='none';mpSt('')}}
function mpConn(cb){const u=mpUrl();if(!/^wss?:\/\//i.test(u)){mpSt('ENTER YOUR CLOUD SERVER ADDRESS (wss://...)');return}if(location.protocol==='https:'&&!u.toLowerCase().startsWith('wss://')){mpSt('HTTPS GAME NEEDS A WSS:// SERVER ADDRESS');return}LS('dz_mp',{n:$('mpn').value,server:u});if(MP.ws){try{MP.ws.onclose=null;MP.ws.close()}catch(e){}MP.ws=null}MP.name=mpName();mpSt('CONNECTING...');let w;try{w=new WebSocket(u)}catch(e){mpSt('INVALID SERVER ADDRESS');return}MP.ws=w;
w.onopen=()=>{mpSt('CONNECTED');clearInterval(MP.ka);MP.ka=setInterval(()=>mpSend({t:'ping'}),15000);cb()};w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}try{mpMsg(m)}catch(err){console.error(err)}};
w.onerror=()=>mpSt('COULD NOT CONNECT. CHECK THE SERVER ADDRESS.');w.onclose=()=>{MP.ws=null;if(MP.on||MP.code)mpDown('DISCONNECTED FROM THE SERVER');else mpSt('DISCONNECTED')}}
function mpCreate(){mpConn(()=>mpSend({t:'create',name:MP.name,df:+$('mpd').value}))}
function mpJoin(){const c=($('mpc').value||'').toUpperCase().trim();if(c.length!=4){mpSt('ENTER THE 4-LETTER ROOM CODE');return}mpConn(()=>mpSend({t:'join',code:c,name:MP.name}))}
function mpStart(){mpSend({t:'start'})}
function mpLeave(q){const w=MP.ws;MP.ws=null;if(w){w.onclose=null;try{w.close()}catch(e){}}for(const id in MP.peers)if(scene)scene.remove(MP.peers[id].g);MP.peers={};MP.ZM={};MP.on=0;chShow(0);MP.host=0;MP.code='';MP.players=[];const l=$('mpl');if(l)l.textContent='';if(!q){$('mp1').style.display='block';$('mp2').style.display='none';mpSt('')}}
function mpBack(){if(MP.code&&!MP.on)mpLeave();cp('mp')}
function mpDown(m){if(MP.on){note(m,'w');mpLeave(1);setTimeout(()=>toMenu(),600)}else{mpLeave();mpSt(m)}}
function lobby(){$('mp1').style.display='none';$('mp2').style.display='block';$('mpcode').textContent='ROOM CODE: '+MP.code;const e=$('mpp');e.textContent='';for(const p of MP.players){const d=document.createElement('div');d.textContent=(p.id==MP.hid?'\u2605 ':'\u2022 ')+p.name+(p.id==MP.id?' (YOU)':'');e.appendChild(d)}$('mpstart').style.display=MP.host&&!MP.on?'block':'none';mpSt(MP.on?'GAME IN PROGRESS':MP.host?'SHARE THE CODE, THEN PRESS START GAME.':'WAITING FOR THE HOST TO START...')}
function mpBegin(df){if(MP.on)return;MP.on=1;chShow(1);MP.df=df;MP.ZM={};for(const id in MP.peers)scene.remove(MP.peers[id].g);MP.peers={};cp('mp');startNew(df);const i=M.max(0,MP.players.findIndex(p=>p.id==MP.id));pl.x+=((i%3)-1)*2.5;pl.z+=((i/3)|0)*2.5;pl.y=GY(pl.x,pl.z)}
function prunePeers(){for(const id in MP.peers)if(!MP.players.some(p=>p.id==id)){scene.remove(MP.peers[id].g);delete MP.peers[id]}}
function sendSync(to){const dr=[];IA.forEach((a,i)=>{if(a.t=='door'&&a.o)dr.push(i)});rel({t:'sy',tm:G.t,op:G.op,ad:AIRD,dr,boss:G.boss},to)}
function mpMsg(m){switch(m.t){
case'created':MP.id=m.id;MP.hid=m.id;MP.host=1;MP.code=m.code;MP.df=m.df;MP.players=m.players;lobby();break;
case'joined':MP.id=m.id;MP.hid=m.hid;MP.host=0;MP.code=m.code;MP.df=m.df;MP.players=m.players;lobby();if(m.started)mpBegin(m.df);break;
case'players':{const old=MP.players;MP.players=m.players;if(m.hid)MP.hid=m.hid;if(MP.on){for(const p of m.players)if(!old.some(o=>o.id==p.id))note(p.name+' JOINED','x');for(const o of old)if(!m.players.some(p=>p.id==o.id))note(o.name+' LEFT','w')}lobby();prunePeers();if(MP.on&&MP.host&&m.joined&&m.joined!==MP.id)sendSync(m.joined);break}
case'start':mpBegin(m.df);break;
case'closed':mpDown('THE HOST LEFT - ROOM CLOSED');break;
case'err':mpSt(m.msg||'ERROR');break;
case'r':mpRel(m.from,m.d);break}}
const PCOL=[0x3a6ab0,0xb03a3a,0x3ab06a,0xb09a3a,0x8a3ab0,0x3ab0b0];
// ---------- zombie meat currency, skins & shop
const SKS=[
{id:'cube1',n:'CUBE BLUE',pr:0,f:'cube',bd:0x3a6ea5,sk:0xd9a27a},
{id:'cube2',n:'CUBE GREEN',pr:0,f:'cube',bd:0x3f8a4a,sk:0xe0b48a},
{id:'cube3',n:'CUBE RED',pr:0,f:'cube',bd:0xa83a3a,sk:0xc98d63},
{id:'ava',n:'AVA',pr:0,f:'ava',bd:0x2f6b4a,sk:0xe8b894,ex:[[.46,.1,.46,0,2.1,-.02,0x5a3418],[.46,.45,.1,0,1.88,-.24,0x5a3418],[.1,.35,.1,0,1.8,-.34,0x5a3418],[.76,.08,.46,0,.84,0,0xd9b24a]],pv:[[22,14,10,44,'#5a3418'],[88,14,10,44,'#5a3418'],[26,70,68,6,'#d9b24a']]},
{id:'lena',n:'LENA',pr:0,f:'lena',bd:0xd86a9a,sk:0xf0c8a8,ex:[[.46,.1,.46,0,2.1,-.02,0xe8c860],[.46,.75,.1,0,1.7,-.24,0xe8c860],[.06,.5,.32,-.24,1.82,-.04,0xe8c860],[.06,.5,.32,.24,1.82,-.04,0xe8c860],[.5,.16,.2,0,1.62,-.2,0xc2507f]],pv:[[18,14,16,76,'#e8c860'],[86,14,16,76,'#e8c860'],[34,70,52,10,'#c2507f']]},
{id:'nora',n:'NORA',pr:0,f:'nora',bd:0x4a2a6a,sk:0xd9a27a,ex:[[.46,.1,.46,0,2.1,-.02,0x1a1a22],[.46,.3,.1,0,1.95,-.24,0x1a1a22],[.06,.28,.3,-.24,1.9,-.04,0x1a1a22],[.06,.28,.3,.24,1.9,-.04,0x1a1a22],[.5,.14,.5,0,1.7,0,0xc02a2a]],pv:[[22,14,10,40,'#1a1a22'],[88,14,10,40,'#1a1a22'],[30,70,60,10,'#c02a2a']]},
{id:'mia',n:'MIA',pr:0,f:'mia',bd:0x3a5a9a,sk:0xf0c8a8,ex:[[.46,.1,.46,0,2.1,-.02,0xc2401a],[.15,.15,.15,-.17,2.2,-.05,0xc2401a],[.15,.15,.15,.17,2.2,-.05,0xc2401a],[.46,.3,.1,0,1.9,-.24,0xc2401a],[.74,.06,.44,0,1.4,0,0xf2c200]],pv:[[22,0,18,18,'#c2401a'],[80,0,18,18,'#c2401a'],[22,18,10,34,'#c2401a'],[88,18,10,34,'#c2401a'],[26,92,68,5,'#ff2a2a']]},
{id:'hall',n:'HALLOWEEN',pr:60000,f:'hall',bd:0x2a1a3a,sk:0xe87a10,ex:[[.08,.12,.08,0,2.14,0,0x2a5a1a],[.9,.12,.5,0,1.65,0,0x15101f],[.76,.08,.46,0,.84,0,0xe87a10]],pv:[[50,0,12,12,'#2a5a1a'],[20,70,80,10,'#15101f'],[26,106,68,6,'#e87a10']]},
{id:'boxer',n:'BOXER',pr:45000,f:'boxer',bd:0xc98d63,sk:0xc98d63,ex:[[.27,.27,.27,-.48,.83,0,0xd02020],[.27,.27,.27,.48,.83,0,0xd02020],[.62,.4,.34,0,.6,0,0xd02020],[.76,.08,.46,0,.84,0,0xffd24a]],pv:[[8,100,20,20,'#d02020'],[92,100,20,20,'#d02020'],[28,106,64,14,'#d02020'],[28,100,64,5,'#ffd24a']]},
{id:'det',n:'DETECTIVE',pr:65000,f:'det',bd:0x8a6a40,sk:0xd9a27a,ex:[[.66,.04,.66,0,2.08,0,0x4a3a2a],[.42,.16,.42,0,2.16,0,0x4a3a2a],[.44,.04,.44,0,2.1,0,0x15151a],[.76,.1,.46,0,1.6,0,0x7a5a30],[.74,.34,.44,0,.8,0,0x8a6a40]],pv:[[20,8,80,8,'#4a3a2a'],[34,0,52,12,'#4a3a2a'],[34,9,52,3,'#15151a'],[24,70,72,8,'#7a5a30']]},
{id:'miner',n:'BLOCK MINER',pr:120000,f:'miner',bd:0xe0801a,sk:0xd9a27a,ex:[[.5,.12,.5,0,2.1,0,0xf2c200],[.42,.1,.42,0,2.18,0,0xf2c200],[.1,.08,.08,0,2.14,.26,0xfff6a0,1],[.3,.8,.32,-.17,.4,0,0x5a6068],[.3,.8,.32,.17,.4,0,0x5a6068]],pv:[[22,6,76,8,'#ff2a2a'],[34,0,52,10,'#ff2a2a'],[54,2,12,6,'#fff6a0'],[28,106,64,14,'#5a6068']]},
{id:'phantom',n:'WHITE-EYED PHANTOM',pr:180000,f:'phantom',bd:0x101820,sk:0x9aa4ad,ex:[[.52,.5,.12,0,1.95,-.26,0x101418],[.52,.1,.52,0,2.12,0,0x101418],[.06,.42,.44,-.25,1.88,-.03,0x101418],[.06,.42,.44,.25,1.88,-.03,0x101418]],pv:[[22,4,76,10,'#101418'],[20,10,10,64,'#101418'],[90,10,10,64,'#101418']]},
{id:'toxic',n:'TOXIC ZOMBIE',pr:30000,f:'toxic',bd:0x4a5a2a,sk:0x7fbf4a,ex:[[.1,.1,.1,.17,1.98,.2,0x8a1515]]},
{id:'wolf',n:'NIGHT WOLF',pr:50000,f:'wolf',bd:0x3a3d46,sk:0x8a8f99,ex:[[.1,.16,.08,-.15,2.14,0,0x6a6f79],[.1,.16,.08,.15,2.14,0,0x6a6f79]]},
{id:'skull',n:'SKULL REAPER',pr:75000,f:'skull',bd:0x15151a,sk:0xe8e4d0,ex:[[.54,.5,.12,0,1.94,-.24,0x15151a],[.54,.08,.5,0,2.14,-.04,0x15151a]]},
{id:'cyber',n:'CYBER SOLDIER',pr:110000,f:'cyber',bd:0x2c3a4a,sk:0xb8c0cc,ex:[[.46,.1,.46,0,2.12,0,0x20303f],[.06,.06,.3,.2,1.95,-.05,0x00e5ff,1]]},
{id:'demon',n:'FIRE DEMON',pr:150000,f:'demon',bd:0x6a1410,sk:0xd23a22,ex:[[.07,.22,.07,-.14,2.22,0,0xf2e6c0],[.07,.22,.07,.14,2.22,0,0xf2e6c0]]},
{id:'king',n:'GOLDEN KING',pr:220000,f:'king',bd:0x8a6a10,sk:0xf2c84a,ex:[[.46,.1,.46,0,2.12,0,0xffd24a,1],[.08,.14,.08,-.17,2.22,0,0xffd24a,1],[.08,.14,.08,0,2.24,0,0xe0143c,1],[.08,.14,.08,.17,2.22,0,0xffd24a,1]]}];
const PACKS=[{t:15000,m:15000},{t:30000,m:32000},{t:50000,m:56000},{t:75000,m:85000},{t:100000,m:118000},{t:150000,m:180000},{t:200000,m:250000},{t:300000,m:400000}];
const SK=Object.assign({own:[],cur:'cube1'},LG('dz_sk',{}));SK.cur=SKS.find(s=>s.id==SK.cur&&(s.pr==0||SK.own.includes(s.id)))?SK.cur:'cube1';
let MEAT=LG('dz_meat',0)|0,TESTM=0;const hx=c=>'#'+('00000'+c.toString(16)).slice(-6);
function fg(R,H,E,L){R(0,0,32,7,H);R(0,7,4,12,H);R(28,7,4,12,H);R(6,12,7,5,'#fff');R(19,12,7,5,'#fff');R(8,12,4,5,E);R(21,12,4,5,E);R(5,11,8,1,'#2a1a10');R(18,11,8,1,'#2a1a10');R(6,9,7,1,H);R(19,9,7,1,H);R(15,18,2,2,'#d29a78');R(12,23,8,2,L);R(4,19,4,2,'#f09a9a');R(24,19,4,2,'#f09a9a')}
function drawFace(x,s){const R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};R(0,0,32,32,hx(s.sk));
switch(s.f){
case'cube':R(5,5,10,2,'#3a2a1a');R(17,5,10,2,'#3a2a1a');R(6,9,8,9,'#fff');R(18,9,8,9,'#fff');R(9,12,3,4,'#111');R(21,12,3,4,'#111');R(3,19,4,2,'#f0907a');R(25,19,4,2,'#f0907a');R(13,21,6,6,'#3a1010');R(14,22,4,4,'#111');break;
case'ava':fg(R,'#5a3418','#2a7a4a','#c0485a');break;
case'lena':fg(R,'#e8c860','#3a7ad0','#e0607a');break;
case'nora':fg(R,'#1a1a22','#7a3aa0','#8a2a5a');R(5,10,9,1,'#7a3aa0');R(18,10,9,1,'#7a3aa0');break;
case'mia':fg(R,'#c2401a','#2a8a5a','#c0485a');for(const[a,b]of[[7,18],[10,19],[22,18],[25,19],[16,17]])R(a,b,1,1,'#b0704a');break;
case'hall':R(8,0,1,32,'#c86a08');R(16,0,1,32,'#c86a08');R(24,0,1,32,'#c86a08');R(6,10,6,6,'#2a1000');R(8,8,2,2,'#2a1000');R(8,12,3,3,'#ffd800');R(20,10,6,6,'#2a1000');R(22,8,2,2,'#2a1000');R(22,12,3,3,'#ffd800');R(15,17,3,3,'#2a1000');R(6,22,20,4,'#2a1000');R(8,22,3,2,'#ffd800');R(14,22,3,2,'#ffd800');R(20,22,3,2,'#ffd800');R(11,24,3,2,'#ffd800');R(17,24,3,2,'#ffd800');break;
case'boxer':R(0,3,32,4,'#d02020');R(6,11,7,4,'#fff');R(19,11,7,4,'#fff');R(9,12,3,3,'#222');R(22,12,3,3,'#222');R(5,9,9,2,'#2a1a10');R(18,9,9,2,'#2a1a10');R(14,16,4,4,'#b87a50');R(10,22,12,4,'#fff');R(10,24,12,1,'#cfd8e0');R(22,15,6,4,'#7a3a6a');R(4,13,3,1,'#8a1515');break;
case'det':R(0,0,32,6,'#2a1f14');R(6,11,7,4,'#fff');R(19,11,7,4,'#fff');R(9,12,3,3,'#1a1a1a');R(22,12,3,3,'#1a1a1a');R(5,9,9,2,'#3a2a1a');R(18,9,9,2,'#3a2a1a');R(14,15,4,4,'#b87a50');R(8,20,16,3,'#2a1a10');R(12,19,8,1,'#2a1a10');R(12,24,8,1,'#5a2a2a');R(7,27,18,3,'#8a7a66');break;
case'miner':R(0,0,32,7,'#ff2a2a');R(6,12,7,4,'#fff');R(19,12,7,4,'#fff');R(9,12,3,4,'#2a4a8a');R(22,12,3,4,'#2a4a8a');R(5,10,9,2,'#3a2a1a');R(18,10,9,2,'#3a2a1a');R(14,16,4,4,'#b87a50');R(11,24,10,6,'#3a2a1a');R(13,22,6,1,'#5a2a2a');break;
case'phantom':R(0,0,32,6,'#101418');R(0,0,4,32,'#101418');R(28,0,4,32,'#101418');R(6,11,8,5,'#fff');R(18,11,8,5,'#fff');R(12,23,8,1,'#2a3036');R(6,19,4,3,'#7a848d');R(22,19,4,3,'#7a848d');break;
case'toxic':R(5,9,9,7,'#1a2a10');R(18,9,9,7,'#1a2a10');R(8,11,3,3,'#ff2020');R(21,11,3,3,'#ff2020');R(14,16,2,3,'#3a5a20');R(17,16,2,3,'#3a5a20');R(7,22,18,5,'#2a0a0a');for(let i=0;i<6;i++){R(8+i*3,22,2,2,'#e8e0b0');R(8+i*3,25,2,2,'#cfc89a')}R(22,3,6,4,'#8a1515');R(4,4,5,1,'#2a3a10');break;
case'wolf':R(9,15,14,13,'#c9ced6');R(13,15,6,4,'#111');R(5,8,7,5,'#ffd800');R(20,8,7,5,'#ffd800');R(8,9,2,3,'#111');R(22,9,2,3,'#111');R(10,23,12,2,'#222');R(11,25,2,3,'#fff');R(19,25,2,3,'#fff');R(4,4,8,1,'#444');break;
case'skull':R(5,9,9,9,'#111');R(18,9,9,9,'#111');R(8,12,3,3,'#ff3030');R(21,12,3,3,'#ff3030');R(14,19,4,4,'#222');R(7,25,18,5,'#111');for(let i=0;i<6;i++)R(8+i*3,25,2,4,'#e8e4d0');R(24,2,1,8,'#555');R(6,3,5,1,'#555');break;
case'cyber':R(4,8,24,8,'#0a1a22');R(7,10,6,4,'#00e5ff');R(19,10,6,4,'#00e5ff');R(4,12,24,1,'#00e5ff');R(14,16,4,7,'#556677');R(8,24,16,4,'#222');for(let i=0;i<6;i++)R(9+i*3,24,1,4,'#7a8a9a');R(2,2,2,2,'#667');R(28,2,2,2,'#667');break;
case'demon':R(5,9,9,5,'#ff9a00');R(18,9,9,5,'#ff9a00');R(9,10,1,3,'#000');R(22,10,1,3,'#000');R(4,6,10,2,'#300');R(18,6,10,2,'#300');R(14,15,4,4,'#a82a18');R(6,22,20,6,'#2a0808');R(8,22,2,4,'#fff');R(22,22,2,4,'#fff');R(13,22,2,3,'#fff');R(17,22,2,3,'#fff');R(14,2,4,5,'#ffcc00');break;
case'king':R(6,10,6,5,'#e0143c');R(20,10,6,5,'#e0143c');R(7,10,2,2,'#fff');R(21,10,2,2,'#fff');R(8,19,16,3,'#5a3a00');R(14,15,4,4,'#d9a82a');R(9,23,14,4,'#3a1a00');R(10,23,12,2,'#fff');R(10,28,12,3,'#5a3a00');R(14,2,4,3,'#e0143c');break}}
function skHead(g,s){const hs=s.f=='cube'?.5:.42,cv=document.createElement('canvas');cv.width=cv.height=32;drawFace(cv.getContext('2d'),s);const t=new THREE.CanvasTexture(cv);t.magFilter=t.minFilter=THREE.NearestFilter;const m=mat(s.sk),h=new THREE.Mesh(BG,[m,m,m,m,new THREE.MeshBasicMaterial({map:t}),m]);h.scale.set(hs,hs,hs);h.position.set(0,1.65+hs/2,0);h.castShadow=true;g.add(h);for(const[w,k,d,x,y,z,c,e]of s.ex||[]){const o=new THREE.Mesh(BG,mat(c,e));o.scale.set(w,k,d);o.position.set(x,y,z);g.add(o)}}
function drawPrev(c,s){const x=c.getContext('2d'),R=(a,b,w,h,q)=>{x.fillStyle=q;x.fillRect(a,b,w,h)};x.clearRect(0,0,120,150);const f=document.createElement('canvas');f.width=f.height=32;drawFace(f.getContext('2d'),s);
const bd=hx(s.bd);R(26,72,68,48,bd);R(10,72,15,44,bd);R(95,72,15,44,bd);R(28,120,26,28,'#2a2e3a');R(66,120,26,28,'#2a2e3a');
if(s.f=='demon'){R(32,6,8,14,'#f2e6c0');R(80,6,8,14,'#f2e6c0')}if(s.f=='king'){R(32,8,56,8,'#ffd24a');R(36,2,6,8,'#ffd24a');R(57,0,6,10,'#e0143c');R(78,2,6,8,'#ffd24a')}if(s.f=='wolf'){R(30,6,10,14,'#6a6f79');R(80,6,10,14,'#6a6f79')}if(s.f=='skull'){R(28,4,64,12,'#15151a')}if(s.f=='cyber'){R(30,6,60,12,'#20303f')}
x.imageSmoothingEnabled=false;x.drawImage(f,28,10,64,64);for(const[a,b,w,k,q]of s.pv||[])R(a,b,w,k,q)}
const meatFmt=n=>n.toLocaleString('en-US'),skOwn=s=>s.pr==0||SK.own.includes(s.id),skSave=()=>{LS('dz_sk',SK);LS('dz_meat',MEAT);meatUpd()};
function meatUpd(){const e=$('mv');if(e)e.textContent=meatFmt(MEAT);const mt=$('mtn');if(mt)mt.textContent=meatFmt(MEAT);const b=$('skb');if(b)b.textContent=meatFmt(MEAT)}
function shMsg(t){$('skm').textContent=t}
function openShop(){SND.ui();shR();op('sk')}
function shClose(){SND.ui();cp('sk')}
function shR(){meatUpd();$('skp').innerHTML=PACKS.map((p,i)=>'<div class=pk onclick="packBuy('+i+')"><span class=co>🥩</span><b>'+meatFmt(p.m)+'</b><small>'+meatFmt(p.t)+' TOMAN</small></div>').join('')+(TESTM?'<div class=pk onclick="testMeat()"><span class=co>🧪</span><b>+100,000</b><small>TEST MODE</small></div>':'');
const skCard=(s,i)=>'<div class="sc'+(SK.cur==s.id?' on':'')+'"><canvas width=120 height=150 data-i='+i+'></canvas><b>'+s.n+'</b><span>'+(s.pr?(skOwn(s)?'OWNED':'🥩 '+meatFmt(s.pr)):'FREE')+'</span><button class=b onclick="'+(skOwn(s)?"skEq('"+s.id+"')":"skBuy('"+s.id+"')")+'">'+(SK.cur==s.id?'EQUIPPED':skOwn(s)?'EQUIP':'BUY')+'</button></div>';
$('skg').innerHTML='<h4>FREE SKINS</h4><div class=sg>'+SKS.map((s,i)=>s.pr?'':skCard(s,i)).join('')+'</div><h4>PREMIUM SKINS</h4><div class=sg>'+SKS.map((s,i)=>s.pr?skCard(s,i):'').join('')+'</div>';
document.querySelectorAll('#skg canvas').forEach(c=>drawPrev(c,SKS[c.dataset.i]))}
function skEq(id){SK.cur=id;skSave();SND.ui();shR();shMsg('')}
function skBuy(id){const s=SKS.find(q=>q.id==id);if(!s||skOwn(s))return;if(MEAT<s.pr){shMsg('NOT ENOUGH ZOMBIE MEAT - BUY A PACK ABOVE');return}MEAT-=s.pr;SK.own.push(id);SK.cur=id;skSave();SND.loot();shR();shMsg(s.n+' UNLOCKED')}
function testMeat(){MEAT+=100000;skSave();shR()}
function packBuy(i){shMsg('CONNECTING TO PAYMENT...');fetch('/api/pay/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pack:i})}).then(r=>r.json()).then(j=>{if(j.url)location.href=j.url;else shMsg(j.msg||'PAYMENT IS NOT CONNECTED YET')}).catch(()=>shMsg('PAYMENT IS NOT CONNECTED YET'))}
fetch('/api/config').then(r=>r.json()).then(j=>{TESTM=!!j.test}).catch(()=>{});
setInterval(()=>{const t=$('tgb');if(!t)return;const sp=getComputedStyle($('telegramSplash')).display!='none';t.className=sp?'l':(mode=='menu'?'r':'');const mt=$('mtr');if(mt)mt.style.display=mode=='play'?'flex':'none'},400);meatUpd();

function mkPeer(id,skid){const pi=MP.players.findIndex(p=>p.id==id),nm=(MP.players[pi]||{}).name||'Player',g=new THREE.Group(),sk=SKS.find(q=>q.id==skid),c=sk?sk.bd:PCOL[M.max(0,pi)%6];
const P=(w,h,d,x,y,z,col,e)=>{const o=new THREE.Mesh(BG,mat(col,e));o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=true;g.add(o)};
P(.28,.8,.3,-.17,.4,0,0x2a2e3a);P(.28,.8,.3,.17,.4,0,0x2a2e3a);P(.72,.85,.42,0,1.22,0,c);P(.2,.7,.22,-.48,1.2,0,c);P(.2,.7,.22,.48,1.2,0,c);if(sk)skHead(g,sk);else{P(.42,.42,.42,0,1.86,0,0xd9a27a);P(.46,.14,.46,0,2.1,0,0x222222)}P(.1,.14,.7,.5,1.15,.35,0x222428);
const cv=document.createElement('canvas');cv.width=128;cv.height=32;const x=cv.getContext('2d');x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,0,128,32);x.fillStyle='#fff';x.font='bold 18px monospace';x.textAlign='center';x.fillText(nm,64,23);
const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthTest:false}));sp.scale.set(2.4,.6,1);sp.position.y=2.7;g.add(sp);scene.add(g);
return{id,name:nm,g,x:0,y:0,z:0,yaw:0,tx:0,ty:0,tz:0,tyaw:0,hp:100,spr:0,crh:0,fl:0,w:0,first:1}}
function mpRel(from,d){if(!MP.on||!d)return;switch(d.t){
case'p':{let p=MP.peers[from];if(!p)p=MP.peers[from]=mkPeer(from,d.k);p.tx=d.x;p.ty=d.y;p.tz=d.z;p.tyaw=d.yw;p.w=d.w;p.crh=d.c;p.spr=d.s;p.fl=d.f;p.hp=d.h;if(p.first){p.x=d.x;p.y=d.y;p.z=d.z;p.yaw=d.yw;p.first=0}break}
case'ch':{const i=MP.players.findIndex(p=>p.id==from);if(i>=0&&typeof d.m=='string'){chAdd(MP.players[i].name,d.m.slice(0,400),i);SND.ui()}break}
case'tm':if(!MP.host&&M.abs(G.t-d.tm)>.3)G.t=d.tm;break;
case'z':if(!MP.host)netZ(d.a);break;
case'hz':if(MP.host){const z=ZS.find(q=>q.nid==d.id);if(z&&!z.dead&&typeof d.d=='number')dmgZ(z,M.min(d.d,400),from)}break;
case'kl':gotKill(d.zt);break;
case'dm':hurt(+d.d||0);break;
case'lq':if(MP.host)lootReq(from,d.id);break;
case'lo':lootMark(d.id,d.dn,d.by);break;
case'ln':note('CONTAINER EMPTY');break;
case'dr':{const a=IA[d.i];if(a&&a.t=='door'){a.o=d.o;a.g.rotation.y=a.o?-1.6:0;a.c.on=!a.o;SND.door()}break}
case'sh':{const p=MP.peers[from];if(p&&M.hypot(p.x-pl.x,p.z-pl.z)<80)SND.shot(d.w);break}
case'sp':{const m=new THREE.Mesh(BG,new THREE.MeshBasicMaterial({color:0x9aff3a}));m.scale.setScalar(.28);m.position.set(d.o[0],d.o[1],d.o[2]);scene.add(m);ACID.push({m,v:new THREE.Vector3(d.v[0],d.v[1],d.v[2]),t:4,vis:1});break}
case'bm':{const p=new THREE.Vector3(d.x,d.y,d.z);fxs('f',p,20,8,.6);fxs('d',p,8,5,.8);if(M.hypot(d.x-pl.x,d.z-pl.z)<120)SND.boom();break}
case'ad':mkDrop(d.x,d.z,d.id);break;
case'sy':if(!MP.host){G.t=d.tm;if(d.op)Object.assign(G.op,d.op);for(const a of d.ad||[])if(!AIRD.some(q=>q.id==a.id))mkDrop(a.x,a.z,a.id,1);(d.dr||[]).forEach(i=>{const a=IA[i];if(a&&a.t=='door'){a.o=1;a.g.rotation.y=-1.6;a.c.on=false}});if(d.boss)G.boss=1}break}}
function netZ(a){const now=performance.now();for(const e of a){let z=MP.ZM[e[0]];if(!z){z=mkZ(e[1],e[2],e[3],{net:1,pass:e[6],ho:e[7]});delete MP.ZM[z.nid];z.nid=e[0];MP.ZM[e[0]]=z;z.hp=1e9}
z.tx=e[2];z.tz=e[3];z.tr=e[4];z.pass=e[6];z.seenT=now;if(e[5]&&!z.dead){z.dead=1;z.gt=0;const i=ZG.indexOf(z.g);if(i>=0)ZG.splice(i,1);fxs('b',z.g.position,8,4,.7)}}}
function updNet(dt){const now=performance.now(),k=1-M.pow(.0005,dt);for(let i=ZS.length-1;i>=0;i--){const z=ZS[i];if(z.dead){z.gt+=dt;z.g.rotation.x=M.min(1.5,z.gt*3);if(z.gt>4)rmZ(z);continue}
if(now-(z.seenT||now)>1800){rmZ(z);continue}const dx=(z.tx-z.x),dz=(z.tz-z.z),sp=M.hypot(dx,dz)*k/M.max(dt,.001);z.x+=dx*k;z.z+=dz*k;if(z.tr!==undefined)z.g.rotation.y+=M.atan2(M.sin(z.tr-z.g.rotation.y),M.cos(z.tr-z.g.rotation.y))*k;
z.g.position.set(z.x,GY(z.x,z.z),z.z);z.ph+=dt*M.min(8,sp)*2.4;z.l1.rotation.x=M.sin(z.ph)*.7;z.l2.rotation.x=-M.sin(z.ph)*.7}}
function mpTick(dt){if(!MP.on)return;MP.pt-=dt;if(MP.pt<=0){MP.pt=.066;rel({t:'p',k:SK.cur,x:r2(pl.x),y:r2(pl.y),z:r2(pl.z),yw:r2(yaw),w:G.cur,c:crh,s:spr,f:G.fl&&G.bat>0?1:0,h:M.round(G.hp)})}
if(MP.host){MP.zt-=dt;if(MP.zt<=0){MP.zt=.1;const a=[],P=PL();for(const z of ZS){if(a.length>=60)break;let ok=0;for(const p of P)if((p.x>440)==(z.x>440)&&(p.x-z.x)**2+(p.z-z.z)**2<10000){ok=1;break}if(ok)a.push([z.nid,z.t,r1(z.x),r1(z.z),r2(z.g.rotation.y),z.dead?1:0,z.pass?1:0,z.ho?1:0])}rel({t:'z',a})}
MP.tt-=dt;if(MP.tt<=0){MP.tt=2;rel({t:'tm',tm:G.t})}}
const k=1-M.pow(.001,dt);for(const id in MP.peers){const p=MP.peers[id];p.x+=(p.tx-p.x)*k;p.y+=(p.ty-p.y)*k;p.z+=(p.tz-p.z)*k;p.yaw+=M.atan2(M.sin(p.tyaw-p.yaw),M.cos(p.tyaw-p.yaw))*k;p.g.position.set(p.x,p.y,p.z);p.g.rotation.y=p.yaw+M.PI;p.g.scale.y=p.crh?.78:1}}
function hurt(d){if(G.hp<=0||(MP.on&&UI&&UI!='dead'&&UI!='vic'))return;d*=D.dm;const A=G.arm;if(A&&A.dur>0){const a=AR[A.t],ab=d*a.r;A.dur=M.max(0,A.dur-ab*1.2);d-=ab}G.hp-=d;dmT=.5;shk=.4;SND.hurt();if(G.hp<=0){G.hp=0;die()}}
// ---------- main update
const keys={},mv={x:0,y:0};const WK={Digit1:0,Digit2:1,Digit3:2,Digit4:3,Digit5:4,Digit6:5,Digit7:6,Digit8:7,Digit9:8,Digit0:9,Minus:10};const FS=()=>cam?cam.fov/72:1;function tg(a,on){const b=document.querySelector('#mc [data-a='+a+']');if(b){b.style.background=on?'#ff2a2a':'#000a';b.style.color=on?'#000':'#ff2a2a'}}
function dash(){if(dashCD>0||G.sta<30||crh)return;dashT=.35;dashCD=2;G.sta-=30;SND.step()}
function upd(dt){G.t+=dt/18;checkN();const uiOn=MP.on&&!!UI,hr=G.t%24,k=uiOn?{}:keys;
let fx=(k.KeyD?1:0)-(k.KeyA?1:0)+(uiOn?0:mv.x),fz=(k.KeyS?1:0)-(k.KeyW?1:0)+(uiOn?0:mv.y);const l=M.hypot(fx,fz);if(l>1){fx/=l;fz/=l}const wish=l>.1;
if(G.boost>0){G.boost-=dt;G.sta=100;G.exh=0}if(G.sta<=1)G.exh=1;if(G.exh&&G.sta>25)G.exh=0;spr=wish&&!crh&&!G.exh&&(k.ShiftLeft||k.ShiftRight||spT||spB)?1:0;
if(dashT>0){dashT-=dt;if(l<.1){fx=0;fz=-1}}dashCD=M.max(0,dashCD-dt);const gy=GY(pl.x,pl.z),wat=gy<-1.2,sp=(dashT>0?15:(spr?7.4:4.2)*(crh?.5:1))*(wat?.55:1)*(G.hp<25?.85:1)*(G.hun<=0?.8:1);cs+=(sp-cs)*M.min(1,dt*(dashT>0?30:sp>cs?7:10));const C=M.cos(yaw),Sn=M.sin(yaw),vx=(C*fx+Sn*fz)*cs*dt,vz=(-Sn*fx+C*fz)*cs*dt;
const ok=(x,z)=>!hit(W,x,z,.35)&&!hit(F,x,z,.35)&&GY(x,z)-pl.y<1.1&&(x>440||M.hypot(x,z)<WR);
if(ok(pl.x+vx,pl.z))pl.x+=vx;if(ok(pl.x,pl.z+vz))pl.z+=vz;
const g2=GY(pl.x,pl.z);pl.vy-=22*dt;pl.y+=pl.vy*dt;if(pl.y<=g2){pl.y=g2;pl.vy=0;pl.gr=1}else pl.gr=0;if(jmp&&pl.gr&&G.sta>8&&!wat&&!crh){pl.vy=7.2;G.sta-=8}jmp=0;
if(spr)G.sta=M.max(0,G.sta-(G.thi<20?30:18)*dt);else G.sta=M.min(100,G.sta+14*(G.hun<20?.5:1)*dt);runT=spr?M.min(14,runT+dt):M.max(0,runT-dt*.6);{const tb=M.max(runT/14*.75,G.sta<40?1-G.sta/40:0);bre+=(tb-bre)*M.min(1,dt*(tb>bre?.8:.35));brT-=dt;if(bre>.18&&brT<=0){brT=lp(3,.75,bre);SND.breath(bre)}}
if(wish&&pl.gr){stp+=sp*dt;bobT+=sp*dt;if(stp>3){stp=0;if(!crh)SND.step()}}
shk=M.max(0,shk-dt);dmT=M.max(0,dmT-dt);const sk=shk*.06;
eye+=((crh?1.05:1.65)-eye)*M.min(1,dt*10);cam.position.set(pl.x,pl.y+eye+M.sin(bobT*2)*.03*(1+bre),pl.z);cam.rotation.set(pit+(R()-.5)*sk+M.sin(performance.now()/(380-250*bre))*.008*bre,yaw+(R()-.5)*sk,0);
// survival
G.hun=M.max(0,G.hun-.045*D.dr*dt*(spr?1.5:1));G.thi=M.max(0,G.thi-.075*D.dr*dt*(spr?1.6:1));G.sl=M.max(0,G.sl-dt);
if(G.hun<=0||G.thi<=0){G.hp-=1.2*dt*D.dm;if(G.hp<=0){G.hp=0;die()}}else if(G.hun>50&&G.thi>50&&G.hp<100&&dmT<=0)G.hp=M.min(100,G.hp+.35*dt);
if(G.fl){G.bat-=.22*dt;if(G.bat<=0){G.bat=0;G.fl=0;note('FLASHLIGHT BATTERY DEPLETED','w')}}{const on=G.fl&&G.bat>0,fk=G.bat<12?.55+.45*R():1;fl.intensity=on?3.2*fk:0;fl2.intensity=on?.9*fk:0;FLB.visible=!!on&&!uiOn;const sc=!!on&&S.gfx==2&&renderer.shadowMap.enabled;if(fl.castShadow!==sc)fl.castShadow=sc}
// weapons
fcd-=dt;thT-=dt;if(rl>0){rl-=dt;if(rl<=0&&rlp){rlp=0;const w=WP[G.cur],n=M.min(w.mg-G.mag[G.cur],G.inv[w.am]||0);G.mag[G.cur]+=n;G.inv[w.am]-=n}}
if((fire||fp)&&!uiOn){if(G.gren){if(fp)thr()}else{const w=WP[G.cur];if((w.au||fp)&&fcd<=0&&rl<=0)shoot()}fp=0}
rec=M.max(0,rec-dt*6);{const tf=(aim&&!G.gren&&!spr&&G.cur!=6)?[55,46,46,24,50,52,72,46,46,55,50][G.cur]:72;if(M.abs(cam.fov-tf)>.2){cam.fov+=(tf-cam.fov)*.25;cam.updateProjectionMatrix()}}mfT-=dt;mf.visible=mfT>0&&!G.gren;ml.intensity=mfT>0?2:0;
const rlk=rl>0?M.sin(M.PI*(1-rl/WP[G.cur].rl))*.9:0,thk=thT>0?M.sin(M.PI*thT/.6)*.8:0;
const AIMOK=aim&&!G.gren&&!spr&&G.cur!=6;ar+=((AIMOK?1:0)-ar)*M.min(1,dt*12);const gg=GM[G.cur],kn=G.cur==6;wg.position.set(lp(.24,0,ar)-(kn?rec*.05:0),lp(-.22,-gg.userData.oy,ar)-rlk*.2+M.sin(bobT*2)*.008*(1-ar),-.45+(kn?-rec*.2:rec*.1));wg.visible=!(AIMOK&&G.cur==3&&ar>.7);$('sc').style.display=(AIMOK&&G.cur==3&&ar>.7)?'block':'none';CHE.className=AIMOK&&G.cur!=3?'a':'';wg.rotation.set(kn?0:rec*.12-rlk-thk,0,0);gunAnim(gg,G.cur);
// grenades & fx
for(let i=GR.length-1;i>=0;i--){const q=GR[i];q.v.y-=20*dt;q.m.position.addScaledVector(q.v,dt);const gy2=GY(q.m.position.x,q.m.position.z)+.12;if(q.m.position.y<gy2){q.m.position.y=gy2;q.v.y*=-.4;q.v.x*=.6;q.v.z*=.6}if(hit(W,q.m.position.x,q.m.position.z,.1)){q.v.x*=-.5;q.v.z*=-.5}q.t-=dt;if(q.t<=0){boom(q.m.position);scene.remove(q.m);GR.splice(i,1)}}
for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.l-=dt;if(f.sp){f.m.scale.setScalar(1+(.35-f.l)*18);f.m.material.opacity=M.max(0,f.l*2.2)}else{f.v.y-=15*dt;f.m.position.addScaledVector(f.v,dt)}if(f.l<=0){scene.remove(f.m);FX.splice(i,1)}}
// zombies
if(MP.on&&!MP.host){spn=5;izT=5}spn-=dt;if(spn<=0){spn=1.1;spawnZ();spawnZ()}izT-=dt;if(izT<=0){izT=8;for(const a of IZ){const dd=M.min(...PL().map(p=>M.hypot(p.x-a.x,p.z-a.z)));if(dd>a.w/2+30&&dd<110){const cnt=ZS.filter(z=>!z.dead&&z.ho&&M.abs(z.x-a.x)<a.w/2+3&&M.abs(z.z-a.z)<a.d/2+3).length;if(cnt<M.round(a.n*D.ag*1.25))spawnIn(a)}}}
for(const n of NPCS){if(!n.g)continue;const dx=pl.x-n.x,dz=pl.z-n.z;if(dx*dx+dz*dz<225)n.g.rotation.y=M.atan2(dx,dz);n.g.children[n.g.children.length-1].position.y=2.8+M.sin(performance.now()/300)*.12}
if(NT&&!lastNT&&dayN()>=3&&R()<.6&&(!MP.on||MP.host))horde();lastNT=NT;navT-=dt;if(NAV&&pl.x<=440&&navT<=0){navT=2.5;navCalc()}navBeacons();if(NAV&&pl.x<=440&&M.hypot(NAV.x-pl.x,NAV.z-pl.z)<6){clearNav(1);note('DESTINATION REACHED!','x');SND.lvl()}
for(let i=ACID.length-1;i>=0;i--){const q=ACID[i];q.m.position.addScaledVector(q.v,dt);q.t-=dt;if(!q.vis)for(const p of PL()){const dx=q.m.position.x-p.x,dy=q.m.position.y-(p.y+1.2),dz=q.m.position.z-p.z;if(dx*dx+dy*dy+dz*dz<1.2){hitP(p,12);fxs('d',q.m.position,5,3,.4);q.t=0;break}}if(q.t<=0||q.m.position.y<GY(q.m.position.x,q.m.position.z)){scene.remove(q.m);ACID.splice(i,1)}}refP();if(!MP.on||MP.host){for(let i=ZS.length-1;i>=0;i--)updZ(ZS[i],dt)}else updNet(dt);
mpTick(dt);perfAdj(dt);updAnimals(dt);if(G.hp<=0)return;sky();
// discovery & objectives
tm5+=dt;if(tm5>.5){tm5=0;for(const[n,x,z,r]of LC)if(!G.disc[n]&&M.hypot(pl.x-x,pl.z-z)<r){G.disc[n]=1;award('loc'+n,50,'DISCOVERED: '+n.toUpperCase())}
const mi=dayN()-1;for(let j=0;j<=mi&&j<9;j++)if(!G.od[j]&&OB[j][1]()){G.od[j]=1;award('ob'+j,100,'OBJECTIVE COMPLETE')}}
hudT+=dt;if(hudT>.1){hudT=0;hud()}mmT+=dt;if(mmT>.15){mmT=0;drawMap($('mm'),pl.x,pl.z,1.3,0);if(UI=='map')drawMap($('bm'),0,0,1.2,1)}}
function hud(){const hr=G.t%24,hh=hr|0,mm=((hr-hh)*60)|0,dn=dayN();$('dm').style.opacity=dmT*1.4;
$('hd').innerHTML='DAY '+p2(dn)+' / 10<br>TIME '+p2(hh)+':'+p2(mm)+' '+(NT?'NIGHT':'DAY')+(crh?' | CROUCH':'')+(aim?' | AIM':'')+(G.exh?' | OUT OF BREATH':'')+(pl.x>440?' | UNDERGROUND':'');$('xl').textContent='LEVEL '+p2(PR.lvl)+'  XP '+PR.xp+' / '+need(PR.lvl);$('xbar').style.width=PR.xp/need(PR.lvl)*100+'%';
const A=G.arm,a=A?AR[A.t]:null;if(!$('b_hp')){$('bars').innerHTML=[['hp','HEALTH','#b3261e'],['ar','ARMOR','#6b7a8f'],['st','STAMINA','#d4a900'],['hu','HUNGER','#8a5a2b'],['th','THIRST','#2d7fb8'],['ba','BATTERY','#e8e8e8']].map(([i,n,c])=>'<div class=st><span id=n_'+i+'>'+n+'</span><i><u id=b_'+i+' style="background:'+c+'"></u></i></div>').join('')}
$('b_hp').style.width=G.hp+'%';$('b_ar').style.width=A?A.dur/a.dur*100+'%':'0';$('n_ar').textContent='ARMOR '+(A?a.n+(A.dur<=0?' (BROKEN)':''):'NONE');$('b_st').style.width=G.sta+'%';$('b_hu').style.width=G.hun+'%';$('b_th').style.width=G.thi+'%';$('b_ba').style.width=G.bat+'%';
const w=WP[G.cur];$('wp').textContent=G.gren?'GRENADE':w.n;$('am').textContent=G.gren?'':w.melee?'MELEE':G.mag[G.cur]+' / '+(G.inv[w.am]||0);$('gr').textContent='GRENADES: '+(G.inv.grenade||0);
{const nv=$('nav');if(NAV&&pl.x<=440){const P=NAV.p,q=P[M.min((NAV.s||0)+3,P.length-1)]||[NAV.x,NAV.z],dx=q[0]-pl.x,dz=q[1]-pl.z,fw=dx*-M.sin(yaw)+dz*-M.cos(yaw),rt=dx*M.cos(yaw)-dz*M.sin(yaw);nv.style.display='block';$('nva').style.transform='rotate('+M.atan2(rt,fw)*57.3+'deg)';$('nvd').textContent=M.round(M.hypot(NAV.x-pl.x,NAV.z-pl.z))+' m'}else nv.style.display='none'}
if(MP.on){const L=[MP.name+' '+M.round(G.hp)+'%'];for(const id in MP.peers){const p=MP.peers[id];L.push(p.name+' '+M.round(p.hp)+'%')}$('mpl').textContent='PLAYERS ('+L.length+')\n'+L.join('\n')}
$('ob').textContent='OBJECTIVE: '+OB[dn-1][0]+(G.od[dn-1]?' (DONE)':'')+(G.fin?' - CAMPAIGN COMPLETED':'');
const q=near();let tx='';if(q){if(q.t=='door')tx=q.o?'PRESS E TO CLOSE DOOR':'PRESS E TO OPEN DOOR';else if(q.t=='bed')tx='PRESS E TO SLEEP';else if(q.t=='stairs')tx='PRESS E TO GO '+(q.dir=='down'?'DOWN TO THE METRO':'UP TO THE SURFACE');else if(q.t=='trader')tx='PRESS E TO TRADE ('+NPCS[q.k].n+')';else{const o=G.op[q.id];tx=(o!==undefined&&dn-o<3)?q.name.toUpperCase()+' (EMPTY)':'PRESS E TO LOOT'}}$('ip').textContent=tx}
function drawMap(cv,cx,cz,sc,big){const g=cv.getContext('2d'),w=cv.width,h=cv.height;g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,w,h);const half=w/sc/2;g.drawImage(WC,cx+WR-half,cz+WR-half,half*2,half*2,0,0,w,h);
const X=x=>(x-cx)*sc+w/2,Y=z=>(z-cz)*sc+h/2;g.fillStyle='#ff2a2a';BS.forEach(b=>g.fillRect(X(b[0])-2,Y(b[1])-2,big?6:4,big?6:4));g.fillStyle='#4f4';NPCS.forEach(n=>g.fillRect(X(n.x)-3,Y(n.z)-3,6,6));if(MP.on){g.fillStyle='#fc4';for(const id in MP.peers){const p=MP.peers[id];g.fillRect(X(p.x)-3,Y(p.z)-3,6,6);if(big)g.fillText(p.name,X(p.x)+6,Y(p.z)+4)}}g.fillStyle='#4af';AIRD.forEach(a=>g.fillRect(X(a.x)-4,Y(a.z)-4,8,8));g.fillStyle='#ff2a2a';
g.fillStyle='#fff';IA.forEach(a=>{if(a.t=='loot'){const o=G.op[a.id];if(o===undefined||dayN()-o>=3)g.fillRect(X(a.x)-1,Y(a.z)-1,2,2)}});g.font=big?'bold 16px monospace':'12px monospace';
LC.forEach(([n,x,z])=>{g.fillStyle=G.disc[n]?'#ff2a2a':'#999';g.beginPath();g.arc(X(x),Y(z),big?5:3,0,7);g.fill();if(big)g.fillText(n,X(x)+8,Y(z)+4)});
const ob=OBL[dayN()-1];if(ob){const l=LC.find(q=>q[0]==ob);g.fillStyle='#e22';g.fillRect(X(l[1])-4,Y(l[2])-4,8,8)}
if(NAV){g.strokeStyle='#4ff';g.lineWidth=big?3:2;g.beginPath();g.moveTo(X(pl.x),Y(pl.z));for(const p of NAV.p)g.lineTo(X(p[0]),Y(p[1]));g.lineTo(X(NAV.x),Y(NAV.z));g.stroke();g.fillStyle='#0ff';g.beginPath();g.arc(X(NAV.x),Y(NAV.z),big?9:5,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}
g.save();g.translate(X(pl.x),Y(pl.z));g.rotate(M.atan2(-M.cos(yaw),-M.sin(yaw)));g.fillStyle='#3f3';g.beginPath();g.moveTo(7,0);g.lineTo(-5,-5);g.lineTo(-5,5);g.fill();g.restore()}
// ---------- loop & ui state
let last=performance.now();
function loop(now){requestAnimationFrame(loop);const dt=M.min(.05,(now-last)/1000);last=now;fc++;if(now-fpsT>500){if(S.fps)$('fps').textContent='FPS: '+M.round(fc*1000/(now-fpsT));fc=0;fpsT=now}if(mode!='play')return;if(!UI||MP.on)upd(dt);renderView()}

// ---------- camera view: 0 first person, 1 third person (behind), 2 front (see yourself)
let VW=0,MEo=null,MEs='';
function camV(){if(mode!='play'||UI)return;VW=(VW+1)%3;note(['FIRST PERSON VIEW','THIRD PERSON VIEW (BEHIND)','FRONT VIEW - SEE YOURSELF'][VW],'l')}
function meSync(){if(!VW){if(MEo)MEo.visible=false;return}
if(!MEo||MEs!=SK.cur){if(MEo)scene.remove(MEo);const g=mkPeer('me',SK.cur).g;g.children[g.children.length-1].visible=false;MEo=g;MEs=SK.cur}
MEo.visible=true;MEo.position.set(pl.x,pl.y,pl.z);MEo.rotation.y=yaw+M.PI;MEo.scale.y=crh?.78:1}
function renderView(){meSync();if(!VW){renderer.render(scene,cam);return}
const p=cam.position,r=cam.rotation,px=p.x,py=p.y,pz=p.z,rx=r.x,ry=r.y,wv=wg.visible,sg=VW==1?-1:1,
fx=-M.sin(yaw)*M.cos(pit),fy=M.sin(pit),fz=-M.cos(yaw)*M.cos(pit);
let d=3.2;for(;d>.6;d-=.3){const x=px+sg*fx*d,z=pz+sg*fz*d;if(!hit(W,x,z,.3))break}
const cx=px+sg*fx*d,cz=pz+sg*fz*d;p.set(cx,M.max(py+sg*fy*d+(VW==1?.35:0),GY(cx,cz)+.5),cz);if(VW==2)r.set(-pit,yaw+M.PI,0);
wg.visible=false;renderer.render(scene,cam);wg.visible=wv;p.set(px,py,pz);r.set(rx,ry,0)}
function exitLock(){if(document.pointerLockElement)document.exitPointerLock()}
function reLock(){if(isM()||FB||mode!='play')return;try{const p=$('c').requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(e){}}
function pauseG(){if(mode!='play'||UI)return;UI='pause';if(MP.on)note('MULTIPLAYER: THE WORLD KEEPS RUNNING - YOU ARE SHIELDED','w');fire=0;op('pause');exitLock()}
function closeUI(){UI=null;mv.x=mv.y=0;spB=0;fire=0;['inv','map','pause','set','shop'].forEach(cp);reLock()}
function openCraft(){if(mode!='play'||UI)return;togInv();setTimeout(()=>{const e=$('crh');if(e)e.scrollIntoView()},60)}
function togInv(){if(mode!='play')return;if(UI=='inv'){closeUI();return}if(UI)return;UI='inv';rInv();op('inv');exitLock()}
function togMap(){if(mode!='play')return;if(UI=='map'){closeUI();return}if(UI)return;UI='map';op('map');drawMap($('bm'),0,0,1.2,1);exitLock()}
FB=!$('c').requestPointerLock;
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&mode=='play'&&!UI&&!CHATON&&!isM())pauseG()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseG()});

// ---------- in-game chat (multiplayer)
let CHATON=0,chT=0;const CHCOL=['#ff6b6b','#5ec8ff','#7dff7d','#ffd24a','#d38bff','#ff9f43'];
function chAdd(name,txt,ci){const l=$('cl');if(!l)return;const r=document.createElement('div');r.className='cm';const b=document.createElement('b');b.textContent=name;b.style.color=CHCOL[ci%6]||'#fff';const t=document.createElement('span');t.dir='auto';t.textContent=txt;r.appendChild(b);r.appendChild(t);l.appendChild(r);while(l.children.length>8)l.removeChild(l.firstChild);setTimeout(()=>r.remove(),16000)}
function chOpen(){if(!MP.on||mode!='play'||UI||CHATON)return;CHATON=1;for(const k in keys)keys[k]=0;mv.x=mv.y=0;fire=0;spB=0;exitLock();$('cb').style.display='flex';$('ci').value='';$('ci').focus()}
function chClose(){if(!CHATON)return;CHATON=0;$('ci').blur();$('cb').style.display='none';reLock()}
function chSend(){const v=$('ci').value.replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e]/g,'').trim().slice(0,400),n=performance.now();if(v&&n-chT>600){chT=n;chAdd(MP.name||'Me',v,M.max(0,MP.players.findIndex(p=>p.id==MP.id)));rel({t:'ch',m:v})}chClose()}
function chShow(on){const b=$('cbtn');if(b)b.style.display=on&&isM()?'block':'none';if(!on){CHATON=0;const c=$('cb');if(c)c.style.display='none';const l=$('cl');if(l)l.textContent=''}}
$('ci').addEventListener('keydown',e=>{e.stopPropagation();if(e.isComposing)return;if(e.key=='Enter'){e.preventDefault();chSend()}else if(e.key=='Escape')chClose()});
$('cs').addEventListener('click',chSend);$('cbtn').addEventListener('click',()=>CHATON?chClose():chOpen());

addEventListener('keydown',e=>{if(CHATON){if(e.code=='Escape')chClose();return}if((e.code=='Enter'||e.code=='NumpadEnter')&&mode=='play'&&MP.on&&!UI){e.preventDefault();chOpen();return}keys[e.code]=1;if(mode!='play')return;if(e.code=='Tab'||e.code=='Space')e.preventDefault();if(e.code=='Escape'||e.code=='KeyP'){if(UI=='pause')closeUI();else if(UI=='inv'||UI=='map'||UI=='shop')closeUI();else pauseG();return}if(e.repeat)return;
if(e.code=='Tab')togInv();else if(e.code=='KeyM')togMap();if(UI)return;
if(e.code=='KeyE')inter();else if(e.code=='KeyR')reload();else if(e.code=='KeyF')flash();else if(e.code=='KeyG')gEq();else if(e.code=='KeyQ')setW(lastW);else if(e.code=='ControlLeft'){crh=1;ctrlC=1;tg('crouch',1)}else if(e.code=='KeyC'){crh=crh?0:1;tg('crouch',crh)}else if(e.code=='KeyV')dash();else if(e.code=='KeyB')camV();else if(e.code=='KeyX')openCraft();else if(e.code=='Space')jmp=1;else if(WK[e.code]!==undefined)setW(WK[e.code])});
addEventListener('keyup',e=>{keys[e.code]=0;if(e.code=='ControlLeft'&&ctrlC){ctrlC=0;crh=0;tg('crouch',0)}});addEventListener('wheel',e=>{if(mode!='play'||UI)return;e.preventDefault();swapW(e.deltaY<0?-1:1)},{passive:false});addEventListener('blur',()=>{fire=0;aim=0;for(const k in keys)keys[k]=0});
addEventListener('mousemove',e=>{if(mode!='play'||UI)return;if(document.pointerLockElement||(e.buttons&2)){yaw-=e.movementX*.0022*S.sens*FS();pit=cl(pit-e.movementY*.0022*S.sens*FS(),-1.45,1.45)}});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousedown',e=>{if(e.button==2)aim=1;if(mode!='play'||UI||CHATON||e.button!=0||e.target.closest('#mc'))return;if(!document.pointerLockElement&&!FB&&!isM()){reLock();return}fire=1;fp=1});
addEventListener('mouseup',e=>{if(e.button==0)fire=0;if(e.button==2)aim=0});
// touch
const tc={};
const jy=$('joy'),kn=$('kn');
function jm(t){const r=jy.getBoundingClientRect();const sx=(t.clientX-r.left-r.width/2)/(r.width/2),sy=(t.clientY-r.top-r.height/2)/(r.height/2);let dx=ROT()?sy:sx,dy=ROT()?-sx:sy;const l=M.hypot(dx,dy);if(l>1){dx/=l;dy/=l}mv.x=dx;mv.y=dy;spT=l>.92?1:0;kn.style.transform='translate('+dx*45+'px,'+dy*45+'px)'}
const NP={passive:false};
jy.addEventListener('touchstart',e=>{e.preventDefault();if(EDIT)return;tc.j=e.changedTouches[0].identifier;jm(e.changedTouches[0])},NP);
jy.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===tc.j)jm(t)},NP);
const je=e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===tc.j){tc.j=null;mv.x=mv.y=0;spT=0;kn.style.transform=''}};jy.addEventListener('touchend',je,NP);jy.addEventListener('touchcancel',je,NP);
const lk=$('look');
lk.addEventListener('touchstart',e=>{e.preventDefault();const t=e.changedTouches[0];tc.l=t.identifier;tc.lx=t.clientX;tc.ly=t.clientY},NP);
lk.addEventListener('touchmove',e=>{e.preventDefault();if(UI)return;for(const t of e.changedTouches)if(t.identifier===tc.l){{const sx=t.clientX-tc.lx,sy=t.clientY-tc.ly,gx=ROT()?sy:sx,gy=ROT()?-sx:sy;yaw-=gx*.0055*S.csens*FS();pit=cl(pit-gy*.0055*S.csens*FS(),-1.45,1.45)}tc.lx=t.clientX;tc.ly=t.clientY}},NP);
lk.addEventListener('touchend',e=>{e.preventDefault();tc.l=null},NP);
const BT={set:v=>{if(v&&!UI){pauseG();rSet();op('set')}},aim:v=>{aim=v?1:0;tg('aim',aim)},crouch:v=>{if(v){crh=crh?0:1;tg('crouch',crh)}},sprint:v=>{spB=v},dash:v=>v&&dash(),shoot:v=>{fire=v;if(v&&!UI)fp=1},jump:v=>v&&(jmp=1),reload:v=>v&&reload(),gren:v=>v&&gEq(),use:v=>v&&inter(),light:v=>v&&flash(),inv:v=>v&&togInv(),swap:v=>v&&swapW(),map:v=>v&&togMap(),view:v=>v&&camV(),craft:v=>v&&openCraft(),pause:v=>v&&pauseG()};
document.querySelectorAll('#mc button').forEach(b=>{b.addEventListener('touchstart',e=>{e.preventDefault();if(!EDIT&&mode=='play'&&(!UI||b.dataset.a=='inv'||b.dataset.a=='map'))BT[b.dataset.a](1)},NP);{const te=e=>{e.preventDefault();const a=b.dataset.a;if(a=='shoot')fire=0;if(a=='sprint')spB=0;if(a=='aim'){aim=0;tg('aim',0)}};b.addEventListener('touchend',te,NP);b.addEventListener('touchcancel',te,NP)}});
document.addEventListener('touchmove',e=>{if(mode=='play'&&!UI)e.preventDefault()},NP);
// ---------- boot
function startLoading(){const splash=$('telegramSplash');if(splash.dataset.started==='1')return;splash.dataset.started='1';splash.style.display='none';$('load').style.display='flex';mode='load';setTimeout(()=>{$('lb').style.width='35%';setTimeout(()=>{init();$('lb').style.width='100%';setTimeout(()=>{$('load').style.opacity=0;setTimeout(()=>{$('load').style.display='none';if(window.THREE)showMenu()},800)},1200)},80)},50)}
(function(){const i=$('intro');setTimeout(()=>i.style.opacity=1,100);setTimeout(()=>i.style.opacity=0,4300);setTimeout(()=>{i.style.display='none';$('telegramSplash').style.display='flex';setTimeout(()=>startLoading(),7000)},5200)})();
function mpScrollInit(){const e=$('mp');let ly=0,lx=0,on=0,mvd=0,vel=0,raf=0;
e.addEventListener('touchstart',t=>{const c=t.touches[0];lx=c.clientX;ly=c.clientY;on=1;mvd=0;vel=0;cancelAnimationFrame(raf)},{passive:true});
e.addEventListener('touchmove',t=>{if(!on)return;const c=t.touches[0],sx=c.clientX-lx,sy=c.clientY-ly;lx=c.clientX;ly=c.clientY;mvd+=M.abs(sx)+M.abs(sy);if(!ROT()||mvd<6)return;t.preventDefault();e.scrollTop+=sx;vel=sx},{passive:false});
e.addEventListener('touchend',()=>{on=0;if(!ROT()||M.abs(vel)<2)return;const step=()=>{vel*=.94;e.scrollTop+=vel;if(M.abs(vel)>.4)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)},{passive:true})}
applyFps();loadLay();dragInit();mpScrollInit();$('bm').addEventListener('click',mapTap);
setInterval(()=>{if(mode=='play'&&!UI&&G&&G.hp>0)save(1)},30000);

// v15: size the rotated game box from the real window size so the whole lobby/shop fills the phone screen
function gwFit(){const g=document.getElementById('gw');if(!g)return;document.body.classList.toggle('rot',!!ROT());if(ROT()){g.style.width=innerHeight+'px';g.style.height=innerWidth+'px'}else{g.style.width='';g.style.height=''}}
window.addEventListener('resize',gwFit);window.addEventListener('orientationchange',()=>setTimeout(gwFit,250));gwFit();

// v17/v22: finger / mouse-wheel scrolling. axis 'x' = the lobby (its list runs top-to-bottom on the rotated phone).
function fingerScroll(el,axis){if(!el)return;let y=0,on=0;const pos=()=>axis=='x'?'scrollLeft':'scrollTop';
el.addEventListener('touchstart',e=>{y=e.touches[0].clientY;on=1},{passive:true});
el.addEventListener('touchmove',e=>{if(!on)return;const cy=e.touches[0].clientY;el[pos()]+=y-cy;y=cy;if(e.cancelable)e.preventDefault()},{passive:false});
el.addEventListener('touchend',()=>on=0,{passive:true});el.addEventListener('touchcancel',()=>on=0,{passive:true});
el.addEventListener('wheel',e=>{el[pos()]+=(axis=='x'?(e.deltaY||e.deltaX):e.deltaY);e.preventDefault()},{passive:false})}
fingerScroll(document.querySelector('#menu .mc'),'x');fingerScroll($('sk')&&$('sk').firstElementChild);

// v23: wallet (balance and deposits are saved on this device only; payment gateway not connected yet)
function openWallet(){SND.ui();const w=LG('dz_wallet',{bal:0,dep:0});$('walb').textContent=(w.bal|0).toLocaleString('en-US')+' TOMAN';$('wald').textContent=(w.dep|0).toLocaleString('en-US')+' TOMAN';$('walm').textContent='';op('wal')}
function walDeposit(){$('walm').textContent='CONNECTING TO PAYMENT...';fetch('/api/pay/wallet',{method:'POST'}).then(r=>r.json()).then(j=>$('walm').textContent=j.msg||'PAYMENT GATEWAY IS NOT CONNECTED YET').catch(()=>$('walm').textContent='PAYMENT GATEWAY IS NOT CONNECTED YET')}

// v24: in-game shop (opened from the pause menu). Currency: zombie meat.
const GSH=[
['ARMOR',[['cloth_leather',1,3000],['cloth_wood',1,6000],['cloth_iron',1,12000],['vest1',1,8000],['vest2',1,15000],['vest3',1,25000],['repair',1,2500]]],
['FOOD & HEALING',[['apple',3,500],['banana',3,500],['bread',2,800],['cake',2,900],['chips',2,700],['water',3,400],['juice',2,600],['cola',2,600],['steak',1,1500],['chicken',1,1200],['pork',1,1500],['bandage',2,1000]]],
['WOOD, STONE & IRON',[['wood',10,300],['stone',10,300],['ore',10,800],['ingot',5,1500]]],
['PICKAXES & TOOLS',[['pick_w',1,1500],['pick_s',1,4000],['pick_i',1,12000],['axe_i',1,9000],['shovel_i',1,7000],['sword_i',1,15000]]],
['MELEE WEAPONS',[['round_knife',1,20000],['spear_knife',1,35000],['scythe_m',1,30000],['katana',1,45000],['axe_m',1,50000],['lancer',1,60000],['rgb_knife',1,150000]]],['GUNS',[['rpg',1,120000],['pistol',1,8000],['glock',1,12000],['shotgun',1,25000],['smg',1,30000],['mp5',1,35000],['magnum',1,40000],['dbl',1,30000],['rifle',1,60000],['hunter',1,55000],['ak',1,80000]]],
['AMMUNITION & EXPLOSIVES',[['ammo_r',4,30000],['ammo_p',12,500],['ammo_s',6,800],['ammo_a',25,1500],['ammo_h',5,1200],['grenade',1,2000]]]];
let SHOP_FROM_PAUSE=0;
function openGameShop(){SND.ui();cp('pause');SHOP_FROM_PAUSE=1;shR();gshR();op('sk')}
function gshBack(){SND.ui();cp('sk');SHOP_FROM_PAUSE=0;op('pause')}
function gshR(msg){const f=n=>(n|0).toLocaleString('en-US');const w=LG('dz_wallet',{bal:0,dep:0});$('gshw').innerHTML='<p>&#129385; ZOMBIE MEAT: <b id=gshb>'+f(MEAT)+'</b> &nbsp; WALLET: <b>'+f(w.bal)+' TOMAN</b></p><button class=b onclick="walDeposit2()">DEPOSIT / ADD FUNDS</button>';if(mode!='play'){$('gshg').innerHTML='<p style="color:#aaa">ITEMS ARE SOLD DURING A GAME (PAUSE MENU > SHOP).</p>';$('gshm').textContent=msg||'';return}
$('gshg').innerHTML=GSH.map(([t,items])=>'<h4>'+t+'</h4><div class=gg>'+items.map(([id,q,p])=>'<div class=gi><b>'+IT[id][1]+(q>1?' x'+q:'')+'</b><span>&#129385; '+f(p)+'</span><button class=b onclick="gshBuy(\''+id+'\','+q+','+p+')">BUY</button></div>').join('')+'</div>').join('');
$('gshm').textContent=msg||''}
function gshBuy(id,q,p){if(!G||mode!='play'){gshR('OPEN THIS FROM THE PAUSE MENU IN A GAME');return}
if((WI.includes(id)||id in MELEE_NEW)&&G.inv[id]){gshR('YOU ALREADY HAVE THIS');return}
if(MEAT<p){gshR('NOT ENOUGH ZOMBIE MEAT');return}
MEAT-=p;LS('dz_meat',MEAT);add(id,q);SND.loot();gshR('BOUGHT '+IT[id][1]+(q>1?' x'+q:''))}
fingerScroll($('gsh'));

// v25: RPG-7 (explosive). Blast point is 30 steps in front of the camera.
function rpgFire(){const f=new THREE.Vector3(0,0,-1).applyQuaternion(cam.quaternion),p=cam.position.clone().addScaledVector(f,30);
for(const z of ZS)if(!z.dead&&!z.pass){const d=M.hypot(z.x-p.x,z.z-p.z);if(d<7)dmgZ(z,M.round(400*(1-d/7)))}
for(const a of AN){if(a.dead)continue;const d=M.hypot(a.x-p.x,a.z-p.z);if(d<7)hurtA(a,300)}
fxs('f',p,30,9,.8);fxs('d',p,12,5,1);SND.boom();shk=.6;note('ROCKET IMPACT','l');if(MP.on)rel({t:'bm',x:p.x,y:p.y,z:p.z})}

// v26: shop wallet button (payment gateway not connected yet) + craft/chat fixes
function walDeposit2(){$('gshm').textContent='CONNECTING TO PAYMENT...';fetch('/api/pay/wallet',{method:'POST'}).then(r=>r.json()).then(j=>$('gshm').textContent=j.msg||'PAYMENT GATEWAY IS NOT CONNECTED YET').catch(()=>$('gshm').textContent='PAYMENT GATEWAY IS NOT CONNECTED YET')}
function shClose(){SND.ui();cp('sk');if(SHOP_FROM_PAUSE){SHOP_FROM_PAUSE=0;op('pause')}}
function openShop(){SND.ui();SHOP_FROM_PAUSE=0;shR();gshR();op('sk')}
function openCraft(){if(mode!='play')return;try{if(UI!='inv')togInv();const e=$('crh');if(e)e.scrollIntoView()}catch(err){note('CRAFT ERROR: '+err.message,'w')}}
function chShow(on){const b=$('cbtn');if(b)b.style.display=on?'block':'none';if(!on){CHATON=0;const c=$('cb');if(c)c.style.display='none';const l=$('cl');if(l)l.textContent=''}}

// v27: chat is typed at the top-centre of the screen and every player sees it there
function chAdd(name,txt,ci){const l=$('cl');if(!l)return;const r=document.createElement('div');r.className='cm';const b=document.createElement('b');b.textContent=name+': ';b.style.color=CHCOL[ci%6]||'#fff';const t=document.createElement('span');t.dir='auto';t.textContent=txt;r.appendChild(b);r.appendChild(t);l.appendChild(r);while(l.children.length>5)l.removeChild(l.firstChild);setTimeout(()=>r.remove(),9000)}

// v28: the password box also accepts the keyboard Enter key
$('admp').addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();admLogin()}});

// v29: taps on chat and admin buttons. Some touch handlers stop the normal click, so these use pointerdown.
function tapBtn(id,fn){const el=$(id);if(!el)return;const n=el.cloneNode(true);n.removeAttribute('onclick');el.parentNode.replaceChild(n,el);let last=0;const h=e=>{const t=Date.now();if(t-last<350)return;last=t;if(e.cancelable)e.preventDefault();e.stopPropagation();fn()};['pointerdown','touchstart','click'].forEach(ev=>n.addEventListener(ev,h,{passive:false}))}
tapBtn('cbtn',()=>CHATON?chClose():chOpen());
tapBtn('cs',()=>chSend());
// admin panel buttons (ENTER / BACK) are plain buttons inside #adm; bind by their text
document.querySelectorAll('#adm button').forEach(b=>{const t=b.textContent.trim();const n=b.cloneNode(true);n.removeAttribute('onclick');b.parentNode.replaceChild(n,b);let last=0;const h=e=>{const k=Date.now();if(k-last<350)return;last=k;if(e.cancelable)e.preventDefault();e.stopPropagation();if(t=='ENTER')admLogin();else if(t=='BACK')cp('adm')};['pointerdown','touchstart','click'].forEach(ev=>n.addEventListener(ev,h,{passive:false}))});

// v30: chat open with clear messages when it cannot open, and a focus fallback so the keyboard shows
function chOpen(){
 if(!MP.on){note('CHAT WORKS IN MULTIPLAYER ONLY','w');return}
 if(mode!='play'){note('CLOSE THE MENU FIRST','w');return}
 CHATON=0;
 for(const k in keys)keys[k]=0;mv.x=mv.y=0;fire=0;spB=0;
 try{exitLock()}catch(e){}
 CHATON=1;const cb=$('cb'),ci=$('ci');cb.style.display='flex';ci.value='';
 ci.focus();ci.click&&ci.click();
 setTimeout(()=>{if(document.activeElement!==ci)ci.focus()},50);
}

// v32: eerie-but-gentle background music, made in the browser (no audio file needed). Press M to mute/unmute.
(function(){try{
 let ac=null,master=null,on=1,started=0,stingT=null;
 const mk=()=>{if(ac)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();window.__dzAC=ac;master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
  const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=700;f.Q.value=3;f.connect(master);
  const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.05;lg.gain.value=250;lfo.connect(lg);lg.connect(f.frequency);lfo.start();
  [[55,'sine'],[55.4,'sine'],[82.4,'triangle'],[110.6,'sine']].forEach(([hz,ty])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=hz;g.gain.value=.05;o.connect(g);g.connect(f);o.start()});
  const sting=()=>{if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(880+Math.random()*400,t);o.frequency.exponentialRampToValueAtTime(220,t+2.5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+3);o.connect(g);g.connect(master);o.start(t);o.stop(t+3.1)};
  const loop=()=>{sting();stingT=setTimeout(loop,18000+Math.random()*22000)};stingT=setTimeout(loop,8000);
 };
 const start=()=>{if(started)return;started=1;mk();if(ac&&ac.state=='suspended')ac.resume();if(master)master.gain.linearRampToValueAtTime(on?.22:0,ac.currentTime+3)};
 const toggle=()=>{on=!on;if(master&&ac)master.gain.linearRampToValueAtTime(on?.22:0,ac.currentTime+.5)};
 ['pointerdown','touchstart','click','keydown'].forEach(ev=>window.addEventListener(ev,start,{passive:true}));
 window.addEventListener('keydown',e=>{if(e.code=='KeyM')toggle()});
}catch(e){}})();

// v34: move the chat box, its messages and the chat button out of the rotated game layer to the page body,
// so nothing above them (HUD layers) can cover them. They are then placed by CSS below.
['cl','cb','cbtn'].forEach(id=>{const e=document.getElementById(id);if(e)document.body.appendChild(e)});

// v35: keep the music running when the phone returns from the background
document.addEventListener('visibilitychange',()=>{try{if(!document.hidden&&window.__dzAC&&window.__dzAC.state=='suspended')window.__dzAC.resume()}catch(e){}});

// v36: melee weapons (paid in the in-game shop). The best owned one sets the damage.
const MELEE_NEW={katana:95,rgb_knife:120,lancer:85,spear_knife:80,round_knife:60,scythe_m:75,axe_m:88};
const MELEE_KEYS=Object.keys(MELEE_NEW);
const RGB_COLS=[0xff2a2a,0xff8a2a,0xffe02a,0x7dff2a,0x2aff8a,0x2affff,0x2a8aff,0x7d2aff,0xe02aff,0xff2a8a,0xffffff,0xff5555];

// v37: the saved button layout is applied every time a game starts or continues; RESET goes back to the first layout.
(function(){try{if(typeof startNew==='function'){const _sn=startNew;startNew=function(d){_sn(d);try{loadLay()}catch(e){}}}
 if(typeof begin==='function'){const _bg=begin;begin=function(){const r=_bg.apply(this,arguments);try{loadLay()}catch(e){}return r}}}catch(e){}})();

// v38: inventory shows every item you own (grouped), and never fails silently
function rInv(){
 let h='';
 try{
  const cats=[...new Set([...CATS,...Object.keys(IT).map(i=>IT[i][0])])];
  for(const c of cats){
   const ids=Object.keys(IT).filter(i=>IT[i][0]==c&&(G.inv[i]||0)>0);
   if(!ids.length)continue;
   h+='<h4>'+String(c).toUpperCase()+'</h4>';
   for(const i of ids)h+='<div class=ir><span>'+IT[i][2]+' '+IT[i][1]+' x'+G.inv[i]+(G.cur==WI.indexOf(i)&&WI.includes(i)?' [EQUIPPED]':'')+'</span><b onclick="useI(\''+i+'\')">'+(WI.includes(i)||c=='Armor'?'EQUIP':'USE')+'</b><b onclick="dropI(\''+i+'\')">DROP</b><b onclick="insp(\''+i+'\')">INFO</b></div>';
  }
  if(!h)h='<p>YOUR BAG IS EMPTY.</p>';
 }catch(e){h='<p>INVENTORY ERROR: '+e.message+'</p>'}
 let extra='';
 try{const A=G.arm;extra='<h4>EQUIPPED ARMOR</h4><p>'+(A?AR[A.t].n+' - durability '+M.ceil(A.dur)+' / '+AR[A.t].dur:'NONE')+'</p>'}catch(e){extra=''}
 let cr='';try{cr=craftH()}catch(e){cr='<p>CRAFTING ERROR: '+e.message+'</p>'}
 $('il').innerHTML=h+extra+cr;
}
// v38: RESET returns every control to its first-day position, size and style
function edReset(){askC('RESET ALL CONTROLS TO THE ORIGINAL LAYOUT?',()=>{for(const b of EDS()){b.removeAttribute('style');b.style.cssText='';delete b.dataset.scale;b.classList.remove('selected')}setSelectedControl(null);try{localStorage.removeItem(LAYK)}catch(e){}dirty=0;clampB();note('ORIGINAL LAYOUT RESTORED','x')})}

// v39: chat button is always there while playing (chat itself works in multiplayer). Character limit 400.
function chShow(on){const b=$('cbtn');if(b)b.style.display=(on||mode=='play')?'block':'none';if(!on){CHATON=0;const c=$('cb');if(c)c.style.display='none';const l=$('cl');if(l)l.textContent=''}}
setInterval(()=>{const b=$('cbtn');if(b&&mode!='play')b.style.display='none';else if(b&&mode=='play')b.style.display='block'},400);

// v45: CRAFTING panel. Tap CRAFT (or press X): shows your materials and every recipe; tap CRAFT on a recipe to make it.
(function(){const host=document.getElementById('gw')||document.body;const p=document.createElement('div');p.id='crf';p.className='pn';p.style.display='none';
p.innerHTML='<div><button class="b bk" onclick="closeCraft()">&#10005; BACK</button><h2>CRAFTING</h2><div id=crfR></div><div id=crfL></div></div>';host.appendChild(p)})();
const CRF_ICN={wood:'🪵',stone:'🪨',ore:'⛏️',coal:'⚫',ingot:'🧱',fiber:'🌿',leather:'🟫',material:'🔩'};
function renderCraft(){const r=$('crfR'),l=$('crfL');if(!r||!l||!G)return;
r.innerHTML='<p>'+Object.keys(CRF_ICN).map(k=>CRF_ICN[k]+' '+k.toUpperCase()+': <b>'+(G.inv[k]||0)+'</b>').join(' &nbsp; ')+'</p>';
let h='';CR.forEach((row,i)=>{if(typeof row=='string'){h+='<h4>'+row+'</h4>';return}
const[id,q,c]=row;const own=WI.includes(id)&&G.inv[id];const ok=can(c)&&!own;
h+='<div class=ir style="opacity:'+(ok?1:.5)+'"><span>'+IT[id][2]+' '+IT[id][1]+(q>1?' x'+q:'')+(own?' [OWNED]':'')+'</span><b>'+Object.keys(c).map(k=>CRF_ICN[k]+c[k]).join(' ')+'</b><b onclick="craftNow('+i+')">CRAFT</b></div>'});
l.innerHTML=h}
function craftNow(i){craftI(i);renderCraft()}
function openCraft(){if(mode!='play')return;if(UI&&UI!='craft')return;UI='craft';renderCraft();op('crf');SND.ui()}
function closeCraft(){SND.ui();cp('crf');if(UI=='craft')UI=null}
setInterval(()=>{if(UI=='craft'&&mode!='play'){UI=null;cp('crf')}},500);

// v46: swords (melee weapons) are shown in the SHOP in the lobby too. Bought swords are saved and given to you in every game.
const OWN_KEY='dz_own';
const ownList=()=>LG(OWN_KEY,[]);
function lobbyBuy(id,q,p){if(ownList().includes(id)){gshR('YOU ALREADY HAVE THIS');return}
 if(MEAT<p){gshR('NOT ENOUGH ZOMBIE MEAT');return}
 MEAT-=p;LS('dz_meat',MEAT);LS(OWN_KEY,[...ownList(),id]);meatUpd();gshR('BOUGHT '+IT[id][1]+' - IT WILL BE IN YOUR BAG IN EVERY GAME')}
function gshR(msg){const f=n=>(n|0).toLocaleString('en-US');const w=LG('dz_wallet',{bal:0,dep:0});
 $('gshw').innerHTML='<p>&#129385; ZOMBIE MEAT: <b id=gshb>'+f(MEAT)+'</b> &nbsp; WALLET: <b>'+f(w.bal)+' TOMAN</b></p><button class=b onclick="walDeposit2()">DEPOSIT / ADD FUNDS</button>';
 const play=mode=='play';const sec=play?GSH:GSH.filter(s=>s[0]=='MELEE WEAPONS');
 $('gshg').innerHTML=sec.map(([t,items])=>'<h4>'+t+'</h4><div class=gg>'+items.map(([id,q,p])=>{
   const owned=play?((WI.includes(id)||id in MELEE_NEW)&&G.inv[id]):ownList().includes(id);
   const act=play?"gshBuy('"+id+"',"+q+","+p+")":"lobbyBuy('"+id+"',"+q+","+p+")";
   return '<div class=gi><b>'+IT[id][1]+(q>1?' x'+q:'')+'</b><span>&#129385; '+f(p)+(owned?' - OWNED':'')+'</span><button class=b onclick="'+act+'">'+(owned?'OWNED':'BUY')+'</button></div>'}).join('')+'</div>').join('')
   +(play?'':'<p style="color:#aaa">GUNS AND TOOLS ARE SOLD IN THE PAUSE MENU SHOP DURING A GAME.</p>');
 $('gshm').textContent=msg||''}
// in-game melee purchases are saved too
(function(){const _gb=gshBuy;gshBuy=function(id,q,p){const had=G&&G.inv[id];_gb(id,q,p);if(MELEE_NEW[id]&&!had&&G.inv[id]&&!ownList().includes(id))LS(OWN_KEY,[...ownList(),id])}})();
// every game (new or continued) gives back the swords you own
(function(){const give=()=>{try{if(!G)return;for(const id of ownList())if(!G.inv[id])G.inv[id]=1}catch(e){}};
 if(typeof startNew==='function'){const s=startNew;startNew=function(d){const r=s.apply(this,arguments);give();return r}}
 if(typeof begin==='function'){const b=begin;begin=function(){const r=b.apply(this,arguments);give();return r}}})();

// v47: CRAFT button goes back to the previous behaviour: it opens the inventory and jumps to the CRAFTING section.
function openCraft(){if(mode!='play')return;try{if(UI!='inv')togInv();setTimeout(()=>{const e=$('crh');if(e)e.scrollIntoView()},60)}catch(err){note('CRAFT ERROR: '+err.message,'w')}}

// v51: put the chat button, its typing box and messages back inside the game box, so they turn with the game
// and sit in the same places as the controls. Also clear a saved button layout once, so the grid returns to its normal place.
(function(){try{const gw=document.getElementById('gw');if(gw){['cbtn','cb','cl'].forEach(id=>{const e=document.getElementById(id);if(e)gw.appendChild(e)})}
 if(!localStorage.getItem('dz_v51')){localStorage.removeItem(LAYK);localStorage.setItem('dz_v51','1')}}catch(e){}})();

// v54: shop fixes. Opening the shop never depends on a render step succeeding; the game pauses while the shop is open and resumes when it closes.
function openShop(){try{SND.ui()}catch(e){};SHOP_FROM_PAUSE=0;UI='sk';op('sk');try{shR()}catch(e){};try{gshR()}catch(e){}}
function openGameShop(){try{SND.ui()}catch(e){};SHOP_FROM_PAUSE=1;cp('pause');UI='sk';op('sk');try{shR()}catch(e){};try{gshR()}catch(e){}}
function shClose(){try{SND.ui()}catch(e){};cp('sk');UI=null;if(SHOP_FROM_PAUSE){SHOP_FROM_PAUSE=0;UI='pause';op('pause')}}
function gshBack(){shClose()}

// v55: separate saves. Single-player keeps the old 'dz_save' (your existing saves stay). Multiplayer host saves to 'dz_save_mp'.
let LAST_MP=0,LAST_HOST=0;
(function(){const _mb=mpBegin;mpBegin=function(df){const r=_mb.apply(this,arguments);LAST_MP=1;LAST_HOST=MP.host?1:0;return r};
 const _sn=startNew;startNew=function(d){if(!MP.on)LAST_MP=0;return _sn.apply(this,arguments)}})();
function save(q){
 if(LAST_MP&&!LAST_HOST){if(!q)note('ONLY THE HOST CAN SAVE THE MULTIPLAYER WORLD','w');return}
 G.pos=[pl.x,pl.y,pl.z,yaw,pit];
 LS(LAST_MP?'dz_save_mp':'dz_save',G);
 if(!q)note(LAST_MP?'MULTIPLAYER WORLD SAVED':'GAME SAVED')}
// v55: HOTBAR - 12 slots at the bottom of the screen; tap a slot to switch to that item
(function(){try{const gw=document.getElementById('gw')||document.body;const hb=document.createElement('div');hb.id='hotbar';
 for(let i=0;i<12;i++){const b=document.createElement('button');b.className='hbs';b.dataset.i=i;b.innerHTML='<span class=hi></span><small class=hn></small>';b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(typeof setW==='function'&&WI[i]&&G&&G.inv[WI[i]])setW(i)});hb.appendChild(b)}
 gw.appendChild(hb);
 setInterval(()=>{if(!hb)return;const on=mode=='play'&&G&&!UI;hb.style.display=on?'flex':'none';if(!on||!G)return;
  [...hb.children].forEach((b,i)=>{const id=WI[i];const has=!!(id&&G.inv[id]);b.classList.toggle('on',has&&G.cur===i);b.classList.toggle('empty',!has);
   b.querySelector('.hi').textContent=has?IT[id][2]:'';b.querySelector('.hn').textContent=has?(IT[id][1]||'').slice(0,9):(i+1)})},250);
}catch(e){}})();

// v56: food recipes; crafting shows only what you own or can make right now
CR.push('FOOD',['soup',1,{water:2,apple:1}],['stew',1,{steak:1,water:1,banana:1}]);
function craftH(){
 let rows='';let cur=null;
 CR.forEach((r,i)=>{
   if(typeof r=='string'){cur=r;return}
   const[id,q,c]=r;const own=single(id)&&G.inv[id];
   if(!(own||can(c)))return;
   if(cur){rows+='<h4 style="color:#ff2a2a">'+cur+'</h4>';cur=null}
   rows+='<div class=ir style="opacity:'+(can(c)&&!own?1:.7)+'"><span>'+IT[id][2]+' '+IT[id][1]+(q>1?' x'+q:'')+(own?' [OWNED]':'')+'</span><b>'+Object.keys(c).map(k=>(CI[k]||'')+c[k]).join(' ')+'</b><b onclick="craftI('+i+')">CRAFT</b></div>';
 });
 if(!rows)rows='<p style="color:#aaa">NOTHING YOU CAN CRAFT YET. GATHER WOOD, STONE, IRON, WATER OR FOOD.</p>';
 return '<h4 id=crh style="color:#ff2a2a">CRAFTING</h4>'+rows;
}

// v57: hotbar with 12 slots you can arrange. Tap a slot to use it. ARRANGE lets you put any owned item into any slot. CRAFT opens the crafting menu.
(function(){try{
 const old=document.getElementById('hotbar');if(old)old.remove();
 const gw=document.getElementById('gw')||document.body;
 const wrap=document.createElement('div');wrap.id='hotbar';
 const strip=document.createElement('div');strip.id='hbStrip';strip.style.display='none';
 const row=document.createElement('div');row.id='hbRow';
 const side=document.createElement('div');side.id='hbSide';
 side.innerHTML='<button id=hbArr>ARRANGE</button><button id=hbCraft>CRAFT</button>';
 wrap.appendChild(strip);wrap.appendChild(row);wrap.appendChild(side);gw.appendChild(wrap);
 for(let i=0;i<12;i++){const b=document.createElement('button');b.className='hbs';b.dataset.i=i;b.innerHTML='<span class=hi></span><small class=hn></small>';row.appendChild(b)}
 let ARR=0,PEND=null;
 const map=()=>{let m=LG('dz_hb',null);if(!Array.isArray(m)||m.length!==12)m=WI.slice(0,12);return m};
 const setMap=m=>LS('dz_hb',m);
 const owned=()=>Object.keys(G?G.inv:{}).filter(id=>G.inv[id]>0&&IT[id]);
 function slotTap(i){
  if(ARR){const m=map();if(PEND){m[i]=PEND;PEND=null}else m[i]=null;setMap(m);return}
  const id=map()[i];
  if(!id||!G||!G.inv[id]){note('EMPTY SLOT - PRESS ARRANGE TO PUT AN ITEM HERE','l');return}
  if(WI.includes(id)){setW(WI.indexOf(id));return}
  if(IT[id][0]=='Food'||IT[id][0]=='Medical'){useI(id);return}
  note(IT[id][1]+' - USE IT FROM THE BAG','l')}
 [...row.children].forEach((b,i)=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();slotTap(i)}));
 const chipTap=id=>{PEND=(PEND===id)?null:id};
 document.getElementById('hbArr').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();ARR=!ARR;PEND=null;SND.ui&&SND.ui()});
 document.getElementById('hbCraft').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();openCraft()});
 setInterval(()=>{
  const on=mode=='play'&&G&&!UI;wrap.style.display=on?'flex':'none';if(!on)return;
  document.getElementById('hbArr').classList.toggle('on',!!ARR);
  strip.style.display=ARR?'flex':'none';
  if(ARR){strip.innerHTML=owned().map(id=>'<button class="hch'+(PEND===id?' on':'')+'" data-id="'+id+'">'+IT[id][2]+' '+IT[id][1]+' x'+G.inv[id]+'</button>').join('')||'<span style="color:#aaa">NO ITEMS YET</span>';
   [...strip.querySelectorAll('.hch')].forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();chipTap(b.dataset.id)},{once:true}))}
  const m=map();
  [...row.children].forEach((b,i)=>{const id=m[i];const has=!!(id&&G.inv[id]);
   b.classList.toggle('on',has&&WI.includes(id)&&G.cur===WI.indexOf(id));b.classList.toggle('empty',!has);
   b.querySelector('.hi').textContent=has?IT[id][2]:'';
   b.querySelector('.hn').textContent=has?(G.inv[id]>1?'x'+G.inv[id]:(IT[id][1]||'').slice(0,7)):'';
   b.classList.toggle('pend',!!ARR&&!!PEND)});
 },250);
}catch(e){}})();

// v59: inventory scrolls up and down with a finger or the mouse wheel, like before
fingerScroll(document.querySelector('#inv>div'));

// v60: multiplayer world load. When the HOST starts a multiplayer session, the saved multiplayer world ('dz_save_mp') is restored.
let MP_LOAD=0;
(function(){
 const _mk=mk;
 mk=function(d){if(MP_LOAD){MP_LOAD=0;const s=LG('dz_save_mp',null);if(validG(s)){const g=Object.assign(_mk(s.df),s);g.__mpLoaded=1;return g}}return _mk.apply(this,arguments)};
 const _mb=mpBegin;
 mpBegin=function(df){MP_LOAD=(MP.host?1:0);const r=_mb.apply(this,arguments);MP_LOAD=0;
  try{if(G&&G.__mpLoaded){note('MULTIPLAYER WORLD LOADED','l');if(G.pos){pl.x=G.pos[0];pl.y=G.pos[1];pl.z=G.pos[2];yaw=G.pos[3];pit=G.pos[4]}}}catch(e){}
  return r};
})();

// v61: VISUAL CRAFTING MENU. Recipes are cards. Tap a card to see its picture, what it needs, what you have, and CRAFT.
let CSEL=-1;
const CNAME=k=>({water:'WATER',apple:'APPLE',banana:'BANANA',steak:'STEAK',wood:'WOOD',stone:'STONE',ore:'IRON ORE',coal:'COAL',ingot:'INGOT',fiber:'FIBER',leather:'LEATHER',material:'SCRAP'})[k]||k.toUpperCase();
function craftH(){
 let cards='';let cur=null;
 CR.forEach((r,i)=>{
   if(typeof r=='string'){cur=r;return}
   const[id,q,c]=r;const own=single(id)&&G.inv[id];
   if(!(own||can(c)))return;
   if(cur){cards+='<div class=chead>'+cur+'</div>';cur=null}
   cards+='<div class="cc'+(CSEL==i?' sel':'')+'" onclick="craftSel('+i+')"><div class=ci>'+IT[id][2]+'</div><b>'+IT[id][1]+'</b><small>'+(own?'OWNED':(q>1?'x'+q:'READY'))+'</small></div>';
 });
 if(!cards)cards='<p style="color:#aaa">NOTHING YOU CAN CRAFT YET. GATHER WOOD, STONE, IRON, WATER OR FOOD.</p>';
 return '<h4 id=crh>CRAFTING</h4><div class=cgrid>'+cards+'</div><div id=cdet>'+craftDet()+'</div>';
}
function craftSel(i){CSEL=i;const e=$('cdet');if(e)e.innerHTML=craftDet();document.querySelectorAll('.cc').forEach(b=>b.classList.remove('sel'));const cc=[...document.querySelectorAll('.cc')].find(b=>b.getAttribute('onclick')=='craftSel('+i+')');if(cc)cc.classList.add('sel');SND.ui&&SND.ui()}
function craftDet(){
 if(CSEL<0||!CR[CSEL]||typeof CR[CSEL]=='string')return '<p style="color:#aaa">TAP AN ITEM TO SEE WHAT IT NEEDS.</p>';
 const[id,q,c]=CR[CSEL];const own=single(id)&&G.inv[id];const ok=can(c)&&!own;
 const rows=Object.keys(c).map(k=>{const have=G.inv[k]||0,need=c[k];return '<div class="crow '+(have>=need?'have':'need')+'">'+(CI[k]||'')+' '+CNAME(k)+': '+have+' / '+need+'</div>'}).join('');
 return '<div class=big>'+IT[id][2]+'</div><b style="display:block;text-align:center;font-size:15px">'+IT[id][1]+(q>1?' x'+q:'')+'</b><p style="color:#ccc;font-size:12px;text-align:center">'+(IT[id][3]||'')+'</p>'+rows+'<p></p>'+(own?'<p style="text-align:center;color:#ff2a2a">YOU ALREADY HAVE THIS</p>':'<button class=cbtn onclick="craftNowV('+CSEL+')" '+(ok?'':'disabled style="opacity:.4"')+'>CRAFT</button>')
}
function craftNowV(i){craftI(i);const e=$('cdet');if(e)e.innerHTML=craftDet()}

// v62: TORCH and IRON BUCKET. Torch: craft from wood + coal, use it from the bag to light the area around you for a few minutes.
// Bucket: craft from iron ingots. Filling it with water and digging come in the next step.

IT.bucket=['Tools','Iron Bucket','🪣','Empty iron bucket. Fill it with water (next step).'];
CR.push('TOOLS',['bucket',1,{ingot:3}]);
let TLIGHT=null,TIMER=0;
(function(){
 const _ui=useI;
 useI=function(id){
  if(id=='torch'){
   if(!G.inv.torch){note('NO TORCH','w');return}
   G.inv.torch--;if(!G.inv.torch)delete G.inv.torch;
   TIMER=180;
   if(!TLIGHT&&typeof THREE!=='undefined'&&scene){TLIGHT=new THREE.PointLight(0xffa640,2.4,16,1.6);scene.add(TLIGHT)}
   note('TORCH LIT - 3 MINUTES','l');
   rInv();return}
  if(id=='bucket'){note('IRON BUCKET - FILL IT AT WATER (NEXT STEP)','l');return}
  return _ui.apply(this,arguments)};
 setInterval(()=>{
  if(TIMER>0){TIMER-=0.25;if(TLIGHT&&pl){TLIGHT.position.set(pl.x,(pl.y||0)+1.6,pl.z);TLIGHT.intensity=2.2+0.4*Math.sin(Date.now()/90)}
   if(TIMER<=0){TIMER=0;if(TLIGHT&&scene){scene.remove(TLIGHT);TLIGHT=null}note('TORCH BURNED OUT','w')}}
 },250);
})();

// v63: DEATH. The free spawn is gone. Pay zombie meat to continue from the place you died, or start over from the beginning.
const CONT_COST=2000;
function die(){
 if(UI=='dead')return;
 UI='dead';exitLock();
 G.deathPos=[pl.x,pl.y,pl.z,yaw,pit];
 const d=$('dead');
 d.querySelector('div').innerHTML='<h2 style="color:#ff2a2a">YOU DIED</h2>'+
  '<p>Pay '+CONT_COST.toLocaleString('en-US')+' ZOMBIE MEAT to continue from where you fell, or start over from the beginning.</p>'+
  '<p>Your ZOMBIE MEAT: <b>'+(MEAT|0).toLocaleString('en-US')+'</b></p>'+
  '<button class=b id=dpay onclick="payContinue()">CONTINUE (PAY '+CONT_COST.toLocaleString('en-US')+')</button>'+
  '<button class=b onclick="startOver()">START OVER FROM THE BEGINNING</button>'+
  '<button class=b onclick="toMenu()">MAIN MENU</button>';
 const p=$('dpay');if(p&&MEAT<CONT_COST){p.disabled=true;p.style.opacity='.4'}
 op('dead')}
function payContinue(){
 if(MEAT<CONT_COST){note('NOT ENOUGH ZOMBIE MEAT - START OVER OR BUY MORE IN THE SHOP','w');return}
 MEAT-=CONT_COST;LS('dz_meat',MEAT);meatUpd();
 const p=G.deathPos||[pl.x,pl.y,pl.z,yaw,pit];
 G.hp=60;G.sta=100;G.hun=M.max(G.hun,40);G.thi=M.max(G.thi,40);
 pl.x=p[0];pl.y=p[1];pl.z=p[2];yaw=p[3];pit=p[4];pl.vy=0;
 UI=null;cp('dead');reLock();note('YOU CONTINUED FROM WHERE YOU FELL','x')}
function startOver(){
 cp('dead');UI=null;
 if(MP.on){toMenu();return}
 startNew(G&&G.df!==undefined?G.df:1)}

// v64: SWIMMING, OXYGEN and RIVER ROCKS. The river is the channel already in the map (x = RV(z)).
let WL_=null,OXY=100,ROCKS=null,WATER_BUILT=0;
function WLEVEL(){if(WL_===null){const c=GY(RV(0),0),b=GY(RV(0)+14,0);WL_=(c+b)/2+(b-c)*.3}return WL_}
function ROCKS_LIST(){if(!ROCKS){ROCKS=[];for(let z=-80;z<=80;z+=9){const x=RV(z)+3*Math.sin(z*.7);ROCKS.push([x,z,1.1])}}return ROCKS}
function ROCKH(x,z,h){for(const r of ROCKS_LIST()){if(M.hypot(x-r[0],z-r[1])<r[2]+.4){const top=WLEVEL()+.7;if(top>h)return top}}return h}
function inRiver(x,z){return M.abs(x-RV(z))<12}
function inWater(){if(!pl||!inRiver(pl.x,pl.z))return false;if(ROCKS_LIST().some(r=>M.hypot(pl.x-r[0],pl.z-r[1])<r[2]+.2))return false;return GY(pl.x,pl.z)<WLEVEL()-.2}
(function(){
 // water surface + stepping rocks (built once the world exists)
 const tryBuild=()=>{if(true)return;if(WATER_BUILT||typeof scene==='undefined'||!scene||typeof GY!=='function'||mode!='play'||!G)return;WATER_BUILT=1;
  const wm=new THREE.MeshStandardMaterial({color:0x2a6f9a,transparent:true,opacity:.62,roughness:.15,metalness:.2});
  for(let z=-100;z<=100;z+=6){const m=new THREE.Mesh(new THREE.BoxGeometry(1,.05,1),wm);m.scale.set(22,1,6.3);m.position.set(RV(z),WLEVEL(),z);scene.add(m)}
  const rm=new THREE.MeshStandardMaterial({color:0x6b6660,roughness:.9});
  for(const r of ROCKS_LIST()){const m=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.6,2.2),rm);m.position.set(r[0],WLEVEL()+.1,r[1]);scene.add(m)}
 };
 setInterval(tryBuild,1000);
 // oxygen HUD bar
 const gw=document.getElementById('gw')||document.body;
 const ox=document.createElement('div');ox.id='oxy';ox.innerHTML='<span>OXYGEN</span><div><i></i></div>';gw.appendChild(ox);
 setInterval(()=>{
  if(mode!='play'||!G||UI){ox.style.display='none';return}
  const w=inWater();
  if(w){OXY=M.max(0,OXY-100/60*.1)}else{OXY=M.min(100,OXY+100/5*.1)}
  if(OXY<=0&&w){hurt(.9)}
  ox.style.display=(w||OXY<100)?'block':'none';
  ox.querySelector('i').style.width=OXY.toFixed(0)+'%';
  ox.classList.toggle('low',OXY<25);
 },100);
})();

// v65: in-game atmosphere and sound effects (made in the browser). Press M to mute everything.
(function(){try{
 let ac=null,bus=null,wind=null,windG=null,mute=0,lastW=0,lastBeep=0,nextGroan=0;
 const ctx=()=>{if(!ac){ac=window.__dzAC||null}
   if(!ac)return null;
   if(!bus){bus=ac.createGain();bus.gain.value=0.9;bus.connect(ac.destination)}
   return ac};
 const noiseBuf=()=>{const c=ctx();const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
 const startWind=()=>{const c=ctx();if(!c||wind)return;wind=c.createBufferSource();wind.buffer=noiseBuf();wind.loop=true;
   const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=420;f.Q.value=.7;windG=c.createGain();windG.gain.value=0;
   wind.connect(f);f.connect(windG);windG.connect(bus);wind.start()};
 const burst=(dur,type,f0,f1,vol)=>{const c=ctx();if(!c||mute)return;const t=c.currentTime;const o=c.createOscillator(),g2=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g2.gain.setValueAtTime(vol,t);g2.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g2);g2.connect(bus);o.start(t);o.stop(t+dur+.05)};
 const splash=()=>{const c=ctx();if(!c||mute)return;const s=c.createBufferSource();s.buffer=noiseBuf();const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=900;const g2=c.createGain();const t=c.currentTime;g2.gain.setValueAtTime(.35,t);g2.gain.exponentialRampToValueAtTime(.001,t+.6);s.connect(f);f.connect(g2);g2.connect(bus);s.start(t,0,.6)};
 window.addEventListener('keydown',e=>{if(e.code=='KeyM'){mute=!mute;if(bus)bus.gain.value=mute?0:.9}});
 setInterval(()=>{
  const c=ctx();if(!c)return;startWind();
  const playing=mode=='play'&&G&&!UI;
  if(windG)windG.gain.linearRampToValueAtTime(playing&&!mute?.05:0,c.currentTime+.6);
  if(!playing)return;
  const now=Date.now();
  const w=(typeof inWater==='function')&&inWater();
  if(w&&!lastW)splash();
  lastW=w;
  if(w&&OXY<25&&now-lastBeep>1000){lastBeep=now;burst(.15,'sine',880,880,.06)}
  if(now>nextGroan){nextGroan=now+15000+Math.random()*20000;burst(1.6,'sawtooth',90,40,.07)}
 },250);
}catch(e){}})();

// v67: PERFORMANCE. Measures the real frame rate and adapts the render resolution, so the game stays smooth on weak phones.
// It lowers the resolution when frames drop and raises it again when there is room. It never changes your saved settings.
(function(){
 window.ADR=1;let frames=0,good=0,bad=0,lastCheck=performance.now();
 const count=()=>{frames++;requestAnimationFrame(count)};requestAnimationFrame(count);
 setInterval(()=>{
  const now=performance.now(),secs=(now-lastCheck)/1000;lastCheck=now;
  const fps=frames/secs;frames=0;
  if(mode!='play'||!renderer||!G){good=bad=0;return}
  if(fps<26){bad++;good=0}else if(fps>52){good++;bad=0}else{good=bad=0}
  let changed=false;
  if(bad>=2&&window.ADR>.6){window.ADR=Math.round((window.ADR-.1)*100)/100;bad=0;changed=true}
  if(good>=6&&window.ADR<1){window.ADR=Math.round((window.ADR+.05)*100)/100;good=0;changed=true}
  if(changed){rs();if(S.fps)$('fps').textContent='FPS: '+Math.round(fps)+' (RES '+Math.round(window.ADR*100)+'%)'}
 },2000);
})();


// v75: simpler hotbar. 11 item slots + a ⋯ button. ⋯ opens your items; tap an item, then tap an empty slot to place it.
(function(){try{
 const dummy=document.createElement('div');dummy.id='hbArr';dummy.style.display='none';document.body.appendChild(dummy);
 const old=document.getElementById('hotbar');if(old)old.remove();
 const gw=document.getElementById('gw')||document.body;
 const wrap=document.createElement('div');wrap.id='hotbar';
 const panel=document.createElement('div');panel.id='hbPanel';panel.style.display='none';
 panel.innerHTML='<div class=hpH>YOUR ITEMS - TAP ONE, THEN TAP A SLOT <button id=hpX>X</button></div><div class=hpG></div>';
 const row=document.createElement('div');row.id='hbRow';
 for(let i=0;i<11;i++){const b=document.createElement('button');b.className='hbs';b.dataset.i=i;b.innerHTML='<span class=hi></span>';row.appendChild(b)}
 const more=document.createElement('button');more.className='hbs hbm';more.id='hbMore';more.textContent='⋯';row.appendChild(more);
 wrap.appendChild(panel);wrap.appendChild(row);gw.appendChild(wrap);
 let PEND=null;window.getPEND=()=>PEND;
 const map=()=>{let m=LG('dz_hb',null);if(!Array.isArray(m)||m.length!==11)m=WI.slice(0,11);return m};
 const setMap=m=>LS('dz_hb',m);
 window.slotTap=function slotTap(i){
  const m=map();
  if(PEND){m[i]=PEND;PEND=null;setMap(m);renderPanel();return}
  const id=m[i];
  if(!id||!G.inv[id]){HANDACT();return}
  if(WI.includes(id)){setW(WI.indexOf(id));return}
  if(IT[id][0]=='Food'||IT[id][0]=='Medical'){useI(id);return}
  if(id=='stone'||id=='wood'){placeBlock(id);return}note(IT[id][1]+' - USE IT FROM THE BAG','l')}
 ;[...row.children].forEach((b,i)=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(i==11){panel.style.display=panel.style.display=='none'?'block':'none';renderPanel();return}slotTap(i)}));
 panel.querySelector('#hpX').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();panel.style.display='none';PEND=null});
 function renderPanel(){
  const g=panel.querySelector('.hpG');
  const ids=Object.keys(G.inv).filter(id=>G.inv[id]>0&&IT[id]);
  g.innerHTML=ids.map(id=>'<button class="hpI'+(PEND===id?' on':'')+'" data-id="'+id+'">'+IT[id][2]+'<small>'+(G.inv[id]>1?'x'+G.inv[id]:'')+'</small></button>').join('')||'<span style="color:#aaa">NO ITEMS YET</span>';
  [...g.querySelectorAll('.hpI')].forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const id=b.dataset.id;PEND=(PEND===id)?null:id;renderPanel()}));
 }
 setInterval(()=>{
  const on=mode=='play'&&G&&!UI;wrap.style.display=on?'flex':'none';if(!on){panel.style.display='none';return}
  if(panel.style.display!='none')renderPanel();
  const m=map();
  [...row.children].slice(0,11).forEach((b,i)=>{const id=m[i];const has=!!(id&&G.inv[id]);
   b.classList.toggle('on',has&&WI.includes(id)&&G.cur===WI.indexOf(id));
   b.classList.toggle('empty',!has);
   b.classList.toggle('pend',!!PEND&&!has);
   b.querySelector('.hi').textContent=has?IT[id][2]:(PEND?'+':'✋')});
 },250);
}catch(e){}})();

// v76: DIG AND PLACE. The empty hand (✋) slot digs the block in front of you, or places a stone/wood block if there is nothing to dig.
// Placed blocks block your movement and can be dug back. Blocks sit on a 1-metre grid.
const PLACED=[];
function blockMat(id){return new THREE.MeshStandardMaterial({color:id=='stone'?0x8a8f98:0x8a5a2a,roughness:.9})}
function placeBlock(id){
 if(!G||!G.inv[id]){note('YOU HAVE NO '+(id=='stone'?'STONE':'WOOD')+'. MINE OR CHOP FIRST','w');return}
 const fx=-M.sin(yaw),fz=-M.cos(yaw);
 const x=Math.round(pl.x+fx*2.2),z=Math.round(pl.z+fz*2.2);
 if(M.hypot(x-pl.x,z-pl.z)<1.4){note('TOO CLOSE TO PLACE HERE','w');return}
 if(PLACED.some(b=>b.x==x&&b.z==z)){note('THIS SPACE IS ALREADY USED','w');return}
 const y=GY(x,z);
 const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),blockMat(id));
 m.position.set(x,y+.5,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);
 const solid=[x-.5,z-.5,x+.5,z+.5];F.push(solid);
 PLACED.push({x,z,m,id,solid});
 G.inv[id]--;if(!G.inv[id])delete G.inv[id];
 SND.step&&SND.step();note('PLACED '+(id=='stone'?'STONE':'WOOD')+' BLOCK','x')}
function digBlock(){
 const fx=-M.sin(yaw),fz=-M.cos(yaw);
 const tx=pl.x+fx*1.8,tz=pl.z+fz*1.8;
 let best=-1,bd=1.3;
 PLACED.forEach((b,i)=>{const d=M.hypot(b.x-tx,b.z-tz);if(d<bd){bd=d;best=i}});
 if(best<0)return false;
 const b=PLACED[best];
 scene.remove(b.m);b.m.geometry.dispose();
 const k=F.indexOf(b.solid);if(k>=0)F.splice(k,1);
 PLACED.splice(best,1);
 G.inv[b.id]=(G.inv[b.id]||0)+1;
 SND.hit&&SND.hit();note('DUG UP A '+(b.id=='stone'?'STONE':'WOOD')+' BLOCK','x');return true}
function HANDACT(){
 if(!G){return}
 if(digBlock())return;
 placeBlock(G.inv.stone?'stone':'wood')}

// v77: HOLD to dig, TAP to place. Hold any of the 11 slots (or the ✋ empty slot) to dig the block in front of you, again and again.
// A quick tap places a stone or wood block in front of you (or uses the item you tapped).
(function(){try{
 const row=document.getElementById('hbRow');if(!row)return;
 [...row.children].slice(0,11).forEach((old,i)=>{
  const b=old.cloneNode(true);old.parentNode.replaceChild(b,old);
  let t0=0,holdTimer=null,digTimer=null,held=false,lastMsg=0;
  const stop=()=>{clearTimeout(holdTimer);clearInterval(digTimer);holdTimer=digTimer=null};
  b.addEventListener('pointerdown',e=>{
   e.preventDefault();e.stopPropagation();
   t0=Date.now();held=false;
   holdTimer=setTimeout(()=>{
    held=true;
    const dig=()=>{if(!digBlock()&&Date.now()-lastMsg>1500){lastMsg=Date.now();note('NOTHING TO DIG HERE','l')}};
    dig();digTimer=setInterval(dig,450);
   },380);
  });
  const up=e=>{
   e.preventDefault();e.stopPropagation();
   const wasHeld=held;stop();
   if(wasHeld){held=false;return}
   // quick tap
   const m=(function(){let x=LG('dz_hb',null);if(!Array.isArray(x)||x.length!==11)x=WI.slice(0,11);return x})();
   const id=m[i];
   if(window.getPEND&&window.getPEND()){ if(window.slotTap)window.slotTap(i); return }
   if(id&&(id=='stone'||id=='wood')&&G.inv[id]){placeBlock(id);return}
   if(!id||!G.inv[id]){placeBlock(G.inv.stone?'stone':'wood');return}
   if(window.slotTap)window.slotTap(i);
  };
  b.addEventListener('pointerup',up);
  b.addEventListener('pointercancel',()=>{stop();held=false});
  b.addEventListener('pointerleave',()=>{if(held){stop();held=false}});
 });
}catch(e){}})();

// v78: placed blocks are saved with your single-player game and rebuilt when you continue.
(function(){
 function makeBlock(x,z,id,lvl){
  const y=GY(x,z);
  const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),blockMat(id));
  m.position.set(x,y+.5+(lvl||0),z);m.castShadow=true;m.receiveShadow=true;scene.add(m);
  const solid=[x-.5,z-.5,x+.5,z+.5];F.push(solid);
  return {x,z,m,id,solid,lvl:lvl||0,base:y}}
 function clearBlocks(){
  for(const b of PLACED){scene.remove(b.m);try{b.m.geometry.dispose()}catch(e){};const k=F.indexOf(b.solid);if(k>=0)F.splice(k,1)}
  PLACED.length=0}
 const _save=save;
 save=function(q){try{if(G)G.blocks=PLACED.map(b=>({x:b.x,z:b.z,id:b.id,lvl:b.lvl||0}))}catch(e){}return _save.apply(this,arguments)};
 const _begin=begin;
 begin=function(){const r=_begin.apply(this,arguments);
  try{clearBlocks();if(G&&Array.isArray(G.blocks)){for(const s of G.blocks){if(s&&typeof s.x=='number')PLACED.push(makeBlock(s.x,s.z,s.id,s.lvl||0))}}refreshSolids()}catch(e){}
  return r};
})();

// v79: STACKING. Placing onto a cell that already has a block stacks a new block on top (up to 4 high).
// Digging takes the top block of that cell first. Stacked blocks are walls you cannot walk through.
function makeBlockG(x,z,id,lvl){
 const y=GY(x,z);
 const m=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),blockMat(id));
 m.position.set(x,y+.5+lvl,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);
 const solid=[x-.5,z-.5,x+.5,z+.5];F.push(solid);
 return {x,z,m,id,solid,lvl}}
function placeBlock(id){
 if(!G||!G.inv[id]){note('YOU HAVE NO '+(id=='stone'?'STONE':'WOOD')+'. MINE OR CHOP FIRST','w');return}
 const fx=-M.sin(yaw),fz=-M.cos(yaw);
 const x=Math.round(pl.x+fx*2.2),z=Math.round(pl.z+fz*2.2);
 if(M.hypot(x-pl.x,z-pl.z)<1.4){note('TOO CLOSE TO PLACE HERE','w');return}
 const here=PLACED.filter(b=>b.x==x&&b.z==z);
 const lvl=here.length?Math.max(...here.map(b=>b.lvl))+1:0;
 if(lvl>=4){note('THIS COLUMN IS ALREADY 4 BLOCKS HIGH','w');return}
 PLACED.push(makeBlockG(x,z,id,lvl));refreshSolids();
 G.inv[id]--;if(!G.inv[id])delete G.inv[id];
 SND.step&&SND.step();note('PLACED '+(id=='stone'?'STONE':'WOOD')+' BLOCK'+(lvl?' (LAYER '+(lvl+1)+')':''),'x')}
function digBlock(){
 const fx=-M.sin(yaw),fz=-M.cos(yaw);
 const tx=pl.x+fx*1.8,tz=pl.z+fz*1.8;
 let bestI=-1,bestD=1.3,bestL=-1;
 PLACED.forEach((b,i)=>{const d=M.hypot(b.x-tx,b.z-tz);if(d<bestD+.01){if(d<bestD-.3||b.lvl>bestL){bestD=d;bestI=i;bestL=b.lvl}}});
 if(bestI<0)return false;
 const x=PLACED[bestI].x,z=PLACED[bestI].z;
 let top=-1,topL=-1;PLACED.forEach((b,i)=>{if(b.x==x&&b.z==z&&b.lvl>topL){topL=b.lvl;top=i}});
 const b=PLACED[top];
 scene.remove(b.m);b.m.geometry.dispose();
 const k=F.indexOf(b.solid);if(k>=0)F.splice(k,1);
 PLACED.splice(top,1);refreshSolids();
 G.inv[b.id]=(G.inv[b.id]||0)+1;
 SND.hit&&SND.hit();note('DUG UP A '+(b.id=='stone'?'STONE':'WOOD')+' BLOCK','x');return true}

// v80: STANDING ON BLOCKS. The top block of each column is walkable (you can step or jump onto it, then stand on it).
// Lower blocks stay solid walls. The ground height is the top of the block under you.
function refreshSolids(){
 const tops={};
 for(const b of PLACED){const k=b.x+','+b.z;if(!tops[k]||b.lvl>tops[k].lvl)tops[k]=b}
 for(const b of PLACED){
  const isTop=tops[b.x+','+b.z]===b;const has=F.indexOf(b.solid)>=0;
  if(!isTop&&!has)F.push(b.solid);
  if(isTop&&has)F.splice(F.indexOf(b.solid),1);
 }}
function ROCKH(x,z,h){
 for(const r of ROCKS_LIST()){if(M.hypot(x-r[0],z-r[1])<r[2]+.4){const top=WLEVEL()+.7;if(top>h)return top}}
 let out=h;
 for(const b of PLACED){if(M.abs(x-b.x)<=.5&&M.abs(z-b.z)<=.5){const top=(b.base!==undefined?b.base:h)+b.lvl+1;if(top>out)out=top}}
 return out}

// v81: SAFE GROUND. Ground height checks can never crash the game or loop forever (the loading screen was getting stuck).
var ROCKH_BUSY=0;
function ROCKH(x,z,h){
 if(ROCKH_BUSY>2)return h;
 ROCKH_BUSY++;
 try{
  const rl=ROCKS_LIST();
  for(const r of rl){if(M.hypot(x-r[0],z-r[1])<r[2]+.4){let wl=-99;try{wl=WLEVEL()}catch(e){}const top=wl+.7;if(top>h)return top}}
  let out=h;
  if(typeof PLACED!=='undefined'){for(const b of PLACED){if(M.abs(x-b.x)<=.5&&M.abs(z-b.z)<=.5){const top=(b.base!==undefined?b.base:h)+b.lvl+1;if(top>out)out=top}}}
  return out;
 }catch(e){return h}
 finally{ROCKH_BUSY--}
}

// v82: ITEMS button in the middle of the right side. Opens your items sorted by category. Tap an item to equip or use it.
(function(){try{
 const gw=document.getElementById('gw')||document.body;
 const btn=document.createElement('button');btn.id='itemsBtn';btn.textContent='⋯';gw.appendChild(btn);
 const p=document.createElement('div');p.id='itemsP';p.style.display='none';
 p.innerHTML='<div class=ipH><b>ITEMS</b><button id=ipX>X</button></div><div class=ipT></div><div class=ipL></div>';
 gw.appendChild(p);
 const CATS=[['Food','FOOD'],['Weapons','WEAPONS'],['Armor','ARMOR'],['Tools','TOOLS'],['Other','OTHER']];
 let cat='Food';
 const catOf=id=>{const c=IT[id][0];if(c=='Food'||c=='Medical')return 'Food';if(WI.includes(id)||c=='Weapons')return 'Weapons';if(c=='Armor')return 'Armor';if(c=='Tools')return 'Tools';return 'Other'};
 function render(){
  if(!G)return;
  p.querySelector('.ipT').innerHTML=CATS.map(([k,l])=>'<button class="ipc'+(k==cat?' on':'')+'" data-c="'+k+'">'+l+'</button>').join('');
  const ids=Object.keys(G.inv).filter(id=>G.inv[id]>0&&IT[id]&&catOf(id)==cat&&!(cat=='Other'&&/ammo_/.test(id)&&!G.inv[id]));
  p.querySelector('.ipL').innerHTML=ids.map(id=>{const eq=(WI.includes(id)&&G.cur===WI.indexOf(id))?' [EQUIPPED]':'';return '<div class=ipI><span>'+IT[id][2]+' '+IT[id][1]+' x'+G.inv[id]+eq+'</span><button data-id="'+id+'">'+(WI.includes(id)?'EQUIP':(cat=='Food'?'EAT':(cat=='Armor'?'WEAR':'USE')))+'</button></div>'}).join('')||'<p style="color:#aaa">NOTHING HERE YET.</p>';
  [...p.querySelectorAll('.ipc')].forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();cat=b.dataset.c;render()}));
  [...p.querySelectorAll('.ipI button')].forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const id=b.dataset.id;
   if(WI.includes(id)){setW(WI.indexOf(id))}else{useI(id)}render()}));
 }
 btn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();p.style.display=p.style.display=='none'?'flex':'none';render()});
 p.querySelector('#ipX').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();p.style.display='none'});
 setInterval(()=>{const on=mode=='play'&&G&&!UI;btn.style.display=on?'block':'none';if(!on)p.style.display='none';else if(p.style.display!='none')render()},300);
}catch(e){}})();

// v84: hotbar centred. The ⋯ slot opens the ARRANGE panel. CRAFT sits under the hotbar and opens crafting in the bag.
// DROP puts the item on the ground; any player can pick it up with INTERACT.
(function(){try{
 const wrap=document.getElementById('hotbar');
 if(wrap&&!document.getElementById('hbCraft')){
  const cb=document.createElement('button');cb.id='hbCraft';cb.textContent='CRAFT';wrap.appendChild(cb);
  cb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();openCraft()});
 }
 const old=document.getElementById('itemsBtn');if(old)old.style.display='none';
 const oldP=document.getElementById('itemsP');if(oldP)oldP.style.display='none';
 // hide the other side buttons (ARRANGE) - the ⋯ in the slots replaces it
 const ar=document.getElementById('hbArr');if(ar)ar.style.display='none';
}catch(e){}})();
var DROPS=[];
function dropItem(id){
 if(!G||!G.inv[id]){note('YOU DO NOT HAVE THIS','w');return}
 const fx=-M.sin(yaw),fz=-M.cos(yaw);
 const x=pl.x+fx*1.2,z=pl.z+fz*1.2;
 const y=GY(x,z);
 const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5),new THREE.MeshStandardMaterial({color:0xffd24a,emissive:0x553300,roughness:.5}));
 m.position.set(x,y+.35,z);scene.add(m);
 DROPS.push({id,x,z,m});
 G.inv[id]--;if(!G.inv[id])delete G.inv[id];
 SND.step&&SND.step();note('DROPPED '+IT[id][1]+' - PRESS INTERACT TO PICK IT UP','l');
 if(typeof rInv==='function')rInv()}
function tryPickup(){
 if(!G||!pl)return false;
 for(let i=0;i<DROPS.length;i++){
  const d=DROPS[i];
  if(M.hypot(d.x-pl.x,d.z-pl.z)<2.2){
   G.inv[d.id]=(G.inv[d.id]||0)+1;
   scene.remove(d.m);try{d.m.geometry.dispose()}catch(e){}
   DROPS.splice(i,1);SND.loot&&SND.loot();
   note('PICKED UP '+IT[d.id][1],'x');
   if(typeof rInv==='function')rInv();
   return true}}
 return false}
(function(){const _in=inter;inter=function(){if(tryPickup())return;return _in.apply(this,arguments)}})();

// v85: no torch. Chat button only in multiplayer. Notifications are white. Smaller, centred item menu.
(function(){try{
 const cb=document.getElementById('cbtn');
 setInterval(()=>{if(cb)cb.style.display=(MP.on&&mode=='play'&&!UI)?'block':'none'},300);
 const note2=document.getElementById('nt');
 const st=document.createElement('style');st.textContent='#nt div,#nt p,.nt-msg{color:#fff!important}';document.head.appendChild(st);
}catch(e){}})();

// v86: PICKAXE as a held weapon (weapon slot 12). Fire to mine rocks and iron and to chop trees. Works offline and online.
function PICKACT(){
 if(!G)return;
 const had=!!G.inv.pick_w;
 if(!had){note('YOU NEED A PICKAXE','w');return}
 gather();
}

// v87: HEXAGON CHIPS. Each chop throws six wood hexagons into the tree. When a tree is fully chopped it falls: a bigger burst, and it stops blocking you.
var HEX=[];
const HEX_MAT=new THREE.MeshBasicMaterial({color:0xb07a40,side:THREE.DoubleSide,transparent:true,opacity:.95});
function hexBurst(tx,ty,tz,count,big){
 if(typeof scene==='undefined'||!scene)return;
 for(let i=0;i<count;i++){
  const geo=new THREE.CircleGeometry(big?.22:.12,6);
  const m=new THREE.Mesh(geo,HEX_MAT.clone());
  const sx=tx+(Math.random()-.5)*1.6,sy=ty+.6+Math.random()*1.2,sz=tz+(Math.random()-.5)*1.6;
  m.position.set(sx,sy,sz);m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);
  scene.add(m);
  HEX.push({m,sx,sy,sz,tx,ty:ty+.8,tz,t:0,dur:.55+Math.random()*.25});
 }}
setInterval(()=>{
 if(!HEX.length)return;
 const dt=.033;
 for(let i=HEX.length-1;i>=0;i--){
  const h=HEX[i];h.t+=dt;const k=M.min(1,h.t/h.dur);const e=k*k;
  h.m.position.set(h.sx+(h.tx-h.sx)*e,h.sy+(h.ty-h.sy)*e+Math.sin(k*M.PI)*.25,h.sz+(h.tz-h.sz)*e);
  h.m.rotation.z+=.25;h.m.scale.setScalar(1-k*.6);h.m.material.opacity=.95*(1-k);
  if(k>=1){scene.remove(h.m);try{h.m.geometry.dispose();h.m.material.dispose()}catch(e2){};HEX.splice(i,1)}
 }
},33);
function nearestTree(){
 if(!TC||!pl)return null;
 const fx=-M.sin(yaw),fz=-M.cos(yaw);let best=null,bd=3.6;
 for(const b of TC){const x=(b[0]+b[2])/2,z=(b[1]+b[3])/2;const dx=x-pl.x,dz=z-pl.z,d=M.hypot(dx,dz);
  if(d>.01&&d<bd&&(dx*fx+dz*fz)/d>.45){bd=d;best={b,x,z}}}
 return best}
(function(){
 const _add=add;
 add=function(id,n){
  const r=_add.apply(this,arguments);
  try{
   if(id=='wood'&&mode=='play'){
    const t=nearestTree();
    if(t){
     const key='t'+M.round(t.x)+','+M.round(t.z);
     const e=(G.hv&&G.hv[key])||{n:0};
     hexBurst(t.x,GY(t.x,t.z),t.z,6,false);
     if(e.n>=8){ // fully chopped: the tree falls and stops blocking you
      const idx=TC.indexOf(t.b);
      if(idx>=0){snapTrees();(G.felled=G.felled||[]).push(idx);
       const fi=F.indexOf(t.b);if(fi>=0)F.splice(fi,1);
       const zero=new THREE.Matrix4().makeScale(0,0,0);
       if(TM){TM.setMatrixAt(idx,zero);TM.instanceMatrix.needsUpdate=true}
       if(TL){TL.setMatrixAt(idx,zero);TL.instanceMatrix.needsUpdate=true}
       TC[idx]=[1e6,1e6,1e6+1,1e6+1];
      }
      hexBurst(t.x,GY(t.x,t.z),t.z,16,true);
      note('TREE FELLED','x');
     }
    }
   }
  }catch(err){}
  return r};
})();

// v89: felled trees stay felled in your saved game. New games and continued games start with the full forest, and the fallen ones are removed again.
var ORIGM=null;
function snapTrees(){
 if(ORIGM||typeof TM==='undefined'||!TM||!TL)return;
 ORIGM={TMa:TM.instanceMatrix.array.slice(),TLa:TL.instanceMatrix.array.slice(),TC:TC.slice()};
}
function resetTrees(){
 if(!ORIGM)return;
 TM.instanceMatrix.array.set(ORIGM.TMa);TL.instanceMatrix.array.set(ORIGM.TLa);
 TM.instanceMatrix.needsUpdate=true;TL.instanceMatrix.needsUpdate=true;
 for(let i=0;i<ORIGM.TC.length;i++){const o=ORIGM.TC[i];TC[i]=o;if(F.indexOf(o)<0)F.push(o)}
}
function fellTree(idx){
 if(!ORIGM)return;
 const z=new Float32Array(16);
 TM.instanceMatrix.array.set(z,idx*16);TL.instanceMatrix.array.set(z,idx*16);
 TM.instanceMatrix.needsUpdate=true;TL.instanceMatrix.needsUpdate=true;
 const o=ORIGM.TC[idx];const fi=F.indexOf(o);if(fi>=0)F.splice(fi,1);
 TC[idx]=[1e6,1e6,1e6+1,1e6+1];
}
(function(){
 const _b=begin;
 begin=function(){
  try{snapTrees();resetTrees();if(G&&Array.isArray(G.felled))for(const i of G.felled)fellTree(i)}catch(e){}
  return _b.apply(this,arguments)};
})();

// v90: mined rocks disappear and stay mined in your saved game (same way as trees). Light on performance: only matrices and a few colliders change.
var ORIGRK=null;
function snapRocks(){
 if(ORIGRK||typeof RK==='undefined'||!RK||typeof RKC==='undefined')return;
 const F_=RKC.map(([x,z])=>F.find(b=>M.abs((b[0]+b[2])/2-x)<.02&&M.abs((b[1]+b[3])/2-z)<.02)||null);
 ORIGRK={RKa:RK.instanceMatrix.array.slice(),RKC:RKC.map(p=>[p[0],p[1]]),FS:F_};
}
function resetRocks(){
 if(!ORIGRK)return;
 RK.instanceMatrix.array.set(ORIGRK.RKa);RK.instanceMatrix.needsUpdate=true;
 for(let i=0;i<ORIGRK.RKC.length;i++){RKC[i]=ORIGRK.RKC[i];const o=ORIGRK.FS[i];if(o&&F.indexOf(o)<0)F.push(o)}
}
function mineRock(idx){
 if(!ORIGRK)return;
 const z=new Float32Array(16);
 RK.instanceMatrix.array.set(z,idx*16);RK.instanceMatrix.needsUpdate=true;
 const o=ORIGRK.FS[idx];const fi=o?F.indexOf(o):-1;if(fi>=0)F.splice(fi,1);
 RKC[idx]=[1e6,1e6];
}
function nearestRock(){
 const fx=-M.sin(yaw),fz=-M.cos(yaw);let best=-1,bd=3.6;
 RKC.forEach((r,i)=>{const dx=r[0]-pl.x,dz=r[1]-pl.z,d=M.hypot(dx,dz);if(d>.01&&d<bd&&(dx*fx+dz*fz)/d>.45){bd=d;best=i}});
 return best}
(function(){
 const _add=add;
 add=function(id,n){
  const r=_add.apply(this,arguments);
  try{
   if(id=='stone'&&mode=='play'&&pl){
    snapRocks();
    const i=nearestRock();
    if(i>=0){
     const key='r'+M.round(RKC[i][0])+','+M.round(RKC[i][1]);
     const e=(G.hv&&G.hv[key])||{n:0};
     if((e.n||0)+1>=8){(G.mined=G.mined||[]).push(i);mineRock(i);hexBurst(RKC[i]?RKC[i][0]:pl.x,GY(pl.x,pl.z),pl.z,4,false);note('ROCK MINED OUT','x')}
    }
   }
  }catch(err){}
  return r};
 const _b=begin;
 begin=function(){
  try{snapRocks();resetRocks();if(G&&Array.isArray(G.mined))for(const i of G.mined)mineRock(i)}catch(e){}
  return _b.apply(this,arguments)};
})();

// v91: UNDERGROUND CAVE. A pit with a ramp on its west side leads down to a dark cave floor. Ore nodes sit in the cave:
// stone, coal, iron, copper, silver and gold. Fire (SHOOT) with the pickaxe to mine them. Caves are placed away from the spawn point.
const CAVE={cx:-72,cz:-48,half:9,floor:-10};
IT.gold=['Materials','Gold Ore','🥇','Rare ore from deep caves. Valuable.'];
IT.copper=['Materials','Copper Ore','🟠','Ore from caves. Used for crafting later.'];
IT.silver=['Materials','Silver Ore','⚪','Ore from caves. Valuable.'];
var CAVE_ORES=[];var CAVE_BUILT=0;
const CAVE_KINDS=[['stone','Stone',0x8a8f98],['coal','Coal',0x1d1d20],['ore','Iron Ore',0x8a4a2a],['copper','Copper Ore',0xb0622a],['silver','Silver Ore',0xc8ccd6],['gold','Gold Ore',0xe0b030]];
function caveSurfaceFloor(x,z){
 const c=CAVE;
 if(M.abs(x-c.cx)<=c.half&&M.abs(z-c.cz)<=c.half)return c.floor;
 return null}
function caveRamp(x,z,h){
 const c=CAVE;
 const x0=c.cx-c.half-6,x1=c.cx-c.half;
 if(M.abs(z-c.cz)<=2.2&&x>=x0&&x<x1){const t=(x-x0)/(x1-x0);return h+(c.floor-h)*t}
 return null}
function buildCave(){
 if(CAVE_BUILT||typeof scene==='undefined'||!scene||mode!='play'||!G)return;
 CAVE_BUILT=1;const c=CAVE;
 const wall=new THREE.MeshStandardMaterial({color:0x3a3a40,roughness:1});
 const floorM=new THREE.MeshStandardMaterial({color:0x2a2a2e,roughness:1});
 const fl=new THREE.Mesh(new THREE.BoxGeometry(c.half*2+1,.4,c.half*2+1),floorM);
 fl.position.set(c.cx,c.floor-.2,c.cz);scene.add(fl);
 // walls around the pit (keep the cave closed and dark)
 const sy=GY(c.cx,c.cz)+1.5;
 const wl=[[c.cx-c.half-.5,(c.cz-c.half-.5+c.cz-2.7)/2,1,(c.half+.5-2.7)],[c.cx-c.half-.5,(c.cz+2.7+c.cz+c.half+.5)/2,1,(c.half+.5-2.7)],[c.cx+c.half+.5,c.cz,1,c.half*2+2],[c.cx,c.cz-c.half-.5,c.half*2+2,1],[c.cx,c.cz+c.half+.5,c.half*2+2,1]];
 for(const [x,z,w,d] of wl){const m=new THREE.Mesh(new THREE.BoxGeometry(w,4,d),wall);m.position.set(x,sy+1,z);scene.add(m);const b=[x-w/2,z-d/2,x+w/2,z+d/2];F.push(b)}
 // ore nodes
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
 for(let i=0;i<46;i++){
  const k=CAVE_KINDS[Math.floor(rnd()*CAVE_KINDS.length)];
  const x=c.cx+(rnd()-.5)*(c.half*2-2),z=c.cz+(rnd()-.5)*(c.half*2-2);
  if(M.abs(x-(c.cx-c.half))<4)continue;
  const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,1.1),new THREE.MeshStandardMaterial({color:k[2],roughness:.6,metalness:k[0]=='gold'?.7:.1}));
  m.position.set(x,c.floor+.55,z);scene.add(m);
  CAVE_ORES.push({x,z,m,kind:k[0],hits:0});
 }
}
function caveMine(){
 if(!CAVE_ORES.length)return false;
 const fx=-M.sin(yaw),fz=-M.cos(yaw);let best=null,bd=2.6;
 for(const o of CAVE_ORES){const dx=o.x-pl.x,dz=o.z-pl.z,d=M.hypot(dx,dz);if(d<bd&&(dx*fx+dz*fz)/(d||1)>.3){bd=d;best=o}}
 if(!best)return false;
 best.hits+=pickPower();SND.hit&&SND.hit();
 if(best.hits>=6){
  scene.remove(best.m);try{best.m.geometry.dispose()}catch(e){}
  CAVE_ORES.splice(CAVE_ORES.indexOf(best),1);
  add(best.kind,1);
  hexBurst(best.x,CAVE.floor+.6,best.z,6,false);
  note('MINED '+best.kind.toUpperCase()+' FROM THE CAVE','x');
 }else note('MINING...','l');
 return true}
function ROCKH(x,z,h){
 if(ROCKH_BUSY>2)return h;
 ROCKH_BUSY++;
 try{
  const cf=caveSurfaceFloor(x,z);if(cf!==null)return cf;
  const rp=caveRamp(x,z,h);if(rp!==null)return rp;
  const rl=ROCKS_LIST();
  for(const r of rl){if(M.hypot(x-r[0],z-r[1])<r[2]+.4){let wl=-99;try{wl=WLEVEL()}catch(e){}const top=wl+.7;if(top>h)return top}}
  let out=h;
  if(typeof PLACED!=='undefined'){for(const b of PLACED){if(M.abs(x-b.x)<=.5&&M.abs(z-b.z)<=.5){const top=(b.base!==undefined?b.base:h)+b.lvl+1;if(top>out)out=top}}}
  return out;
 }catch(e){return h}
 finally{ROCKH_BUSY--}
}
function PICKACT(){
 if(!G)return;
 if(!G.inv.pick_w){note('YOU NEED A PICKAXE','w');return}
 buildCave();
 if(caveMine())return;
 gather();
}
setInterval(()=>{try{if(mode=='play'&&G&&!CAVE_BUILT)buildCave()}catch(e){}},1500);

// v92: GAME SESSIONS. NEW GAME always starts a fresh world (new seed) and never touches old saves.
// CONTINUE GAME opens a list of up to 10 sessions. Each session has its own progress and its own world seed.
const SES_KEY='dz_sessions',CUR_KEY='dz_cur';
const sesAll=()=>LG(SES_KEY,[])||[];
function sesWrite(list){LS(SES_KEY,list.slice(0,10))}
function sesCurId(){return LG(CUR_KEY,null)}
function sesSave(data){
 try{
  let id=sesCurId();
  if(!id){id=String(Date.now());LS(CUR_KEY,id)}
  const seed=parseInt(localStorage.getItem('dz_seed')||'1337',10)||1337;
  let list=sesAll();
  const i=list.findIndex(s=>s.id==id);
  const rec={id,name:'GAME '+(i>=0?list[i].name.split(' ').pop():list.length+1),seed,updated:Date.now(),day:data.day||1,data};
  if(i>=0){rec.name=list[i].name;list[i]=rec}else{rec.name='GAME '+(list.length+1);list.unshift(rec)}
  sesWrite(list);
 }catch(e){}
}
const _save2=save;
save=function(q){const r=_save2.apply(this,arguments);try{if(!MP.on&&G&&G.hp>0)sesSave(G)}catch(e){}return r};
function newSession(){
 const seed=(Math.floor(Math.random()*2000000000)+1)|0;
 localStorage.setItem('dz_seed',String(seed));
 localStorage.removeItem(CUR_KEY);
 localStorage.setItem('dz_pending','new');
 location.reload();
}
function loadSession(id){
 const rec=sesAll().find(s=>s.id==id);if(!rec){note('SESSION NOT FOUND','w');return}
 localStorage.setItem(CUR_KEY,rec.id);
 localStorage.setItem('dz_seed',String(rec.seed));
 localStorage.setItem('dz_save',JSON.stringify(rec.data));
 if(parseInt(localStorage.getItem('dz_seed_live')||'0',10)!==rec.seed){
  localStorage.setItem('dz_pending','load');localStorage.setItem('dz_seed_live',String(rec.seed));location.reload();return}
 cp('ses');loadG();
}
function deleteSession(id){
 sesWrite(sesAll().filter(s=>s.id!=id));
 openSessions()}
function openSessions(){
 const p=document.getElementById('ses');if(!p)return;
 const list=sesAll();
 p.querySelector('.sesL').innerHTML=list.length?list.map(s=>'<div class=sesI><span>'+s.name+' - DAY '+(s.day||1)+' - '+new Date(s.updated).toLocaleString()+'</span><button onclick="loadSession(\''+s.id+'\')">CONTINUE</button><button onclick="deleteSession(\''+s.id+'\')">DELETE</button></div>').join(''):'<p style="color:#fff">NO SAVED GAMES YET. START A NEW GAME.</p>';
 op('ses')}
(function(){
 const host=document.getElementById('gw')||document.body;
 const p=document.createElement('div');p.id='ses';p.className='pn';p.style.display='none';
 p.innerHTML='<div><button class="b bk" onclick="cp(\'ses\')">&#10005; BACK</button><h2>CONTINUE GAME</h2><p style="color:#fff">UP TO 10 SAVED GAMES</p><div class=sesL></div></div>';
 document.body.appendChild(p);
 // rebind lobby buttons
 const rebind=(el,fn)=>{if(!el)return;const n=el.cloneNode(true);n.removeAttribute('onclick');el.parentNode.replaceChild(n,el);n.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn()})};
 rebind(document.getElementById('bc'),openSessions);
 const nb=[...document.querySelectorAll('#menu button')].find(b=>b.textContent.trim()=='NEW GAME');
 rebind(nb,newSession);
 // after a reload: start the chosen session or open difficulty for a new game
 const pend=localStorage.getItem('dz_pending');localStorage.removeItem('dz_pending');
 if(pend=='load'){setTimeout(()=>{try{loadG()}catch(e){}},1200)}
 else if(pend=='new'){setTimeout(()=>{try{ainit();cp('menu');op('diff')}catch(e){}},600)}
 // automatic save every minute while playing (single-player)
 setInterval(()=>{try{if(mode=='play'&&G&&!MP.on&&G.hp>0&&!UI)sesSave(G)}catch(e){}},60000);
})();

// v93: sessions for MULTIPLAYER too. Multiplayer sessions are kept in the same list (marked MULTI) and are saved by the host.
const CUR_MP_KEY='dz_cur_mp';
function sesSave(data,mode){
 try{
  mode=mode||'sp';
  const key=mode=='mp'?CUR_MP_KEY:CUR_KEY;
  let id=LG(key,null);
  if(!id){id=String(Date.now()+(mode=='mp'?1:0));LS(key,id)}
  const seed=parseInt(localStorage.getItem('dz_seed')||'1337',10)||1337;
  let list=sesAll();
  const i=list.findIndex(s=>s.id==id);
  const base=i>=0?list[i].name:((mode=='mp'?'MULTI ':'SOLO ')+(list.length+1));
  const rec={id,name:base,mode,seed,updated:Date.now(),day:data.day||1,data};
  if(i>=0)list[i]=rec;else list.unshift(rec);
  sesWrite(list);
 }catch(e){}
}
const _save3=save;
save=function(q){const r=_save3.apply(this,arguments);try{
  if(G&&G.hp>0){if(MP.on||LAST_MP){if(LAST_HOST)sesSave(G,'mp')}else sesSave(G,'sp')}
 }catch(e){}return r};
function loadSession(id){
 const rec=sesAll().find(s=>s.id==id);if(!rec){note('SESSION NOT FOUND','w');return}
 localStorage.setItem('dz_seed',String(rec.seed));
 if(rec.mode=='mp'){
  localStorage.setItem('dz_save_mp',JSON.stringify(rec.data));
  localStorage.setItem(CUR_MP_KEY,rec.id);
  cp('ses');note('MULTIPLAYER WORLD READY - OPEN MULTIPLAYER AND CREATE A ROOM','x');
  if(parseInt(localStorage.getItem('dz_seed_live')||'0',10)!==rec.seed){localStorage.setItem('dz_seed_live',String(rec.seed));localStorage.setItem('dz_pending','load-mp');location.reload()}
  return}
 localStorage.setItem(CUR_KEY,rec.id);
 localStorage.setItem('dz_save',JSON.stringify(rec.data));
 if(parseInt(localStorage.getItem('dz_seed_live')||'0',10)!==rec.seed){
  localStorage.setItem('dz_pending','load');localStorage.setItem('dz_seed_live',String(rec.seed));location.reload();return}
 cp('ses');loadG();
}
function openSessions(){
 const p=document.getElementById('ses');if(!p)return;
 const list=sesAll();
 p.querySelector('.sesL').innerHTML=list.length?list.map(s=>'<div class=sesI><span>['+(s.mode=='mp'?'MULTI':'SOLO')+'] '+s.name+' - DAY '+(s.day||1)+' - '+new Date(s.updated).toLocaleString()+'</span><button onclick="loadSession(\''+s.id+'\')">CONTINUE</button><button onclick="deleteSession(\''+s.id+'\')">DELETE</button></div>').join(''):'<p style="color:#fff">NO SAVED GAMES YET. START A NEW GAME.</p>';
 op('ses')}
setInterval(()=>{try{if(MP.on&&LAST_HOST&&G&&G.hp>0)sesSave(G,'mp')}catch(e){}},60000);

// v94: QUALITY PACK (light version, safe for phones). Filmic tone mapping, a soft sky gradient, a colour grade,
// and soft shadows only on high quality on a computer. Frame-rate protection (ADR) stays on.
(function(){
 let done=0;
 setInterval(()=>{try{
  if(done||typeof renderer==='undefined'||!renderer||typeof scene==='undefined'||!scene||typeof THREE==='undefined')return;
  if(mode!='play'||!G)return;
  done=1;
  // 1) filmic tone mapping (richer highlights, softer shadows)
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.12;
  // 2) colour grade on the final image (very cheap)
  renderer.domElement.style.filter='contrast(1.07) saturate(1.12) brightness(1.02)';
  // 3) soft sky gradient as the background (HDRI-style, but drawn in code)
  const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d');
  const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#2d4f72');gr.addColorStop(.55,'#8fb6d6');gr.addColorStop(1,'#d6e4ee');
  x.fillStyle=gr;x.fillRect(0,0,4,256);
  const tex=new THREE.CanvasTexture(c);tex.magFilter=THREE.LinearFilter;scene.background=tex;
  // 4) soft shadows (desktop, high quality only)
  if(!isM()&&S.gfx>=2&&typeof sun!=='undefined'&&sun){
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
   sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=3;
   if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
  }
 }catch(e){}},1000);
})();

// v95: NORMAL and ROUGHNESS maps, made in code (no image files). Applied to trees and rocks: the surface gets fine bumps and
// varied shine. Built once at a small size so it stays light.
(function(){
 let done=1,NT=null,RT=null;
 const hsh=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
 const vnoise=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
   const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
   const a=hsh(xi,yi),b=hsh(xi+1,yi),c=hsh(xi,yi+1),d=hsh(xi+1,yi+1);
   return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const H=(x,y)=>vnoise(x*.09,y*.09)*.65+vnoise(x*.23,y*.23)*.35;
 function makeTex(){
  const S=128;
  const nc=document.createElement('canvas');nc.width=nc.height=S;const nx=nc.getContext('2d');const ni=nx.createImageData(S,S);
  const rc=document.createElement('canvas');rc.width=rc.height=S;const rx=rc.getContext('2d');const ri=rx.createImageData(S,S);
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){
   const dx=(H(x+1,y)-H(x-1,y))*4,dy=(H(x,y+1)-H(x,y-1))*4;
   let nxv=-dx,nyv=-dy,nzv=1;const l=Math.hypot(nxv,nyv,nzv);nxv/=l;nyv/=l;nzv/=l;
   const o=(y*S+x)*4;
   ni.data[o]=(nxv*.5+.5)*255;ni.data[o+1]=(nyv*.5+.5)*255;ni.data[o+2]=(nzv*.5+.5)*255;ni.data[o+3]=255;
   const r=H(x,y);const g=Math.round((.55+.35*r)*255);
   ri.data[o]=0;ri.data[o+1]=g;ri.data[o+2]=0;ri.data[o+3]=255;
  }
  nx.putImageData(ni,0,0);rx.putImageData(ri,0,0);
  NT=new THREE.CanvasTexture(nc);NT.wrapS=NT.wrapT=THREE.RepeatWrapping;NT.repeat.set(2,2);
  RT=new THREE.CanvasTexture(rc);RT.wrapS=RT.wrapT=THREE.RepeatWrapping;RT.repeat.set(2,2);
 }
 setInterval(()=>{try{
  if(done||mode!='play'||!G||typeof TM==='undefined'||!TM)return;
  if(S.gfx<1)return;
  done=1;makeTex();
  for(const o of [TM,TL,(typeof RK!=='undefined'?RK:null)]){
   if(!o||!o.material)continue;
   const m=o.material;
   m.normalMap=NT;m.normalScale=new THREE.Vector2(.6,.6);
   m.roughnessMap=RT;m.roughness=1;m.needsUpdate=true;
  }
 }catch(e){}},1500);
})();

// v96: the CRAFT button under the slots is replaced by a ⋯ button in the middle of the bottom (it opens your items to arrange them).
// New GOLD PICKAXE (craft from cave gold) that gives extra materials. Smoother procedural-noise texture for all blocks and items.
(function(){try{
 const w=document.getElementById('hotbar');
 const cb=document.getElementById('hbCraft');if(cb)cb.remove();
 if(w&&!document.getElementById('hbDots')){
  const d=document.createElement('button');d.id='hbDots';d.textContent='⋯';w.appendChild(d);
  d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const m=document.getElementById('hbMore');if(m)m.dispatchEvent(new PointerEvent('pointerdown',{bubbles:false}))});
 }
}catch(e){}})();
IT.pick_g=['Tools','Gold Pickaxe','⛏️','A golden pickaxe. Gives one extra material every time you mine or chop.'];
CI.gold='🥇';CI.copper='🟠';CI.silver='⚪';

(function(){
 const _add=add;
 add=function(id,n){
  if(G&&G.inv&&G.inv.pick_g&&mode=='play'&&['wood','stone','ore','coal','copper','silver','gold'].includes(id))n=(n||1)+1;
  return _add.call(this,id,n)};
})();
// procedural noise texture (several layers of smooth noise), replaces the flat speckle used by blocks and items
(function(){try{
 if(typeof T1==='undefined'||!T1)return;
 const S=128,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S);
 const h=(a,b)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)};
 const vn=(a,b,p)=>{const xi=Math.floor(a),yi=Math.floor(b),xf=a-xi,yf=b-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const w=k=>((k%p)+p)%p;
  const A=h(w(xi),w(yi)),B=h(w(xi+1),w(yi)),C=h(w(xi),w(yi+1)),D=h(w(xi+1),w(yi+1));
  return A+(B-A)*u+(C-A)*v+(A-B-C+D)*u*v};
 for(let y=0;y<S;y++)for(let X=0;X<S;X++){
  const n=vn(X/32,y/32,4)*.45+vn(X/16,y/16,8)*.30+vn(X/8,y/8,16)*.17+h(X,y)*.08;
  const v=Math.round(160+n*95);const o=(y*S+X)*4;im.data[o]=v;im.data[o+1]=v;im.data[o+2]=v;im.data[o+3]=255}
 x.putImageData(im,0,0);
 T1.image=c;T1.needsUpdate=true;
}catch(e){}})();

// v97: one iron pickaxe, mining speed by material, 9-slot bar with ⋯ beside it, bag screen, dropped bags (synced), death screen.
function heldPick(){if(!G)return null;if(G.heldPick&&G.inv[G.heldPick])return G.heldPick;return ['pick_i','pick_s','pick_w'].find(id=>G.inv[id])||null}
function pickPower(){return {pick_w:1,pick_s:2,pick_i:3}[heldPick()]||1}
var PK_SW=0;
function PICKACT(){
 if(!G)return;const p=heldPick();
 if(!p){note('YOU NEED A PICKAXE','w');return}
 buildCave();
 if(caveMine())return;
 const need={pick_w:3,pick_s:2,pick_i:1}[p];
 if(++PK_SW<need){SND.hit&&SND.hit();note('MINING... '+PK_SW+'/'+need,'l');return}
 PK_SW=0;gT=0;gather()}
function equipItem(id){
 if(!G||!G.inv[id])return;
 if(/^pick_/.test(id)&&WP[12]&&WP[12].pick){G.heldPick=id;G.cur=12;G.gren=0;rl=0;rlp=0;showGM();SND.ui();note('HOLDING '+IT[id][1],'l');return}
 if(WI.includes(id)){setW(WI.indexOf(id));return}
 const t=IT[id][0];
 if(t=='Food'||t=='Medical'||t=='Armor'){useI(id);return}
 if(id=='stone'||id=='wood'){placeBlock(id);return}
 note(IT[id][1]+' IS A MATERIAL (USED FOR CRAFTING)','l')}
// ---------- dropped bags, shared with other players
function addBag(uid,id,x,z){
 const g3=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0x8a6234,roughness:.9});
 const b=new THREE.Mesh(new THREE.BoxGeometry(.55,.45,.55),m);b.position.y=.25;g3.add(b);
 const k=new THREE.Mesh(new THREE.BoxGeometry(.25,.18,.25),m);k.position.y=.56;g3.add(k);
 g3.position.set(x,GY(x,z),z);scene.add(g3);DROPS.push({uid,id,x,z,m:g3})}
function removeBag(uid){const i=DROPS.findIndex(d=>d.uid===uid);if(i<0)return;scene.remove(DROPS[i].m);DROPS.splice(i,1)}
function dropItem(id){
 if(!G||!G.inv[id]){note('YOU DO NOT HAVE THIS','w');return}
 if(id=='knife'){note('YOU CANNOT DROP YOUR HANDS','w');return}
 const x=pl.x-M.sin(yaw)*1.3,z=pl.z-M.cos(yaw)*1.3,uid=Math.random().toString(36).slice(2,10);
 G.inv[id]--;if(!G.inv[id]){delete G.inv[id];if(WI[G.cur]===id||(G.cur==12&&!heldPick()))setW(6)}
 addBag(uid,id,x,z);if(MP.on)rel({t:'bag',op:'add',uid,id,x,z});
 SND.step&&SND.step();note('DROPPED '+IT[id][1],'l')}
dropI=function(id){dropItem(id);rInv()};
function tryPickup(){
 if(!G||!pl)return false;
 const d=DROPS.find(d=>M.hypot(d.x-pl.x,d.z-pl.z)<2.2);if(!d)return false;
 removeBag(d.uid);if(MP.on)rel({t:'bag',op:'del',uid:d.uid});
 add(d.id,1);SND.loot&&SND.loot();note('PICKED UP '+IT[d.id][1],'x');return true}
(function(){const _mr=mpRel;mpRel=function(from,d){
 if(d&&d.t=='bag'){try{if(!MP.on)return;if(d.op=='add'&&IT[d.id]&&isFinite(d.x)&&isFinite(d.z))addBag(String(d.uid),d.id,+d.x,+d.z);else if(d.op=='del')removeBag(String(d.uid))}catch(e){}return}
 return _mr.apply(this,arguments)}})();
// ---------- v98: 9-slot bar with ⋯ and the bag screen (side tabs: close, armor, crafting, chest)
(function(){
 const old=document.getElementById('hotbar');if(old)old.remove();
 const gw=document.getElementById('gw')||document.body;
 const bar=document.createElement('div');bar.id='mcbar';
 const inv=document.createElement('div');inv.id='mcinv';inv.style.display='none';
 inv.innerHTML='<div class=mcp><div class=mctabs><button id=mcx>✖</button><button data-t=armor>🦺</button><button data-t=craft>🛠️</button><button data-t=all>🧰</button></div><div class=mcmain><div id=mcgrid></div><div class=mca><span id=mcinfo></span><button id=mceq></button><button id=mcdr>DROP</button></div></div></div>';
 gw.appendChild(inv);gw.appendChild(bar);
 let SEL=null,REC=-1,TAB='all',sig='';
 const open=()=>inv.style.display!='none';
 const map=()=>{let m=LG('dz_bar',null);if(!Array.isArray(m)||m.length!==9)m=['knife','pick_i',null,null,null,null,null,null,null];return m};
 const cell=id=>{const has=id&&G.inv[id]&&IT[id];return '<span class=mci>'+(has?IT[id][2]:'')+'</span><small>'+(has&&G.inv[id]>1?G.inv[id]:'')+'</small>'};
 const tap=(el,fn)=>el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();fn()});
 function barTap(i){
  const m=map();
  if(open()){ if(SEL){m.forEach((v,k)=>{if(v===SEL)m[k]=null});m[i]=SEL}else m[i]=null;LS('dz_bar',m);sig='';paint();return }
  const id=m[i];if(id&&G.inv[id])equipItem(id);else placeBlock(G.inv.stone?'stone':'wood')}
 for(let i=0;i<9;i++){const b=document.createElement('button');b.className='mcs';bar.appendChild(b);
  let t=null,r=null,held=false;const stop=()=>{clearTimeout(t);clearInterval(r)};
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();held=false;if(!open())t=setTimeout(()=>{held=true;digBlock();r=setInterval(digBlock,450)},400)});
  b.addEventListener('pointerup',e=>{e.preventDefault();stop();if(!held)barTap(i)});
  b.addEventListener('pointercancel',stop);b.addEventListener('pointerleave',stop)}
 const dots=document.createElement('button');dots.id='mcdots';dots.textContent='⋯';bar.appendChild(dots);
 function paint(){
  const m=map();
  [...bar.children].slice(0,9).forEach((b,i)=>{const id=m[i];b.innerHTML=cell(id);
   b.classList.toggle('sel',!!id&&!!G.inv[id]&&((G.cur==12&&id===heldPick())||(G.cur!=12&&WI[G.cur]===id)))})}
 function draw(){
  const gr=inv.querySelector('#mcgrid');const keep=gr.scrollTop;gr.innerHTML='';
  inv.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t==TAB));
  if(SEL&&!G.inv[SEL])SEL=null;
  const craft=TAB=='craft';
  let list=craft?CR.map((r,i)=>i).filter(i=>{const r=CR[i];if(typeof r=='string')return false;return can(r[2])&&!(single(r[0])&&G.inv[r[0]])})
                :Object.keys(G.inv).filter(id=>G.inv[id]>0&&IT[id]&&(TAB!='armor'||IT[id][0]=='Armor'));
  const total=Math.max(37,list.length);
  for(let n=0;n<total;n++){const v=list[n],b=document.createElement('button');b.className='mcs';
   if(v!==undefined){
    if(craft){const r=CR[v];b.innerHTML='<span class=mci>'+IT[r[0]][2]+'</span><small>'+(r[1]>1?r[1]:'')+'</small>';if(REC===v)b.classList.add('sel');tap(b,()=>{REC=v;draw()})}
    else{b.innerHTML=cell(v);if(v===SEL)b.classList.add('sel');tap(b,()=>{SEL=SEL===v?null:v;draw()})}}
   gr.appendChild(b)}
  gr.scrollTop=keep;
  const info=inv.querySelector('#mcinfo'),eq=inv.querySelector('#mceq'),dr=inv.querySelector('#mcdr');
  dr.style.display=craft?'none':'';eq.textContent=craft?'CRAFT':'EQUIP / USE';
  if(craft){const r=CR[REC];
   info.textContent=(r&&typeof r!='string')?IT[r[0]][1]+': '+Object.keys(r[2]).map(k=>(CI[k]||k)+' '+(G.inv[k]||0)+'/'+r[2][k]).join('  '):(list.length?'TAP AN ITEM TO CRAFT':'GATHER MATERIALS TO CRAFT')}
  else info.textContent=SEL?IT[SEL][1]+' x'+G.inv[SEL]+' - TAP A BOTTOM SLOT TO PLACE IT':(TAB=='armor'?'ARMOR: '+(G.arm?AR[G.arm.t].n:'NONE'):'')}
 tap(dots,()=>{SEL=null;REC=-1;TAB='all';inv.style.display='flex';draw()});
 tap(inv.querySelector('#mcx'),()=>inv.style.display='none');
 inv.querySelectorAll('[data-t]').forEach(b=>tap(b,()=>{TAB=b.dataset.t;SEL=null;REC=-1;draw()}));
 tap(inv.querySelector('#mceq'),()=>{
  if(TAB=='craft'){const r=CR[REC];if(r&&typeof r!='string'){craftI(REC);if(!can(r[2])||single(r[0]))REC=-1;draw();paint()}return}
  if(SEL){equipItem(SEL);inv.style.display='none'}});
 tap(inv.querySelector('#mcdr'),()=>{if(SEL){dropItem(SEL);draw();paint()}});
 setInterval(()=>{const on=mode=='play'&&G&&!UI;bar.style.display=on?'flex':'none';if(!on){inv.style.display='none';return}
  const s=map().map(id=>id+':'+(G.inv[id]||0)).join()+'|'+G.cur+G.heldPick;
  if(s!==sig){sig=s;paint()}},300);
})();
// ---------- death: single-player gets the two-meat choice; multiplayer keeps its original respawn
var DEAD_HTML=$('dead').querySelector('div').innerHTML;
const MEAT_ITEMS=['steak','pork','chicken'];
const meatCount=()=>MEAT_ITEMS.reduce((a,id)=>a+(G.inv[id]||0),0);
function die(){
 if(UI=='dead')return;UI='dead';exitLock();
 const box=$('dead').querySelector('div');
 if(MP.on){box.innerHTML=DEAD_HTML;$('dl').textContent='RESPAWN';$('dl').disabled=false;$('dl').onclick=respawn;op('dead');return}
 G.deathPos=[pl.x,pl.y,pl.z,yaw,pit];
 const have=meatCount();
 box.innerHTML='<h1 class=dh>Would you like to continue?</h1><h2 class=dh dir=rtl>آیا می‌خواهید به بازی ادامه دهید؟</h2>'+
  '<p class=dh>YOUR MEAT (STEAK, PORK, CHICKEN): <b>'+have+'</b></p>'+
  '<button class="b dbtn" onclick="deathYes()"'+(have<2?' disabled style="opacity:.4"':'')+'>YES - 2 MEAT</button>'+
  '<button class="b dbtn" onclick="deathNo()">NO - RESTART GAME</button>';
 op('dead')}
function deathYes(){
 if(meatCount()<2)return;let need=2;
 for(const id of MEAT_ITEMS){while(need&&G.inv[id]){G.inv[id]--;need--}if(!G.inv[id])delete G.inv[id]}
 const p=G.deathPos;G.hp=100;G.hun=M.max(G.hun,50);G.thi=M.max(G.thi,50);OXY=100;
 pl.x=p[0];pl.y=p[1];pl.z=p[2];yaw=p[3];pit=p[4];pl.vy=0;
 for(const z of ZS)if(!z.dead&&M.hypot(z.x-pl.x,z.z-pl.z)<8){z.x+=(z.x-pl.x)*2+4;z.z+=(z.z-pl.z)*2+4}
 UI=null;cp('dead');reLock()}
function deathNo(){
 const d=G.df;cp('dead');UI=null;
 localStorage.removeItem(CUR_KEY);localStorage.removeItem('dz_save');localStorage.removeItem('dz_bar');
 startNew(d)}

// v99: only ONE iron pickaxe exists in the game. Extra pickaxes are no longer craftable or sold.
var PICK_ONLY_IRON=1;
