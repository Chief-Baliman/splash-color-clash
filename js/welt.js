/* Pixelwelt für „Splash – a Color Clash Game“: fünf Regionen mit je sechs Orten, 400 x 165 Pixel, komplett selbst gezeichnet, keine übernommenen Spielgrafiken. */
const WELT=(()=>{
const W=400,H=165,INK='#1b1b26';
const cv=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const G=c=>c.getContext('2d',{willReadFrequently:true});
const R=(g,x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
/* Kugel mit Licht von links oben, p = [dunkel, mittel, hell] */
function ball(g,cx,cy,rx,ry,p){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x-cx)/rx,b=(y-cy)/ry;if(a*a+b*b>1)continue;const s=a*.6+b*.8+((x+y)&1?.09:-.09);R(g,x,y,1,1,typeof p=='string'?p:s<-.42?p[2]:s>.38?p[0]:p[1])}}
function poly(g,q,f){const ys=q.map(a=>a[1]),t=Math.floor(Math.min(...ys)),b=Math.max(...ys);for(let y=t;y<=b;y++){const c=[];for(let i=0;i<q.length;i++){const[a,e]=q[i],[d,h]=q[(i+1)%q.length];if((e<=y&&h>y)||(h<=y&&e>y))c.push(a+(y-e)/(h-e)*(d-a))}c.sort((m,n)=>m-n);for(let i=0;i+1<c.length;i+=2)R(g,c[i],y,Math.max(1,Math.round(c[i+1])-Math.round(c[i])),1,f)}}
function line(g,x,y,u,v,w,f){const n=Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y),1));for(let i=0;i<=n;i++)R(g,x+(u-x)*i/n-w/2,y+(v-y)*i/n-w/2,w,w,f)}
/* Objekt auf eigener Ebene zeichnen, dunkel umranden, einsetzen */
function obj(g,f,ink=INK){const c=cv(),h=G(c),s=cv(),k=G(s);f(h);k.drawImage(c,0,0);k.globalCompositeOperation='source-in';R(k,0,0,W,H,ink);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])g.drawImage(s,a,b);g.drawImage(c,0,0)}
/* Hügel: weiche Kante durch Stützpunkte, Lichtkante, Grasbüschel */
function hill(g,pts,p,seed=0,edge=1){const x0=pts[0][0],x1=pts[pts.length-1][0];for(let x=x0;x<=x1;x++){let i=0;while(i<pts.length-2&&x>pts[i+1][0])i++;const[a,b]=pts[i],[c,d]=pts[i+1],t=(1-Math.cos(Math.PI*(x-a)/(c-a)))/2,y=Math.round(b+(d-b)*t);
  R(g,x,y,1,H-y,p[1]);if(edge)R(g,x,y-1,1,1,p[3]||INK);R(g,x,y,1,2,p[2]);if((x&1))R(g,x,y+2,1,1,p[2]);
  for(let q=y+5;q<H;q++){const n=(x*13+q*7+seed)%97;if(q%4==0&&n<9)R(g,x,q,1,1,p[2]);if(q%4==1&&(x*13+(q-1)*7+seed)%97<5)R(g,x,q,1,1,p[0])}}}
const LEAF=['#1d6b2f','#38a13d','#8fdc57'];
const tree=(g,x,y,s=1)=>obj(g,h=>{R(h,x-2*s,y-14*s,5*s,16*s,'#8f5228');R(h,x+1*s,y-14*s,2*s,16*s,'#5b2f18');ball(h,x+9*s,y-18*s,9*s,8*s,LEAF);ball(h,x-9*s,y-18*s,9*s,8*s,LEAF);ball(h,x,y-25*s,13*s,12*s,LEAF)},'#0f3d22');
const pine=(g,x,y,s=1)=>obj(g,h=>{R(h,x-2,y-6*s,4,8*s,'#8f5228');for(let i=2;i>=0;i--){const t=y-48*s+i*13*s,w=(9+i*4)*s,b=t+18*s;poly(h,[[x-w,b],[x,t],[x+w,b]],'#2a9a50');poly(h,[[x,t],[x+w,b],[x+1,b-3]],'#17683a');for(let k=-w+2;k<w-1;k+=4)R(h,x+k,b-1,2,1,'#0f4a28');line(h,x-1,t+3,x-w*.55,b-5,1,'#7ad46a')}},'#0b2f1c');
const RED=['#8e1f2c','#dc3b3b','#ff8266'],BLU=['#1c3f9c','#2f6de0','#8cb8ff'],ORA=['#a8401c','#f0642d','#ffab66'];
const block=(g,x,w,h,c,s,seed)=>obj(g,k=>{const y=140;R(k,x,y-h,w,h,c[1]);R(k,x+w-4,y-h,4,h,c[0]);R(k,x,y-h,w,2,c[2]);R(k,x,y-h,1,h,c[2]);for(let q=y-h+5;q<y-8;q+=6)for(let i=x+2;i<x+w-5;i+=4)R(k,i,q,2,4,(i*5+q*3+seed)%7<4?'#ffe27a':'#3b3470');if(s){R(k,x+w/2,y-h-11,1,11,'#6b6f85');R(k,x+w/2-1,y-h-13,3,3,'#ff3d6e')}});
const flower=(g,x,y,f)=>{R(g,x,y-4,1,4,'#1d6b2f');R(g,x+1,y-2,1,1,'#1d6b2f');R(g,x-2,y-7,2,2,f);R(g,x+1,y-7,2,2,f);R(g,x-1,y-9,3,2,f);R(g,x-1,y-5,3,2,f);R(g,x-1,y-7,3,2,'#ffe27a')};
const cloud=(g,x,y,s)=>obj(g,h=>{const p=['#c8e4f4','#ffffff','#ffffff'];ball(h,x,y,8*s,7*s,p);ball(h,x+10*s,y-4*s,10*s,10*s,p);ball(h,x+22*s,y,8*s,7*s,p);R(h,x-6*s,y+2*s,34*s,5*s,'#ffffff');R(h,x-4*s,y+6*s,30*s,2,'#c8e4f4')},'#7ab4dc');
const dith=(g,x0,x1,y0,y1,a,b)=>{const M=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];for(let y=y0;y<y1;y++){const t=(y-y0)/(y1-y0);for(let x=x0;x<x1;x++)R(g,x,y,1,1,t*17>M[(y%4)*4+x%4]+1?b:a)}};

/* ---------- Bausteine im Stil alter Handheld-Städte, alles eigene Formen ---------- */
/* Haus von vorn: breites Dach mit Ziegelreihen, Putzwand, Fenster, Tür */
const haus=(g,x,y,w,h,roof,o={})=>obj(g,k=>{const r=o.r||Math.round(h*.9),wall=o.wall||['#c8a878','#f8ecc8'],t=y-h-r;
  R(k,x+1,y-h,w-2,h,wall[1]);R(k,x+w-5,y-h,4,h,wall[0]);R(k,x+1,y-h,w-2,2,wall[0]);R(k,x+1,y-2,w-2,2,wall[0]);
  for(let i=0;i<=r;i++){const e=Math.round(Math.max(0,4-i)*1.1);R(k,x-2+e,t+i,w+4-2*e,1,i%4==3?roof[0]:i<2?roof[2]:roof[1]);if(i%4<3)for(let q=x-1+e+((i>>2)%2)*3;q<x+w-e;q+=6)R(k,q,t+i,1,1,roof[0])}R(k,x-2,y-h,w+4,2,roof[0]);
  const d=o.door==null?Math.round(w/2-3):o.door;R(k,x+d,y-9,7,9,'#5b2f18');R(k,x+d+1,y-8,5,8,'#a8622e');R(k,x+d+4,y-4,1,1,'#ffe27a');
  for(let q=x+3;q<x+w-7;q+=9)if(q+6<x+d||q>x+d+7){R(k,q,y-h+4,6,5,'#34506e');R(k,q+1,y-h+5,4,3,'#8cd8f8');R(k,q+1,y-h+5,2,1,'#fff')}
  if(o.sign){R(k,x+w/2-6,t+r*.35,12,5,'#fff');R(k,x+w/2-4,t+r*.35+2,8,1,o.sign)}});
