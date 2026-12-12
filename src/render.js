/* 동현워 그림: 16px 칸의 도트 지형·건물·유닛. 원작 그림은 쓰지 않고 모든 그림을 이 파일의 코드로 새로 그린다. */
(function(root){
const {UNITS,BUILDINGS}=root.DH_DATA;
const T=16, PAD=4;
const PAL={
  1:{m:'#c85347',d:'#7e3437',l:'#efa27f'},
  2:{m:'#4b7faa',d:'#2e4b70',l:'#9dc4d7'},
  0:{m:'#9a9b86',d:'#646e61',l:'#d7d6bb'}
};
const C={k:'#302d29',g:'#b9c5c0',G:'#697e7e',w:'#fff0cc',s:'#e6bc91',S:'#b98b69',y:'#e5bc5a',Y:'#9c783b',t:'#b78d55',T:'#715538',
  h:'#ae835b',H:'#6b503a',c:'#dac18b',C:'#ac8e5f',e:'#9eaeb1',E:'#647d84',r:'#574234',b:'#303c3e',o:'#ce884c',n:'#eee2bd',R:'#7e4539',v:'#526164'};

/* ---- 유닛: 몸통 틀 + 덧그림 ----
   글자: m 진영색 · d 진영 어두운색 · l 밝은색 · k 윤곽 · s 피부 · g/G 쇠 · w 흰색 · t/T 나무 · h/H 말 · c/C 낙타 · e/E 코끼리 · y 금 · n 무명천 */
const FOOT=[
'................',
'................',
'......kkkk......',
'.....kHHHHk.....',
'.....kHHHHk.....',
'.....kssssk.....',
'.....ksskSk.....',
'......kssk......',
'.....kmmmmk.....',
'....kmmmmmmk....',
'....kmmmmmmk....',
'....kdmmmmdk....',
'.....kddddk.....',
'.....kdkkdk.....',
'.....kGk.kGk....',
'....kkk..kkk....'];
const HORSE=[
'................',
'................',
'.......kkkk.....',
'......kHHHHk....',
'......kHHHHk....',
'......kssssk....',
'......ksskSk....',
'.......kssk.kk..',
'......kmmmmkhhk.',
'.....kmmmmmkhhhk',
'..kkkkmmmmmkkhhk',
'.khhhhhhhhhhhhk.',
'kkhhhhhhhhhhhk..',
'.khhHhhhhhHhhk..',
'..khk.kk.khk....',
'..kHk....kHk....'];
const CAMEL=[
'................',
'.......kkkk.....',
'......kHHHHk....',
'......kHHHHk....',
'......kssssk....',
'......ksskSk....',
'.......kssk..k..',
'......kmmmmk.kck',
'.....kmmmmmk.kck',
'...kkkmmmmmkkcck',
'..kcccccccccck..',
'.kcccccCCccck...',
'.kcCcccccccCk...',
'..kck....kck....',
'..kck....kck....',
'..kCk....kCk....'];
const ELEPH=[
'.......kkk......',
'......kHHHk.....',
'......ksssk.....',
'.....kmmmmmk....',
'...kkkmmmmmkk...',
'..keeeeeeeeeek..',
'.keeeeeeeeeeeek.',
'keeeeeeeeeeeEeek',
'keeeeeeeeeeeEewk',
'keeeeeeeeeeeEek.',
'keeEeeeeeeEeeke.',
'.keeeeeeeeeeek.k',
'.keek.keek.kek..',
'.keek.keek......',
'.kEEk.kEEk......',
'.kkkk.kkkk......'];
function grid(rows){ return rows.map(r=>r.padEnd(T,'.').slice(0,T).split('')); }
function put(g,list){ for(const [x,y,ch] of list) if(x>=0&&y>=0&&x<T&&y<g.length) g[y][x]=ch; }
function line(x0,y0,x1,y1,ch){ const out=[], n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0)); for(let i=0;i<=n;i++) out.push([Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),ch]); return out; }
function headgear(gr,kind,ox){ // ox: 틀의 머리 왼쪽 x(FOOT 5, HORSE 6)
  const set=(x,y,ch)=>{ if(gr[y]) gr[y][x]=ch; };
  const H=[[1,3],[2,3],[3,3],[4,3],[1,4],[2,4],[3,4],[4,4]], y0=gr._top||3;
  const fill=(ch)=>{ for(const [dx,dy] of H) set(ox+dx,y0+dy-3,ch); };
  if(kind==='helm'){ fill('g'); set(ox+1,y0+1,'G'); set(ox+4,y0,'G'); set(ox+2,y0-2,'k'); set(ox+3,y0-2,'k'); }
  else if(kind==='plume'){ fill('g'); set(ox+4,y0,'G'); set(ox+2,y0-2,'m'); set(ox+3,y0-2,'m'); set(ox+1,y0-2,'m'); set(ox+2,y0-3,'k'); set(ox+1,y0-3,'k'); set(ox+3,y0-3,'k'); }
  else if(kind==='hood'){ fill('m'); set(ox+1,y0+1,'d'); set(ox,y0+2,'k'); set(ox,y0+3,'k'); set(ox+1,y0+2,'m'); set(ox+1,y0+3,'m'); }
  else if(kind==='robe'){ fill('n'); set(ox+1,y0+1,'C'); set(ox,y0+2,'k'); set(ox+1,y0+2,'n'); set(ox+1,y0+3,'n'); }
  else if(kind==='hat'){ fill('c'); set(ox-1,y0+1,'k'); set(ox+5,y0+1,'k'); set(ox-1,y0+1,'c'); set(ox+5,y0+1,'c'); set(ox-2,y0+1,'k'); set(ox+6,y0+1,'k'); }
  else if(kind==='turban'){ fill('w'); set(ox+1,y0+1,'n'); set(ox+3,y0,'n'); set(ox+4,y0+1,'R'); }
  else if(kind==='kabuto'){ fill('b'); set(ox+1,y0+1,'v'); set(ox-1,y0+1,'k'); set(ox+5,y0+1,'k'); set(ox+2,y0-2,'y'); set(ox+3,y0-2,'y'); set(ox+1,y0-3,'k'); set(ox+4,y0-3,'k'); set(ox+1,y0-2,'k'); set(ox+4,y0-2,'k'); }
  else if(kind==='fur'){ fill('h'); set(ox+1,y0+1,'H'); set(ox+4,y0,'H'); set(ox+2,y0-2,'k'); set(ox+3,y0-2,'k'); }
  else if(kind==='hair'){ fill('r'); set(ox+1,y0+1,'r'); set(ox+4,y0+1,'r'); }
  else if(kind==='horned'){ fill('g'); set(ox+4,y0,'G'); set(ox,y0-1,'k'); set(ox-1,y0-2,'w'); set(ox+5,y0-1,'k'); set(ox+6,y0-2,'w'); set(ox+2,y0-2,'k'); set(ox+3,y0-2,'k'); }
  else if(kind==='cap'){ fill('m'); set(ox+4,y0+1,'k'); set(ox+5,y0+1,'k'); }
  else if(kind==='tall'){ fill('w'); set(ox+1,y0-2,'k'); set(ox+2,y0-3,'k'); set(ox+3,y0-3,'k'); set(ox+4,y0-2,'k'); set(ox+2,y0-2,'w'); set(ox+3,y0-2,'w'); set(ox+1,y0+1,'n'); }
}
function crown(gr,ox,y0){ // 영웅의 금관
  for(let i=0;i<6;i++) gr[y0-1][ox+i-0]= i%2? 'y':'k';
  for(let i=0;i<6;i++) gr[y0][ox+i]='y';
  gr[y0][ox-1]='k'; gr[y0][ox+6]='k'; gr[y0-1][ox-1]='.'; gr[y0+1]&&(gr[y0+1][ox+1]='Y');
  gr[y0-2][ox]='k'; gr[y0-2][ox+2]='k'; gr[y0-2][ox+4]='k';
}
// 무기 덧그림(오른손 x≈11, y≈9)
const WEAPON={
  sword: ()=>[...line(12,2,12,8,'w'),[13,3,'g'],[13,4,'g'],[13,5,'g'],[13,6,'g'],[13,7,'g'],[12,1,'k'],[11,9,'y'],[12,9,'y'],[13,9,'y'],[12,10,'s'],[11,10,'k'],[13,10,'k'],[12,11,'t']],
  katana:()=>[...line(14,1,12,9,'w'),[13,0,'k'],[12,10,'s'],[11,10,'b'],[13,10,'b'],[12,11,'b']],
  scim:  ()=>[[11,9,'s'],[12,8,'y'],[13,7,'w'],[14,6,'w'],[14,5,'w'],[14,4,'w'],[13,3,'w'],[15,6,'k'],[15,5,'k'],[12,3,'k']],
  spear: ()=>[...line(13,0,13,15,'t'),[13,0,'w'],[12,1,'g'],[14,1,'g'],[13,1,'w'],[13,2,'g'],[12,9,'s']],
  javelin:()=>[...line(11,4,15,0,'t'),[15,0,'w'],[14,0,'g'],[11,9,'s'],[3,8,'t'],[3,9,'t'],[3,10,'t'],[3,7,'g']],
  axe:   ()=>[...line(12,3,12,11,'t'),[13,2,'g'],[14,2,'g'],[13,3,'w'],[14,3,'g'],[15,3,'g'],[13,4,'g'],[14,4,'g'],[12,9,'s']],
  bow:   ()=>[[12,2,'t'],[13,3,'t'],[14,4,'t'],[14,5,'t'],[14,6,'t'],[14,7,'t'],[14,8,'t'],[13,9,'t'],[12,10,'t'],...line(12,3,12,9,'w'),[11,6,'s'],[13,6,'s'],[15,6,'g']],
  longbow:()=>[[12,0,'t'],[13,1,'t'],[14,2,'t'],[14,3,'t'],[14,4,'t'],[14,5,'t'],[14,6,'t'],[14,7,'t'],[14,8,'t'],[14,9,'t'],[13,10,'t'],[12,11,'t'],...line(12,1,12,10,'w'),[13,6,'s'],[15,6,'g']],
  xbow:  ()=>[...line(9,8,15,8,'t'),[15,6,'g'],[15,7,'g'],[15,9,'g'],[15,10,'g'],[14,7,'k'],[14,9,'k'],[11,9,'s'],[12,7,'w']],
  repeat:()=>[...line(9,8,15,8,'t'),[12,6,'t'],[13,6,'t'],[12,7,'t'],[13,7,'t'],[15,6,'g'],[15,7,'g'],[15,9,'g'],[15,10,'g'],[11,9,'s']],
  gun:   ()=>[...line(8,9,15,7,'G'),[15,6,'k'],[9,10,'t'],[8,10,'t'],[11,9,'s'],[14,6,'o']],
  fork:  ()=>[...line(13,3,13,15,'t'),[12,1,'g'],[12,2,'g'],[14,1,'g'],[14,2,'g'],[13,1,'g'],[13,2,'g'],[12,3,'g'],[14,3,'g'],[12,9,'s']],
  staff: ()=>[...line(12,1,12,15,'t'),[11,2,'y'],[13,2,'y'],[12,1,'y'],[12,0,'y'],[12,3,'y'],[11,9,'s']],
  lance: ()=>[...line(11,8,15,3,'t'),[15,3,'w'],[14,3,'g'],[15,4,'g'],[10,8,'s']],
  flag:  ()=>[...line(13,0,13,13,'t'),[14,0,'w'],[15,0,'w'],[14,1,'y'],[15,1,'w'],[14,2,'w'],[15,2,'w'],[14,3,'y'],[12,9,'s'],[11,7,'w'],[12,6,'w'],[11,5,'w']],
};
// 병종 → [몸통, 머리, 무기, 덧옷]
const LOOK={
  villager:['foot','hat','fork'],
  champion:['foot','plume','sword','shield'],
  pike:['foot','helm','spear'],
  arbalest:['foot','helm','xbow'],
  skirm:['foot','cap','javelin'],
  hha:['horse','helm','bow'],
  cannon:['foot','cap','gun'],
  scout:['horse','cap','sword'],
  paladin:['horse','plume','lance','barding'],
  camel:['camel','turban','scim'],
  monk:['foot','robe','staff','robe'],
  longbow:['foot','hood','longbow'],
  axeman:['foot','hair','axe'],
  mangudai:['horse','fur','bow'],
  mameluke:['camel','turban','scim','sash'],
  samurai:['foot','kabuto','katana'],
  woad:['foot','hair','sword','woad'],
  berserk:['foot','horned','axe'],
  templar:['horse','helm','sword','cross'],
  janissary:['foot','tall','gun'],
  elephant:['eleph','turban','spear'],
  chukonu:['foot','cap','repeat'],
  richard:['horse','helm','sword','barding'],
  joan:['foot','helm','flag','shield'],
  genghis:['horse','fur','bow'],
  saladin:['horse','turban','scim'],
  yoshitsune:['foot','kabuto','katana']
};
function bodyRows(kind){ return kind==='horse'?HORSE:kind==='camel'?CAMEL:kind==='eleph'?ELEPH:FOOT; }
function unitPixels(type){
  const L=LOOK[type]; if(!L) return siegePixels(type);
  const g=grid(bodyRows(L[0]));
  const ox=L[0]==='foot'?5:L[0]==='eleph'?6:6, y0=L[0]==='foot'?3:L[0]==='camel'?2:L[0]==='eleph'?1:3;
  g._top=y0;
  if(L[0]==='eleph'){ /* 코끼리 위 몰이꾼은 작게 */ }
  else headgear(g,L[1],ox);
  // 몸통 위치에 맞춰 무기를 옮긴다
  let w=WEAPON[L[2]](); const shift=L[0]==='foot'?0:L[0]==='eleph'?-4:1, dy=L[0]==='foot'?0:L[0]==='eleph'?-5:-1;
  if(L[0]==='horse'||L[0]==='camel'){ w=w.map(([x,y,c])=>[x+(x>=11?-2:0)+shift,y+dy,c]).filter(([x,y])=>!(x>=11&&y>=9)); }
  if(L[0]==='eleph') w=[];
  put(g,w);
  const extra=L[3];
  if(extra==='shield'){ put(g,[[3,8,'k'],[3,9,'k'],[3,10,'k'],[3,11,'k'],[4,8,'k'],[4,12,'k'],[4,9,'y'],[4,10,'l'],[4,11,'m'],[2,9,'k'],[2,10,'k']]); }
  if(extra==='robe'){ for(let y=8;y<=13;y++) for(let x=0;x<T;x++) if('mdl'.includes(g[y][x])) g[y][x]=y>=12?'C':'c'; put(g,[[6,9,'m'],[7,9,'m'],[6,10,'m'],[7,10,'m']]); }
  if(extra==='woad'){ put(g,[[6,5,'l'],[8,5,'d'],[7,9,'d'],[8,10,'d']]); }
  if(extra==='barding'){ for(let y=11;y<=13;y++) for(let x=0;x<T;x++) if(g[y][x]==='h') g[y][x]=(x+y)%3?'m':'l'; }
  if(extra==='cross'){ put(g,[[8,8,'w'],[7,9,'w'],[8,9,'w'],[9,9,'w'],[8,10,'w']]); }
  if(extra==='sash'){ put(g,[[7,10,'y'],[8,10,'y'],[9,10,'y']]); }
  if(L[0]==='eleph'){ put(g,[[8,4,'d'],[9,4,'m'],...line(10,0,10,4,'t'),[10,0,'w'],[11,6,'w'],[12,5,'k']]); }
  // 옷·장비를 병종의 역할에 맞춰 나눈다. 머리·무기·탈것 윤곽은 유지한다.
  if(L[0]==='foot'){
    const plate=['champion','pike','arbalest','joan'].includes(type);
    for(let y=8;y<=12;y++)for(let x=4;x<=10;x++){
      if(!'mdl'.includes(g[y][x])) continue;
      if(plate) g[y][x]=y===11?'d':x<7?'g':'G';
      else if(['samurai','yoshitsune'].includes(type)) g[y][x]=y%2?'m':'b';
      else if(['longbow','skirm','chukonu','axeman','berserk'].includes(type)) g[y][x]=x===6?'t':y===11?'T':g[y][x];
      else if(type==='janissary') g[y][x]=x===7?'m':y>10?'n':'w';
    }
    if(plate) put(g,[[7,8,'m'],[8,8,'m'],[7,9,'m'],[7,10,'m'],[6,12,'d'],[8,12,'d']]);
    if(extra==='shield') put(g,[[2,8,'k'],[3,8,'k'],[4,8,'k'],[2,9,'g'],[3,9,'l'],[4,9,'m'],[2,10,'g'],[3,10,'m'],[4,10,'d'],[2,11,'k'],[3,11,'m'],[4,11,'d'],[3,12,'k']]);
    if(type==='longbow') put(g,[[3,5,'w'],[3,6,'t'],[3,7,'t'],[3,8,'T']]);
  }
  if(L[0]==='horse'||L[0]==='camel'){
    put(g,[[5,11,'d'],[6,11,'m'],[7,11,'l'],[6,12,'m'],[7,12,'d']]);
    if(['paladin','richard','templar'].includes(type)) put(g,[[7,8,'g'],[8,8,'g'],[8,9,'G'],[9,9,'m']]);
  }
  if(L[0]==='eleph') put(g,[[3,6,'m'],[4,6,'l'],[5,6,'m'],[3,7,'d'],[4,7,'y'],[5,7,'d'],[12,8,'w'],[13,9,'w']]);
  if(UNITS[type].hero) crown(g,ox,y0);
  // 좌상단 광원: 단색 몸통·목재·금속에만 한 단계 밝은 면을 둔다.
  const raw=g.map(r=>r.slice());
  for(let y=1;y<T;y++)for(let x=0;x<T;x++){
    const ch=raw[y][x],up=raw[y-1][x];
    if(up==='k'||up==='.'){
      if(ch==='m')g[y][x]='l';
      if(ch==='g')g[y][x]='w';
    }
  }
  return g;
}
// 공성 무기
function siegePixels(type){
  const W=(rows)=>grid(rows);
  if(type==='ram') return W([
'................','................','................','................',
'....kkkkkkk.....','...kmmmmmmmk....','..kmmmmmmmmmk...','.kddddddddddddk.',
'.kTTTTTTTTTTkGGk','.kttttttttttkggk','.kTTTTTTTTTTkGGk','..kkkkkkkkkkkk..',
'..kGk..kGk..kGk.','.kGgGkkGgGkkGgGk','..kGk..kGk..kGk.','................']);
  if(type==='onager') return W([
'................','................','.........kkkk...','........kGGGGk..',
'........ktttk...','.......ktk......','......ktk.......','.....ktk........',
'..kkkktkkkkkk...','..kttttttttttk..','..kTtmmmmmtTTk..','..kTTTTTTTTTTk..',
'..kkkkkkkkkkkk..','.kGgGk....kGgGk.','..kGk......kGk..','................']);
  if(type==='scorpion') return W([
'................','................','................','.....k.....k....',
'....ktk...ktk...','....ktk...ktk...','.....ktk.ktk....','..kkkkktkkkkkkk.',
'..kggggggggggggw','..kkkkkkkkkkkkk.','....kmmmmmk.....','....kddddk......',
'.....kttk.......','....kGggGk......','...kGk..kGk.....','................']);
  if(type==='bombard') return W([
'................','................','................','................',
'................','....kkkkkkkkkkk.','...kGGGGGGGGGGGk','...kgggggggggggk',
'...kGGGGGGGGGGGk','....kkkkkkkkkkk.','..kttmmtk.......','.kGkkkkGk.......',
'kGgGk.kGgGk.....','.kGk...kGk......','................','................']);
  if(type==='trebuchet') return W([
'............kk..','...........kgk..','..........ktk...','.........ktk....',
'........ktk.....','.......ktk......','..k...ktk.......','..kk.ktk........',
'..kk.kk.........','.kGGk.ktk.......','.kGGkktttk......','..kkktkmtk......',
'..kkkkkkkkkkk...','..kTTTTTTTTTk...','.kGgGk...kGgGk..','..kGk.....kGk...']);
  return W(FOOT);
}
function mk(w,h){ const c=document.createElement('canvas'); c.width=w; c.height=h; return c; }
const cache={};
function sprite(type,owner,gray){
  const k=type+owner+(gray?'g':''); if(cache[k]) return cache[k];
  const c=mk(T,T), x=c.getContext('2d'), P=PAL[owner], rows=unitPixels(type);
  const material={...C};
  if(['paladin','richard','templar'].includes(type)){ material.h='#cbd0c3';material.H='#8b9a95'; }
  if(['mangudai','genghis'].includes(type)){ material.h='#8d6b50';material.H='#594b3e'; }
  for(let y=0;y<T;y++) for(let i=0;i<T;i++){ const ch=(rows[y]||[])[i]; if(!ch||ch==='.') continue;
    let col=P[ch]||material[ch]; if(!col) continue; if(gray) col=grayify(col);
    const px=owner===2?T-1-i:i; x.fillStyle=col; x.fillRect(px,y,1,1); }
  return cache[k]=c;
}
function grayify(hex){ const n=parseInt(hex.slice(1),16), r=n>>16&255,g=n>>8&255,b=n&255, v=Math.round((r*.3+g*.55+b*.15)*.72+30); return `rgb(${v},${v},${v-6})`; }
function hash(x,y,s=0){ let h=(x*374761393+y*668265263+s*982451653)>>>0; h=(h^(h>>>13))*1274126177>>>0; return (h^(h>>>16))>>>0; }

