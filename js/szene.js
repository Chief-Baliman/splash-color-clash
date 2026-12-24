/* Animierte Szenen für „Splash – a Color Clash Game“, 240 x 120 Pixel, alles selbst gezeichnet, keine übernommenen Spielgrafiken.
   SZENE.male(g, typ, t, d) zeichnet den Moment t in Sekunden, SZENE.info(typ, d) liefert Titel, Texte und Dauer. */
const SZENE=(()=>{
const{R,ball,poly,line,obj,kids,gras,cloud}=WELT,B=240,H=120,BO=98,T=2*Math.PI;
const F=n=>Math.round(n).toLocaleString('de-DE'),kl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),weich=x=>1-(1-kl(x))**3;
const txt=(g,s,x,y,c='#fff',z=8,rand='#1b1b26')=>{g.font=`${z}px "Press Start 2P",monospace`;g.textAlign='center';g.textBaseline='top';if(rand){g.fillStyle=rand;for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[1,-1],[-1,1]])g.fillText(s,x+a,y+b)}g.fillStyle=c;g.fillText(s,x,y)};
const wer=n=>{let h=0;for(const c of String(n))h=(h*31+c.codePointAt(0))%997;return h%6};
const figur=(g,x,y,n,z=3,o={})=>{const k=kids[wer(n)],c=o.grau?k.g:k.c;g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(x),Math.round(y));if(o.dreh)g.rotate(o.dreh);if(o.um)g.scale(-1,1);g.drawImage(c,-Math.round(c.width*z/2),-c.height*z,c.width*z,c.height*z);g.restore()};
const schatten=(g,x,y,w)=>{g.globalAlpha=.3;R(g,x-w/2,y-1,w,3,'#000');R(g,x-w/2+3,y-2,w-6,5,'#000');g.globalAlpha=1};
const stern=(g,x,y,r,c='#fff')=>{R(g,x-r,y,2*r+1,1,c);R(g,x,y-r,1,2*r+1,c);if(r>2)R(g,x-1,y-1,3,3,c)};
const konfetti=(g,t,n=34)=>{const C=['#ffd21f','#36b24a','#f0532d','#1f9be0','#e8439a','#fff'];for(let i=0;i<n;i++){const y=(i*37%90)+t*(38+i*7%30)-60;if(y>-4&&y<H)R(g,(i*53%B)+Math.sin(t*3+i)*5,y,3,i%2?3:2,C[i%6])}};
/* Hintergründe */
const strahlen=(g,t,a,b)=>{R(g,0,0,B,g.canvas.height,a);for(let i=0;i<10;i++){const w=i/10*T+t*.25;poly(g,[[B/2,58],[B/2+Math.cos(w)*220,58+Math.sin(w)*220],[B/2+Math.cos(w+.32)*220,58+Math.sin(w+.32)*220]],b)}};
const nacht=(g,t)=>{['#141232','#1b1a48','#25265e','#333674','#454a8a'].forEach((c,i)=>R(g,0,i*20,B,20,c));for(let i=0;i<4;i++)for(let x=i%2;x<B;x+=2)R(g,x,(i+1)*20-1,1,1,['#1b1a48','#25265e','#333674','#454a8a'][i]);
  for(let i=0;i<26;i++)if((i+Math.floor(t*2))%7)R(g,i*47%B,i*29%62,1,1,i%3?'#a8b0e8':'#fff');ball(g,206,20,11,11,['#d8cf9a','#f4eec0','#fffbe0']);R(g,202,16,3,3,'#d8cf9a');R(g,209,23,2,2,'#d8cf9a');
  for(let x=0;x<B;x++){const y=84+Math.round(Math.sin(x/19)*5+Math.sin(x/7)*2);R(g,x,y,1,30,'#1c2a4a')}R(g,0,92,B,28,'#2a4a42');R(g,0,92,B,1,'#4c7a5c');for(let i=0;i<40;i++)R(g,i*31%B,95+i*13%24,2,1,i%2?'#3c6450':'#1c3630')};
const wiese=(g,t)=>{['#5cc4f0','#7ad4f6','#9ce2fa','#c0effc'].forEach((c,i)=>R(g,0,i*22,B,22,c));cloud(g,30+t*2%B,20,.8);cloud(g,170+t*1.3%60,30,.6);for(let x=0;x<B;x++){const y=74+Math.round(Math.sin(x/23+1)*6);R(g,x,y,1,30,'#4aa85a');R(g,x,y,1,2,'#8fdc57')}R(g,0,88,B,32,'#58b848');R(g,0,88,B,1,'#a8ec70');for(let i=0;i<44;i++)R(g,i*31%B,92+i*13%28,2,1,i%2?'#8fdc57':'#3c9438')};
const halle=(g,t)=>{R(g,0,0,B,H,'#2a2450');for(let r=0;r<5;r++)for(let i=0;i<31;i++){const y=12+r*9+((i*7+r*3+Math.floor(t*3))%5==0?-1:0);ball(g,i*8+(r%2)*4,y+3,3,3,['#5a4a8a','#7a6ab0','#4a5a9a','#8a5a9a'][(i*3+r)%4])}
  for(const x of[36,204]){g.globalAlpha=.16+.04*Math.sin(t*3+x);poly(g,[[x-4,0],[x+4,0],[x+44,96],[x-44,96]],'#fff8c0');g.globalAlpha=1}R(g,0,58,B,5,'#b8452c');R(g,0,58,B,1,'#f08a60');R(g,0,63,B,57,'#c89858');R(g,0,63,B,1,'#7a5228');for(let y=70;y<H;y+=9)R(g,0,y,B,1,'#b88848');
  for(let a=0;a<T;a+=.02)R(g,B/2+Math.cos(a)*62,92+Math.sin(a)*15,2,1,'#fff4d8');R(g,B/2,63,1,57,'#fff4d8')};