const zaun=(g,x,y,n)=>obj(g,h=>{R(h,x,y-4,n*5,2,'#e8e4d8');for(let i=0;i<=n;i++){R(h,x+i*5-1,y-7,2,7,'#fff');R(h,x+i*5,y-6,1,6,'#c8ccd8')}},'#5a6a58');
const schild=(g,x,y)=>obj(g,h=>{R(h,x+3,y-4,2,5,'#7a4524');R(h,x,y-10,9,7,'#c98745');R(h,x+1,y-9,7,1,'#f0c088');R(h,x+2,y-7,5,1,'#5b2f18');R(h,x+2,y-5,4,1,'#5b2f18')});
/* hohes Gras in Büscheln */
const gras=(g,x,y,n,m,fr)=>{for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=x+i*7,b=y+j*6,s=(i+j+fr)%2;R(g,a,b-1,7,3,'#1f7a38');for(const[u,v,c]of[[0,-3,'#1a5c2c'],[1,-5+s,'#38a13d'],[2,-3,'#8fdc57'],[3,-6+s,'#2f8f35'],[4,-4,'#8fdc57'],[5,-5+s,'#38a13d'],[6,-3,'#1a5c2c']])R(g,a+u,b+v,1,-v+1,c)}};
/* Felsstufe: helle Oberkante, dunkle Wand mit Rissen */
const fels=(g,x0,x1,y,h,p,s=0)=>obj(g,k=>{for(let x=x0;x<x1;x++){const e=Math.round(Math.sin((x+s)/5)*1.3+Math.sin((x+s)/11)*1.5);R(k,x,y+e,1,h-e,p[1]);R(k,x,y+e,1,3,p[2]);if((x+s)%7<2)R(k,x,y+e+4,1,h-e-5,p[0]);if((x+s)%7==3)R(k,x,y+e+3,1,h/3,p[2]);if((x*5+s)%13<4)R(k,x,y+h-3,1,3,p[0])}},'#4a3020');
const stein=(g,x,y,r)=>obj(g,h=>ball(h,x,y-r*.8,r,r*.85,['#77706a','#aaa498','#dcd8c8']));
const FEL=['#8a5c34','#c08c50','#ecc484'],GRA=['#74706c','#a8a498','#d8d4c4'];

function scene(fr){const c=cv(),g=G(c);
  dith(g,0,W,0,60,'#3a9cf0','#7cc8fa');dith(g,0,W,60,120,'#7cc8fa','#c8f0ff');
  cloud(g,34,24+fr,.9);cloud(g,112,31,1);cloud(g,186,16,.7);cloud(g,236,38+fr,1);cloud(g,318,18,.7);
  hill(g,[[0,100],[40,84],[90,96],[130,82],[165,92],[200,98]],['#6cb8a0','#8fd4b8','#b4e8cc','#5aa890'],3);hill(g,[[190,104],[228,92],[260,100],[300,88],[332,84],[399,80]],['#78b4d0','#9cd0e4','#c0e8f4','#6aa4c4'],5);

  // 1 Alabastia: zwei Wohnhäuser, Labor, Zäune, Blumen
  const WI=['#4aa838','#78cc50','#b0ec78','#2c7a30'];
  hill(g,[[0,106],[34,100],[68,106],[74,108]],WI,1);
  for(const[x,y]of[[5,108],[34,104],[62,107]])tree(g,x,y,.55);
  haus(g,5,123,23,12,RED);haus(g,38,123,23,12,RED);
  R(g,29,123,8,42,'#f4d890');R(g,14,124,38,5,'#f4d890');for(let i=0;i<14;i++)R(g,16+(i*17)%34,125+(i%2)*2,2,1,'#d0a860');for(let y=131;y<H;y+=6)R(g,30+(y%4),y,2,1,'#d0a860');
  zaun(g,2,139,4);schild(g,24,140);
  haus(g,37,153,29,12,['#5c6070','#9aa0b4','#d4d8e4'],{wall:['#c8b088','#fff6dc'],r:10,door:3});
  [[5,146,'#ff5fa2'],[12,146,'#ff4b3e'],[19,146,'#ff5fa2']].forEach(a=>flower(g,...a));flower(g,42,163,'#ff4b3e');flower(g,60,163,'#ffffff');gras(g,0,157,4,2,fr);

  // 2 Vertania-Wald: dichte Baumreihen und hohes Gras
  hill(g,[[66,114],[100,106],[136,114]],['#1a6634','#2b8a3e','#5cb85a','#124a24'],4);
  for(let i=0;i<6;i++)pine(g,70+i*12.4,110+(i%2)*3,.95);for(let i=0;i<5;i++)pine(g,77+i*12.4,124+(i%2)*2,1);
  hill(g,[[66,128],[100,125],[135,128]],['#1f7a38','#36a048','#6cc85c','#155428'],8);
  for(let y=128;y<H;y++){const x=101+Math.sin((y-122)/9)*7;R(g,x-5,y,11,1,'#d8c078');if(y%5==0)R(g,x-3+y%6,y,2,1,'#a88c4c')}
  pine(g,72,146,.85);pine(g,130,145,.85);gras(g,75,140,3,3,fr);gras(g,110,143,3,2,fr+1);gras(g,68,161,3,1,fr);gras(g,112,160,3,1,fr);schild(g,88,136);

  // 3 Marmoria City: Felsenstadt mit Museum und Kampfhalle
  fels(g,136,203,70,60,FEL,0);fels(g,141,203,84,46,FEL,4);fels(g,136,203,99,30,FEL,9);
  obj(g,h=>{ball(h,158,99,6,8,'#2a1c18');R(h,152,99,13,8,'#2a1c18')},'#4a3020');
  hill(g,[[134,114],[168,110],[204,114]],['#8c9c58','#b4c078','#d8e0a0','#5a6a34'],2);
  haus(g,137,129,30,15,['#4c5a78','#7c8cb0','#b8c8e4'],{wall:['#b0aca0','#f0ece0'],r:9});obj(g,h=>{for(const x of[139,144,158,163]){R(h,x,115,2,14,'#fff');R(h,x+1,115,1,14,'#b0aca0')}});
  haus(g,173,130,26,13,['#6b5030','#a88454','#dcb880'],{wall:GRA,r:12,sign:'#8a5c34'});
  for(let y=130;y<H;y++)for(let x=135;x<200;x++)if((x+y*2)%46<46&&y<137||x>164&&x<174)R(g,x,y,1,1,(x%8==0||y%5==0)?'#b8a888':'#e0d4b8');
  stein(g,141,148,5);stein(g,150,151,4);stein(g,193,147,6);schild(g,154,143);tree(g,184,152,.6);flower(g,139,160,'#ffc832');flower(g,146,162,'#ffffff');flower(g,195,160,'#ffc832');gras(g,176,160,2,1,fr);

  // 4 Orania City: Hafen mit großem Schiff und Anleger
  dith(g,200,268,110,H,'#2fb4e8','#1468c0');R(g,200,110,68,1,'#c8f4ff');
  for(let i=0;i<20;i++){const x=202+(i*31+fr*3)%60,y=114+i*2.2;R(g,x,y,5,1,'#c8f4ff');R(g,x+5,y+1,3,1,'#c8f4ff')}
  obj(g,h=>{const y=fr;R(h,212,108+y,42,9,'#fff');R(h,217,100+y,32,8,'#fff');R(h,222,94+y,12,6,'#fff');for(const x of[227,238]){R(h,x,82+y,6,13,'#dc3b3b');R(h,x+4,82+y,2,13,'#8e1f2c');R(h,x,82+y,6,3,INK)}
    R(h,212,115+y,42,2,'#c8ccd8');R(h,217,106+y,32,2,'#c8ccd8');for(let x=214;x<252;x+=5)R(h,x,111+y,3,2,'#34506e');for(let x=219;x<247;x+=5)R(h,x,102+y,3,2,'#34506e');
    poly(h,[[203,117+y],[265,115+y],[258,133+y],[210,133+y]],'#f4f6fa');poly(h,[[205,122+y],[263,121+y],[261,126+y],[207,126+y]],'#2f6de0');poly(h,[[208,128+y],[260,128+y],[258,133+y],[210,133+y]],'#8e1f2c');for(let x=212;x<258;x+=6)R(h,x,119+y,2,2,INK)});
  for(let x=204;x<264;x+=7)R(g,x+fr,134,4,1,'#fff');
  obj(g,h=>{R(h,201,146,66,9,'#b8783c');for(let x=201;x<267;x+=6)R(h,x,146,1,9,'#7a4524');R(h,201,146,66,1,'#e8b070');for(let x=204;x<267;x+=15)R(h,x,155,4,9,'#7a4524')});
  obj(g,h=>{for(const x of[206,221,236,251]){R(h,x,141,4,6,'#6b6f85');R(h,x,140,4,2,'#d8dce8')}});obj(g,h=>{R(h,257,138,9,9,'#c98745');R(h,257,142,9,1,'#7a4524');R(h,261,138,1,9,'#7a4524')});

  // 5 Saffronia City: Hochhäuser, große Firmenzentrale, Pflaster
  hill(g,[[267,132],[336,132]],['#a08850','#d8c080','#f0dca0'],0);
  block(g,269,15,52,['#a86a1c','#e8a83c','#ffd888'],0,1);block(g,320,14,56,['#a86a1c','#e8a83c','#ffd888'],0,3);block(g,307,14,68,['#157a80','#38b8c0','#98f0ec'],0,5);block(g,284,23,84,['#4a5aa0','#8498dc','#c8d4ff'],1,2);
  obj(g,h=>{R(h,281,132,29,9,'#c8d4ff');R(h,281,132,29,2,'#fff');R(h,291,134,9,7,'#34506e');R(h,292,135,7,6,'#8cd8f8');R(h,295,135,1,6,'#34506e')});
  haus(g,314,146,20,10,ORA,{r:9});haus(g,266,147,17,10,BLU,{r:8});
  for(let y=147;y<H;y++)for(let x=266;x<336;x++)R(g,x,y,1,1,(y%6==0||(x+(y/6|0)*5)%10==0)?'#c0a868':'#ecd8a0');
  R(g,284,141,30,6,'#ecd8a0');for(const x of[286,307])obj(g,h=>{R(h,x,140,1,12,'#6b6f85');ball(h,x+.5,138,2.5,2.5,'#fff6b0')});tree(g,297,163,.5);

  // 6 Indigo Plateau: Felsterrassen, Treppe, Siegeshalle
  fels(g,333,W,86,40,['#6c5c80','#9c8cb0','#ccc0dc'],3);
  obj(g,h=>{R(h,343,80,50,30,'#f0f0fa');R(h,381,80,12,30,'#b8b8d4');poly(h,[[338,81],[347,66],[389,66],[398,81]],BLU[1]);poly(h,[[380,66],[389,66],[398,81],[384,81]],BLU[0]);for(let y=70;y<80;y+=4)R(h,346-(y-66)*.5,y,42+(y-66),1,BLU[0]);R(h,346,66,40,1,BLU[2]);
    poly(h,[[354,67],[368,50],[382,67]],'#ffd21f');poly(h,[[368,50],[382,67],[372,67]],'#d08a12');ball(h,368,61,3,3,'#dc3b3b');
    for(const x of[346,353,379,386]){R(h,x,84,4,26,'#fff');R(h,x+3,84,1,26,'#9c9cc0');R(h,x-1,83,6,2,'#d8d8ec');R(h,x-1,108,6,2,'#d8d8ec')}R(h,361,90,15,20,'#5b2f18');R(h,362,91,6,19,'#a8622e');R(h,369,91,6,19,'#a8622e');R(h,361,87,15,2,'#ffd21f')});
  for(const x of[345,391]){R(g,x,52,1,15,INK);poly(g,fr?[[x+1,52],[x+8,54],[x+1,58]]:[[x+1,53],[x+8,56],[x+1,58]],'#dc3b3b')}
  fels(g,333,W,110,20,['#6c5c80','#9c8cb0','#ccc0dc'],8);fels(g,333,W,128,16,['#6c5c80','#9c8cb0','#ccc0dc'],1);
  hill(g,[[334,145],[366,142],[399,145]],['#4c9f42','#74c850','#a8ec78','#2c6e30'],6);
  obj(g,h=>{for(let y=110;y<146;y+=3){R(h,360,y,17,2,'#f4ecd8');R(h,360,y+2,17,1,'#a89878')}});for(let y=146;y<H;y++)R(g,361,y,15,1,y%4?'#f4d890':'#d0a860');
  for(const x of[350,384])obj(g,h=>{R(h,x-2,132,7,14,GRA[1]);R(h,x+3,132,2,14,GRA[0]);R(h,x-3,130,9,3,GRA[2]);R(h,x-1,126,5,4,'#ff9a1f');R(h,x+(fr?0:1),122,3,5,'#ffe03a')});
  gras(g,336,160,3,1,fr);flower(g,389,158,'#ff5fa2');flower(g,396,162,'#ffffff');return c}