/* ---- 지형 ---- */
/* 기본 색조(TC0)와 지도별 색조(THEMES). 지형·규칙은 그대로 두고 색과 작은 장식만 제목에 맞춘다.
   fl: 평지의 들꽃 색(null이면 없음) · flRate: 들꽃이 나는 칸의 비율(1/n) · snowDots: 평지에 눈 자국 · palm: 숲을 야자수처럼
   pine: 침엽수의 비율(0–1) · treeAlt: 군데군데 섞이는 다른 잎 색 · altRate: 그 비율(1/n) */
const TC0={grass:'#b6c796',grassB:'#bbcc9c',grass2:'#9bb37e',grass3:'#d2dfb3',tree:'#679a6c',tree2:'#457458',trunk:'#86694a',
  rock:'#b5aa98',rock2:'#877d70',snow:'#f7f1e4',water:'#74aab8',water2:'#5890a4',wave:'#cbe3e2',deep:'#629cae',foam:'#f3f6ea',
  sand:'#ecdcb2',sandB:'#f0e1ba',sand2:'#cdb98c',sand3:'#f7ecd0',
  road:'#decfae',road2:'#b5a382',road3:'#f0e6ca',plank:'#c69a68',plank2:'#946c44',plank3:'#e2bb88',bank:'#86a878',river:'#86bccc',river2:'#679fb6',
  hill:'#b2be8c',hill2:'#94a573',hill3:'#d3dab0',hillK:'#748760',swamp:'#98aa8c',swamp2:'#7a9076',mud:'#a39a7c',pool:'#86b0ae',pool2:'#c2dad0',reed:'#cdcf96',ford:'#b4d8d8',stone:'#d3cdbc',
  cactus:'#86b070',fl:['#ffe08a','#ffc2d2','#ffffff'],flRate:3,snowDots:false,palm:false,pine:.15,treeAlt:'#8fb47c',altRate:4};