/* Figuren und Dinge */
const schurke=(g,x,y,t,i=0,arm=0)=>{y+=Math.sin(t*5+i*2)>.3?-1:0;const H1=i?['#4a2a8a','#7a4ac8','#a888f0']:['#8a1f4a','#d83a78','#ff8ab8'];obj(g,h=>{
  R(h,x-6,y-9,5,8,'#22222e');R(h,x+2,y-9,5,8,'#22222e');R(h,x-7,y-2,6,2,'#e8e4f0');R(h,x+2,y-2,6,2,'#e8e4f0');
  R(h,x-8,y-24,17,16,'#30303e');R(h,x+6,y-24,3,16,'#1c1c28');R(h,x-8,y-12,17,2,'#e8e4f0');R(h,x-2,y-22,5,8,'#c82a3a');R(h,x-1,y-21,3,2,'#ff8a80');
  R(h,x-12,y-23+arm,5,4,'#30303e');R(h,x-13,y-20+arm,4,5,'#e8e4f0');R(h,x+9,y-23-arm*2,4,9,'#30303e');R(h,x+9,y-15-arm*2,4,4,'#e8e4f0');
  R(h,x-7,y-37,15,13,'#f4c8a0');R(h,x+5,y-37,3,13,'#d09a70');R(h,x-7,y-33,15,4,'#1c1c28');R(h,x-4,y-32,2,2,'#fff');R(h,x+3,y-32,2,2,'#fff');R(h,x-2,y-27,6,1,'#7a2a2a');R(h,x+3,y-28,2,1,'#7a2a2a');
  ball(h,x,y-40,11,6,H1);if(i){R(h,x-10,y-40,4,16,H1[1]);R(h,x+7,y-40,4,16,H1[0])}else{poly(h,[[x-9,y-41],[x-15,y-49],[x-3,y-45]],H1[1]);poly(h,[[x+3,y-45],[x+14,y-50],[x+9,y-40]],H1[1])}},'#0b0b16')};