/* ---------- Bausteine für die weiteren Regionen ---------- */
const baum=(g,x,y,s,p,ink='#0f3d22')=>obj(g,h=>{R(h,x-2*s,y-14*s,5*s,16*s,'#8f5228');R(h,x+1*s,y-14*s,2*s,16*s,'#5b2f18');ball(h,x+9*s,y-18*s,9*s,8*s,p);ball(h,x-9*s,y-18*s,9*s,8*s,p);ball(h,x,y-25*s,13*s,12*s,p)},ink);
const palme=(g,x,y,s=1)=>obj(g,h=>{for(let i=0;i<26*s;i++)R(h,x+Math.sin(i/14)*3-1,y-i,3,1,i%4?'#b07840':'#7a4a24');const t=y-26*s,u=x+Math.sin(26*s/14)*3;for(const[a,b]of[[-12,3],[-9,-5],[0,-8],[9,-5],[12,3]])for(let i=0;i<=12;i++){const q=i/12;R(h,u+a*s*q-1,t+b*s*q+q*q*5*s-1,3,2,i%3?'#38a13d':'#8fdc57')}R(h,u-1,t+1,3,3,'#8a5c34')},'#0f3d22');
const meer=(g,a,b,y0,fr,p=['#2fb4e8','#1468c0'])=>{dith(g,a,b,y0,H,...p);R(g,a,y0,b-a,1,'#c8f4ff');for(let i=0;i<22;i++){const x=a+2+(i*31+fr*3)%(b-a-8),y=y0+4+i*2.2;if(y<H-1){R(g,x,y,5,1,'#c8f4ff');R(g,x+5,y+1,3,1,'#c8f4ff')}}};
const steg=(g,a,b,y)=>{obj(g,h=>{R(h,a,y,b-a,8,'#b8783c');for(let x=a;x<b;x+=6)R(h,x,y,1,8,'#7a4524');R(h,a,y,b-a,1,'#e8b070');for(let x=a+3;x<b-3;x+=15)R(h,x,y+8,4,9,'#7a4524')});obj(g,h=>{for(let x=a+5;x<b-4;x+=16){R(h,x,y-5,4,6,'#6b6f85');R(h,x,y-6,4,2,'#d8dce8')}})};
const leucht=(g,x,y,h0,c,fr)=>obj(g,h=>{for(let i=0;i<h0;i++){const w=6+i/h0*5;R(h,x-w/2,y-h0+i,w,1,(i/9|0)%2?c[1]:'#fff');R(h,x+w/2-2,y-h0+i,2,1,(i/9|0)%2?c[0]:'#b8bcd0')}R(h,x-5,y-h0-1,10,2,'#6b6f85');R(h,x-3,y-h0-8,6,7,fr?'#fff6b0':'#ffd21f');poly(h,[[x-5,y-h0-8],[x,y-h0-13],[x+5,y-h0-8]],c[1])});
/* Berg: Lichtseite links, Schatten rechts, Schneekappe */
const berg=(g,x0,x1,sx,sy,y,p,snow=.35)=>obj(g,h=>{for(let i=0;i<=y-sy;i++){const t=i/(y-sy),n=(Math.sin(i/4)*2+Math.sin(i/9)*2)*Math.min(1,i/40),l=sx+(x0-sx)*t+n,r=sx+(x1-sx)*t-n,m=sx+Math.sin(i/6)*3*Math.min(1,i/25)+(x1-sx)*t*.12;R(h,l,sy+i,r-l,1,p[1]);R(h,m,sy+i,r-m,1,p[0]);R(h,l,sy+i,2,1,p[2]);if(i%7<2)R(h,l+(m-l)*.45,sy+i,3,1,p[2]);if(i%6<2)R(h,m+(r-m)*.5,sy+i,2,1,p[1]);
  const e=(y-sy)*snow;for(let x=Math.round(l);x<r;x++)if(i<e+Math.sin(x/2)*3+Math.sin(x/5)*3)R(h,x,sy+i,1,1,x<m?'#fff':'#b8cce8')}},'#3a3448');