const THEMES={
  // 1 첫 마을: 볕 든 풀밭과 흙길
  village:{},
  // 2 강 건너: 물가의 박하빛 풀과 하늘빛 강
  river:{grass:'#acd0a0',tree:'#5f9a74',tree2:'#3f7560',river:'#86b9de',river2:'#6599c6',ford:'#b9d8ec',bank:'#7dab86',fl:['#ffe08a','#ffffff','#cfe4ff'],flRate:4,treeAlt:'#86c08e'},
  // 3 사막 오아시스: 살굿빛 모래, 늪은 오아시스의 물, 숲은 야자수, 언덕·산은 마른 바위
  oasis:{grass:'#bcd596',sand:'#f1dea8',sandB:'#f4e3b2',sand2:'#d6bd80',sand3:'#fbf0cf',road:'#e6d4a4',road2:'#bfa772',road3:'#f5eac6',
    swamp:'#7fc8bd',swamp2:'#63afa6',mud:'#a5cf8e',pool:'#a6e0d6',pool2:'#d6f3ec',reed:'#7fb86a',
    tree:'#79b96c',tree2:'#54935a',trunk:'#b08a5c',palm:true,
    hill:'#e0c58a',hill2:'#c4a668',hill3:'#f2dfae',hillK:'#9a7f4e',rock:'#d8b68c',rock2:'#a98562',snow:'#f6e6c4',cactus:'#7fb070',fl:null},
  // 4 산맥 고개: 서늘한 풀, 푸른 기 도는 바위에 흰 눈, 짙은 침엽수
  alpine:{grass:'#aacbac',tree:'#4d8472',tree2:'#33625a',trunk:'#6b5644',rock:'#adb0b8',rock2:'#7c818e',snow:'#ffffff',
    road:'#d6d0c2',road2:'#a8a294',road3:'#ece8dc',river:'#8fbfe0',river2:'#6c9fca',fl:['#ffffff','#e0d0ff','#cfe6ff'],flRate:4,snowDots:true,pine:.9,treeAlt:'#6fa08c'},
  // 5 늪과 숲: 올리브빛 풀, 물기 어린 늪, 푸른 숲
  marsh:{grass:'#a9ba8c',tree:'#588a66',tree2:'#3c6853',trunk:'#6e5a40',swamp:'#8a9f86',swamp2:'#6d8670',mud:'#958c6c',pool:'#7ba3a4',pool2:'#b4cfc8',reed:'#c2c486',
    river:'#84b0bc',river2:'#6693a4',ford:'#b0d0d0',bank:'#7a9a72',road:'#d3c6a4',road2:'#a89a78',road3:'#e6dcc0',fl:['#f1ecb4','#ffffff'],flRate:6,pine:.3,treeAlt:'#7da06a'},
  // 6 대평원: 밀빛 도는 너른 풀밭, 들꽃이 많다
  steppe:{grass:'#cbd49c',tree:'#7ea468',tree2:'#577f50',road:'#e4d6b0',road2:'#b9a880',road3:'#f3ead0',fl:['#ffd97a','#ffffff','#ffb48f','#e6c8f0'],flRate:2,treeAlt:'#b0b860',altRate:3,pine:0},
  // 7 호숫가 마을: 하늘 비친 호수와 싱그러운 풀
  lake:{grass:'#afd4a4',tree:'#5f9c74',tree2:'#3e7860',water:'#8cc4e2',water2:'#68a4cc',deep:'#78b4d8',wave:'#d6eef8',foam:'#ffffff',sand:'#f0e2b8',river:'#92c6e4',river2:'#6fa8d0',
    fl:['#ffe08a','#ffc2d2','#ffffff'],flRate:3,treeAlt:'#8cc490'},
  // 8 검은 숲: 해 질 녘의 청록빛 풀과 짙은 침엽수, 흰 들꽃이 드물게 핀다
  darkwood:{grass:'#93b09c',tree:'#3f6f66',tree2:'#28504e',trunk:'#5a4a40',road:'#c9c0ac',road2:'#9a927e',road3:'#dfd8c6',rock:'#a09ca0',rock2:'#737078',
    fl:['#e8e0ff','#ffffff'],flRate:7,pine:.6,treeAlt:'#5b8a84'},
  // 9 큰 강과 지류: 넓고 푸른 큰 강, 기름진 둑
  bigriver:{grass:'#b2d09c',tree:'#629a68',tree2:'#427656',river:'#7aaed6',river2:'#5a90be',ford:'#aecfe8',bank:'#7aa67a',water:'#7aaed6',fl:['#ffe08a','#ffffff'],flRate:4,treeAlt:'#90bc7c'},
  // 10 해안 성채: 청록빛 바다, 밝은 모래톱, 바닷바람에 바랜 풀
  coast:{grass:'#b8c89c',tree:'#5a8f72',tree2:'#3b6b58',water:'#62a0ae',water2:'#458396',deep:'#4f8fa2',wave:'#c2dfdc',foam:'#f2f4e0',sand:'#eee0b6',
    rock:'#aeb0ae',rock2:'#7d8486',stone:'#d0cdc2',river:'#7ab2be',river2:'#5a96a6',fl:['#ffffff','#ffe08a'],flRate:5,treeAlt:'#82b088'},
  // 11 세 섬: 남국의 옥빛 바다, 하얀 모래, 야자수
  islands:{grass:'#b4d6a0',tree:'#6fb47a',tree2:'#488c64',trunk:'#b08a5c',palm:true,water:'#76c6c6',water2:'#55a8ae',deep:'#62b6ba',wave:'#d0f0ea',foam:'#ffffff',sand:'#f7eecd',
    river:'#84cece',river2:'#62b6ba',fl:['#ff9db0','#ffe08a','#ffffff'],flRate:3},
  // 12 제국 대륙: 늦여름의 풀, 금빛 길, 눈 덮인 산
  empire:{grass:'#b6c88c',tree:'#5f9462',tree2:'#40704e',snow:'#fbf8f0',rock:'#b8a890',rock2:'#8a7a68',road:'#e6d3a0',road2:'#bca672',road3:'#f4e8c2',sand:'#efdcae',
    water:'#74a4c4',water2:'#5586aa',deep:'#6294b8',wave:'#cfe2ee',river:'#84b4d0',river2:'#6294b8',fl:['#ffe08a','#ffffff','#ffc2a8'],flRate:4,treeAlt:'#a4b468',pine:.25}
};
const TC={...TC0};
let curTheme='village';
function mix(a,b,t){ const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return '#'+[16,8,0].map(n=>Math.round(((A>>n)&255)*(1-t)+((B>>n)&255)*t).toString(16).padStart(2,'0')).join(''); }
/* 색조가 풀빛만 정해 두면 밝고 어두운 풀빛·언덕·둑의 색을 거기서 끌어낸다. */
function setTheme(name){ curTheme=THEMES[name]?name:'village'; const th=THEMES[curTheme]; Object.assign(TC,TC0,th);
  const lt=(c,t)=>mix(c,'#fffbea',t), dk=(c,t)=>mix(c,'#3d5a4e',t);
  if(th.grass){ if(!th.grassB) TC.grassB=lt(TC.grass,.06); if(!th.grass2) TC.grass2=dk(TC.grass,.2); if(!th.grass3) TC.grass3=lt(TC.grass,.4);
    if(!th.hill) TC.hill=mix(TC.grass,'#b9ae7e',.2); if(!th.bank) TC.bank=dk(TC.grass,.3); }
  if(!th.hill2) TC.hill2=dk(TC.hill,.2); if(!th.hill3) TC.hill3=lt(TC.hill,.45); if(!th.hillK) TC.hillK=dk(TC.hill,.48);
}
function themeOf(map){ if(map.theme) return map.theme; const m=root.DH_DATA.MAPS.find(m=>m.id===map.id); return m?m.theme:'village'; }
const WATERY=t=>t==='river'||t==='ocean'||t==='bridge'||t==='ford';
const isDesert=t=>t==='desert'||t==='droad';
const seaLike=t=>t==='ocean';
/* 풀빛·모랫빛 얼룩에 쓰는 낮은 주파수 값. 22px 격자의 난수를 부드럽게 잇고 11px 결을 조금 얹는다(0–1). */
function patch(px,py,k=71){ const oct=(s,kk)=>{ const gx=px/s, gy=py/s, x0=Math.floor(gx), y0=Math.floor(gy), fx=gx-x0, fy=gy-y0, u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy);
    const r=(a,b)=>(hash(a,b,kk)&1023)/1023; return (r(x0,y0)*(1-u)+r(x0+1,y0)*u)*(1-v)+(r(x0,y0+1)*(1-u)+r(x0+1,y0+1)*u)*v; };
  return oct(22,k)*.7+oct(11,k+1)*.3; }