const ballon=(g,x,y)=>obj(g,h=>{line(h,x-10,y+12,x-7,y+29,1,'#c8a878');line(h,x+10,y+12,x+7,y+29,1,'#c8a878');ball(h,x,y,22,20,['#5a1f7a','#8a3ab0','#c87af0']);ball(h,x,y,8,20,['#a8a0b8','#e8e4f0','#fff']);R(h,x-11,y-6,8,4,'#1c1c28');R(h,x+4,y-6,8,4,'#1c1c28');R(h,x-8,y-5,2,2,'#ffe27a');R(h,x+7,y-5,2,2,'#ffe27a');R(h,x-8,y+29,17,10,'#a8622e');R(h,x-8,y+29,17,2,'#e0a060');for(let i=0;i<4;i++)R(h,x-6+i*4,y+32,1,6,'#7a4524')},'#0b0b16');
const sack=(g,x,y,z=1)=>{obj(g,h=>{ball(h,x,y-9*z,11*z,9*z,['#a87838','#d8a858','#f8d890']);poly(h,[[x-4*z,y-17*z],[x-7*z,y-23*z],[x+7*z,y-23*z],[x+4*z,y-17*z]],'#d8a858');R(h,x-5*z,y-18*z,10*z,2,'#b83030')},'#1b1b26');txt(g,'KP',x+1,y-12*z,'#7a4524',8,null)};
const orden=(g,x,y,z=1,grau)=>obj(g,h=>{const c=grau?['#6a6a78','#9a9aa8','#c8c8d4']:['#b87a10','#ffc832','#fff4a8'];poly(h,Array.from({length:16},(_,i)=>{const r=(i%2?9:14)*z,a=i/16*T-T/4;return[x+Math.cos(a)*r,y+Math.sin(a)*r]}),c[1]);ball(h,x,y,7*z,7*z,grau?c:['#8e1f2c','#dc3b3b','#ff8266']);R(h,x-3*z,y-4*z,2*z,2*z,'#fff')});
const BA={Pokéball:'#dc3b3b',Superball:'#2f6de0',Hyperball:'#ffc832',Meisterball:'#8c3ac8'};
const wurfball=(g,x,y,c,r=8,w=0)=>{g.save();g.translate(Math.round(x),Math.round(y));g.rotate(w);const n=Math.ceil(r);for(let b=-n;b<=n;b++)for(let a=-n;a<=n;a++){const q=Math.hypot(a,b);if(q>r+.4)continue;let f=q>r-.8?'#1b1b26':b<-1?c:b>1?'#f4f4fa':'#1b1b26';if(q<3.1)f=q<1.8?'#fff':'#1b1b26';else if(b<-1&&a+b<-r*.95&&q<r-1)f='#ffffff';R(g,a,b,1,1,f)}g.restore()};
/* Das wilde Pokémon bleibt ein Schatten, weil die echte Karte erst am Tisch gezeigt wird */
const wesen=(g,x,y,t,z=1)=>{if(z<.05)return;const k='#2c2448',k2='#443a6c';obj(g,h=>{poly(h,[[x-13*z,y-22*z],[x-17*z,y-42*z],[x-4*z,y-29*z]],k);poly(h,[[x+13*z,y-22*z],[x+17*z,y-42*z],[x+4*z,y-29*z]],k);ball(h,x,y-20*z,16*z,13*z,[k,k,k2]);ball(h,x,y-7*z,12*z,8*z,[k,k,k2]);poly(h,[[x+10*z,y-6*z],[x+27*z,y-20*z],[x+22*z,y-6*z]],k)},'#fff');if(z>.7&&t%2.6>.15){R(g,x-8*z,y-22*z,4*z,5*z,'#ffe27a');R(g,x+4*z,y-22*z,4*z,5*z,'#ffe27a');R(g,x-6*z,y-21*z,2,3,'#1b1b26');R(g,x+6*z,y-21*z,2,3,'#1b1b26')}};
/* Kraftbalken mit Zielmarke */
const balken=(g,x,y,w,v,z,max,c)=>{R(g,x-2,y-2,w+4,13,'#1b1b26');R(g,x-1,y-1,w+2,11,'#fbfaf0');R(g,x,y,w,9,'#3a3d5a');const f=Math.round(w*kl(v/max));R(g,x,y,f,9,c[1]);R(g,x,y,f,3,c[2]);R(g,x,y+7,f,2,c[0]);if(z){const m=x+Math.round(w*z/max);R(g,m-1,y-5,3,19,'#1b1b26');R(g,m,y-4,1,17,'#ff4a4a')}};
const GELB=['#c87a10','#ffc832','#fff08a'],GRUEN=['#1d6b2f','#38a13d','#8fdc57'];
const EN=['#e8502c','#2f8ff0','#4cb848','#ffc832','#b05ac8','#c8783c','#4a4a68','#a8b0c0'];
const zeichen=(g,x,y,i)=>{const w='#fff';[()=>poly(g,[[x-3,y+3],[x-2,y-1],[x,y-5],[x+3,y],[x+3,y+3]],w),()=>poly(g,[[x-3,y+2],[x,y-5],[x+3,y+2],[x,y+4]],w),()=>{poly(g,[[x-4,y+3],[x-2,y-4],[x+4,y-4],[x+2,y+3]],w)},()=>poly(g,[[x+2,y-5],[x-3,y+1],[x,y+1],[x-2,y+5],[x+3,y-1],[x,y-1]],w),()=>{R(g,x-4,y-2,9,4,w);R(g,x-1,y-2,3,4,'#5a1f7a')},()=>{R(g,x-3,y-3,7,6,w);R(g,x-3,y-1,7,1,'#c8783c')},()=>{ball(g,x,y,4,4,w);ball(g,x+2,y-1,3,3,'#4a4a68')},()=>{R(g,x-4,y-1,9,3,w);R(g,x-1,y-4,3,9,w)}][i]()};
const kugel=(g,x,y,i,r)=>{ball(g,x,y,r+1,r+1,'#1b1b26');ball(g,x,y,r,r,EN[i]);if(r>6)zeichen(g,x,y,i)};
/* Symbole der Aktionskarten, Mitte bei x, y */
const ICON={
  dkp:(g,x,y)=>{txt(g,'x2',x+1,y-14,'#ffd21f',16);txt(g,'KP',x+1,y+8,'#fff')},
  risk:(g,x,y,t)=>{for(let i=0;i<6;i++)kugel(g,x+Math.cos(i/6*T+t)*17,y+Math.sin(i/6*T+t)*17,i,4);txt(g,'?',x+1,y-8,'#fff',16)},
  safe:(g,x,y)=>{obj(g,h=>{poly(h,[[x-15,y-15],[x,y-20],[x+15,y-15],[x+13,y+6],[x,y+18],[x-13,y+6]],'#2f6de0');poly(h,[[x-11,y-12],[x,y-16],[x,y+13],[x-10,y+4]],'#8cb8ff')});line(g,x-6,y,x-1,y+5,3,'#fff');line(g,x-1,y+5,x+8,y-6,3,'#fff')},
  team:(g,x,y,t)=>{['a','c','b'].forEach((n,i)=>figur(g,x-14+i*14,y+(i==1?18:12)-(Math.sin(t*6+i)>.4?2:0),n,2))},
  boost:(g,x,y)=>obj(g,h=>{poly(h,[[x+6,y-21],[x-13,y+3],[x-2,y+3],[x-6,y+21],[x+13,y-5],[x+2,y-5]],'#ffc832');poly(h,[[x+4,y-17],[x-9,y+1],[x-4,y+1]],'#fff08a')}),
  farbrad:(g,x,y,t)=>{const C=['#dc3b3b','#2f6de0','#ffc832','#38a13d','#8c54cc','#f0642d','#2bc0c4','#f078ac'];ball(g,x,y,20,20,'#1b1b26');for(let b=-18;b<=18;b++)for(let a=-18;a<=18;a++)if(Math.hypot(a,b)<18)R(g,x+a,y+b,1,1,C[Math.floor((Math.atan2(b,a)/T+2+t*.3)%1*8)]);ball(g,x,y,4,4,'#fff');poly(g,[[x-5,y-25],[x+5,y-25],[x,y-16]],'#1b1b26')},
  special:(g,x,y)=>{obj(g,h=>{R(h,x-16,y-5,33,23,'#dc3b3b');R(h,x-18,y-11,37,8,'#ff8266');R(h,x-3,y-11,7,29,'#ffe27a');ball(h,x-7,y-15,7,4,'#ffe27a');ball(h,x+8,y-15,7,4,'#ffe27a')});},
  wahl:(g,x,y)=>{for(const[a,b]of[[-7,-10],[6,-1],[-4,9]])obj(g,h=>{R(h,x+a-12,y+b-7,25,16,'#ffe27a');line(h,x+a-12,y+b-7,x+a,y+b+2,1,'#c98a1b');line(h,x+a+12,y+b-7,x+a,y+b+2,1,'#c98a1b')})},
  zahltag:(g,x,y)=>{obj(g,h=>ball(h,x,y,19,19,GELB));ball(g,x,y,14,14,'#ffe27a');txt(g,'%',x+1,y-7,'#a85a10',16,null)},
  wild:(g,x,y,t)=>{wesen(g,x,y+17,t,.8);gras(g,x-24,y+20,7,1,Math.floor(t*3)%2)},
  arena:(g,x,y)=>orden(g,x,y,1.45),
  rocket:(g,x,y,t)=>schurke(g,x,y+24,t,0),
  trainer:(g,x,y)=>{wurfball(g,x-11,y-8,'#dc3b3b',11);wurfball(g,x+11,y+9,'#2f6de0',11)}};