const fall=(g,x,y,w,h0,fr)=>obj(g,h=>{R(h,x,y,w,h0,'#5cc0f0');for(let i=0;i<w;i+=2)for(let q=(i*5+fr*3)%6;q<h0;q+=6)R(h,x+i,y+q,1,3,'#e8faff');R(h,x-2,y+h0-3,w+4,3,'#fff')},'#1468c0');
const pflaster=(g,a,b,y0,c1,c2)=>{for(let y=y0;y<H;y++)for(let x=a;x<b;x++)R(g,x,y,1,1,(y%6==0||(x+(y/6|0)*5)%10==0)?c1:c2)};
const weg=(g,x,y0,w,c1='#f4d890',c2='#d0a860')=>{for(let y=y0;y<H;y++){const o=Math.sin(y/9)*3;R(g,x+o-w/2,y,w,1,c1);if(y%5==0)R(g,x+o-w/2+2+y%4,y,2,1,c2)}};
const lampe=(g,x,y)=>obj(g,h=>{R(h,x,y-12,1,12,'#6b6f85');ball(h,x+.5,y-14,2.5,2.5,'#fff6b0')});
const hoehle=(g,x,y,r)=>obj(g,h=>{ball(h,x,y-r*.5,r,r,'#2a1c28');R(h,x-r,y-r*.5,r*2+1,r*.5+1,'#2a1c28')},'#4a3020');
const pilz=(g,x,y,c)=>obj(g,h=>{R(h,x-1,y-4,3,4,'#f8ecc8');ball(h,x+.5,y-5,4,3,c);R(h,x-1,y-7,1,1,'#fff');R(h,x+2,y-6,1,1,'#fff')});
const segel=(g,x,y,c,fr)=>obj(g,h=>{y+=fr;R(h,x,y-24,1,20,'#7a4524');poly(h,[[x+2,y-23],[x+13,y-6],[x+2,y-6]],'#fff');poly(h,[[x-1,y-20],[x-9,y-6],[x-1,y-6]],c[2]);poly(h,[[x-12,y-4],[x+15,y-4],[x+11,y+2],[x-8,y+2]],c[1]);R(h,x-11,y-4,25,1,c[2])});
const fahne=(g,x,y,fr,c)=>{R(g,x,y,1,15,INK);poly(g,fr?[[x+1,y],[x+8,y+2],[x+1,y+6]]:[[x+1,y+1],[x+8,y+4],[x+1,y+6]],c)};
const treppe=(g,x,y0,y1,w)=>{obj(g,h=>{for(let y=y0;y<y1;y+=3){R(h,x,y,w,2,'#f4ecd8');R(h,x,y+2,w,1,'#a89878')}});for(let y=y1;y<H;y++)R(g,x+1,y,w-2,1,y%4?'#f4d890':'#d0a860')};
/* Siegeshalle in Regionsfarben */
const halle=(g,x,y,c,kuppel)=>obj(g,h=>{if(kuppel)ball(h,x+27,y-32,19,17,c);R(h,x+3,y-30,48,30,'#f0f0fa');R(h,x+41,y-30,10,30,'#b8b8d4');if(kuppel){R(h,x+3,y-32,48,3,c[0]);R(h,x+26,y-54,2,6,'#ffd21f')}else{poly(h,[[x-2,y-29],[x+7,y-44],[x+47,y-44],[x+56,y-29]],c[1]);poly(h,[[x+38,y-44],[x+47,y-44],[x+56,y-29],[x+42,y-29]],c[0]);R(h,x+7,y-44,40,1,c[2]);poly(h,[[x+13,y-43],[x+27,y-58],[x+41,y-43]],'#ffd21f')}ball(h,x+27,y-(kuppel?38:48),3,3,'#fff');
  for(const q of[5,13,38,46]){R(h,x+q,y-27,4,27,'#fff');R(h,x+q+3,y-27,1,27,'#9c9cc0');R(h,x+q-1,y-28,6,2,'#d8d8ec');R(h,x+q-1,y-2,6,2,'#d8d8ec')}R(h,x+20,y-20,15,20,'#5b2f18');R(h,x+21,y-19,6,19,'#a8622e');R(h,x+28,y-19,6,19,'#a8622e');R(h,x+20,y-23,15,2,'#ffd21f')});
const PUR=['#5a2f8c','#8c54cc','#c49cf4'],TUR=['#157a80','#38b8c0','#98f0ec'],GELB=['#a86a1c','#e8a83c','#ffd888'],GRS=['#4aa838','#78cc50','#b0ec78','#2c7a30'],DUN=['#1a5a34','#2b8048','#58a860','#124a24'],SAND=['#c8a058','#ecd090','#fff0c0','#a07838'],SCHNEE=['#a8c0dc','#e4f0fa','#ffffff','#7890b0'];
const boden=(g,o,y,p,s)=>hill(g,[[o-1,y+3],[o+33,y],[o+68,y+3]],p,s);
const himmel=(g,a,b,c,w)=>{dith(g,0,W,0,60,a,b);dith(g,0,W,60,120,b,c);for(const[x,y,s]of w)cloud(g,x,y,s)};