function drawTerrain(g,map,x,y){
  const cell=map.grid[y][x], t=cell.t, X=x*T, Y=y*T;
  const cAt=(xx,yy)=>(yy<0||xx<0||yy>=map.H||xx>=map.W)?null:map.grid[yy][xx];
  const tAt=(xx,yy)=>{ const c=cAt(xx,yy); return c?c.t:null; };
  const at=(dx,dy)=>tAt(x+dx,y+dy);
  const atB=(dx,dy)=>{ const c=cAt(x+dx,y+dy); return c?c.b:null; };
  const R=(a,b,w,h,c)=>{ g.fillStyle=c; g.fillRect(X+a,Y+b,w,h); };
  const P=(a,b,c)=>{ g.fillStyle=c; g.fillRect(X+a,Y+b,1,1); };
  const SIDES=[[0,-1],[0,1],[-1,0],[1,0]];
  const landT=n=>n&&!WATERY(n), seaT=n=>n&&seaLike(n);
  // 모래 바탕인 칸인가: 사막과 사막길, 그리고 사막에 둘러싸인 숲·언덕·산·건물 자리
  const nearDAt=(xx,yy)=>SIDES.filter(([a,b])=>isDesert(tAt(xx+a,yy+b))).length;
  const sandyAt=(xx,yy)=>{ const c=cAt(xx,yy); if(!c||WATERY(c.t)) return null; if(isDesert(c.t)) return true; if(c.t==='swamp') return null;
    if(c.t==='forest'||c.t==='hill'||c.t==='mountain'||(c.t==='plain'&&c.b)) return nearDAt(xx,yy)>=2; return false; };
  const sandy=sandyAt(x,y)===true;
  // 이웃 바탕과 만나는 변을 세 줄 점묘로 푼다
  const fringe=(other,col)=>{ for(const [dx,dy] of SIDES){ if(!other(dx,dy)) continue;
      for(let i=0;i<T;i++) for(let d=0;d<3;d++){ const px=dx?(dx<0?d:T-1-d):i, py=dy?(dy<0?d:T-1-d):i, wx=X+px, wy=Y+py;
        const on=d===0?((wx+wy)&1)===0:d===1?((wx+2*wy)&3)===1:(hash(wx,wy,5)&7)===0; if(on) P(px,py,col); } } };
  // 바다로 튀어나온 땅 모서리는 모래로 한 점 굴린다
  const cape=()=>{ const w=(dx,dy)=>seaT(at(dx,dy));
    if(w(0,-1)&&w(-1,0)){ R(0,0,2,1,TC.sand); P(0,1,TC.sand); } if(w(0,-1)&&w(1,0)){ R(T-2,0,2,1,TC.sand); P(T-1,1,TC.sand); }
    if(w(0,1)&&w(-1,0)){ R(0,T-1,2,1,TC.sand); P(0,T-2,TC.sand); } if(w(0,1)&&w(1,0)){ R(T-2,T-1,2,1,TC.sand); P(T-1,T-2,TC.sand); } };
  const grass=()=>{ const base=(x+y)%2?TC.grass:TC.grassB; R(0,0,T,T,base);
    const h=hash(x,y,1), dk=mix(TC.grass,TC.grass2,.6), lt=mix(TC.grass,TC.grass3,.6);
    // 풀빛 얼룩: 여러 칸에 걸친 밝고 어두운 자리를 2×2 점으로 깔고, 가장자리는 성기게 푼다
    const pl=mix(base,TC.grass3,.3), pd=mix(base,TC.grass2,.26);
    for(let j=0;j<T;j+=2) for(let i=0;i<T;i+=2){ const n=patch(X+i,Y+j), e=((i+j)>>1)%2===0;
      if(n>.66||(n>.6&&e)) R(i,j,2,2,pl); else if(n<.32||(n<.38&&e)) R(i,j,2,2,pd); }
    // 꾸밈: 풀포기, 긴 풀잎, 자갈, 클로버, 작은 덤불 가운데 하나
    const tuft=(a,b)=>{ P(a,b+1,dk); P(a+1,b,dk); P(a+2,b+1,dk); P(a+1,b-1,lt); };
    const a=2+h%10, b=3+(h>>>4)%10, kind=(h>>>26)%10;
    if(kind<4){ tuft(a,b); if((h>>>8)%3===0) tuft(2+(h>>>10)%10,3+(h>>>14)%10); }
    else if(kind<6){ P(a,b,dk); P(a,b+1,dk); P(a+1,b-1,lt); P(a+2,b,dk); P(a+2,b+1,dk); P(a+4,b+1,dk); P(a+3,b-1,lt); }
    else if(kind===6){ const rk=mix(TC.rock,TC.grass,.25); R(a,b,2,1,rk); P(a+1,b+1,mix(TC.rock2,TC.grass,.3)); P(a,b-1,mix(rk,'#ffffff',.3)); P(a+4,b+2,rk); }
    else if(kind===7){ P(a,b,lt); P(a+1,b+1,lt); P(a+2,b,lt); P(a+1,b-1,lt); P(a+1,b,dk); }
    else if(kind===8){ const bs=mix(TC.tree,TC.grass,.35); R(a,b,3,2,bs); P(a+1,b-1,bs); P(a,b,mix(bs,TC.grass3,.5)); R(a,b+2,3,1,mix(base,TC.tree2,.22)); }
    R((h>>>18)%11+2,(h>>>22)%12+2,2,1,lt);
    fringe((dx,dy)=>sandyAt(x+dx,y+dy)===true,mix(TC.sand,TC.grass,.25)); cape(); };
  const sand=()=>{ const base=(x+y)%2?TC.sand:mix(TC.sand,TC.sandB,.6); R(0,0,T,T,base);
    // 모랫빛 얼룩과 바람결
    const pl=mix(base,TC.sand3,.45), pd=mix(base,TC.sand2,.22);
    for(let j=0;j<T;j+=2) for(let i=0;i<T;i+=2){ const n=patch(X+i,Y+j,81), e=((i+j)>>1)%2===0;
      if(n>.66||(n>.6&&e)) R(i,j,2,2,pl); else if(n<.32||(n<.38&&e)) R(i,j,2,2,pd); }
    const h=hash(x,y,20), a=2+h%8, b=3+(h>>>4)%10, rp=mix(TC.sand,TC.sand2,.5), hi=mix(TC.sand,TC.sand3,.7), kind=(h>>>26)%8;
    if(kind<3){ R(a,b,3,1,rp); R(a+3,b+1,3,1,rp); R(a+1,b+1,2,1,hi); }
    else if(kind<5){ R(a,b,4,1,rp); R(a+1,b+1,3,1,hi); R(1+(h>>>10)%9,2+(h>>>14)%11,3,1,rp); }
    else if(kind===5){ const rk=mix(TC.rock,TC.sand,.3); R(a,b,2,1,rk); P(a+1,b+1,mix(TC.rock2,TC.sand,.35)); P(a,b-1,hi); }
    else if(kind===6){ const dr=mix(TC.cactus,TC.sand2,.5); P(a,b+1,dr); P(a+1,b,dr); P(a+2,b+1,dr); P(a+1,b+1,mix(dr,TC.sand2,.4)); }
    fringe((dx,dy)=>sandyAt(x+dx,y+dy)===false,mix(TC.grass,TC.sand,.2)); cape(); };
  const ground=()=>{ sandy?sand():grass(); };
  // 얕은 바다: 여덟 방향 가운데 한 칸이라도 바다가 아니면 얕다(대각선까지 봐서 계단 모양을 없앤다)
  const shallowAt=(xx,yy)=>{ for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){ if(!dx&&!dy) continue; const n=tAt(xx+dx,yy+dy); if(n&&!seaLike(n)) return true; } return false; };
  const cS=mix(TC.water,TC.wave,.18), cD=TC.deep;
  /* 가장자리까지의 거리: 맞닿은 네 변은 곧은 띠, 대각선만 닿으면 둥근 모서리, 두 변이 만나는 안쪽 모서리도 한 점 굴린다. */
  const edgeDist=(is,open)=>{ const U=is(at(0,-1)),D=is(at(0,1)),L=is(at(-1,0)),Rt=is(at(1,0)), o=(dx,dy)=>!is(at(dx,dy))&&(!open||open(at(dx,dy)));
    const dg=[[o(0,-1)&&o(-1,0)&&is(at(-1,-1)),0,0],[o(0,-1)&&o(1,0)&&is(at(1,-1)),1,0],[o(0,1)&&o(-1,0)&&is(at(-1,1)),0,1],[o(0,1)&&o(1,0)&&is(at(1,1)),1,1]];
    return (px,py)=>{ let d=99,side='';
      const set=(v,s)=>{ if(v<d){ d=v; side=s; } };
      const a=py, b=T-1-py, c=px, e=T-1-px;
      if(U) set(a,'U'); if(D) set(b,'D'); if(L) set(c,'L'); if(Rt) set(e,'R');
      const round=(p,q)=>{ if(p===q&&p>=2&&p<=3) d=Math.min(d,p-1); };
      if(U&&L) round(c,a); if(U&&Rt) round(e,a); if(D&&L) round(c,b); if(D&&Rt) round(e,b);
      for(const [on,rx,ry] of dg){ if(!on) continue; const p=rx?e:c, q=ry?b:a, v=Math.floor(Math.sqrt(p*p+q*q)+.3); set(v,ry?'D':'U'); }
      return [d,side]; }; };
  const sea=()=>{ const sh=shallowAt(x,y); R(0,0,T,T,sh?cS:cD);
    const h=hash(x,y,7);
    if(!sh){ // 깊은 바다: 얕은 칸 쪽 가장자리를 두 줄 점묘로 풀어 준다
      const s=(dx,dy)=>seaT(at(dx,dy))&&shallowAt(x+dx,y+dy);
      const U=s(0,-1),D=s(0,1),L=s(-1,0),Rt=s(1,0);
      for(let i=0;i<T;i++){ const e=(i+x+y)%2===0, q=(i+2*(x+y))%4===1;
        if(U){ if(e) P(i,0,cS); if(q) P(i,1,cS); } if(D){ if(e) P(i,T-1,cS); if(q) P(i,T-2,cS); }
        if(L){ if(e) P(0,i,cS); if(q) P(1,i,cS); } if(Rt){ if(e) P(T-1,i,cS); if(q) P(T-2,i,cS); } }
      for(const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]]) if(s(dx,dy)&&!s(dx,0)&&!s(0,dy)){ const cx=dx<0?0:T-1, cy=dy<0?0:T-1; P(cx,cy,cS); P(cx-dx*2,cy,cS); P(cx,cy-dy*2,cS); }
    } else { // 얕은 바다: 땅에서 대각선으로만 닿는 바깥 모서리는 깊은 색으로 깎아 둥글린다
      const non=(dx,dy)=>{ const n=at(dx,dy); return n&&!seaLike(n); };
      if(!SIDES.some(([a,b])=>non(a,b))){
        const ds=[[-1,-1],[1,-1],[-1,1],[1,1]].filter(([a,b])=>non(a,b));
        if(ds.length===1){ const [dx,dy]=ds[0];
          for(let j=0;j<7;j++) for(let i=0;i<7-j;i++){ const px=dx<0?T-1-i:i, py=dy<0?T-1-j:j; if(i+j<5||(i+j===5&&(i%2===0))) P(px,py,cD); } } }
      // 깊은 칸 쪽 가장자리에 깊은 색을 성기게 섞는다
      const dp=(dx,dy)=>seaT(at(dx,dy))&&!shallowAt(x+dx,y+dy);
      for(let i=0;i<T;i++){ const q=(i+2*(x+y))%4===3;
        if(q&&dp(0,-1)) P(i,0,cD); if(q&&dp(0,1)) P(i,T-1,cD); if(q&&dp(-1,0)) P(0,i,cD); if(q&&dp(1,0)) P(T-1,i,cD); } }
    // 잔물결: 작은 호 모양과 짧은 줄
    const wc=mix(sh?cS:cD,TC.wave,sh?.5:.42), wd=mix(sh?cS:cD,TC.water2,.55);
    if(h%3===0){ const a=3+h%7, b=4+(h>>>5)%8; P(a,b+1,wc); R(a+1,b,2,1,wc); P(a+3,b+1,wc); R(a+1,b+1,2,1,wd); }
    else if(h%3===1){ const a=3+(h>>>3)%9, b=4+(h>>>7)%8; R(a,b,2,1,wc); }
    if((h>>>11)%4===0){ const a=2+(h>>>13)%10, b=3+(h>>>17)%10; R(a,b,3,1,wc); }
    // 땅과 맞닿은 쪽: 모래 두 줄, 흰 물결 한 줄, 그 바깥에 끊어진 잔물결
    const dist=edgeDist(landT,n=>!n||seaLike(n)), surf=mix(cS,TC.foam,.5), wet=mix(TC.sand,TC.sand2,.6);
    for(let py=0;py<T;py++) for(let px=0;px<T;px++){ const [d,side]=dist(px,py); if(d>3) continue;
      if(d<2) P(px,py,(d===1&&side==='U')?wet:TC.sand); else if(d===2) P(px,py,TC.foam);
      else { const c=side==='U'||side==='D'?px:py; if(((hash(x,y,side.charCodeAt(0))>>>((c>>1)*2))&3)===0) P(px,py,surf); } } };
  /* 길·강의 모양: 가운데 네모와 이어진 쪽으로 뻗은 팔. 바깥 모서리는 굴리고, 사방이 이어진 덩어리는 모서리까지 채운다. */
  const lane=(B,conn)=>{ const up=conn(0,-1),dn=conn(0,1),lf=conn(-1,0),rt=conn(1,0), m=T-2*B-1;
    const inside=(px,py)=>{ px=px<0?0:px>T-1?T-1:px; py=py<0?0:py>T-1?T-1:py;
      const inX=px>=B&&px<T-B, inY=py>=B&&py<T-B;
      if(inX&&inY){ const cx=px-B, cy=py-B, cut=(a,b,i,j)=>!a&&!b&&i+j<2;
        return !(cut(up,lf,cx,cy)||cut(up,rt,m-cx,cy)||cut(dn,lf,cx,m-cy)||cut(dn,rt,m-cx,m-cy)); }
      if(inX) return py<B?up:dn;
      if(inY) return px<B?lf:rt;
      return (py<B?up:dn)&&(px<B?lf:rt)&&conn(px<B?-1:1,py<B?-1:1); };
    // 가장자리에서 몇 번째 점인가(1·2, 그보다 안쪽은 3). 바깥은 0, 물가에 붙은 바깥 점은 -1
    const depth=(px,py)=>{ const I=inside;
      if(!I(px,py)) return (I(px-1,py)||I(px+1,py)||I(px,py-1)||I(px,py+1))?-1:0;
      if(!I(px-1,py)||!I(px+1,py)||!I(px,py-1)||!I(px,py+1)) return 1;
      if(!I(px-2,py)||!I(px+2,py)||!I(px,py-2)||!I(px,py+2)||!I(px-1,py-1)||!I(px+1,py-1)||!I(px-1,py+1)||!I(px+1,py+1)) return 2;
      return 3; };
    return {inside,depth,up,dn,lf,rt}; };
  if(t==='plain'||t==='desert'){ ground();
    if(t==='plain'){ const h=hash(x,y,11), F=TC.fl;
      if(F&&!sandy&&h%TC.flRate===0){ const fx=2+h%11, fy=3+(h>>>5)%10, c1=F[(h>>>9)%F.length], w='#fff7e0', v=(h>>>24)%4;
        if(v===0){ P(fx+1,fy,w); P(fx,fy+1,w); P(fx+2,fy+1,w); P(fx+1,fy+2,w); P(fx+1,fy+1,c1); }     // 네 잎 꽃
        else if(v===1){ P(fx,fy,c1); P(fx+3,fy+2,w); P(fx+1,fy+4,c1); }                                // 흩어진 꽃 셋
        else { P(fx,fy,w); P(fx+1,fy+1,c1); } }
      if(TC.snowDots&&h%5===1){ const sx=1+(h>>>3)%10, sy=1+(h>>>7)%11; R(sx,sy,4,2,TC.snow); R(sx+1,sy+2,2,1,TC.snow); R(sx+1,sy+2,3,1,mix(TC.snow,TC.grass2,.3)); R(sx+1,sy,2,1,'#ffffff'); } }
    else { const h=hash(x,y,12); if(h%4===0){ const fx=3+h%9, fy=4+(h>>>5)%7, cd=mix(TC.cactus,'#3d5a4e',.3);
        R(fx,fy,1,5,TC.cactus); P(fx-2,fy+1,TC.cactus); R(fx-2,fy+2,2,1,TC.cactus); P(fx+2,fy,TC.cactus); R(fx+1,fy+1,2,1,TC.cactus); P(fx,fy+4,cd); P(fx+1,fy+5,mix(TC.sand,TC.sand2,.7)); P(fx,fy-1,mix(TC.cactus,'#ffffff',.35)); } } }
  else if(t==='forest'){ ground(); const k=mix(TC.tree2,'#2c3836',.4), pp={k,a:mix(TC.tree,TC.grass3,.5),b:TC.tree,c:TC.tree2,u:TC.trunk}, f=(dx,dy)=>at(dx,dy)==='forest';
    // 숲 그늘: 나무 밑을 어둡게 깔고 이웃한 숲과 이어 붙인다
    const sd=mix(sandy?TC.sand:TC.grass,sandy?TC.sand2:TC.tree2,sandy?.45:.26); R(2,9,12,5,sd); R(1,10,14,3,sd); if(f(-1,0)) R(0,10,2,3,sd); if(f(1,0)) R(14,10,2,3,sd); if(f(0,1)) R(3,14,10,2,sd); if(f(0,-1)) R(3,0,10,2,sd);
    const lay=[[[5,-3],[0,3],[8,4]],[[1,-3],[8,-2],[4,4]],[[6,-3],[0,1],[9,3],[4,5]],[[0,-2],[8,-3],[3,3],[9,5]]][hash(x,y,13)%4];
    // 나무마다 종류(둥근 나무·침엽수·야자수)와 잎 색을 달리한다. 침엽수는 무리 지어 선다
    const grove=hash(x>>1,y>>1,31)%100;
    lay.forEach(([a,b],i)=>{ const hh=hash(x,y,40+i), pine=!TC.palm&&(grove*.6+(hh%100)*.4)<TC.pine*100, alt=TC.treeAlt&&(hh>>>8)%TC.altRate===0;
      const q=alt?{...pp,b:TC.treeAlt,c:mix(TC.treeAlt,TC.tree2,.5),a:mix(TC.treeAlt,'#ffffff',.38)}:(hh>>>12)%3===0?{...pp,b:mix(TC.tree,TC.tree2,.3),c:mix(TC.tree2,'#2c3836',.12)}:pp;
      if(TC.palm) stamp(g,PALM,X+a,Y+b,q); else if(pine) stamp(g,PINE,X+a,Y+b-1,q); else stamp(g,TREE,X+a,Y+b,q); }); }
  else if(t==='mountain'){ ground(); const dkc='#30323a', k=mix(TC.rock2,dkc,.42);
    stamp(g,hash(x,y,9)%2?MOUNTAIN:MOUNTAIN2,X,Y-4,{k,w:TC.snow,x:mix(TC.snow,TC.rock,.4),v:mix(TC.rock,TC.snow,.4),r:TC.rock,R:TC.rock2,D:mix(TC.rock2,dkc,.2),G:sandy?mix(TC.sand,TC.sand2,.7):mix(TC.grass,TC.tree2,.32)}); }
  else if(t==='hill'){ ground(); const h=hash(x,y,23), pal={k:mix(TC.hillK,TC.hill2,.25),a:TC.hill3,b:TC.hill,c:TC.hill2};
    R(1,14,14,1,mix(sandy?TC.sand:TC.grass,TC.hillK,.3));
    stamp(g,h%2?HILL:HILL2,X,Y+6,pal);
    // 언덕 위의 풀포기와 작은 돌
    const a=4+(h>>>3)%6, tf=mix(TC.hill2,TC.hillK,.4); P(a,11,tf); P(a+1,10,tf); P(a+2,11,tf); P(a+1,9,TC.hill3);
    if((h>>>8)%3===0){ R(9+(h>>>10)%3,12,2,1,mix(TC.rock,TC.hill,.3)); P(9+(h>>>10)%3,11,mix(TC.rock,'#ffffff',.3)); } }
  else if(t==='swamp'){ const h=hash(x,y,31); R(0,0,T,T,(x+y)%2?TC.swamp:mix(TC.swamp,TC.swamp2,.12));
    const pl=mix(TC.swamp,TC.pool2,.22), pd=mix(TC.swamp,TC.swamp2,.5);
    for(let j=0;j<T;j+=2) for(let i=0;i<T;i+=2){ const n=patch(X+i,Y+j,91), e=((i+j)>>1)%2===0; if(n>.66||(n>.6&&e)) R(i,j,2,2,pl); else if(n<.32||(n<.38&&e)) R(i,j,2,2,pd); }
    // 물웅덩이 둘: 진흙 테두리 안에 물, 물 위에 밝은 점
    const pond=(a,b,w,hh)=>{ R(a+1,b,w-2,hh,TC.mud); R(a,b+1,w,hh-2,TC.mud); R(a+2,b+1,w-4,hh-2,TC.pool); R(a+1,b+2,w-2,Math.max(1,hh-4),TC.pool); P(a+2,b+1,TC.pool2); P(a+w-3,b+hh-2,mix(TC.pool,TC.swamp2,.45)); };
    pond(1+h%3,2+(h>>>2)%2,8,5); pond(7+(h>>>4)%2,9+(h>>>6)%2,7,4); if((h>>>8)%2) P(4+h%3,4+(h>>>2)%2,TC.pool2);
    // 갈대
    const rd=mix(TC.reed,TC.swamp2,.35);
    for(const [a,b] of [[1+(h>>>10)%2,9],[12+(h>>>12)%2,3],[5+(h>>>14)%2,13],[14,13]]){ R(a,b,1,3,TC.reed); R(a+1,b-1,1,3,rd); P(a,b-1,'#8a6a48'); }
    for(let i=0;i<3;i++){ const k=hash(x,y,40+i); P(k%15,(k>>>4)%15,TC.swamp2); }
    const land=(dx,dy)=>{ const n=at(dx,dy); return n&&n!=='swamp'&&!WATERY(n); };
    fringe((dx,dy)=>land(dx,dy)&&sandyAt(x+dx,y+dy)!==true,TC.grass); fringe((dx,dy)=>land(dx,dy)&&sandyAt(x+dx,y+dy)===true,TC.sand); }
  else if(t==='road'||t==='droad'){ ground();
    const conn=(dx,dy)=>{ const n=at(dx,dy); return n==='road'||n==='droad'||n==='bridge'||!!atB(dx,dy); };
    const L=lane(3,conn), col=TC.road, hi=mix(col,TC.road3,.55), ed=mix(TC.road2,col,.15), h=hash(x,y,9);
    for(let py=0;py<T;py++) for(let px=0;px<T;px++){ const d=L.depth(px,py); if(d<=0) continue;
      // 중세의 흙길: 가장자리는 어둡게, 가운데는 밟혀서 밝게. 현대 도로의 중앙선과 구별한다.
      const mid=(px>=6&&px<=8&&(py<6?L.up:py>8?L.dn:true))||(py>=6&&py<=8&&(px<6?L.lf:px>8?L.rt:true));
      P(px,py,d===1?ed:mid&&((hash(X+px,Y+py,6)&7)!==0)?hi:col); }
    // 디딤돌과 자갈
    const a=4+h%6, b=4+(h>>>4)%6; if(L.depth(a,b)>1&&L.depth(a+2,b+1)>1){ R(a,b,2,1,TC.road3); R(a,b+1,2,1,mix(col,TC.road2,.5)); if((h>>>9)%2) P(a+3,b+3>12?12:b+3,mix(col,TC.road2,.6)); } }
  else if(t==='river'||t==='ford'||t==='bridge'){ ground();
    const wet=n=>n==='river'||n==='ford'||n==='bridge'||n==='ocean';
    const L=lane(3,(dx,dy)=>wet(at(dx,dy))), col=t==='ford'?TC.ford:TC.river, rim=mix(col,TC.wave,.55), shade=mix(col,TC.river2,.75), bank=sandy?mix(TC.sand2,TC.bank,.35):TC.bank;
    for(let py=0;py<T;py++) for(let px=0;px<T;px++){ const d=L.depth(px,py); if(d===0) continue;
      // 둑 선, 위쪽 둑 밑의 그늘, 아래·옆 물가의 밝은 테
      if(d<0){ P(px,py,bank); continue; }
      P(px,py,d===1?(!L.inside(px,py-1)?shade:rim):d===2&&!L.inside(px,py-2)&&((px+x)&1)?shade:col); }
    const h=hash(x,y,3), wv=mix(col,TC.wave,.7), dp=mix(col,TC.river2,.6);
    const rip=(a,b,w,c)=>{ let ok=true; for(let i=0;i<w;i++) if(L.depth(a+i,b)<3) ok=false; if(ok) R(a,b,w,1,c); };
    if(t!=='bridge'){ rip(5+(h%4),5+(h>>>3)%3,3,wv); rip(6+(h>>>6)%4,9+(h>>>9)%2,2,dp); if((h>>>12)%2) rip(4+(h>>>13)%6,7,2,wv); }
    if(t==='ford'){ // 여울: 물 위로 드러난 디딤돌
      for(const [a,b] of [[4,4],[9,5],[5,9],[10,10]]){ const ax=a+((h>>>(a+b))&1); if(L.depth(ax,b)<2||L.depth(ax+2,b+1)<2) continue; R(ax,b,3,2,TC.stone); P(ax,b,mix(TC.stone,'#ffffff',.45)); R(ax,b+2,3,1,mix(TC.rock2,col,.35)); } }
    if(t==='bridge'){ const vt=!wet(at(0,-1))||!wet(at(0,1)), hz=!wet(at(-1,0))||!wet(at(1,0)), kk=mix(TC.plank2,'#33291f',.45);
      if(vt&&!hz){ R(2,0,12,T,'rgba(20,40,70,.22)'); R(3,0,10,T,TC.plank); for(let i=1;i<T;i+=3) R(3,i,10,1,TC.plank2); R(4,0,1,T,TC.plank3); R(2,0,1,T,kk); R(13,0,1,T,kk);
        R(1,2,1,3,TC.plank2); R(14,2,1,3,TC.plank2); R(1,10,1,3,TC.plank2); R(14,10,1,3,TC.plank2); }
      else { R(0,4,T,10,'rgba(20,40,70,.22)'); R(0,3,T,10,TC.plank); for(let i=1;i<T;i+=3) R(i,3,1,10,TC.plank2); R(0,4,T,1,TC.plank3); R(0,2,T,1,kk); R(0,13,T,1,kk);
        R(2,1,3,1,TC.plank2); R(10,1,3,1,TC.plank2); R(2,14,3,1,TC.plank2); R(10,14,3,1,TC.plank2); } } }
  else if(t==='ocean') sea();
  else grass();
  if(cell.b) drawBuilding(g,cell,X,Y);
}
const TREE=['...k...','..kak..','.kaabk.','kaabbbk','.kbbck.','kbbbcck','.kccck.','..kuk..'];
const PINE=['...k...','..kak..','..kbk..','.kabck.','.kbbck.','kabbcck','kbbbcck','.kkckk.','..kuk..'];
const PALM=['kb.k.bk','.kbkbk.','kbkakbk','.kkbkk.','...ku..','...ku..','..kuk..','..kkk..'];
const HILL=['......kkkk......','....kkaaaakk....','...kaaabbbbbk...','..kabbbbbbbbck..','.kabbbbbbbbbcck.','kabbbbbbbbbbbcck','kbbbbbbbbbbbcccck'.slice(0,16),'.kkkkkkkkkkkkkk.'];
const HILL2=['................','.....kkk........','...kkaaakk......','..kaabbbbbk.kkk.','.kabbbbbbbbkaabk','kabbbbbbbbbkbbck','kbbbbbbbbbccbcck','.kkkkkkkkkkkkkk.'];
const MOUNTAIN=['................','.......kk.......','......kwwk......','......kwwxk.....','.....kwwwxxk....','.....kvwvxRk....',
'....kvvvrxRRk...','....kvvrrRRDk...','...kvvvrrRRRDk..','...kvvrvrRRRDk..','..kvvvrrrRRRDDk.','..kvvrvrrRRRDDk.',
'.kvvvrrvrRRRRDDk','.kvvrrvrrRRRRDDk','kvvvrrvrrrRRRDDk','kkvvrkkrrRRkkDDk','.GGkkGGkkkkGGkk.'];
const MOUNTAIN2=['................','................','.........kk.....','........kwwk....','........kwwxk...','...kk..kvwwxxk..',
'..kwwk.kvvwxRk..','..kwwxkvvvrxRRk.','.kvwwxxkvvrRRDk.','.kvvvrRkvrrRRDk.','kvvvrrRRkrrRRDDk','kvvvrrRRkrRRRDDk',
'kvvrvrRRDkRRRDDk','kvvrrvRRDkRRRDDk','kvvrrrRRRDkRRDDk','kkvrrkkRRDkkRDDk','.GGkkGGkkkGGkkk.'];
/* 건물 도트(칸보다 4px 높다). m/d/l 진영색 · w 벽(회반죽) · W 벽 그늘 · t/T 나무 · g/G 돌 · y 금 · S 그림자 */
const BLD={
tc:[
'.......kk.......','......kmmk......','.....kmmmmk.....','....kmmmmmmk....','...kmmmmmmmmk...','..kllllllllllk..',
'..kkkkkkkkkkkk..','...kwwwwwwwwk...','...kwkkwwkkwk...','...kwkykwkykWk..'.slice(0,16),'...kwkkwwkkwk...','...kwwwwwwwwWk..'.slice(0,16),
'...kwwwkkwwwWk..','...kwwwkTkwwWk..','...kwwwkTkwwWk..','...kkkkkkkkkkk..','..SSSSSSSSSSSS..','................','................','................'],
barracks:[
'................','................','..k...........k.','.kmk.........kmk','.kmk.........kmk','.kmkkkkkkkkkkkmk',
'.kmmmmmmmmmmmmmk','.kddddddddddddk.','.kggggggggggggk.','.kgGgkkkkkgGgGk.','.kggkTTTkggggGk.','.kgGkTTTkgGgGgk.',
'.kggkTTTkggggGk.','.kgGkTTTkgGgGgk.','.kkkkkkkkkkkkkk.','.SSSSSSSSSSSSSS.'],
archery:[
'................','................','.......kk.......','......kmmk......','.....kmmmmk.....','....kmmmmmmk....',
'...kllllllllk...','..kkkkkkkkkkkk..','..kttttttttttk..','..ktkwwkkwwktk..','..ktkkykkykktk..','..ktttttttttTk..',
'..ktkkk.kkktTk..','..ktkTk.kTktTk..','..kkkkkkkkkkkk..','..SSSSSSSSSSSS..'],
stable:[
'................','................','................','..kkkkkkkkkkkk..','.kmmmmmmmmmmmmk.','kmmmmmmmmmmmmmmk',
'kllllllllllllllk','.kttttttttttttk.','.ktTkkkktTkkkkk.','.ktTkhhkktkhhkk.','.ktTkhHkktkhHkk.','.ktTkkkkktkkkkk.',
'.ktttttttttttttk','.kkkkkkkkkkkkkk.','.SSSSSSSSSSSSSS.','................'],
workshop:[
'................','.........kk.....','........kGGk....','........kGGk....','..kkkkkkkGGkk...','.kmmmmmmmmmmmk..',
'kmmmmmmmmmmmmmk.','klllllllllllllk.','.kttttttttttttk.','.ktkkkkkkkktttk.','.ktkGGGGGGktTtk.','.ktkGgGgGgktTtk.',
'.ktkGGGGGGktTtk.','.ktkkkkkkkktttk.','.kkkkkkkkkkkkkk.','.SSSSSSSSSSSSSS.'],
church:[
'.......kk.......','......kyyk......','.....kkyykk.....','.......kk.......','......kmmk......','.....kmmmmk.....',
'....kmmmmmmk....','...kllllllllk...','...kwwwwwwwwk...','...kwwwkkwwwWk..','...kwwkyykwwWk..','...kwwwkkwwwWk..',
'...kwwwwwwwwWk..','...kwwwkTkwwWk..','...kwwwkTkwwWk..','...kkkkkkkkkkk..','..SSSSSSSSSSSS..'],
market:[
'................','................','................','..kkkkkkkkkkkk..','.kmwmwmwmwmwmwk.','kmwmwmwmwmwmwmwk',
'kkkkkkkkkkkkkkkk','.kt..........tk.','.kt..........tk.','.kt.kyk.kok..tk.','.kkkkkkkkkkkkkk.','.kttttttttttttk.',
'.kTTTTTTTTTTTTk.','.kkkkkkkkkkkkkk.','.SSSSSSSSSSSSSS.','................'],
castle:[
'.......kk.......','.......kmk......','.......kmmk.....','.......kk.......','kkk.kkk.kkk.kkk.'.slice(0,16),'kgk.kgk.kgk.kgk.',
'kgkkkgkkkgkkkgk.','kggggggggggggGk.','kgGgggggggggGgk.','kggkkggggggkkGk.','kggkkgggggGkkgk.','kgggggkkkkgggGk.',
'kgGgGkTTTTkgGgk.','kgggGkTTTTkggGk.','kgGggkTTTTkgGgk.','kkkkkkkkkkkkkkk.','.SSSSSSSSSSSSSS.'],
tower:[
'................','.....kmmk.......','.....kmmmk......','.....kk.........','....kkkkkkk.....','....kgkgkgk.....',
'....kgggggGk....','....kggkkgGk....','....kggkkgGk....','....kgggggGk....','....kgGggggk....','....kggkkgGk....',
'....kgggggGk....','....kggTTgGk....','....kkkkkkkk....','....SSSSSSSS....'],
mill:[
'..k.....k.......','...k...k........','....k.k.........','.....k..........','....k.k.........','...k.kkkk.......',
'..k.kwwwwk......','...kmmmmmmk.....','..kmmmmmmmmk....','..kllllllllk....','...kwwwwwwk.....','...kwkkwwWk.....',
'...kwkkwwWk.....','...kwwwTwWk.....','...kkkkkkkk.....','...SSSSSSSS.....'],
farm:[
'................','................','................','................','................','................',
'kkkkkkkkkkkkkkkk','kyYyYyYyYyYyYyYk','kYtYtYtYtYtYtYtk','kyYyYyYyYyYyYyYk','kYtYtYtYtYtYtYtk','kyYyYyYyYyYyYyYk',
'kYtYtYtYtYtYtYtk','kyYyYyYyYyYyYyYk','kmmmkkkkkkkkkkkk','kmmmk...........'],
mine:[
'................','................','................','...........kk...','..........kmmk..','..........kmk...',
'....kkkkkk.kk...','...krrrrrRk.k...','..krrrrrrRRk.k..','.krrkkkkkkRRk...','.krkTTTTTTkRRk..','.krkTbbbbTkRRk..',
'.krkTbyybTkRRRk.','krrkTbbbbTkRRRk.','kkkkkkkkkkkkkkkk','.SSSSSSSSSSSSSS.']
};
function stamp(g,rows,X,Y,pal){ for(let y=0;y<rows.length;y++){ const r=rows[y]; for(let i=0;i<r.length;i++){ const ch=r[i]; if(ch==='.') continue; const c=pal[ch]||C[ch]; if(!c) continue; g.fillStyle=c; g.fillRect(X+i,Y+y,1,1); } } }
function bpal(owner){ const P=PAL[owner||0]; return {m:P.m,d:P.d,l:P.l,S:'rgba(20,30,10,.22)',w:'#f0e4c9',W:'#bdaf91',g:'#c4bfac',G:'#92947e',
  r:TC.rock,R:TC.rock2,z:TC.snow,u:TC.trunk,a:mix(TC.tree,TC.grass3,.45),b:TC.tree,c:TC.tree2,t:'#a06c3a',T:'#5f3b1c',y:'#e5bc5a',Y:'#b38a42',o:'#ce884c'}; }
