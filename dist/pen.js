/* Inkwell. The writing line runs from y=0 (waist) to y=100 (baseline).
   Every stroke is a sequence of Bézier curves. The third value of a
   knot is pressure for a pointed pen. The broad edge keeps its angle. */
const Pen=(()=>{
const S=(x,y,w,...segments)=>({x,y,w,segments});
const L=(x,y,w=0)=>[x,y,w];
const C=(a,b,c,d,x,y,w=0)=>[a,b,c,d,x,y,w];
const shift=(s,dx)=>S(s.x+dx,s.y,s.w,...s.segments.map(t=>t.map((z,i)=>i%2||i==t.length-1?z:z+dx)));
const dot=(x,y)=>S(x,y,0.64,L(x,y+9,.68));
const lead=(x=6,y=29)=>S(-57,100,0,C(-29,94,-7,y+16,x,y));
const bowl=()=>S(65,23,0,C(64,9,54,0,39,0),C(19,0,7,20,7,50,1),C(7,82,19,100,37,100),C(56,100,65,81,65,62),L(65,23));
const round=()=>S(41,0,0,C(20,0,7,20,7,50,1),C(7,82,20,100,40,100),C(62,100,74,74,74,50),C(74,20,64,0,41,0));
const turn=(x=8,y=0,tail=67)=>S(x,y,1,L(x,68,1),C(x,89,x+6,100,x+20,100),C(x+36,100,x+tail-9,66,x+tail,53));
const arch=(x=7)=>S(x,54,0,C(x+6,26,x+16,0,x+37,0),C(x+51,0,x+60,9,x+60,32,1),L(x+60,74,1),C(x+60,92,x+68,100,x+79,100),C(x+91,100,x+108,73,x+119,53));
const loop=(x=9)=>S(x,-14,0,C(x-32,-30,x-53,-100,x-24,-100),C(x-5,-100,x,-68,x,-36,1),L(x,100,1));
const downloop=(x=72,y=0)=>S(x,y,1,L(x,135,1),C(x,173,x-10,200,x-30,200),C(x-64,200,x-55,141,x,110),C(x+25,96,x+49,71,x+60,53));
const up=()=>S(-49,100,0,C(-34,87,-11,21,8,0));
const stem=(x=8,y=0)=>S(x,y,1,L(x,100,1));
const asc=()=>S(-50,100,0,C(-27,79,-11,38,9,-14));
const hook=(x=8)=>S(x,0,0,C(x+2,32,x-12,55,x+8,54),C(x+19,53,x+28,32,x+39,20));
const openOval=()=>S(63,21,.75,C(64,9,52,0,39,0),C(19,0,7,19,7,50,1),C(7,81,19,100,39,100),C(60,100,77,68,87,53));
const p={
a:[lead(),bowl(),turn(72)],
b:[asc(),loop(),S(9,52,0,C(19,21,26,0,43,0),C(59,0,70,23,70,50,.95),C(70,79,57,100,32,100),C(18,100,9,91,9,76),C(9,47,43,63,55,65),C(71,69,91,66,104,51))],
c:[lead(),openOval()],
d:[lead(),bowl(),turn(72,-94)],
e:[lead(),S(9,56,0,C(51,51,69,35,65,15),C(63,4,54,0,41,0),C(15,0,7,27,7,51,1),C(7,79,18,100,38,100),C(58,100,78,71,89,53))],
f:[asc(),S(9,-14,0,C(-21,-25,-41,-100,-14,-100),C(5,-100,9,-66,9,-36,1),L(9,160,1),C(9,193,26,205,39,187),C(54,166,35,126,9,99),C(31,99,49,74,63,53))],
g:[lead(),bowl(),downloop()],
h:[asc(),loop(),arch(9)],
i:[up(),turn(),dot(9,-40)],
j:[up(),downloop(8),dot(9,-40)],
k:[asc(),loop(),S(9,56,0,C(25,23,37,0,59,0),C(85,0,79,45,17,51)),S(20,51,0,C(57,46,56,65,62,80,.95),C(67,94,72,100,82,100),C(98,100,112,71,125,53))],
l:[asc(),S(9,-14,0,C(-23,-29,-44,-100,-15,-100),C(4,-100,9,-68,9,-36,1),L(9,68,1),C(9,90,16,100,30,100),C(44,100,64,71,76,53))],
m:[up(),stem(),S(8,55,0,C(16,26,25,0,44,0),C(60,0,67,9,67,32,1),L(67,100,1)),arch(67)],
n:[up(),stem(),arch(8)],
o:[lead(),round(),hook(69)],
p:[up(),S(8,-10,1,L(8,191,1)),S(8,55,0,C(15,31,24,0,48,0),C(67,0,74,24,74,48,1),C(74,81,61,100,37,100),C(7,100,14,67,48,78),C(70,85,90,72,107,53))],
q:[lead(),bowl(),S(72,0,1,L(72,152,1),C(72,194,90,207,101,187),C(115,160,96,123,72,100),C(97,98,118,66,127,53))],
r:[S(-47,100,0,C(-24,88,5,21,11,0)),S(11,0,0,C(-13,39,42,26,59,5),C(39,27,32,44,32,65,1),C(32,92,43,100,56,100),C(71,100,89,72,99,53))],
s:[S(-40,100,0,C(-9,72,7,23,21,0)),S(21,0,0,C(19,23,46,41,46,63,1),C(46,84,35,100,15,100),C(-5,100,-19,84,-5,74,.64)),S(26,98,0,C(54,92,68,73,81,53))],
t:[up(),turn(8,-55),S(-21,1,0,L(41,1))],
u:[up(),turn(8,0,62),turn(70)],
v:[S(-39,100,0,C(-32,79,-13,0,8,0),C(19,0,23,8,23,28,1),L(23,67,1),C(23,86,29,100,46,100),C(70,100,84,46,79,0)),hook(79)],
w:[up(),turn(8,0,62),S(70,0,1,L(70,66,1),C(70,92,80,100,94,100),C(120,100,130,44,127,0)),hook(127)],
x:[S(-32,75,0,C(-17,48,-12,0,10,0),C(25,0,29,26,37,51,1),C(46,81,50,100,64,100),C(80,100,96,69,109,53)),S(-11,100,0,C(12,93,65,7,83,0))],
y:[up(),turn(8,0,64),downloop()],
z:[S(-45,100,0,C(-36,76,-12,0,18,0),C(41,0,51,17,51,42,1),C(51,81,42,100,20,100),C(-1,100,15,80,37,90)),S(37,90,0,C(68,96,67,131,62,155,1),C(57,182,46,200,21,200),C(-17,200,6,143,59,116),C(84,103,100,70,110,53))]
};
// Capitals, in a restrained round hand
const capstem=(x=12)=>stem(x,-67);
const capoval=()=>S(63,-68,0,C(29,-68,10,-36,10,16,1),C(10,68,30,100,64,100),C(103,100,119,57,119,11,.14),C(119,-40,96,-68,63,-68));
const cross=(x=-12,w=83,y=9)=>S(x,y+9,0,C(x+18,y-12,w-23,y+12,w,y-8));
const roof=(x=-36,w=85)=>S(x,-34,.65,C(x-3,-94,w-42,-42,w,-68));
const capfoot=(x=8,w=105)=>S(x-32,95,0,C(x+2,81,w-9,125,w,68));
const capbow=(x=12)=>S(x-37,-38,0,C(x-26,-61,x+9,-68,x+35,-68),C(x+68,-68,x+81,-54,x+81,-32,.9),C(x+81,0,x+43,17,x,14));
const curl=(x=130)=>S(x,-38,.72,C(x,-62,x-14,-68,x-36,-68),C(x-85,-68,x-111,-25,x-111,22,1),C(x-111,76,x-84,100,x-54,100),C(x-29,100,x-8,82,x,57));
const hookcap=(x=11)=>S(x,-66,1,L(x,49,1),C(x,83,x-10,100,x-32,100),C(x-56,100,x-71,68,x-50,61,.6));
const diagonal=(x,y,a,b,w)=>S(x,y,w,L(a,b,w));
const A=diagonal;
const endSwash=(x,y=-66)=>S(x,y,0,C(x+8,y-8,x+34,y-1,x+24,y+16,.65));
Object.assign(p,{
A:[S(-38,67,0,C(-60,119,-5,109,12,75),L(86,-67)),S(86,-67,0,L(109,69,1),C(112,89,115,100,130,100),C(142,100,151,83,158,66)),cross(21,114,32)],
B:[capstem(),capbow(),S(51,11,0,C(92,9,107,27,107,50,1),C(107,89,76,100,41,100),C(-6,100,-35,69,-3,49,.6))],
C:[curl()],
D:[capstem(),S(-30,-38,0,C(-17,-58,12,-68,37,-68),C(87,-68,118,-46,118,8,1),C(118,69,90,100,35,100),C(-2,100,-36,70,-13,53,.67))],
E:[S(116,-38,.72,C(116,-63,95,-68,70,-68),C(34,-68,14,-52,14,-23,1),C(14,4,45,15,71,5),C(32,4,4,27,4,55,1),C(4,91,36,100,64,100),C(89,100,110,85,119,56))],
F:[hookcap(27),roof(-33,114),cross(4,87)],
G:[curl(),downloop(100,32)],
H:[capstem(),turn(109,-67),cross(-9,130,16),roof(-32,46)],
I:[hookcap(22),roof(-36,79)],
J:[roof(-42,80),downloop(23,-65)],
K:[capstem(),roof(-31,47),S(126,-55,.7,C(110,-103,62,-3,12,16)),S(33,5,0,C(78,-4,80,30,88,67,1),C(94,101,121,117,144,62))],
L:[S(84,-28,.6,C(96,-53,80,-68,58,-68),C(28,-68,19,-44,19,4,1),C(19,58,22,100,-16,100),C(-41,100,-36,72,-11,79),C(25,88,91,130,117,59)),cross(-12,60)],
M:[roof(-40,17),A(15,-65,4,100,0),A(15,-65,65,94,.88),A(65,94,143,-66,0),turn(143,-66)],
N:[roof(-48,12),A(12,-62,5,100,0),A(12,-62,113,100,1),A(113,100,113,-64,0),endSwash(113)],
O:[capoval()],
P:[capstem(),capbow(),capfoot(13,56)],
Q:[capoval(),S(16,106,0,C(43,49,102,156,153,95))],
R:[capstem(),capbow(),S(37,13,0,C(80,17,77,43,87,74,1),C(94,104,119,112,139,64))],
S:[S(10,53,.7,C(-8,84,22,100,48,100),C(88,100,101,76,101,57,.3),C(101,39,76,29,55,15,1),C(34,1,14,-12,14,-30,.35),C(14,-51,37,-68,66,-68),C(101,-68,118,-43,100,-26,.67))],
T:[roof(-54,106),turn(33,-63)],
U:[roof(-35,15),S(13,-65,1,L(13,54,1),C(13,90,27,100,50,100),C(87,100,109,60,109,14)),turn(109,-67)],
V:[roof(-44,10),S(10,-63,1,L(50,100,.15)),S(50,100,0,C(58,86,161,-77,108,-65,.6))],
W:[roof(-37,7),A(7,-62,34,100,.96),A(34,100,85,-63,0),A(85,-63,112,100,1),S(112,100,0,C(122,75,216,-87,162,-65,.6))],
X:[S(-36,-19,0,C(-30,-58,3,-84,20,-55,.35),L(98,78,.93),C(108,104,140,114,154,63)),S(-24,83,.7,C(-11,137,101,-94,135,-65))],
Y:[roof(-36,12),S(12,-64,1,L(12,-4,1),C(12,34,32,47,52,47),C(81,47,105,10,105,-16)),downloop(105,-64)],
Z:[roof(-12,112),A(112,-68,0,96,.8),capfoot(23,115),cross(24,88,11)]
});
const pointedStrokes={
'Entrance':[up()],'Downstroke':[stem()],'Underturn':[turn()],'Overturn':[S(-43,100,0,C(-29,54,-21,0,3,0),C(18,0,26,11,26,34,1),L(26,100,1))],
'Oval':[round()],'Compound curve':[arch()],'Ascender':[loop()],'Descender':[downloop()]
};
// Italic. Centerlines sit half a pen edge inside the writing lines.
const edge=(x,y,a,b)=>A(x,y,a,b,0);
const shaft=(x=7,top=7,bottom=93)=>edge(x,top,x,bottom);
const foot=(x=7,top=7)=>S(x,top,0,L(x,81),C(x,98,x+9,96,x+24,83));
const leftO=()=>S(44,6,0,C(14,7,5,27,5,56),C(5,82,14,94,33,94));
const rightO=()=>S(44,6,0,C(66,7,73,21,73,46),C(73,74,58,92,33,94));
const formA=()=>S(67,11,0,C(25,-5,7,22,7,58),C(7,101,26,110,68,62));
const shoulder=(x=7)=>S(x,42,0,C(x+22,12,x+60,-15,x+60,32),L(x+60,83),C(x+60,95,x+67,97,x+80,83));
const bowlB=()=>S(7,38,0,C(39,-1,71,-11,71,42),C(71,79,50,104,7,90));
const idot=()=>shaft(7,-32,-20);
const italic={
a:[formA(),foot(68)],
b:[shaft(7,-68),bowlB()],
c:[S(61,18,0,C(28,-10,5,22,5,55),C(5,106,36,102,67,76))],
d:[formA(),foot(68,-68)],
e:[S(5,61,0,C(35,52,62,39,62,23),C(62,-3,5,-2,5,55),C(5,102,34,104,68,75))],
f:[S(53,-62,0,C(35,-75,8,-68,8,-22),L(8,112),C(8,146,1,164,-26,159)),edge(-11,9,42,9)],
g:[formA(),S(68,7,0,L(68,114),C(68,154,36,175,3,152))],
h:[shaft(7,-68),shoulder()],
i:[foot(),idot()],
j:[S(7,7,0,L(7,123),C(7,156,-13,171,-37,155)),idot()],
k:[shaft(7,-68),edge(66,4,9,58),S(35,35,0,C(56,85,55,110,83,82))],
l:[foot(7,-68)],
m:[shaft(),S(7,42,0,C(29,12,63,-15,63,32),L(63,93)),shoulder(63)],
n:[shaft(),shoulder()],
o:[leftO(),rightO()],
p:[shaft(7,7,162),bowlB()],
q:[formA(),shaft(68,7,162)],
r:[shaft(),S(7,47,0,C(27,13,44,0,57,10))],
s:[S(62,16,0,C(42,-3,8,9,8,27),C(8,52,62,49,62,72),C(62,91,29,105,6,81))],
t:[S(9,-40,0,L(9,74),C(9,100,23,99,48,79)),edge(-12,8,44,8)],
u:[S(7,7,0,L(7,70),C(7,107,37,97,68,59)),foot(68)],
v:[edge(4,7,36,93),edge(77,7,36,93)],
w:[edge(4,7,31,93),edge(66,7,31,93),edge(66,7,93,93),edge(128,7,93,93)],
x:[edge(6,7,66,93),edge(67,7,4,93)],
y:[edge(5,7,40,94),S(78,7,0,L(30,123),C(14,159,1,166,-22,155))],
z:[edge(5,7,72,7),edge(72,7,3,93),edge(3,93,75,93)]};
const v=(x=7)=>shaft(x,-48);
const bar=(x=7,end=99,y=-48)=>edge(x,y,end,y);
const archD=(x=7)=>S(x,-48,0,C(85,-48,110,-34,110,21),C(110,72,78,93,x,93));
const archB=()=>S(7,-48,0,C(50,-48,88,-54,88,-18),C(88,11,53,17,7,17));
const sideC=()=>S(109,-34,0,C(52,-76,5,-28,5,28),C(5,87,61,112,111,79));
const bigO=[S(62,-48,0,C(26,-48,5,-17,5,27),C(5,68,24,93,59,93)),S(62,-48,0,C(103,-48,118,-14,118,17),C(118,63,96,93,59,93))];
const legU=()=>S(7,-48,0,L(7,47),C(7,111,107,108,107,48),L(107,-48));
Object.assign(italic,{
A:[edge(61,-48,4,93),edge(61,-48,113,93),bar(24,93,44)],
B:[v(),archB(),S(7,17,0,C(53,17,96,12,96,53),C(96,91,59,93,7,93))],
C:[sideC()],
D:[v(),archD()],
E:[v(),bar(),bar(7,76,17),bar(7,99,93)],
F:[v(),bar(),bar(7,81,20)],
G:[sideC(),bar(67,108,27),shaft(108,27,80)],
H:[v(),v(114),bar(7,114,19)],
I:[v(31),bar(1,61),bar(1,61,93)],
J:[S(65,-48,0,L(65,51),C(65,96,30,106,6,76)),bar(29,98)],
K:[v(),edge(106,-48,7,42),edge(42,11,110,93)],
L:[v(),bar(7,99,93)],
M:[v(),edge(7,-48,67,83),edge(129,-48,67,83),v(129)],
N:[v(),edge(7,-48,114,93),v(114)],
O:bigO,
P:[v(),S(7,-48,0,C(51,-48,99,-55,99,-11),C(99,32,46,29,7,29))],
Q:[...bigO,S(51,75,0,C(85,68,113,140,149,102))],
R:[v(),archB(),edge(43,16,103,93)],
S:[S(93,-30,0,C(65,-65,8,-46,8,-13),C(8,22,95,26,95,59),C(95,99,37,106,6,74))],
T:[bar(1,111),v(56)],
U:[legU()],
V:[edge(5,-48,57,93),edge(116,-48,57,93)],
W:[edge(5,-48,46,93),edge(88,-48,46,93),edge(88,-48,129,93),edge(172,-48,129,93)],
X:[edge(5,-48,114,93),edge(114,-48,5,93)],
Y:[edge(5,-48,59,25),edge(114,-48,59,25),shaft(59,25,93)],
Z:[bar(2,108),edge(108,-48,0,93),bar(0,110,93)]});
const flatStrokes={
'Vertical':[shaft()],'Horizontal':[bar(0,105,45)],'Hairline':[edge(97,6,9,94)],'Diagonal':[edge(9,7,94,93)],
'Foot':[foot()],'Arch':[shoulder()],'Oval':[leftO(),rightO()],'Bowl':[formA()]};
const strokes=[pointedStrokes,flatStrokes];
const books=[p,italic];
const widths={a:72,b:71,c:65,d:72,e:66,f:24,g:72,h:69,i:8,j:8,k:70,l:9,m:127,n:68,o:74,p:74,q:72,r:40,s:48,t:8,u:70,v:78,w:127,x:69,y:72,z:51};
const point=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3;
const rnd=x=>Math.round(x*100)/100;
function trace(s,flat){
 let {x,y,w}=s, pts=[],len=0;
 const add=(x,y,p)=>{
   const X=x+(100-y)*(flat?.15:.70), prev=pts.at(-1);
   if(prev) len+=Math.hypot(X-prev.x,y-prev.y);
   pts.push({x:X,y,w:p,len});
 };
 add(x,y,w);
 for(const seg of s.segments){
   const [u,v,z]=seg.slice(-3);
   const [a,b,c,d]=seg.length===7?seg:[(2*x+u)/3,(y*2+v)/3,(x+2*u)/3,(y+2*v)/3];
   const n=Math.ceil((Math.hypot(x-a,y-b)+Math.hypot(a-c,b-d)+Math.hypot(u-c,v-d))*.44)+2;
   for(let i=1;i<=n;i++){
     const t=i/n;
     add(point(x,a,c,u,t),point(y,b,d,v,t),w+(z-w)*(.32*t+.68*t*t*(3-2*t)));
   }
   x=u;y=v;w=z;
 }
 for(let i=0;i<pts.length;i++){
   const u=pts[i-1]||pts[i],v=pts[i+1]||pts[i],p=pts[i];
   const d=Math.hypot(v.x-u.x,v.y-u.y)||1;
   const r=flat?.83:.91, dx=(flat?6.85:p.w*8.7), dy=flat?-6.85:0;
   const nx=(v.y-u.y)/d,ny=(u.x-v.x)/d;
   const k=nx*dx+ny*dy>=0?1:-1;
   p.left=rnd(p.x+nx*r+dx*k)+','+rnd(p.y+ny*r+dy*k);
   p.right=rnd(p.x-nx*r-dx*k)+','+rnd(p.y-ny*r-dy*k);
 }
 return {pts,len,time:Math.max(360,Math.min(3200,len*9.6))};
}
function outline(line,n=line.pts.length){
 let left='',right='';
 for(let i=0;i<n;i++){left+=line.pts[i].left+' ';right=line.pts[i].right+' '+right;}
 return 'M'+left+right+'Z';
}
const cache=new Map();
function model(key,flat=0){
 const id=flat+':'+key;
 if(cache.has(id))return cache.get(id);
 let lines=books[flat][key]||strokes[flat][key];
 if(!lines){
   lines=[];
   let x=0;
   for(const [i,ch] of [...key].entries()){
     let form=books[flat][ch];
     if(!form) continue;
     if(flat){
       const glyph=model(ch,1);
       lines.push(...form.map(l=>shift(l,x)));
       x+=Math.max(...glyph.lines.flatMap(l=>l.pts.map(p=>p.x-.15*(100-p.y))))+33;
     } else {
       // Connect to the next body by easing a hairline into its entry.
       if(i){
         const incoming=form[0];
         const [tx,ty,weight]=incoming.segments[0].slice(-3);
         const last=lines.findLast(l=>[20,51,53].includes(l.segments.at(-1).at(-2)));
         if(last){
           const a=last.segments.at(-2);
           const [ax,ay]=a?a.slice(-3):[last.x,last.y];
           const target=x+tx;
           const joined=C(ax+(target-ax)*.44,ay-4,target-9,ty+Math.min(19,(ay-ty)*.38),target,ty);
           lines[lines.lastIndexOf(last)]=S(last.x,last.y,last.w,...last.segments.slice(0,-1),joined);
           form=form.slice(1);
           if(incoming.segments.length>1)form.unshift(S(tx,ty,weight,...incoming.segments.slice(1)));
         }
       }
       lines.push(...form.map(l=>shift(l,x)));
       x+=(widths[ch]||70)+('ovw'.includes(ch)?48:54);
     }
   }
 }
 const ink=lines.map(l=>trace(l,flat));
 const points=ink.flatMap(l=>l.pts);
 const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
 let time=0;
 ink.forEach(l=>{l.start=time;time+=l.time+300;l.d=outline(l)});
 const result={key,flat,lines:ink,minX:Math.min(...xs),maxX:Math.max(...xs),minY:Math.min(0,...ys),maxY:Math.max(100,...ys),time:time-300};
 if(cache.size>220)cache.clear();
 cache.set(id,result);
 return result;
}
function graphic(m,pad=15){
 const x=m.minX-pad,y=m.minY-pad,w=m.maxX-m.minX+2*pad,h=m.maxY-m.minY+2*pad;
 return '<svg aria-hidden="true" viewBox="'+[x,y,w,h].join(' ')+'" fill="currentColor">'+m.lines.map(l=>'<path d="'+l.d+'"/>').join('')+'</svg>';
}
return {model,graphic,outline,strokes};
})();