function johto(fr){const c=cv(),g=G(c),HER=['#a84a18','#e8842c','#ffc060'],AHO=['#8e1f2c','#d8452c','#ff9258'],GR=['#7a9434','#a8c04c','#d4e47c','#506a20'];let o;
  himmel(g,'#5a8ce8','#a8c8f8','#ffe8c8',[[22,26+fr,.8],[98,18,.9],[176,34+fr,.8],[262,20,.7]]);
  hill(g,[[0,96],[50,82],[110,98],[170,80],[230,98],[290,86],[399,92]],['#c89868','#dcb488','#f0d0a8','#b08050'],3);
  // 1 Neuborkia: kleines Dorf am Wasser
  meer(g,0,16,112,fr);hill(g,[[12,122],[22,107],[68,107]],GR,1);baum(g,31,108,.6,HER);baum(g,60,108,.6,AHO);
  haus(g,17,128,22,12,TUR);haus(g,43,126,22,12,TUR);weg(g,40,128,7);haus(g,46,154,20,12,['#5c6070','#9aa0b4','#d4d8e4'],{r:9,door:3});zaun(g,18,142,3);schild(g,24,157);baum(g,16,160,.5,HER);flower(g,36,163,'#fff');segel(g,5,134,RED,fr);
  // 2 Steineichenwald: alte runde Bäume, kleiner Holzschrein
  o=67;boden(g,o,110,DUN,4);const EI=['#0f4a2c','#1f7040','#4c9c50'];for(let i=0;i<4;i++)baum(g,o+8+i*17,112+i%2*4,1.25,EI,'#08281a');for(let i=0;i<4;i++)baum(g,o+i*20+3,127+i%2*3,.95,['#17583a','#2c8450','#6cb860'],'#08281a');
  boden(g,o,130,DUN,7);weg(g,o+34,138,9,'#c8b078','#98804c');obj(g,h=>{R(h,o+27,126,14,12,'#a8622e');R(h,o+31,129,6,9,'#4a2814');poly(h,[[o+22,127],[o+34,115],[o+46,127]],'#8a5c34');R(h,o+22,126,25,2,'#5b2f18');R(h,o+33,113,3,3,'#ffd21f');R(h,o+25,138,18,2,'#c98745')});gras(g,o+3,146,3,3,fr);gras(g,o+45,146,3,3,fr+1);pilz(g,o+24,156,'#c98745');
  // 3 Ebenholz City: Bergstadt mit Drachenhöhle und See
  o=133;fels(g,o,o+68,62,60,['#5c4a58','#8c7488','#c0a8bc'],2);fels(g,o,o+68,86,40,['#5c4a58','#8c7488','#c0a8bc'],9);hoehle(g,o+48,112,8);obj(g,h=>{poly(h,[[o+36,97],[o+40,86],[o+44,97]],'#fff');poly(h,[[o+53,97],[o+57,86],[o+61,97]],'#fff')});
  boden(g,o,113,['#707c50','#98a868','#c4d08c','#4c5834'],2);haus(g,o+3,127,24,13,['#2c3450','#4c5c88','#8ca0d0'],{wall:GRA,r:12});dith(g,o+30,o+68,118,136,'#4cc0e8','#1c78c0');R(g,o+30,118,38,1,'#e0faff');for(let i=0;i<5;i++)R(g,o+33+i*7+fr*2,122+i%3*4,4,1,'#c8f4ff');pflaster(g,o,o+67,138,'#988c94','#c4b8bc');haus(g,o+38,160,25,13,['#2c3450','#4c5c88','#8ca0d0'],{wall:GRA,r:11,sign:'#dc3b3b'});stein(g,o+30,146,4);baum(g,o+13,160,.65,AHO);lampe(g,o+31,160);
  // 4 Oliviana City: Leuchtturm und Hafen
  o=200;meer(g,o,o+68,108,fr);obj(g,h=>{ball(h,o+15,128,17,14,['#6c5c50','#a08c78','#d0c0a4'])});leucht(g,o+15,117,58,RED,fr);segel(g,o+48,128,BLU,fr);haus(g,o+27,143,18,10,ORA,{r:8});boden(g,o,143,SAND,3);steg(g,o+26,o+67,142);palme(g,o+8,161,.7);stein(g,o+22,162,4);obj(g,h=>{R(h,o+46,154,8,8,'#c98745');R(h,o+46,157,8,1,'#7a4524');R(h,o+56,154,8,8,'#c98745');R(h,o+56,157,8,1,'#7a4524')});
  // 5 Dukatia City: Radioturm, Kaufhaus, Hochbahn
  o=267;boden(g,o,130,GELB,0);block(g,o+1,14,54,...[PUR],0,2);block(g,o+48,18,66,RED,0,4);block(g,o+35,13,48,GELB,0,1);
  obj(g,h=>{poly(h,[[o+17,140],[o+22,58],[o+26,58],[o+33,140]],'#c8ccd8');for(let y=64;y<138;y+=8){const w=3+(y-58)*.08;line(h,o+24.5-w,y,o+24.5+w,y+7,1,'#6b6f85');line(h,o+24.5+w,y,o+24.5-w,y+7,1,'#6b6f85')}ball(h,o+24,84,8,5,GELB);R(h,o+15,83,18,2,'#fff');R(h,o+23,44,2,14,'#dc3b3b');R(h,o+22,42,4,3,fr?'#ffe03a':'#ff3d6e')});
  pflaster(g,o,o+67,146,'#a890b0','#dcc8e0');obj(g,h=>{R(h,o,126,67,4,'#8890a8');R(h,o,126,67,1,'#d8dce8');for(let x=o+4;x<o+67;x+=20)R(h,x,130,4,17,'#6b6f85');const t=o+10+fr*2;R(h,t,117,42,9,'#f4f6fa');R(h,t,122,42,2,'#2f6de0');for(let x=t+3;x<t+38;x+=6)R(h,x,119,4,2,'#34506e')});haus(g,o+8,159,18,9,BLU,{r:8});haus(g,o+42,160,20,10,RED,{r:8});lampe(g,o+34,160);
  // 6 Silberberg: großer Schneeberg
  o=333;berg(g,o-8,o+52,o+18,58,140,['#5c6484','#8c98b8','#c8d4e8'],.4);berg(g,o+14,o+86,o+46,28,142,['#646c90','#98a4c8','#d4e0f0'],.5);hoehle(g,o+38,134,7);fels(g,o,W,130,16,['#5c6484','#8c98b8','#c8d4e8'],4);treppe(g,o+30,130,147,16);boden(g,o,148,SCHNEE,5);R(g,o+31,148,14,17,'#c8d4e8');for(const[x,y]of[[8,152],[56,152]])pine(g,o+x,y,.62);for(let i=0;i<12;i++)R(g,o+(i*23+fr*3)%66,30+i*37%95,1,1,'#fff');return c}