function drawBuilding(g,cell,X,Y){
  const b=cell.b, rows=BLD[b.type], pal=bpal(b.owner);
  pal.k='#494639';
  if(b.type==='farm'){ pal.Y='#8aa83f'; pal.y='#c9b45a'; pal.t='#a07f3e'; }
  if(b.type==='mine'){ pal.b='#2c2722'; }
  if(!['farm','mine'].includes(b.type)){
    g.fillStyle=mix(TC.road,TC.grass,.35);g.fillRect(X+1,Y+11,14,4);
  }
  stamp(g,rows,X,Y+T-rows.length,pal);
  if(['castle','tower','barracks'].includes(b.type)){
    g.fillStyle=pal.G;g.fillRect(X+6,Y+7,3,1);g.fillRect(X+9,Y+10,3,1);
  }
}
function terrainLayer(map){
  setTheme(themeOf(map));
  const c=mk(map.W*T,map.H*T+PAD), g=c.getContext('2d'); g.translate(0,PAD);
  for(let y=0;y<map.H;y++) for(let x=0;x<map.W;x++) drawTerrain(g,map,x,y);
  return c;
}
const DIG={0:['111','101','101','101','111'],1:['010','110','010','010','111'],2:['111','001','111','100','111'],3:['111','001','111','001','111'],4:['101','101','111','001','001'],5:['111','100','111','001','111'],6:['111','100','111','101','111'],7:['111','001','010','010','010'],8:['111','101','111','101','111'],9:['111','101','111','001','111']};
function digit(g,n,x,y,col){ const s=String(n); let ox=x; for(const ch of s){ const d=DIG[ch]; g.fillStyle=C.k; g.fillRect(ox-1,y-1,5,7); g.fillStyle=col||C.w;
  for(let r=0;r<5;r++) for(let i=0;i<3;i++) if(d[r][i]==='1') g.fillRect(ox+i,y+r,1,1); ox+=4; } }