const FARBE={dkp:['#a85a10','#c87818'],risk:['#5a2a8a','#7038a8'],safe:['#1c4f9c','#2866c0'],team:['#17683a','#208a4c'],boost:['#8a6a10','#b08a18'],farbrad:['#8a1f5a','#b02c74'],special:['#8e1f2c','#b43040'],wahl:['#6a4a20','#8a6430'],zahltag:['#0f6a5a','#168a74'],wild:['#1d6b2f','#2a8a40'],arena:['#9a3a1c','#c04c28'],rocket:['#2a1c4a','#3c2a68'],trainer:['#1c3f9c','#2a54c4']};
const kartenbild=(g,cx,cy,b,k,t,vorn)=>{const w=Math.max(2,Math.round(62*Math.abs(b))),x=Math.round(cx-w/2),y=cy-43;R(g,x+3,y+4,w,86,'#00000055');R(g,x-2,y-2,w+4,90,'#1b1b26');R(g,x,y,w,86,vorn?'#ffd21f':'#1746c7');if(w<16)return;R(g,x+3,y+3,w-6,80,vorn?FARBE[k][1]:'#2f6de0');
  if(vorn){if(b>.9){R(g,x+3,y+3,w-6,12,'#fbfaf0');R(g,x+7,y+7,w-24,4,'#1b1b26');ball(g,x+w-9,y+9,3,3,'#dc3b3b');ICON[k](g,cx,cy+6,t);R(g,x+7,y+70,w-14,2,'#ffffff88');R(g,x+7,y+75,w-24,2,'#ffffff88')}}else{ball(g,cx,cy,w/3.4,20,'#1746c7');ball(g,cx,cy,w/5,12,'#ffd21f')}};