function hoenn(fr){const c=cv(),g=G(c),TRO=['#0f7050','#24b070','#88ec90'],ROS=['#b03c78','#f078ac','#ffc0dc'];let o;
  himmel(g,'#18a0e0','#60d4f4','#e0fff4',[[30,18,1],[120,30+fr,.8],[214,20,1.1],[330,14+fr,.7]]);
  hill(g,[[0,104],[60,92],[130,102],[200,96],[399,104]],['#48b8a8','#70d4bc','#a4f0d4','#389888'],3);
  // 1 Wurzelheim: Häuser zwischen dichten Bäumen
  o=0;boden(g,o,105,GRS,1);for(const x of[2,18,34,50,64])baum(g,o+x,110+x%4,.85,TRO);haus(g,o+4,132,24,13,ORA,{wall:['#c89060','#f4d4a0']});haus(g,o+38,132,24,13,ORA,{wall:['#c89060','#f4d4a0']});weg(g,o+33,130,7);haus(g,o+3,159,26,12,TUR,{r:9,sign:'#24b070'});baum(g,o+56,158,.7,TRO);gras(g,o+38,162,2,1,fr);flower(g,o+44,150,'#ff4b3e');flower(g,o+36,146,'#ffc832');schild(g,o+30,146);
  // 2 Blütenburgwald: heller Wald mit Blüten und Pilzen
  o=67;boden(g,o,112,GRS,4);for(let i=0;i<5;i++)baum(g,o+3+i*15.5,112+i%2*4,1.1,i%2?ROS:TRO);for(let i=0;i<4;i++)baum(g,o+i*20+4,129+i%2*3,.9,i==1?ROS:LEAF);boden(g,o,131,['#2c9048','#4cb860','#90e080','#1c6430'],6);weg(g,o+36,133,10,'#e8d8a0','#b89c60');for(const[x,y,q]of[[8,146,'#dc3b3b'],[56,142,'#8c54cc'],[20,160,'#8c54cc'],[60,162,'#dc3b3b']])pilz(g,o+x,y,q);for(let i=0;i<9;i++)flower(g,o+3+i*37%62,150+i*7%14,['#ff8fd0','#fff','#ffc832'][i%3]);gras(g,o+43,152,2,2,fr);for(let i=0;i<8;i++)R(g,o+(i*19+fr*4)%64,70+i*29%70,2,1,'#ffc0dc');
  // 3 Metarost City: Felsen und Firmenhaus
  o=133;fels(g,o,o+68,64,62,['#90583c','#c88858','#f4c088'],1);fels(g,o+3,o+68,88,38,['#90583c','#c88858','#f4c088'],7);boden(g,o,115,['#9c9468','#c8bc88','#ece0b0','#6c6440'],3);block(g,o+30,32,50,['#686c80','#a8acc0','#e4e8f4'],0,3);obj(g,h=>{R(h,o+38,132,16,9,'#8cd8f8');R(h,o+45,132,1,9,'#34506e');R(h,o+34,100,24,5,'#dc3b3b');R(h,o+37,102,18,1,'#fff')});haus(g,o+2,134,23,12,['#6b4030','#a86c4c','#e0a478'],{wall:GRA});pflaster(g,o,o+67,142,'#b89c7c','#e4ccac');haus(g,o+4,163,22,11,['#6b4030','#a86c4c','#e0a478'],{wall:GRA,r:9});stein(g,o+34,156,5);stein(g,o+42,160,3);palme(g,o+58,163,.75);
  // 4 Graphitport City: Strand, Markt, Segelboote
  o=200;meer(g,o,o+68,106,fr,['#30d0e0','#1080c8']);segel(g,o+16,122,RED,fr);segel(g,o+48,118,GELB,1-fr);hill(g,[[o-1,134],[o+30,130],[o+68,138]],SAND,3);obj(g,h=>{R(h,o+42,122,24,18,'#fff');R(h,o+61,122,5,18,'#b8bcd0');poly(h,[[o+40,123],[o+54,113],[o+68,123]],BLU[1]);for(const x of[44,49,54,59])R(h,o+x,126,2,14,'#c8ccd8');R(h,o+51,131,4,9,'#34506e')});
  for(const[x,q]of[[5,RED],[24,GELB]])obj(g,h=>{R(h,o+x+1,146,14,7,'#c98745');R(h,o+x+1,138,1,8,'#7a4524');R(h,o+x+14,138,1,8,'#7a4524');for(let i=0;i<16;i++)R(h,o+x+i,136,1,5,(i>>1)%2?'#fff':q[1]);for(let i=0;i<4;i++)R(h,o+x+2+i*3,144,2,2,['#ff4b3e','#ffc832','#8fdc57'][i%3])});palme(g,o+3,163,.9);palme(g,o+62,164,.85);ball(g,o+44,158,3,3,ROS);R(g,o+18,158,9,4,'#dc3b3b');R(g,o+18,159,9,1,'#fff');
  // 5 Malvenfroh City: bunte Stadt, Spielhalle, Stromleitung
  o=267;boden(g,o,128,GELB,0);block(g,o+2,15,50,TUR,0,2);block(g,o+19,17,72,PUR,0,1);block(g,o+38,13,44,ROS,0,4);block(g,o+52,14,60,GELB,1,3);pflaster(g,o,o+67,142,'#c09858','#f4dca0');
  obj(g,h=>{R(h,o+14,128,38,20,PUR[1]);R(h,o+47,128,5,20,PUR[0]);R(h,o+16,122,34,7,'#1b1b26');for(let i=0;i<8;i++)R(h,o+18+i*4,124,2,3,(i+fr)%2?'#ffe03a':'#ff3d6e');R(h,o+27,136,12,12,'#8cd8f8');R(h,o+32,136,1,12,'#34506e');for(const x of[18,42])R(h,o+x,133,6,6,'#ffe27a')});obj(g,h=>{for(const x of[4,60]){R(h,o+x,112,2,36,'#7a4524');R(h,o+x-3,115,8,2,'#7a4524')}});line(g,o+2,116,o+34,121,1,INK);line(g,o+34,121,o+63,116,1,INK);palme(g,o+8,163,.65);palme(g,o+60,163,.65);lampe(g,o+34,163);
  // 6 Prachtpolis City: weiße Felseninsel, Wasserfall, Blumen
  o=333;meer(g,o,W,100,fr,['#30d0e0','#1080c8']);fels(g,o+2,W,92,42,['#a89ca8','#d8ccd8','#fff8ff'],3);halle(g,o+7,97,TUR,1);fahne(g,o+4,72,fr,'#f078ac');fahne(g,o+61,72,fr,'#f078ac');fels(g,o,W,118,26,['#a89ca8','#d8ccd8','#fff8ff'],8);fall(g,o+6,96,9,48,fr);fall(g,o+54,96,9,48,1-fr);boden(g,o,144,GRS,2);treppe(g,o+27,98,146,15);for(const[x,q]of[[5,'#ff5fa2'],[13,'#fff'],[21,'#ffc832'],[48,'#ffc832'],[56,'#ff5fa2'],[63,'#fff'],[9,'#ffc832'],[52,'#fff']])flower(g,o+x,150+x*5%13,q);return c}

function sinnoh(fr){const c=cv(),g=G(c),KA=['#1c5448','#347c64','#78b490'],WI=['#5c9468','#88bc88','#c0e4b4','#3c6c4c'],KR=['#58648c','#8494bc','#c4d4ec'];let o;
  himmel(g,'#7098d8','#b4d0f0','#f0f4ff',[[16,20,.8],[250,16+fr,.8],[90,14,.7]]);
  berg(g,-20,120,46,56,120,KR,.35);berg(g,60,260,160,30,122,KR,.42);berg(g,210,340,270,62,122,KR,.3);
  // 1 Zweiblattdorf: Häuser um einen Teich
  o=0;boden(g,o,106,WI,1);for(const x of[3,32,64])pine(g,o+x,112,.6);haus(g,o+4,126,23,12,BLU);haus(g,o+39,126,23,12,RED);weg(g,o+33,122,6,'#e4d4a8','#b8a070');obj(g,h=>ball(h,o+33,147,19,8,['#2878b8','#4cb0e0','#a8e8fc']),'#4c6c58');for(let i=0;i<4;i++)R(g,o+20+i*7+fr*2,144+i%2*4,4,1,'#e0faff');zaun(g,o+2,136,3);schild(g,o+54,140);flower(g,o+6,160,'#fff');flower(g,o+60,160,'#8cb8ff');gras(g,o+8,162,2,1,fr);pine(g,o+60,160,.4);
  // 2 Ewigwald: dunkler Nebelwald mit moosigem Stein
  o=67;boden(g,o,110,['#1c4840','#2c6454','#4c8c70','#10302c'],4);const T=(x,y,s)=>pine(g,o+x,y,s);for(let i=0;i<6;i++)T(3+i*12.5,112+i%2*4,1.15);for(let i=0;i<5;i++)T(8+i*13.5,128+i%2*3,.9);boden(g,o,130,['#24584c','#3c7c64','#6cac84','#14382c'],6);
  obj(g,h=>{ball(h,o+34,141,10,11,GRA);R(h,o+24,143,21,8,GRA[1])},'#38403c');for(const[x,y,w]of[[27,133,9],[25,139,5],[36,136,7],[31,146,8]])R(g,o+x,y,w,3,'#58a860');for(const y of[122,136,154])for(let x=0;x<66;x++)if((x+y+fr*2)%3)R(g,o+x,y+Math.sin(x/8+y)*2,1,1,'#d0e4e8');gras(g,o+2,150,3,2,fr);gras(g,o+47,150,3,2,fr+1);pilz(g,o+52,146,'#8c54cc');weg(g,o+34,153,10,'#a8a080','#78704c');
  // 3 Erzelingen: Bergwerk, Förderband, Lore
  o=133;fels(g,o,o+68,80,50,['#54484c','#84747c','#b8a8ac'],5);hoehle(g,o+16,125,9);obj(g,h=>{R(h,o+5,111,3,15,'#8f5228');R(h,o+25,111,3,15,'#8f5228');R(h,o+3,109,27,4,'#c98745')});boden(g,o,124,['#7c7068','#a89c90','#d0c4b4','#50463e'],3);
  obj(g,h=>{line(h,o+36,132,o+58,98,4,'#6b6f85');line(h,o+36,130,o+58,96,1,'#ffd21f');for(const x of[42,50,57])R(h,o+x,128-(x-36)*1.4,2,(x-36)*1.4+8,'#4c5068')});obj(g,h=>poly(h,[[o+26,140],[o+38,126],[o+50,140]],'#34303c'));for(const[x,y]of[[34,134],[40,131],[42,137]])R(g,o+x,y,2,2,'#706c84');haus(g,o+46,150,20,11,ORA,{wall:GRA,r:9});R(g,o,155,46,2,'#6b6f85');for(let x=0;x<46;x+=6)R(g,o+x,157,3,2,'#7a4524');obj(g,h=>{const x=o+12+fr*2;poly(h,[[x,145],[x+16,145],[x+14,153],[x+2,153]],'#dc3b3b');ball(h,x+8,144,6,3,'#34303c');ball(h,x+4,154,2,2,'#b8bcd0');ball(h,x+12,154,2,2,'#b8bcd0')});stein(g,o+57,162,4);
  // 4 Fleetburg: Kanal mit Zugbrücke, Leuchtturm, Fähre
  o=200;meer(g,o,o+68,108,fr,['#4c9cd8','#204c98']);obj(g,h=>ball(h,o+58,120,13,9,GRA));leucht(g,o+58,114,40,BLU,fr);obj(g,h=>{const y=fr;poly(h,[[o+4,118+y],[o+42,118+y],[o+36,130+y],[o+9,130+y]],'#f4f6fa');R(h,o+8,125+y,30,2,'#dc3b3b');R(h,o+12,109+y,22,9,'#fff');for(let x=14;x<33;x+=5)R(h,o+x,112+y,3,3,'#34506e');R(h,o+20,101+y,6,8,BLU[1]);R(h,o+20,101+y,6,2,INK)});
  for(const x of[0,46])obj(g,h=>{R(h,o+x,136,21,29,'#9ca0b4');R(h,o+x,136,21,3,'#e4e8f4');for(let y=143;y<165;y+=6)R(h,o+x,y,21,1,'#686c84')});haus(g,o+2,137,16,9,RED,{r:7});obj(g,h=>{for(const x of[20,44]){R(h,o+x,120,3,24,'#c03030');R(h,o+x-1,118,5,3,'#ff8266')}R(h,o+20,141,27,4,'#c98745');R(h,o+20,141,27,1,'#f0c088');line(h,o+22,121,o+33,140,1,'#4c5068');line(h,o+45,121,o+34,140,1,'#4c5068')});lampe(g,o+58,152);
  // 5 Jubelstadt: Fernsehsender und Uhr
  o=267;boden(g,o,130,['#8890a8','#b8c0d4','#e4e8f4'],0);block(g,o+1,15,58,BLU,0,2);block(g,o+50,16,50,TUR,0,4);block(g,o+17,32,80,['#7c84a4','#b4bcd8','#ecf0fc'],1,1);obj(g,h=>{R(h,o+20,72,24,15,INK);R(h,o+22,74,20,11,fr?'#38b8f0':'#48c8ff');poly(h,[[o+29,75],[o+37,79],[o+29,84]],'#fff')});pflaster(g,o,o+67,144,'#9ca4bc','#d0d8e8');obj(g,h=>{R(h,o+25,132,16,13,'#34506e');R(h,o+26,133,7,12,'#8cd8f8');R(h,o+34,133,6,12,'#8cd8f8')});haus(g,o+44,161,20,11,BLU,{r:8});obj(g,h=>{R(h,o+12,140,3,22,'#4c5068');ball(h,o+13,137,6,6,'#fff');R(h,o+13,133,1,5,INK);R(h,o+13,137,4,1,INK)});pine(g,o+30,163,.4);lampe(g,o+38,163);
  // 6 Pokémon Liga: Halle über dem Wasserfall, Schnee
  o=333;berg(g,o-4,o+80,o+38,18,110,KR,.55);fels(g,o,W,90,50,KR,3);halle(g,o+7,95,PUR,0);fels(g,o,W,116,30,KR,8);fall(g,o+4,94,11,54,fr);fall(g,o+53,94,11,54,1-fr);boden(g,o,145,SCHNEE,2);treppe(g,o+27,97,146,15);pine(g,o+9,161,.45);pine(g,o+58,161,.45);for(let i=0;i<14;i++)R(g,o+(i*23+fr*3)%66,20+i*37%120,1,1,'#fff');return c}