const rimCache=new Map();
function unitRim(spr){
  if(rimCache.has(spr))return rimCache.get(spr);
  const c=mk(T+2,T+2),g=c.getContext('2d');
  for(const [x,y] of [[0,1],[2,1],[1,0],[1,2]])g.drawImage(spr,x,y);
  g.globalCompositeOperation='source-in';g.fillStyle='#f5e9c9';g.fillRect(0,0,T+2,T+2);
  rimCache.set(spr,c);return c;
}
function teamMark(g,owner,x,y){
  g.fillStyle=C.k;g.fillRect(x,y,5,4);g.fillStyle=PAL[owner].l;
  if(owner===1)g.fillRect(x+1,y+1,3,2);
  else {g.fillRect(x+2,y,1,1);g.fillRect(x+1,y+1,3,2);g.fillRect(x+2,y+3,1,1);}
}
function rangeTiles(g,set,attack){
  for(const k of set){const x=(k%1000)*T,y=Math.floor(k/1000)*T;
    g.fillStyle=attack?'rgba(200,83,71,.24)':'rgba(94,165,189,.24)';g.fillRect(x,y,T,T);
    g.fillStyle=attack?'#9e3e39':'#3d778a';
    // 범위 보기(Shift·적 유닛 누르기)는 색만 칠하고 칸마다의 모서리 표시를 그리지 않는다
    if(attack){if(!set.view)for(const [a,b] of [[1,1],[12,1],[1,12],[12,12]]){g.fillRect(x+a,y+b,3,1);g.fillRect(x+a,y+b,1,3);}}
    else {g.fillRect(x+1,y+1,14,1);g.fillRect(x+1,y+14,14,1);g.fillRect(x+1,y+1,1,14);g.fillRect(x+14,y+1,1,14);}
  }
}
// 지형 키: 건물 주인·체력이 바뀌면 지형층을 다시 그린다
function terrainKey(map){ let s=''; for(const r of map.grid) for(const c of r) if(c.b) s+=c.b.owner; return s; }

