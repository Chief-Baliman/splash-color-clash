/* Logo „Splash“: selbst gezeichnete Pixelbuchstaben. gross = mit Farbklecks und Untertitel (172 x 96), mit bunt = ganz bunt und ohne Untertitel, sonst nur das Wort (108 x 30). */
const LOGO=(()=>{const G={S:['.#####.','#######','##...##','##.....','######.','.######','.....##','##...##','#######','.#####.'],P:['######.','#######','##...##','##...##','#######','######.','##.....','##.....','##.....','##.....'],L:['##.....','##.....','##.....','##.....','##.....','##.....','##.....','##.....','#######','#######'],A:['.#####.','#######','##...##','##...##','#######','#######','##...##','##...##','##...##','##...##'],H:['##...##','##...##','##...##','##...##','#######','#######','##...##','##...##','##...##','##...##']};
const C=[['#ffd21f','#fff3a6','#d99a00'],['#4fcf62','#b8f5b4','#239242'],['#ff6a4d','#ffc0ab','#c43a26'],['#48b8f7','#c0ebff','#1c7cc4'],['#ff74ba','#ffd0e8','#cc3a86'],['#ff9f3a','#ffdcae','#d06c10']],INK='#16131f';
const BG=172,HG=96,HOCH=[2,0,3,0,2,1],TROPF=[[1,5],[0,8],[5,4],[1,3],[5,7],[0,5]];
function wort(g,x0,y0){const P=new Map(),set=(x,y,c)=>P.set(x+','+y,c);
  [...'SPLASH'].forEach((b,j)=>{const m=G[b],x=x0+j*17,y=y0+HOCH[j],[c,h,d]=C[j],an=(i,k)=>k>=0&&k<20&&i>=0&&i<14&&m[k>>1][i>>1]=='#';
    for(let k=0;k<20;k++)for(let i=0;i<14;i++)if(an(i,k))set(x+i,y+k,!an(i,k-1)||(!an(i-1,k)&&k<12)?h:!an(i,k+1)||!an(i+1,k)?d:c);
    const[t,l]=TROPF[j];for(let k=0;k<l;k++){set(x+t,y+20+k,c);set(x+t+1,y+20+k,d)}set(x+t,y+19,c);set(x+t+1,y+19,c);if(l>4){set(x+t-1,y+18+l,c);set(x+t+2,y+18+l,d)}});
  g.fillStyle=INK;for(const k of P.keys()){const[x,y]=k.split(',').map(Number);g.fillRect(x-2,y-1,5,4);g.fillRect(x-1,y-2,3,6)}
  for(const[k,c]of P){const[x,y]=k.split(',').map(Number);g.fillStyle=c;g.fillRect(x,y,1,1)}}
/* Klecks: links bunt, rechts noch grau, wie die Welt im Spiel */
const ARM=[[-172,69,6],[-150,62,4],[-128,49,7],[-104,38,4],[-82,38,6],[-58,42,4],[-38,61,7],[-16,72,5],[8,72,7],[28,68,4],[46,58,6],[72,43,4],[96,42,6],[122,49,5],[146,62,7],[166,71,4]],TR=[[10,20,4],[5,33,2],[160,14,4],[166,25,2],[8,82,3],[161,80,4],[52,7,2],[113,8,3],[167,66,2]];
function klecks(g,cx,cy,bunt){const b=ARM.flatMap(([w,l,r])=>{const c=Math.cos(w*Math.PI/180),s=Math.sin(w*Math.PI/180)*.92;return[[cx+c*l,cy+s*l,r],[cx+c*(l-r*1.7),cy+s*(l-r*1.7),r*.62]]}),
  innen=(x,y)=>{for(const[a,c,r]of TR)if((x-a)**2+(y-c)**2<=r*r+1)return true;let f=.8/(((x-cx)/60)**2+((y-cy)/31)**2+.001);f=f**2;for(const[a,c,r]of b)f+=(r*r/((x-a)**2+(y-c)**2+.01))**1.5;return f>=1},
  M=Array.from({length:HG},(_,y)=>Array.from({length:BG},(_,x)=>innen(x,y))),an=(x,y)=>M[y]&&M[y][x];
  const F=[['#6f3fdc','#9c78f7','#5429b8'],['#858794','#aeb0bb','#676975']];
  for(let y=0;y<HG;y++)for(let x=0;x<BG;x++){let c=null;if(an(x,y)){const k=cx+22+Math.sin(y/6)*4,f=F[!bunt&&(x>k||(x>k-5&&(x+y)%2))?1:0];c=!an(x,y-2)||!an(x-1,y-1)?f[1]:!an(x,y+2)||!an(x+1,y+1)?f[2]:f[0]}else{for(let i=-2;i<3&&!c;i++)for(let j=-2;j<3;j++)if(i*i+j*j<6&&an(x+i,y+j)){c=INK;break}}if(c){g.fillStyle=c;g.fillRect(x,y,1,1)}}}
return(cv,gross,bunt)=>{cv.width=gross?BG:108;cv.height=gross?HG:30;const g=cv.getContext('2d');if(!gross)return wort(g,4,2);klecks(g,86,46,bunt);wort(g,36,bunt?32:22);if(bunt)return;
  /* Untertitel mit harter Kante, damit die Schrift pixelig bleibt */
  const t=document.createElement('canvas');t.width=BG;t.height=12;const h=t.getContext('2d',{willReadFrequently:true});h.font='8px "Press Start 2P",monospace';h.textAlign='center';h.textBaseline='top';h.fillStyle='#fff';h.fillText('a Color Clash Game',87,2);const D=h.getImageData(0,0,BG,12).data,px=[];for(let y=0;y<12;y++)for(let x=0;x<BG;x++)if(D[(y*BG+x)*4+3]>110)px.push([x,y+57]);
  g.fillStyle=INK;for(const[x,y]of px)g.fillRect(x-2,y-2,5,5);g.fillStyle='#fff';for(const[x,y]of px)g.fillRect(x,y,1,1)}})();