function einall(fr){const c=cv(),g=G(c),MOD=['#5c6478','#98a4bc','#dce4f0'],WA=['#28603c','#48985c','#98d078'];let o;
  himmel(g,'#5468d0','#a898e8','#ffd0c0',[[40,22,.9],[140,16+fr,.8],[232,30,.7]]);
  hill(g,[[0,100],[70,92],[140,100],[230,94],[399,100]],['#8c7cc0','#a898d8','#c8b8ec','#7868a8'],3);
  // 1 Avenitia: Küstendorf mit modernen Häusern
  o=0;meer(g,0,W,104,fr,['#5c90e8','#3050b0']);hill(g,[[-1,112],[34,108],[56,114],[68,128]],GRS,1);baum(g,5,112,.6,WA);baum(g,46,113,.6,WA);
  const mod=(x,y,w,h0,p)=>obj(g,h=>{R(h,x,y-h0,w,h0,'#fff');R(h,x+w-5,y-h0,5,h0,'#c0c4dc');R(h,x-2,y-h0-3,w+4,4,p[1]);R(h,x-2,y-h0-3,w+4,1,p[2]);R(h,x+3,y-h0+4,w-13,6,'#34506e');R(h,x+4,y-h0+5,w-15,4,'#8cd8f8');R(h,x+w-9,y-9,6,9,p[0])});
  mod(9,132,24,17,TUR);mod(36,140,24,17,RED);weg(g,31,134,7);mod(4,162,25,16,BLU);zaun(g,40,155,4);flower(g,44,162,'#ff5fa2');flower(g,52,163,'#fff');flower(g,37,163,'#ffc832');
  // 2 Ewigenwald: lichter Wald mit Sonnenstrahlen und umgestürztem Stamm
  o=67;boden(g,o,112,DUN,4);for(let i=0;i<5;i++)baum(g,o+2+i*16,113+i%2*4,1.2,WA);for(let i=0;i<3;i++)pine(g,o+12+i*22,130,.9);boden(g,o,131,['#3c8444','#60ac58','#a8dc80','#285c30'],6);for(let y=62;y<150;y++)for(const q of[14,38])for(let x=0;x<8;x++)if((x+y)%3==0)R(g,o+q+x+(y-62)*.16,y,1,1,'#fff6b0');weg(g,o+20,138,9,'#dcc890','#a8905c');obj(g,h=>{R(h,o+34,143,28,8,'#8f5228');R(h,o+34,143,28,2,'#c08048');R(h,o+40,147,14,1,'#5b2f18');ball(h,o+34,147,4,4.5,'#f0c088');ball(h,o+34,147,2,2,'#a8622e')});for(const x of[42,50,57])R(g,o+x,142,5,2,'#8fdc57');pilz(g,o+48,160,'#e8842c');gras(g,o+1,152,2,2,fr);gras(g,o+52,160,2,1,fr);
  // 3 Wendelberg: hoher Schichtberg mit Bahntunnel
  o=133;const BR=['#7c4438','#b4705c','#e8ac8c'];berg(g,o-4,o+76,o+36,26,128,BR,.28);for(let i=0;i<5;i++){const y=66+i*13,w=9+i*6;line(g,o+36-w,y+4,o+36+w,y-3,2,i%2?'#e8ac8c':'#5c3028')}boden(g,o,126,['#8c7468','#b89c8c','#e0c8b4','#5c4840'],3);obj(g,h=>{ball(h,o+36,128,12,12,GRA);R(h,o+24,128,25,12,GRA[1])});hoehle(g,o+36,140,8);R(g,o,142,67,2,'#5c6078');for(let x=0;x<66;x+=6)R(g,o+x,144,4,2,'#7a4524');obj(g,h=>{const x=o+1+fr*2;R(h,x,129,22,12,GELB[1]);R(h,x,137,22,4,GELB[0]);R(h,x+3,131,7,4,'#34506e');R(h,x+12,131,7,4,'#34506e')});stein(g,o+56,140,5);stein(g,o+10,158,5);haus(g,o+42,163,20,10,ORA,{r:8,wall:GRA});pine(g,o+28,162,.4);
  // 4 Marea City: rote Hebebrücke, Kran, Container
  o=200;meer(g,o,o+68,106,fr,['#5c90e8','#3050b0']);obj(g,h=>{for(const x of[6,50]){R(h,o+x,66,4,58,RED[1]);R(h,o+x+8,66,4,58,RED[0]);for(let y=70;y<120;y+=10)R(h,o+x,y,12,2,RED[2])}R(h,o+4,64,60,4,RED[1]);R(h,o,112,67,5,RED[1]);R(h,o,112,67,1,RED[2]);for(let x=0;x<66;x+=6)R(h,o+x,114,3,2,RED[0]);line(h,o+18,68,o+34,111,1,RED[2]);line(h,o+50,68,o+34,111,1,RED[2])});
  obj(g,h=>{const y=fr;poly(h,[[o+6,126+y],[o+56,126+y],[o+51,137+y],[o+11,137+y]],'#34506e');for(let i=0;i<5;i++)R(h,o+13+i*7,120+y-(i%2)*4,6,6+(i%2)*4,[RED,BLU,GELB,TUR,ORA][i][1]);R(h,o+48,115+y,6,11,'#fff')});obj(g,h=>{R(h,o,146,67,19,'#a4a8bc');R(h,o,146,67,2,'#e4e8f4');for(let y=153;y<165;y+=6)R(h,o,y,67,1,'#74788c')});for(const[x,y,p]of[[4,151,BLU],[21,151,GELB],[12,143,RED],[45,151,TUR]])obj(g,h=>{R(h,o+x,y-1,16,8,p[1]);for(let i=1;i<16;i+=3)R(h,o+x+i,y-1,1,8,p[0]);R(h,o+x,y-1,16,1,p[2])});lampe(g,o+40,160);
  // 5 Stratos City: dichte Skyline
  o=267;boden(g,o,126,MOD,0);for(const[x,w,h0,p,a]of[[1,13,92,BLU,0],[50,16,86,PUR,0],[14,12,70,MOD,0],[37,15,106,TUR,1],[25,14,82,GELB,0],[4,15,56,ORA,0],[53,13,58,BLU,0]])block(g,o+x,w,h0,p,a,x);obj(g,h=>{R(h,o+19,120,30,24,MOD[1]);R(h,o+44,120,5,24,MOD[0]);R(h,o+19,120,30,2,MOD[2]);R(h,o+22,124,20,7,INK);for(let i=0;i<5;i++)R(h,o+24+i*4,126,2,3,(i+fr)%2?'#ffe03a':'#38b8f0');R(h,o+30,134,9,10,'#8cd8f8');R(h,o+34,134,1,10,'#34506e')});
  pflaster(g,o,o+67,144,'#686c84','#a4a8bc');R(g,o,151,67,8,'#3c4058');for(let x=2;x<66;x+=10)R(g,o+x,155,5,1,'#ffe27a');obj(g,h=>{const x=o+12+fr*3;R(h,x,150,15,5,'#ffd21f');R(h,x+3,147,8,4,'#ffd21f');R(h,x+4,148,6,2,'#34506e');ball(h,x+3,155,1.6,1.6,INK);ball(h,x+11,155,1.6,1.6,INK)});lampe(g,o+6,150);lampe(g,o+60,150);
  // 6 Pokémon Liga: vier Türme um die Siegeshalle
  o=333;fels(g,o,W,88,40,['#4c4470','#7c70a8','#b8acdc'],3);for(const[x,p]of[[1,PUR],[56,RED]])obj(g,h=>{R(h,o+x,58,10,50,'#dcd4f0');R(h,o+x+7,58,3,50,'#a498c8');R(h,o+x-2,54,14,5,p[1]);R(h,o+x-2,54,14,1,p[2]);R(h,o+x+1,49,8,5,p[0]);for(const y of[66,78,90])R(h,o+x+3,y,3,5,'#ffe27a')});halle(g,o+7,102,['#a86a1c','#ffc832','#fff0a0'],1);for(const[x,p]of[[-1,BLU],[58,GELB]])obj(g,h=>{R(h,o+x,84,10,46,'#dcd4f0');R(h,o+x+7,84,3,46,'#a498c8');R(h,o+x-2,80,14,5,p[1]);R(h,o+x-2,80,14,1,p[2]);R(h,o+x+1,75,8,5,p[0]);for(const y of[92,104,116])R(h,o+x+3,y,3,5,'#ffe27a')});fels(g,o,W,122,26,['#4c4470','#7c70a8','#b8acdc'],8);boden(g,o,147,['#48785c','#6ca47c','#a4d8a4','#305440'],2);treppe(g,o+27,103,148,15);for(const x of[17,50]){obj(g,h=>{R(h,o+x-2,136,6,14,GRA[1]);R(h,o+x-3,134,8,3,GRA[2]);R(h,o+x-1,129,4,5,'#ff9a1f');R(h,o+x-(fr?1:0),126,3,5,'#ffe03a')})}flower(g,o+6,161,'#c49cf4');flower(g,o+60,161,'#c49cf4');return c}