/* ---- 장면 ---- */
function draw(g, s, ui, now){
  const map=s.map, tk=map.id+':'+themeOf(map)+':'+terrainKey(map)+':'+(ui.terrainVer||0);
  if(!ui.terrain || ui.terrainKey!==tk){ ui.terrain=terrainLayer(map); ui.terrainKey=tk; ui.waterTiles=null; }
  g.imageSmoothingEnabled=false;
  g.drawImage(ui.terrain,0,0); g.save(); g.translate(0,PAD);
  if(!ui.waterTiles){ ui.waterTiles=[]; for(let y=0;y<map.H;y++) for(let x=0;x<map.W;x++){ const t=map.grid[y][x].t; if(t==='river'||t==='ocean'||t==='ford') ui.waterTiles.push([x,y]); } }
  { const ph=Math.floor(now/650); g.fillStyle='rgba(235,246,255,.8)';
    for(const [x,y] of ui.waterTiles){ const h=hash(x,y,ph&7); if(h%4) continue; g.fillRect(x*T+4+(h>>>3)%7,y*T+4+(h>>>7)%7,2,1); } }
  // 건물 체력(100 아래일 때 막대)
  for(let y=0;y<map.H;y++) for(let x=0;x<map.W;x++){ const b=map.grid[y][x].b; if(!b||b.hp>=100) continue;
    g.fillStyle=C.k; g.fillRect(x*T+1,y*T-3,14,3); g.fillStyle=b.hp>50?'#7fd04b':b.hp>25?'#f2b705':'#e5483a'; g.fillRect(x*T+2,y*T-2,Math.max(1,Math.round(12*b.hp/100)),1); }
  if(ui.moveSet) rangeTiles(g,ui.moveSet,false);
  if(ui.atkSet) rangeTiles(g,ui.atkSet,true);
  if(ui.helpSet){ g.fillStyle='rgba(120,230,140,.45)'; for(const k of ui.helpSet){ g.fillRect((k%1000)*T,Math.floor(k/1000)*T,T,T);} }
  if(ui.spots){ g.fillStyle='rgba(255,220,80,.55)'; for(const [x,y] of ui.spots) g.fillRect(x*T,y*T,T,T); }
  if(ui.path && ui.path.length>1){
    g.fillStyle='rgba(255,246,214,.95)';
    for(let i=0;i<ui.path.length;i++){ const [x,y]=ui.path[i]; g.fillRect(x*T+6,y*T+6,4,4);
      if(i){ const [px,py]=ui.path[i-1]; g.fillRect(Math.min(px,x)*T+6,Math.min(py,y)*T+6,Math.abs(px-x)*T+4,Math.abs(py-y)*T+4); } }
    const [ex,ey]=ui.path[ui.path.length-1]; g.fillStyle=C.k; g.fillRect(ex*T+5,ey*T+5,6,6); g.fillStyle=C.y; g.fillRect(ex*T+6,ey*T+6,4,4);
  }
  for(let y=0;y<map.H;y++) for(let x=0;x<map.W;x++){ const c=map.grid[y][x]; if(c.capId){ g.fillStyle=C.k; g.fillRect(x*T,y*T,7,7); g.fillStyle=C.y; g.fillRect(x*T+1,y*T+1,5,5); g.fillStyle=C.k; g.fillRect(x*T+2,y*T+2,1,4); g.fillRect(x*T+3,y*T+2,2,2);} }
  for(const u of s.units){
    let px=u.x*T, py=u.y*T;
    if(ui.anim && ui.anim.id===u.id){ const a=ui.anim, f=Math.min(1,(now-a.t0)/a.dur)*(a.path.length-1), i=Math.min(a.path.length-2,Math.floor(f)), r=f-i;
      if(a.path.length>1){ const [x0,y0]=a.path[Math.max(0,i)],[x1,y1]=a.path[Math.max(0,i)+1]; px=(x0+(x1-x0)*r)*T; py=(y0+(y1-y0)*r)*T; } }
    if(ui.hide===u.id) continue;
    const bob=(!u.done && u.owner===s.turn && !ui.anim && Math.floor(now/400)%2)?1:0;
    const spr=sprite(u.type,u.owner,u.done&&u.owner===s.turn);
    const rx=Math.round(px), ry=Math.round(py), tc=u.owner===1?'rgba(229,72,58,.6)':'rgba(58,120,232,.6)';
    g.fillStyle='rgba(15,20,10,.25)'; g.fillRect(rx+3,ry+15,10,1);
    g.fillStyle=tc; g.fillRect(rx+2,ry+14,12,1);
    g.drawImage(unitRim(spr),rx-1,ry-bob-1);
    g.drawImage(spr,rx,ry-bob);
    teamMark(g,u.owner,rx,ry+12);
    const hp=Math.ceil(u.hp/10);
    if(hp<10) digit(g,hp,rx+12,ry+10);
  }
  ui.fx=(ui.fx||[]).filter(f=>now-f.t0<f.dur);
  for(const f of ui.fx){ const p=(now-f.t0)/f.dur, X=f.x*T, Y=f.y*T;
    if(f.k==='boom'){ const r=2+p*9; g.fillStyle=p<.5?'#fff3c0':'#f08a2e'; g.fillRect(X+8-r,Y+8-r/1.4,r*2,r*1.4); g.fillStyle='#d8483a'; for(let i=0;i<6;i++){ const a=i*1.05+p, rr=r*1.2; g.fillRect(X+8+Math.cos(a)*rr-1,Y+8+Math.sin(a)*rr-1,2,2);} }
    else if(f.k==='hit'){ if(Math.floor(p*6)%2===0){ g.fillStyle='rgba(255,255,255,.7)'; g.fillRect(X,Y,T,T);} }
    else if(f.k==='glow'){ g.fillStyle=`rgba(${f.rgb||'255,236,140'},${.55*(1-p)})`; g.fillRect(X,Y-p*6,T,T); }
    else if(f.k==='num'){ g.font='bold 8px monospace'; g.textAlign='center'; const yy=Y+2-p*8; g.fillStyle=C.k; g.fillText(f.text,X+9,yy+1); g.fillStyle=f.col||'#fff'; g.fillText(f.text,X+8,yy); }
  }
  if(ui.cursor && ui.showCursor!==false){ const [cx,cy]=ui.cursor, o=Math.floor(now/300)%2?0:1, X=cx*T, Y=cy*T;
    g.fillStyle=C.k; for(const [a,b] of [[-1-o,-1-o],[T-4+o,-1-o],[-1-o,T-4+o],[T-4+o,T-4+o]]){ g.fillRect(X+a,Y+b,5,5);}
    g.fillStyle='#fff'; for(const [a,b,w,h] of [[-o,-o,4,1],[-o,-o,1,4],[T-4+o,-o,4,1],[T-1+o,-o,1,4],[-o,T-1+o,4,1],[-o,T-4+o,1,4],[T-4+o,T-1+o,4,1],[T-1+o,T-4+o,1,4]]) g.fillRect(X+a,Y+b,w,h);
  }
  g.restore();
}
const Render={T,PAD,draw,sprite,terrainLayer,PAL,THEMES,setTheme,themeOf};
root.Render=Render;
})(typeof self!=='undefined'?self:this);