/* ---------- Übergänge ---------- */
/* Welt aus WELT.draw, einmal je Zustand gezeichnet. Ausschnitt 120 x 60, doppelt groß. */
let wc=null,wk='';const welt=(lv,rg)=>{const k=JSON.stringify([lv,rg]);if(k!=wk){wk=k;wc=wc||Object.assign(document.createElement('canvas'),{width:WELT.W,height:WELT.H});WELT.draw(wc.getContext('2d'),lv,0,null,rg)}return wc};
const mitte=r=>kl((r+.5)*WELT.W/6-60,0,WELT.W-120);
const ausschnitt=(g,lv,rg,x)=>g.drawImage(welt(lv,rg),Math.round(x),92,120,60,0,0,B,H);
/* Kreisblende: q = 0 ganz schwarz, 1 ganz offen */
const iris=(g,q,x=B/2,y=62,c='#0b0b16')=>{if(q>=1)return;const r=q*150;for(let b=0;b<H;b+=2){const h=r*r-(b-y)**2,w=h>0?Math.round(Math.sqrt(h)/2)*2:0;if(!w)R(g,0,b,B,2,c);else{if(x-w>0)R(g,0,b,x-w,2,c);if(x+w<B)R(g,x+w,b,B-x-w,2,c)}}};
/* Streifen ziehen abwechselnd von links und rechts zu (q = 1 ganz schwarz) */
const streifen=(g,q,c='#0b0b16')=>{if(q<=0)return;const w=Math.round(B*kl(q)/8)*8;for(let i=0;i<10;i++)R(g,i%2?B-w:0,i*12,w,12,c)};
/* Ortsschild wie eine Tafel, die von oben hereinfällt */
const schild=(g,s,q,z=8)=>{const w=Math.min(228,Math.max(84,String(s).length*z+26)),h=z+20,y=Math.round(-h-4+(h+12)*q),x=Math.round(B/2-w/2);R(g,x+3,y+3,w,h,'#00000055');R(g,x,y,w,h,'#1b1b26');R(g,x+2,y+2,w-4,h-4,'#fbfaf0');R(g,x+4,y+4,w-8,h-8,'#1746c7');R(g,x+5,y+5,w-10,h-10,'#fbfaf0');txt(g,s,B/2+1,y+10,'#1b1b26',z,null)};
const FL=1.08,FE=1.75;/* wildes Pokémon: Ende des Flackerns, Ende der Blende */
/* ---------- Szenen ---------- */
const lauf=t=>Math.abs(Math.sin(t*12))*2;
const M={
karte(g,t,d){strahlen(g,t,...FARBE[d.k]);const cy=t<.5?-50+110*weich(t/.5):60+Math.round(Math.sin(t*2.4));const b=t<.8?1:t<1.2?Math.cos((t-.8)/.4*Math.PI):-1;kartenbild(g,B/2,cy,Math.abs(b),d.k,t,b<0);if(t>1.1&&t<1.35){g.globalAlpha=1-(t-1.1)/.25;R(g,0,0,B,H,'#fff');g.globalAlpha=1}if(t>1.2)for(let i=0;i<9;i++){const q=(t*.7+i*.37)%1;if(q<.5)stern(g,40+i*61%165,14+i*37%90,1+Math.floor(q*6),i%2?'#ffe27a':'#fff')}},
rocket(g,t,d){nacht(g,t);const f=weich(t/1.1),by=-50+72*f;ballon(g,46,by+Math.sin(t*2)*2);const s=kl((t-1)/.45),y=o=>40+(BO+o-40)*s*s;if(t>1){schatten(g,72,BO+9,22);schatten(g,104,BO+13,22);schurke(g,72,y(8),t,0,t%1.6<.8?-2:0);schurke(g,104,y(12),t,1,t%1.6<.8?0:-2)}schatten(g,196,BO+11,28);figur(g,196,BO+11,d.n,3,{um:1});sack(g,166,BO+13);if(t>1.6&&t%3<1.4)txt(g,'HA HA!',90,28,'#ff8ab8')},
einsatz(g,t,d){nacht(g,t);ballon(g,46,22+Math.sin(t*2)*2);schurke(g,72,BO+8,t,0,-4);schurke(g,104,BO+12,t,1,-4);figur(g,196,BO+11,d.n,3,{um:1});const q=kl(t/.6);sack(g,176-34*q,BO+13-Math.sin(q*Math.PI)*46);if(q==1)txt(g,F(d.e),144,58-weich((t-.6)/.4)*4,'#ffd21f',16)},
flucht(g,t,d){nacht(g,t);ballon(g,46,22+Math.sin(t*2)*2);schurke(g,72,BO+8,t,0,-4);schurke(g,104,BO+12,t,1,0);txt(g,'HA HA!',90,28,'#ff8ab8');const x=170+t*46;figur(g,x,BO+11-lauf(t),d.n,3);for(let i=0;i<4;i++)ball(g,x-22-i*9,BO+9-i%2*3,4-i*.7,3-i*.5,'#a8b0c8');if(t>.3)txt(g,'-'+F(d.k),150,56-weich((t-.3)/.5)*6,'#ff8266',16)},
kampf(g,t,d){const V=2.4,r=d.art=='rocket',max=Math.max(d.z*1.35,d.v*1.05),v=d.v*weich(t/V*1.02),p=t>V,s=t-V;if(r)nacht(g,t);else halle(g,t);
  if(r){if(!p){schurke(g,62,BO+8,t*2,0,-3);schurke(g,94,BO+12,t*2,1,-3);sack(g,132,BO+13)}else if(d.ok){const q=kl(s/1.1);for(let i=0;i<2;i++)if(q<.92){g.save();const x=62+i*32-q*(40+i*20),y=BO-q*118;g.translate(x,y-18);g.rotate(-q*9);g.translate(-x,-(y-18));schurke(g,x,y,0,i,-4);g.restore()}else stern(g,18+i*14,10+i*7,Math.max(0,5-Math.floor(Math.abs(s-1.3)*8)),'#fff');sack(g,132+40*q,BO+13-Math.sin(q*Math.PI)*30)}else{schurke(g,62-s*52,BO+8-lauf(t),t*2,0,-4);schurke(g,94-s*52,BO+12-lauf(t+1),t*2,1,-4);sack(g,112-s*52,BO+6-lauf(t))}}
  else{const h=p&&d.ok;schatten(g,56,BO+11,30);figur(g,56,BO+11,'Leitung',4,{grau:h});if(!h)orden(g,p?56:120,p?30:46+Math.sin(t*3)*2,p?1:1.2,p);else{const q=weich(s/.6);orden(g,120+70*q,46-16*q,1.2+.3*q)}}
  schatten(g,196,BO+11,28);const j=p&&d.ok?Math.abs(Math.sin(t*7))*9:0;figur(g,196,BO+11-j,d.n,3,{um:1,grau:p&&!d.ok});
  balken(g,40,8,160,v,d.z,max,v>=d.z?GRUEN:GELB);txt(g,F(v),120,24,v>=d.z?'#a8f078':'#fff',16);
  if(p&&s<.2){g.globalAlpha=1-s/.2;R(g,0,0,B,H,d.ok?'#fff':'#c82a3a');g.globalAlpha=1}if(p&&d.ok)konfetti(g,s);if(p&&d.e&&s>.4)txt(g,(d.ok?'+':'-')+F(d.e),d.ok?178:150,48-weich((s-.4)/.5)*4,d.ok?'#ffd21f':'#ff8266',16)},
duell(g,t,d){const V=2.6,p=t>V,s=t-V;halle(g,t);const m=Math.max(d.a.p,d.b.p)*1.1,q=weich(t/V*1.02),g1=d.a.p>d.b.p,un=d.a.p==d.b.p;[[d.a,48,g1],[d.b,192,!g1]].forEach(([y,x,w],i)=>{const sieg=p&&w&&!un;schatten(g,x,BO+13,28);figur(g,x,BO+13-(sieg?Math.abs(Math.sin(t*7))*9:0),y.n,3,{um:i,grau:p&&!w&&!un});balken(g,x-38,10,76,y.p*q,0,m,sieg?GRUEN:GELB);txt(g,F(y.p*q),x,26,sieg?'#a8f078':'#fff')});
  if(!p)txt(g,'VS',121,54+Math.round(Math.sin(t*6)),'#ffd21f',16);else if(un)txt(g,'=',121,54,'#fff',16);else{konfetti(g,s);const x=121+(g1?-40:40)*weich(s/.7);obj(g,h=>{R(h,x-13,56,27,18,'#ffe27a');line(h,x-13,56,x,66,1,'#c98a1b');line(h,x+13,56,x,66,1,'#c98a1b')});if(d.u)txt(g,String(d.u),x+1,66,'#7a4524',8,null)}if(p&&s<.2){g.globalAlpha=1-s/.2;R(g,0,0,B,H,'#fff');g.globalAlpha=1}},
trainer(g,t,d){halle(g,t);figur(g,48,BO+13-lauf(t/4),d.n,3);if(d.b)figur(g,192,BO+13-lauf(t/4+.5),d.b,3,{um:1});else txt(g,'?',193,58+Math.round(Math.sin(t*4)*2),'#fff',24);txt(g,'VS',121,30,'#ffd21f',16)},
wahl(g,t,d){strahlen(g,t,...FARBE.wahl);figur(g,120,BO+17,d.n,4);for(let i=0;i<5;i++){const x=32+i*44,y=30+Math.round(Math.sin(t*2.5+i)*4);obj(g,h=>{R(h,x-15,y-9,31,20,'#ffe27a');line(h,x-15,y-9,x,y+2,1,'#c98a1b');line(h,x+15,y-9,x,y+2,1,'#c98a1b')});txt(g,String(i+1),x+1,y+2,'#7a4524',8,null)}},
wild(g,t,d){if(d.v||!d.lv)return M.wildB(g,t,d);if(t>=FE){M.wildB(g,t-FE,d);return streifen(g,1-(t-FE)/.4)}
  ausschnitt(g,d.lv,d.rg,mitte(d.r));figur(g,B/2,104,d.n,3);if(t<.3)txt(g,'!',B/2+1,40,'#ff4a4a',16);
  /* Drei weiche Wechsel in gut einer Sekunde, absichtlich nicht schneller und nie reines Weiß */
  g.globalAlpha=.78*Math.abs(Math.sin(kl(t/FL)*3*Math.PI));R(g,0,0,B,H,'#12122a');g.globalAlpha=1;streifen(g,(t-FL)/(FE-FL-.08))},
/* Ortswechsel: von = alter Ort, nach = neuer Ort. Mit d.neu geht zuerst die Fähre in die neue Region. */
ort(g,t,d){const f=d.neu?3.4:0;if(t<f){R(g,0,0,B,H,'#f8b878');['#4a4a9a','#7a5aa8','#b8709a','#e88a80'].forEach((c,i)=>R(g,0,i*13,B,13,c));ball(g,176,58,17,17,['#ffc060','#ffe08a','#fff4c0']);cloud(g,40-t*4+30,22,.7);cloud(g,196-t*3,16,.6);
    R(g,0,62,B,58,'#1f5f9c');for(let i=0;i<46;i++){const y=64+i*17%54;R(g,((i*41-t*(8+y/5))%B+B)%B,y,4+y/16,1,i%3?'#3f8cc8':'#8cc8ee')}for(let i=0;i<7;i++)R(g,166+i%3*4+Math.sin(t*4+i)*3,65+i*4,14-i,1,'#ffd890');
    const x=-40+t/f*200,y=92+Math.round(Math.sin(t*3)*2);d.w.slice(0,3).forEach((n,i)=>figur(g,x-20+i*17,y-8,n,1));obj(g,h=>{poly(h,[[x-42,y-10],[x+44,y-10],[x+32,y+9],[x-34,y+9]],'#fbfaf0');poly(h,[[x-37,y+1],[x+38,y+1],[x+32,y+9],[x-34,y+9]],'#dc3b3b');R(h,x+18,y-26,16,16,'#fbfaf0');R(h,x+21,y-22,4,4,'#2f6de0');R(h,x+28,y-22,4,4,'#2f6de0');R(h,x+22,y-35,8,9,'#dc3b3b')});
    for(let i=0;i<4;i++)ball(g,x+22-i*8-t*6%8,y-40-i*5,3+i,2+i,'#e8e4f0');for(let i=0;i<9;i++)R(g,x-46-i*6,y+7+i%2*2,4,1,'#fff');iris(g,Math.min(t/.4,(f-t)/.45));return}
  t-=f;const L=d.neu?.5:2.6,q=kl((t-.4)/L),w=q*q*(3-2*q),a=mitte(d.von),z=mitte(d.nach),x=a+(z-a)*w,px=v=>(v+.5)*WELT.W/6,links=d.nach<d.von;ausschnitt(g,d.lv,d.rg,x);
  const wx=px(d.von)+(px(d.nach)-px(d.von))*w,geht=q>0&&q<1&&!d.neu;schatten(g,(wx-x)*2,113,20);figur(g,(wx-x)*2,112-(geht?lauf(t):0),d.n,3,{um:links&&geht});
  const s=t-(d.neu?.6:3);if(s>0){schild(g,d.name,weich(s/.35));for(let i=0;i<8;i++){const u=i/8*T+s,o=16+weich(s/.9)*34;if(s<1.4)stern(g,B/2+Math.cos(u)*o*1.6,66+Math.sin(u)*o*.7,2,'#ffd21f')}}
  iris(g,Math.min(t/.4,((d.neu?4:5.2)-t)/.35),(wx-x)*2,96)},
wildB(g,t,d){wiese(g,t);const q=weich((t-.5)/.6);if(t<.7)gras(g,40,BO+4,11,2,Math.floor(t*9)%2);if(q>0)wesen(g,78,BO+12-26*(1-q)*0-Math.abs(Math.sin(q*Math.PI))*14,t,.4+.8*q);gras(g,34,BO+13,13,2,Math.floor(t*2)%2);schatten(g,196,BO+13,28);figur(g,196,BO+13,d.n,3,{um:1});if(t<1.4&&t>.9)txt(g,'!',196,38,'#ff4a4a',16)},
wurf(g,t,d){wiese(g,t);const c=BA[d.ball]||'#dc3b3b',q=kl(t/.7),rein=kl((t-.7)/.35),E=d.x==null?2.4:3.9,p=t>E,s=t-E;
  schatten(g,196,BO+13,28);figur(g,196,BO+13-(p&&d.ok?Math.abs(Math.sin(t*7))*9:0),d.n,3,{um:1});
  if(!p||d.ok){if(rein<1)wesen(g,78,BO+12,t,1.2*(1-rein))}else{const u=kl(s/.3),x=78-Math.max(0,s-.7)*110;wesen(g,x,BO+12-lauf(t),t,1.2*u)}
  if(q<1)wurfball(g,184-106*q,BO-22-Math.sin(q*Math.PI)*44-10*q,c,8,-q*12);else if(!p||d.ok){const f=kl((t-1.05)/.35),y=66+(BO+4-66)*f*f;let w=0;for(const a of d.x==null?[1.7]:[1.7,2.4,3.1])if(t>a&&t<a+.4)w=Math.sin((t-a)/.4*T)*.6;schatten(g,78,BO+12,16);wurfball(g,78+w*6,y,c,8,w);if(rein<1){g.globalAlpha=.8*(1-rein);ball(g,78,66,26*rein+6,26*rein+6,'#fff');g.globalAlpha=1}}
  gras(g,34,BO+20,13,1,Math.floor(t*2)%2);
  if(p&&d.ok){for(let i=0;i<6;i++){const a=i/6*T+s,r=8+weich(s/.8)*20;stern(g,78+Math.cos(a)*r,BO-4+Math.sin(a)*r*.7,3,'#ffd21f')}konfetti(g,s)}if(p&&!d.ok&&s<.5)for(let i=0;i<8;i++){const a=i/8*T;line(g,78+Math.cos(a)*(6+s*50),BO+Math.sin(a)*(6+s*40),78+Math.cos(a)*(12+s*60),BO+Math.sin(a)*(12+s*50),2,c)}
  if(p)txt(g,d.ok?'GEFANGEN!':'ENTWISCHT!',121,20,d.ok?'#ffd21f':'#fff',16)},
risk(g,t,d){strahlen(g,t,...FARBE.risk);const a=Math.floor(t*4)%8;for(let i=0;i<8;i++){const w=i/8*T-T/4+t*.2;kugel(g,120+Math.cos(w)*88,56+Math.sin(w)*42,i,i==a?12:9)}figur(g,120,BO-4,d.n,4)},
tipp(g,t,d){const V=1.8,p=t>V,s=t-V;strahlen(g,p?t*2:t,...(p?d.ok?FARBE.team:['#3a3a48','#484858']:FARBE.risk));if(!p){kugel(g,120,58,Math.floor(t*14)%8,20+Math.round(Math.sin(t*14)*2));txt(g,'?',122,48,'#fff',24)}else{if(d.ok)konfetti(g,s);txt(g,d.ok?'x3':'x0',122,14-(d.ok?Math.round(Math.abs(Math.sin(t*6))*4):0),d.ok?'#ffd21f':'#c8c8d4',40);figur(g,120,BO+19-(d.ok?Math.abs(Math.sin(t*7))*8:0),d.n,3,{grau:!d.ok})}},
team(g,t,d){strahlen(g,t*2,...FARBE.team);konfetti(g,t);const l=d.w.slice(0,5);l.forEach((n,i)=>{const x=120+(i-(l.length-1)/2)*44;figur(g,x,BO+15-Math.abs(Math.sin(t*6+i))*12,n,4)});txt(g,'x3',122,4,'#ffd21f',24)}};
/* Titel, Text vorher, Text nach der Auflösung ab Sekunde ab, Dauer */
/* Texte bleiben so lange stehen, dass man sie in Ruhe lesen kann: Kartentexte 13 Zeichen pro Sekunde, sonst 16 */
const info=(typ,d)=>{const i=info0(typ,d);if(typ=='ort'||typ=='karte'&&!d.x)return i;const n=(i.x2||i.x).length;return i.dauer?{...i,dauer:Math.max(i.dauer,(i.x2?i.ab:0)+1.5+n/(typ=='karte'?13:16))}:i};
const info0=(typ,d)=>{const e=d.e?F(d.e)+' KP':'';switch(typ){
case'karte':return{t:d.name,x:d.x||`${d.n} hat eine Aktionskarte gezogen!`,dauer:d.x?6:2.8};
case'rocket':return{t:'Team Rocket!',x:`Team Rocket will die KP von ${d.n} klauen! Wie viel setzt du auf deinen nächsten Booster?`,k:`Ziel: ${F(d.z10)} KP, mit 5 Karten ${F(d.z5)} KP`};
case'einsatz':return{t:'Der Einsatz steht!',x:`${d.n} setzt ${e}. Der nächste Booster braucht ${F(d.z10)} KP, mit 5 Karten ${F(d.z5)} KP.`,dauer:4.2};
case'flucht':return{t:'Flucht!',x:`${d.n} läuft davon und verliert ${F(d.k)} KP.`,dauer:3.4};
case'kampf':return d.art=='rocket'?{t:'Team Rocket',x:`Reicht der Booster von ${d.n}? Nötig sind ${F(d.z)} KP.`,x2:d.ok?`${F(d.v)} KP! ${d.n} und das Team bekommen je ${e} dazu.`:`${F(d.v)} KP. ${d.n} und das Team verlieren je ${e}.`,t2:d.ok?'Team Rocket besiegt!':'Team Rocket haut ab!',ab:2.4,dauer:6.6}:{t:'Arena-Kampf',x:`Holt ${d.n} den Orden? Nötig sind ${F(d.z)} KP.`,x2:d.ok?`${F(d.v)} KP! Der Orden gehört ${d.n}.`:`${F(d.v)} KP. Der Orden wartet auf den nächsten Herausforderer.`,t2:d.ok?'Orden gewonnen!':'Arena verloren',ab:2.4,dauer:6.6};
case'duell':{const g=d.a.p>d.b.p?d.a:d.b,un=d.a.p==d.b.p;return{t:'Trainer-Kampf',x:`${d.a.n} gegen ${d.b.n}. Wer hat mehr KP?`,t2:un?'Unentschieden!':`${g.n} gewinnt!`,x2:un?'Jetzt entscheidet der Würfel!':`Umschlag ${d.u} geht an ${g.n}.`,ab:2.6,dauer:6.8}}
case'trainer':return d.w?{t:'Gleichstand!',x:`${d.n} gegen ${d.b}: Jetzt wird gewürfelt, die höhere Zahl gewinnt!`}:d.b?{t:'Trainer-Kampf!',x:`${d.n} gegen ${d.b}: Jetzt werden beide Booster geöffnet!`}:{t:'Trainer-Kampf!',x:`${d.n} wählt einen Umschlag. Wer als Nächstes kauft, ist der Gegner!`};
case'wahl':return{t:'Qual der Wahl!',x:`${d.n} hat die Wahl. Welcher Umschlag darf es sein?`};
case'ort':return d.neu?{t:`Willkommen in ${d.land}!`,x:`Etappe ${d.et} beginnt. Der erste Ort ist ${d.name}.`,dauer:7.4}:{t:`Auf nach ${d.name}!`,x:`Hier bringt ihr als Nächstes Farbe nach ${d.land}. Zu gewinnen: ${d.pr}`,dauer:5.2};
case'wild':return{ein:d.v||!d.lv?0:FE,t:'Wildes Pokémon!',x:d.v?`Es hat ${F(d.v)} KP. Nötig sind mindestens ${d.z} Augen. Welchen Ball wirft ${d.n}?`:`Ein wildes Pokémon erscheint! ${d.n} nennt eine Zahl, dann wird die Karte gezogen.`};
case'wurfwahl':return{t:`${d.ball}!`,x:`${d.n} würfelt am Tisch mit ${d.w} Würfeln. Nötig sind mindestens ${d.z} Augen.`};
case'wurf':return{t:`${d.ball}!`,x:d.x==null?`${d.n} wirft den ${d.ball}!`:`${d.x} gewürfelt. Reicht das?`,t2:d.ok?'Gefangen!':'Entwischt!',x2:d.ok?`Die Karte gehört ${d.n}!`:`Nötig waren ${d.z}. Die Karte geht zurück in den Stapel.`,ab:d.x==null?2.4:3.9,dauer:d.x==null?6:7.6};
case'risk':return{t:'Risikotackle!',x:d.f?`Hat ${d.n} die Energie richtig getippt?`:`${d.n} tippt: Welche Energie hat das erste Pokémon im Booster? Richtig zählt dreifach, falsch gar nicht.`};
case'tipp':return{t:'Risikotackle',x:`Hat ${d.n} richtig getippt?`,t2:d.ok?'Richtig!':'Leider falsch',x2:d.ok?`Der Spin von ${d.n} zählt dreifach!`:`Der Spin von ${d.n} zählt nicht.`,ab:1.8,dauer:4.8};
case'team':return{t:'Teamwork geschafft!',x:`${d.w.join(', ')}: Die ersten ${d.s} Spins zählen dreifach!`,dauer:5}}};
const male=(g,typ,t,d)=>{g.imageSmoothingEnabled=false;(M[typ]||M.wildB)(g,t,d);if((typ=='rocket'||typ=='trainer'||typ=='duell'||typ=='kampf')&&t<.45)streifen(g,1-t/.45)};
/* Sounds zur Szene: [Sekunde, Name, Einstellung] */
const ton=(typ,d)=>{switch(typ){
case'karte':return[[0,'karte']];
case'rocket':return[[0,'blende'],[1.2,'lachen']];
case'einsatz':return[[0,'wurf'],[.6,'schlag']];
case'flucht':return[[0,'lachen'],[.3,'minus']];
case'kampf':return[[0,'blende'],[.2,'ladung',{d:2.1}],[2.4,'schlag'],[2.5,d.ok?'sieg':'schade']];
case'duell':return[[0,'blende'],[.2,'ladung',{d:2.3}],[2.6,'schlag'],[2.7,d.a.p==d.b.p?'frage':'sieg']];
case'trainer':return[[0,'blende'],[.5,'ruf']];
case'wild':return d.v||!d.lv?[]:[[0,'flacker'],[FL,'wisch'],[FE+.75,'da'],[FE+1.2,'ruf']];
case'wurf':{const E=d.x==null?2.4:3.9;return[[0,'wurf'],[.7,'rein'],...(d.x==null?[1.7]:[1.7,2.4,3.1]).map(t=>[t,'wackel']),...(d.ok?[[E,'klick'],[E+.15,'fang']]:[[E,'raus'],[E+.35,'schade']])]}
case'tipp':return[[0,'ladung',{d:1.7}],[1.8,d.ok?'sieg':'schade']];
case'team':return[[0,'sieg']];
case'ort':return d.neu?[[0,'wellen'],[3.8,'land']]:[[.3,'schritte',{d:2.6}],[3,'ort']]}return[]};
return{male,info,ton,BA,B,H,ICON,strahlen,konfetti}})();