const TON=[27,66,104,142,184,232];
function grau(c){const o=cv(c.width,c.height),g=G(o);g.drawImage(c,0,0);const d=g.getImageData(0,0,o.width,o.height),p=d.data;for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*.86+10,s=TON.reduce((a,b)=>Math.abs(b-l)<Math.abs(a-l)?b:a);p[i]=s;p[i+1]=s+2;p[i+2]=s+3}g.putImageData(d,0,0);return o}
/* kleine Chat-Figuren */
const kid=c=>{const k=cv(15,18),g=G(k);g.translate(1,1);const f=()=>{R(g,3,0,7,3,c[1]);R(g,2,2,9,4,c[1]);R(g,3,1,3,1,c[2]);R(g,1,4,8,1,c[0]);R(g,3,5,7,5,'#ffd9b0');R(g,4,6,1,3,INK);R(g,8,6,1,3,INK);R(g,3,10,7,4,c[1]);R(g,5,10,3,4,c[2]);R(g,2,10,1,3,'#ffd9b0');R(g,10,10,1,3,'#ffd9b0');R(g,3,14,3,2,'#34364a');R(g,7,14,3,2,'#34364a')};f();
  const s=cv(15,18),h=G(s);h.drawImage(k,0,0);h.globalCompositeOperation='source-in';R(h,0,0,15,18,INK);const o=cv(15,18),q=G(o);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])q.drawImage(s,a,b);q.drawImage(k,0,0);return{c:o,g:grau(o)}};
/* Jede Region wird erst gezeichnet, wenn sie gebraucht wird */
const SZ=[scene,johto,hoenn,sinnoh,einall],FR=[],bild=n=>FR[n]=FR[n]||[0,1].map(f=>{const c=SZ[n](f),get=x=>G(x).getImageData(0,0,W,H).data;return{c:get(c),g:get(grau(c))}});
const kids=[RED,LEAF,BLU,['#d08a12','#ffc832','#fff08a'],['#7a1f6a','#c23a9a','#ff8fd0'],['#157a80','#2bc0c4','#90f0e8']].map(kid);
/* v = Farbanteil je Bereich, line = [Bereich, Farbe] für die nasse Kante */
const S6=W/6,side=(i,y)=>i<1?0:i>5?W+9:i*S6+Math.round(Math.sin(y/15+i*2)*3);
/* sp = [x, v, wet]: Links von x gilt schon dieser neue Stand, rechts davon der alte */
function draw(g,v,fr,wet,reg=0,sp=null){const im=g.createImageData(W,H),o=im.data,{c:A,g:B}=bild(reg)[fr],fa=w=>w&&[1,3,5].map(i=>parseInt(w[1].slice(i,i+2),16)),va=v,wa=wet,ca=fa(wet),cb=sp&&fa(sp[2]);let wc=ca;
  for(let y=0;y<H;y++){let r=0;const wl=Math.round(Math.sin(y/9)*4);for(let x=0;x<W;x++){while(r<5&&x>=side(r+1,y))r++;if(sp){const l=x<sp[0]+wl+(y&1?3:0);v=l?sp[1]:va;wet=l?sp[2]:wa;wc=l?cb:ca}const i=(y*W+x)*4,t=v[r]>=1?-9:v[r]<=0?999:Math.round(H*(1-v[r])+Math.sin(x/9+r)*3+Math.sin(x/4+fr*2)),q=y-t,s=q>=0&&(q>5||(x+y)%2==0||q>2)?A:B;
    if(wc&&r==wet[0]&&q>=-1&&q<3){const k=q<0?.25:q==0?1.25:1;for(let n=0;n<3;n++)o[i+n]=Math.min(255,wc[n]*k+(q==0?30:0))}else{o[i]=s[i];o[i+1]=s[i+1];o[i+2]=s[i+2]}o[i+3]=255}}g.putImageData(im,0,0)}
return{W,H,draw,kids,R,ball,poly,line,obj,gras,cloud}
})();
