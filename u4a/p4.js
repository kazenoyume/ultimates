/* 絕亞 P4：完美亞歷山大（ぬけまる）
   規則：ぬけまる準拠的巨集（Sasamipyan、neko14 等）；座標：6 場 FFLogs 擊殺紀錄；時間：cactbot 時間軸（列表時間＝P4 開始後） */
(()=>{
const U=window.UWU,{TL,r2,pol,finalize,endPos,badge,rw,INF,angTo}=U;
const N={fw:'終審判決',motion:'行動命令',still:'靜止命令',optical:'制導',indiv:'個體斷罪',coll:'群體斷罪',fa:'未來觀測 α',ca:'未來確定 α',
  fb:'未來觀測 β',cb:'未來確定 β',sac:'聖禮',rsac:'拜火聖禮',jjump:'正義之躍',ocp:'加重誅罰',op:'誅罰',aj:'神聖大審判',grace:'株連',
  ti:'時空干涉',prison:'時間牢獄',obl:'污名神判',sol:'連帶神判',sev:'重罰神判',surety:'誓約神判'};
const R8=['MT','ST','H1','H2','D1','D2','D3','D4'];
const PA={bossName:'完美亞歷山大',bossCol:'#c9a227',bossR:3};
const done=sc=>finalize({...PA,...sc});
const PS=k=>window.TEA_PRESETS[k];
const pick=(o,k)=>{
  /* 規則版 rS：以實戰 1 的分配、拜火聖禮在南（實戰未出現） */
  if(k==='be'&&o.set==='rS') return ['rS',{...PS('be')[0],rad:'s',tag:'規則版'}];
  const set=o.set!=null?+o.set:1;return [set,PS(k)[set]]};
const setOpt=(k,set,lab,extra=[])=>({id:'set',label:'情形',val:String(set),options:TEA_uniq([...PS(k).map((x,i)=>[String(i),lab?lab(x):x.tag]),...extra])});
const COLS={yp:['黃親','#d4a000'],yc:['黃子','#e0b84a'],pp:['紫親','#8a55d6'],pc:['紫子','#a782e0']};
const SOUTH=Object.fromEntries(R8.map((k,i)=>[k,[r2(-3.6+(i%4)*2.4),r2(6.5+Math.floor(i/4)*2.2)]]));
const startPos=()=>({...SOUTH,MT:[0,-8.5]});

/* ---------- 終審判決・制導 ---------- */
const SPREAD={MT:[-3.5,-13],ST:[3.5,-13],H1:[-6,-2.5],H2:[6,-2.5],D3:[-10,8],D1:[-3.5,10.5],D2:[3.5,10.5],D4:[10,8]};
function scFW(o={}){
  const [set,P]=pick(o,'fw'), tl=new TL(), T=t=>r2(t-2);
  const init=startPos(), cur=r=>{const m=tl.moves[r];return m&&m.length?m[m.length-1].pts.at(-1):init[r]};
  tl.cast(T(5.1),4,N.fw);
  for(const k of ['yp','yc','pp','pc']) for(const r of P[k]) tl.add({k:'badge',on:r,s:COLS[k][0],t:T(9.8),d:T(24.8)-T(9.8),col:COLS[k][1]});   /* 實戰：9.8 附加 → 19.8 換成第 2 段 → 24.8 判定消失 */
  /* 黃親到北邊場邊、其他人到紫親旁（南） */
  const yp=P.yp[0], pp=P.pp[0];
  tl.mv(yp,T(10),2.5,[0,-18.5]);
  tl.mv(pp,T(10),2.5,[0,13.6]);
  R8.filter(r=>r!==yp&&r!==pp).forEach((r,i)=>tl.mv(r,T(10),2.5,[r2(-1.5+(i%3)*1.5),r2(10.4+Math.floor(i/3)*1.2)]));   /* 紫親正前方 2×3 */
  tl.cast(T(12.3),4,N.motion); tl.add({k:'tx',t:T(15.4),d:1.6,x:0,y:-4,s:'命令：照讀條指示「動」或「停」'});
  tl.add({k:'tx',t:T(19.5),d:3,x:0,y:-4,s:'強制移動（依 debuff）'});
  /* 第 2 段：紫親留在南、其他人往北（24.8 判定前到位；黃親留在北邊場邊不動） */
  /* 制導 ×2：分攤（TH 北・DPS 南）或散開（3 排） */
  const STACK={MT:[-1,-7.5],ST:[1,-7.5],H1:[-1,-6],H2:[1,-6],D1:[-1,6],D2:[1,6],D3:[-1,7.5],D4:[1,7.5]};
  /* 北集合（職能固定格 2 欄×4 排）：前排 H1・H2、MT・ST（＝分攤北的位置）、後排 D1・D2、D3・D4 */
  const NORTH={MT:STACK.MT,ST:STACK.ST,H1:STACK.H1,H2:STACK.H2,D1:[-1,-9],D2:[1,-9],D3:[-1,-10.5],D4:[1,-10.5]};
  R8.filter(r=>r!==yp&&r!==pp).forEach(r=>tl.mv(r,T(21.6),2.6,NORTH[r]));
  tl.cast(T(23.4),4,N.still); tl.add({k:'tx',t:T(26.5),d:1.6,x:0,y:3,s:'第 2 次命令'});
  const opt=P.opt||['stack','spread'];
  /* 實戰：讀條 34.6→37.6、40.8→43.8；判定 39.7、45.9（第 2 次就位要等第 1 次判定完） */
  [[34.6,39.7,33.1],[40.8,45.9,40.2]].forEach(([c0,hit,mv0],i)=>{
    const kind=opt[i]||'stack';
    tl.cast(T(c0),3,N.optical);
    const tg=kind==='stack'?STACK:SPREAD; for(const r of R8) if(Math.hypot(cur(r)[0]-tg[r][0],cur(r)[1]-tg[r][1])>.3) tl.mv(r,T(mv0),2.2,tg[r]);   /* 已在定點的人不動 */
    if(kind==='stack'){tl.add({k:'c',t:T(hit)-.8,d:.8,x:0,y:-6.8,r:3.5,share:1});tl.add({k:'c',t:T(hit)-.8,d:.8,x:0,y:6.8,r:3.5,share:1})}
    else for(const r of R8) tl.add({k:'c',t:T(hit)-.8,d:.8,on:r,r:5});   /* 個體斷罪：萌神神圖 ≈5.3、FFLogs <6.3 */
  });
  const nm=k=>k==='stack'?'分攤（'+N.coll+'）':'散開（'+N.indiv+'）';
  return done({id:'tea-p4-fw',title:N.fw+'・'+N.optical,init:{...init,boss:[0,0]},bossDir:0,tl,
    steps:[
      {d:T(10),n:'開場',cap:'完美亞歷山大在場中。MT 在北側拿王，其他人在南側。',who:[['MT','北側拿王'],['*','南側']]},
      {d:T(16.2)-T(10),n:N.fw,cap:`發下 4 種 debuff：黃親（1 人）・黃子（3 人）・紫親（1 人）・紫子（3 人）。\n黃親單獨到北邊場邊；紫親在南、其他 6 人在紫親旁邊（北側一點）。\n（黃子碰到黃親會死 → 拉開距離；紫子離紫親太遠會死 → 待在旁邊）`,
       who:[[yp,'黃親：北邊場邊'],[pp,'紫親：南邊'],['*','紫親旁邊']]},
      {d:T(21.6)-T(16.2),n:'命令・強制移動',cap:'行動／靜止命令：讀條結束時，行動＝要在移動、靜止＝不能動。\n判定後依 debuff 強制移動，之後再判定一次。',who:[['*','照命令動或停']]},
      {d:T(33.1)-T(21.6),n:'第 2 段',cap:'紫親留在南，其他人回到北側集合（黃親仍在北邊場邊）。\n北集合照職能排：前排 H1・H2、MT・ST（＝制導分攤北的位置），後排 D1・D2、D3・D4。\n24.8 秒 debuff 判定，接著再一次命令判定。',who:[[pp,'南邊不動'],['MT,ST,H1,H2','北側前排'],['D1,D2,D3,D4','北側後排']]},
      {d:T(40.2)-T(33.1),n:N.optical+' 1：'+nm(opt[0]),cap:'制導 2 次，每次隨機是分攤或散開。\n分攤：TH 北・DPS 南（同組被點 2 個時依順序分到南北）。\n散開：上排 MT・ST、中排 H1・H2、下排 D3・D1・D2・D4。',
       who:[['MT,ST,H1,H2','分攤：北'],['D1,D2,D3,D4','分攤：南']]},
      {d:T(46.6)-T(40.2),n:N.optical+' 2：'+nm(opt[1]),cap:'第 2 次制導（和第 1 次相反的種類居多）。',who:[['*','依種類分攤或散開']]}],
    vary:['黃／紫的分配（隨機）',`制導的順序（目前：${nm(opt[0])} → ${nm(opt[1])}）`],
    opts:[setOpt('fw',set,x=>`黃親 ${x.yp[0]}・紫親 ${x.pp[0]}`)]});
}

/* ---------- 未來觀測 α／未來確定 α ---------- */
const RING=[[-21.7,-9],[-9,-21.7],[9,-21.7],[21.7,-9]];
function crossAt(tl,t,p){const a=angTo(p,[0,0]);tl.add({k:'box',t,d:.8,x:p[0],y:p[1],w:16,h:90,rot:a});tl.add({k:'box',t,d:.8,x:p[0],y:p[1],w:16,h:90,rot:(a+90)%360})}
function scAlpha(o={}){
  const [set,P]=pick(o,'al'), tl=new TL(), T=t=>r2(t-50);
  const sx=P.safe==='w'?-1:1, north=[r2(7.2*sx),-16];
  /* 對面安全點＝不放十字那隻的對角線上（半徑 16.8，和 6 場實戰平均差 1 碼內）；
     面向安全點看：左＝集團罰＋無職、右＝加重罰，各離中心 2.5 碼（兩團間隔 5 碼） */
  const fa=sx>0?202.5:157.5, oc=pol(fa,16.8), lf=pol(fa-90,2.5);
  const shC=[r2(oc[0]+lf[0]),r2(oc[1]+lf[1])], oblC=[r2(oc[0]-lf[0]),r2(oc[1]-lf[1])];
  const init={...startPos(),boss:[0,0]};
  tl.cast(T(52.6),5,N.fa);   /* 時間＝cactbot（實戰紀錄 −1.2 秒） */
  tl.add({k:'tx',t:T(57.6),d:T(82)-T(57.6),x:0,y:-4,s:'看分身：自己的罰、哪一隻不放十字'});
  /* 分身（示意）：8 個分身先東西 4:4 */
  R8.forEach((r,i)=>tl.actor({id:'cl'+i,x:i<4?-10:10,y:-4.5+(i%4)*3,r:.9,col:'#c9a227',hollow:1,n:r,show:[T(58),T(76)]}));
  tl.cast(T(79.1),3.6,N.ca);
  RING.forEach((p,i)=>tl.actor({id:'pa'+i,kind:'boss',x:p[0],y:p[1],r:2.2,col:'#c9a227',n:'亞',dir:angTo(p,[0,0]),show:[T(86),T(97)]}));
  /* 走位：名譽罰 → 王側（北）安全點；集團罰＋無職 → 對面偏東；加重罰 → 對面偏西 */
  const obl=P.obl||[], sev=P.sev;
  tl.mv(sev,T(82.7),3,north);
  const rest=R8.filter(r=>r!==sev);
  const OO=[[-.6,-.4],[.6,-.4],[0,.6]], SO=[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]];
  rest.forEach(r=>{const isO=obl.includes(r);const j=isO?obl.indexOf(r):rest.filter(x=>!obl.includes(x)).indexOf(r);const c=isO?oblC:shC,d=(isO?OO:SO)[j%(isO?3:4)];tl.mv(r,T(82.7),3.2,[r2(c[0]+d[0]),r2(c[1]+d[1])])});
  tl.add({k:'badge',on:sev,s:'名譽罰',t:T(83),d:T(97)-T(83),col:'#d04040'});
  for(const r of obl) tl.add({k:'badge',on:r,s:'加重罰',t:T(83),d:T(97)-T(83),col:'#a05ce0'});
  /* 實戰（換成 cactbot 時間）：命令 89.9／94.0；名譽罰 92.9 → 集團罰 93.4（傷害 94.0）→ 加重罰 94.0（傷害 94.6）；十字 94.0／94.5／95.0 */
  tl.add({k:'tx',t:T(89.4),d:4.6,x:0,y:2,s:'命令：做和分身「相反」的動作'});
  tl.add({k:'c',t:T(92.2),d:.7,on:sev,r:27,col:'#d04040'});   /* 名譽罰：萌神神「直徑大於場地」、圖量 ≈27；FFLogs 只打到本人（其他人 >33） */
  tl.add({k:'c',t:T(93.3),d:.7,x:shC[0],y:shC[1],r:3,share:1});
  for(const r of obl) tl.add({k:'c',t:T(94),d:.6,on:r,r:.9,self:1});   /* 加重罰只打自己 */
  const casters=RING.filter(p=>!(Math.abs(p[0])===9&&Math.sign(p[0])===sx));
  casters.forEach((p,i)=>crossAt(tl,T(93.2)+i*.5,p));
  return done({id:'tea-p4-alpha',title:N.fa,init,bossDir:0,bossShow:[0,T(85.6)],tl,
    steps:[
      {d:T(57.6),n:'集合',cap:'王在場中，全員在南側。',who:[['*','南側集合']]},
      {d:T(82.7)-T(57.6),n:N.fa,cap:'出現 8 個分身，演出「未來」：\n・罰只顯示在自己的分身上（debuff 欄看不到）：名譽罰 1・集團罰 1・加重罰 3・無職 3\n・2 次行動／靜止命令：第 2 次分身會故意做錯 → 實戰要做相反的動作\n・北側外圈 4 隻亞歷山大裡有 1 隻（中間兩隻之一）不放十字 → 那隻腳下和它的對角是安全點',
       who:[['*','看分身：自己的罰、不放十字的那隻']]},
      {d:T(89.8)-T(82.7),n:N.ca+'・站位',cap:`ぬけまる：［王側安全點］名譽罰／［對面安全點］左＝集團罰＋無職、右＝加重罰（面向安全點看）。\n本圖：不放十字的是${sx<0?'西北':'東北'}側那隻 → 名譽罰 ${sev} 到${sx<0?'西北':'東北'}，其他人到${sx<0?'東南':'西南'}。`,
       who:[[sev,'名譽罰：王側安全點'],[obl.join(','),'加重罰：對面安全點（偏西）'],['*','集團罰＋無職：對面安全點（偏東）']]},
      {d:T(97)-T(89.8),n:'命令・罰・十字',cap:'命令要和分身相反；名譽罰（大範圍）→ 集團罰分攤 → 加重罰（單體，不能再吃別的）→ 3 隻亞歷山大依序放十字。',
       who:[['*','停在安全點']]}],
    vary:[`不放十字的那隻（目前：${sx<0?'西北':'東北'}側）`,'各人的罰（隨機）'],
    opts:[setOpt('al',set,x=>`安全側 ${x.safe==='w'?'西北':'東北'}・名譽罰 ${x.sev}`)]});
}

/* ---------- 加重誅罰・誅罰（換坦） ---------- */
function scPunish(){
  const tl=new TL(), T=t=>r2(t-104);
  const init={...startPos(),ST:[1.4,-8.5],boss:[0,0]};
  tl.cast(T(105),3,N.ocp);
  /* 實戰（第 1 次，cactbot 時間）：3 下 111.4／112.5／113.5 都是 MT＋ST 一起吃；誅罰 112.5 開始讀條（目標此時鎖定 MT），
     ST 在第 3 下後挑釁（MT 退避）拿王，117.4 誅罰仍打在 MT 身上 */
  [111.4,112.5,113.5].forEach(t=>tl.add({k:'c',t:T(t)-.6,d:.6,on:'MT',r:3,share:1,col:'tank'}));
  tl.cast(T(112.5),4.9,N.op); tl.add({k:'mk',icon:'target',s:'挑釁',t:T(114.2),d:1.2,on:'ST'});
  tl.mv('MT',T(114.6),1.4,[6,-8.5]); tl.mv('ST',T(114.6),1.4,[-6,-8.5]);   /* 實戰：第 3 下後兩坦往東西分開（誅罰只打 MT） */
  tl.add({k:'c',t:T(117.4)-.6,d:.6,on:'MT',r:5,col:'tank'});   /* 誅罰：萌神神圖 ≈4.8 */
  return done({id:'tea-p4-punish',title:N.ocp+'・'+N.op,init,bossDir:0,tl,
    steps:[
      {d:T(114.6),n:N.ocp,cap:'對 MT 連續 3 下，3 下都是兩坦站一起分攤。',who:[['MT,ST','3 下一起吃'],['*','南側']]},
      {d:T(118)-T(114.6),n:N.op+'（換坦）',cap:'誅罰開始讀條時就鎖定 MT → 誅罰還是打 MT。\nST 在第 3 下後挑釁（MT 退避）拿王，兩坦往東西分開（MT 東、ST 西），之後由 ST 坦。\n3 次的處理（6 場實戰一致）：第 1 次（α 後）兩坦分攤；第 2 次（β 後）主坦 ST 開無敵單吃 3 下；第 3 次（大審判後）主坦 MT 開大減傷單吃。',who:[['ST','挑釁拿王，往西'],['MT','往東，吃誅罰']]}],
    vary:['第 2 次 ST 主坦（無敵單吃）、第 3 次 MT 主坦（減傷單吃），之後照樣挑釁換坦']});
}

/* ---------- 未來觀測 β／未來確定 β ---------- */
function scBeta(o={}){
  const [set,P]=pick(o,'be'), tl=new TL(), T=t=>r2(t-125);
  const init={...startPos(),boss:[0,0]};
  const yp=P.yp[0], pp=P.pp[0], yc=P.yc, pc=P.pc, near=P.near||[], far=P.far||[];
  const pcNone=pc.find(r=>!near.includes(r)&&!far.includes(r)), pcFar=pc.find(r=>far.includes(r)), pcNear=pc.find(r=>near.includes(r));
  tl.cast(T(127.4),5,N.fb);   /* 時間＝cactbot（實戰紀錄 −1.4 秒） */ tl.add({k:'tx',t:T(132.3),d:T(169)-T(132.3),x:0,y:-4,s:'看分身：自己是黃／紫、親／子、連線'});
  tl.cast(T(167.3),3,N.cb);
  /* 起點：黃親北北西、紫親東邊場邊、其他人在東側集合 */
  tl.mv(yp,T(170.3),3,[-5,-18]); tl.mv(pp,T(170.3),3,[18.5,0]);
  R8.filter(r=>r!==yp&&r!==pp).forEach((r,i)=>tl.mv(r,T(170.3),3,[r2(15.4+(i%2)*1.2),r2(-1.3+Math.floor(i/2)*1.3)]));   /* 紫親內側 2×3 */
  /* 實戰（cactbot 時間）：黃／紫 175.6 附加 → 180.6 消失；接近／禁止線 175.6 → 182.6 */
  for(const [k,arr] of [['yp',[yp]],['yc',yc],['pp',[pp]],['pc',pc]]) for(const r of arr) tl.add({k:'badge',on:r,s:COLS[k][0],t:T(175.6),d:T(180.6)-T(175.6),col:COLS[k][1]});
  for(const r of near) tl.add({k:'badge',on:r,s:'接近',t:T(175.6),d:T(182.6)-T(175.6),col:'#3aa860',dy:1.15});
  for(const r of far) tl.add({k:'badge',on:r,s:'禁止',t:T(175.6),d:T(182.6)-T(175.6),col:'#3a8ee0',dy:1.15});
  if(near.length===2) tl.add({k:'te',a:near[0],b:near[1],t:T(175.6),d:7,col:'green'});
  if(far.length===2) tl.add({k:'te',a:far[0],b:far[1],t:T(175.6),d:7,col:'#3a8ee0'});
  /* 黃組＋綠線紫子到北（黃親原地不動、其他人靠過去）、無職紫子到西、藍線紫子到南、紫親在東 */
  /* 北：黃親（-5,-18）原地，5 人排在它內側（後排 3・前排 2），分攤中心 (-4,-16.4) */
  const NS=[[-5.2,-16.4],[-4,-16.4],[-2.8,-16.4],[-4.6,-15.2],[-3.4,-15.2]];
  [...yc,pcNear].filter(Boolean).forEach((r,i)=>tl.mv(r,T(175.6),2.6,NS[i]));   /* debuff 一出現就走（實戰 175.6～177.6 起跑） */
  if(pcNone) tl.mv(pcNone,T(175.6),3.6,[-18.5,0]);   /* 東・西・南三點對稱（紫親在東 18.5） */
  if(pcFar) tl.mv(pcFar,T(175.6),3.6,[0,18.5]);
  /* 實戰：集團罰分攤 182.6（北 5 人）→ 正義之躍 183.6（跳 3 人：東・西・南） */
  tl.cast(T(180.6),3,N.jjump,'分身');
  tl.add({k:'c',t:T(181.9),d:.7,x:-4,y:-16.4,r:4,share:1});
  for(const r of [pp,pcNone,pcFar].filter(Boolean)) tl.add({k:'c',t:T(182.9),d:.7,on:r,r:9});   /* 正義之躍：萌神神圖 ≈9 */
  /* 制導：分攤（黃北・紫南）或散開 */
  /* 實戰：制導讀條 184.6→187.6、判定 189.8；跳躍落地（183.6）後才就位 */
  tl.cast(T(184.6),3,N.optical);
  if(P.opt==='spread'){R8.forEach((r,i)=>tl.mv(r,T(184.4),2.4,pol(i*45,8)));R8.forEach(r=>tl.add({k:'c',t:T(189.2),d:.6,on:r,r:5}))}
  else{const Y=[yp,...yc],Pp=[pp,...pc];/* 黃組北・紫組南，各 2×2，以 (0,∓7.5) 為中心 */
    Y.forEach((r,i)=>tl.mv(r,T(184.4),2.4,[r2(-1.5+(i%2)*3),r2(-8.1+Math.floor(i/2)*1.2)]));Pp.forEach((r,i)=>tl.mv(r,T(184.4),2.4,[r2(-1.5+(i%2)*3),r2(6.9+Math.floor(i/2)*1.2)]));
    tl.add({k:'c',t:T(189.2),d:.6,x:0,y:-7.5,r:3.5,share:1});tl.add({k:'c',t:T(189.2),d:.6,x:0,y:7.5,r:3.5,share:1})}
  /* 拜火聖禮：往放月環的那隻跑（腳下安全） */
  /* 拜火聖禮：用過正義之躍的 3 隻（東・南・西）其中一隻放月環 */
  const RD={e:[90,'東'],w:[270,'西'],s:[180,'南']}[P.rad]||[90,'東'], rp=pol(RD[0],19), rx=P.rad==='w'?-1:1;
  tl.actor({id:'rpa',kind:'boss',x:rp[0],y:rp[1],r:2.2,col:'#c9a227',n:'亞',dir:(RD[0]+180)%360,show:[T(189),T(197)]});
  R8.forEach((r,i)=>{const q=pol(RD[0],15.6),n=pol(RD[0]+90,1);const o=(i%4-1.5)*1.2,b=Math.floor(i/4)*1.2;tl.mv(r,T(190.2),2.6,[r2(q[0]+n[0]*o-rp[0]/19*b),r2(q[1]+n[1]*o-rp[1]/19*b)])});
  tl.add({k:'o',t:T(193.9),d:.8,x:rp[0],y:rp[1],r0:10,r1:40});   /* 安全圈半徑：萌神神圖 ≈9.7、FFLogs 未被打者最遠 ≈10 */   /* 實戰 194.7 */
  return done({id:'tea-p4-beta',title:N.fb,init,bossDir:0,bossShow:[0,T(173.3)],tl,
    steps:[
      {d:T(132.3),n:'集合',cap:'全員南側。',who:[['*','南側']]},
      {d:T(170.3)-T(132.3),n:N.fb,cap:'分身演出未來。從分身判斷自己的身分：\n・外圈不動的是「親」：偏東西＝黃親、偏南＝紫親\n・其他是「子」，再看自己有沒有綠線（接近）或藍線（禁止）\n倖存分身中最遠的人會被正義之躍跳。',
       who:[['*','看分身判斷黃／紫、親／子、連線']]},
      {d:T(175.6)-T(170.3),n:N.cb+'・起點',cap:`ぬけまる起點：黃親在北偏西（${yp}）、紫親在東邊場邊（${pp}）、其他人在紫親內側集合。`,
       who:[[yp,'黃親：北偏西'],[pp,'紫親：東邊場邊'],['*','東側集合']]},
      {d:T(184.4)-T(175.6),n:'強制移動・'+N.jjump,cap:`強制移動後引導正義之躍（跳最遠的人）：\n・紫親（${pp}）東邊外圈・無職紫子（${pcNone||'—'}）西邊外圈・藍線紫子（${pcFar||'—'}）南邊外圈\n・其他人（黃組＋綠線紫子）靠到北邊的黃親（${yp}）身邊。\n先集團罰（北 5 人分攤），接著正義之躍。`,
       who:[[pp,'東：引導跳躍'],[pcNone||pp,'西：引導跳躍'],[pcFar||pp,'南：引導跳躍'],['*','北側']]},
      {d:T(190.2)-T(184.4),n:N.optical+'：'+(P.opt==='spread'?'散開':'分攤'),cap:'制導：分攤＝黃組北・紫組南（標記一定在黃親和紫親身上）；散開＝圍著治療散開。\n跳躍落地後再靠近。',
       who:[[[yp,...yc].join(','),'分攤時：北'],[[pp,...pc].join(','),'分攤時：南']]},
      {d:T(196)-T(190.2),n:N.rsac,cap:`往南跳的亞歷山大之一會放月環（拜火聖禮）→ 安全點在它腳下（本圖：${RD[1]}邊）。範圍很窄，開衝刺。`,
       who:[['*',`衝到${RD[1]}邊那隻的腳下`]]}],
    vary:['黃／紫、親／子、連線的分配（隨機）',`制導種類（目前：${P.opt==='spread'?'散開':'分攤'}）`,`放月環的那隻（目前：${RD[1]}；東・南・西 3 種，6 場實戰只出現東、西）`],
    opts:[setOpt('be',set,x=>`${x.opt==='spread'?'散開':'分攤'}・月環${x.rad==='w'?'西':'東'}`,[['rS','散開・月環南']])]});
}

/* ---------- 神聖大審判（萌神神「3 穿 1」） ---------- */
/* 3 種範圍（8 碼格點上的半徑 6 圓；格點＝FFLogs 施放位置），每次 3 種各出現一次、順序隨機 */
const AJP={1:[[-16,-16],[16,-16],[-16,16],[16,16],[-8,0],[0,0],[8,0],[8,-8],[-8,8]],
           2:[[0,-16],[-16,-8],[-8,-8],[16,0],[-16,8],[0,8],[-8,16],[8,16]],
           3:[[-8,-16],[8,-16],[16,-8],[0,-8],[-16,0],[8,8],[16,8],[0,16]]};
/* 中場右下 4 點各自會被哪一種打到 */
const FOCUS=[[[0,0],1],[[8,0],1],[[0,8],2],[[8,8],3]];
const AJORD=['123','132','213','231','312','321'];
function ajRoute(ord){
  const w1=+ord[0], w3=+ord[2];
  for(const [s,ps] of FOCUS) if(ps===w3) for(const [e,pe] of FOCUS) if(pe===w1&&Math.abs(s[0]-e[0])+Math.abs(s[1]-e[1])===8) return {start:s,end:e};
}
function scAJ(o={}){
  const ord=AJORD.includes(o.ord)?o.ord:'123', tl=new TL(), T=t=>r2(t-222);
  const init={...SOUTH,MT:[0,-8.5],boss:[0,0]};
  const {start,end}=ajRoute(ord);
  tl.cast(T(225.8),3,N.aj);   /* 實戰 225.8→228.8 */
  /* 預兆 231.9／233.9／235.9 → 爆炸 239.9／241.9／243.9 */
  const WC=['#e04848','#e0901a','#c9b000'];
  [...ord].forEach((pid,k)=>{const a=231.9+2*k,b=239.9+2*k;
    for(const c of AJP[pid]){
      tl.add({k:'c',t:T(a),d:1.9,x:c[0],y:c[1],r:6,col:WC[k],pv:1});   /* 預兆（不是傷害） */
      tl.add({k:'tx',t:T(a),d:1.9,x:c[0],y:c[1],s:String(k+1),size:.8});
      tl.add({k:'c',t:T(b)-.7,d:.7,x:c[0],y:c[1],r:6,col:WC[k]});   /* 半徑 6：萌神神圖 半徑/點距 ≈0.8；FFLogs 5.1 有被打、6.4 以外沒被打 */
      tl.add({k:'tx',t:T(b)-.7,d:.7,x:c[0],y:c[1],s:String(k+1),size:.8});
    }
    tl.add({k:'tx',t:T(a),d:1.9,x:0,y:-19.5,s:`預兆 第 ${k+1} 波＝範圍 ${pid}`,size:.9});
    tl.add({k:'tx',t:T(b)-.7,d:.7,x:0,y:-19.5,s:`第 ${k+1} 波爆炸`,size:.9})});
  /* 3 穿 1 的關注區（中場右下 4 點） */
  tl.add({k:'box',t:T(236),d:T(244)-T(236),x:4,y:4,w:16,h:16,rot:0,ghost:1,col:'accent',pv:1});
  tl.mv('MT',0,2.6,SOUTH.MT);   /* 其他人本來就在王的南側集合（4×2）；只有 MT 從北側補進自己的格子 */
  /* 安全格約 2 碼餘裕（點距 8、半徑 6）→ 8 人擠在格子正中間（±0.5 碼內） */
  const at=(p,t,d)=>tl.each(Object.fromEntries(R8.map((r,i)=>[r,[r2(p[0]-.5+(i%3)*.5),r2(p[1]-.5+Math.floor(i/3)*.5)]])),t,d);
  at(start,T(236.4),2.2);
  tl.add({k:'tx',t:T(236.4),d:T(240.2)-T(236.4),x:start[0]+(start[0]>end[0]?4.5:start[0]<end[0]?-4.5:0),y:start[1]+(start[1]>end[1]?4:start[1]<end[1]?-4:0),s:'② 起點',size:.8});
  tl.add({k:'tx',t:T(236.4),d:T(241.4)-T(236.4),x:end[0]+(end[0]>start[0]?4.5:end[0]<start[0]?-4.5:0),y:end[1]+(end[1]>start[1]?4:end[1]<start[1]?-4:0),s:'① 終點',size:.8});
  at(end,T(240.2),1.2);
  tl.cast(T(240),4.9,N.grace); tl.add({k:'c',t:T(244.2),d:.7,x:end[0],y:end[1],r:4,share:1});   /* 實戰 240.0→244.9 */
  const dir=(a,b)=>b[0]>a[0]?'右':b[0]<a[0]?'左':b[1]<a[1]?'上':'下';
  const ORDN=ord.split('').join('→');
  return done({id:'tea-p4-aj',title:N.aj+'・'+N.grace,init,bossDir:0,tl,
    steps:[
      {d:T(236.4),n:'集合・看預兆',cap:`全員在王的南側集合（MT 也過來，排成 4×2）。之後 3 波範圍依序亮起（範圍 1・2・3 各一次，順序隨機，共 6 種）。\n本圖：範圍 ${ORDN}。\n只看中場右下角 4 個點：左上只被範圍 1、右上也是範圍 1、左下是範圍 2、右下是範圍 3。`,
       who:[['*','南側集合，看 3 波的順序']]},
      {d:T(240.2)-T(236.4),n:'站「3 穿 1」起點',cap:`起點＝最後才炸的點（第 3 波）；終點＝最先炸的點（第 1 波），兩點相鄰。\n第 3 波預兆亮完就全員移到起點等。\n本圖：起點在終點的${dir(end,start)}側。`,
       who:[['*','移到起點（第 3 波的點）']]},
      {d:T(247)-T(240.2),n:'走進終點・'+N.grace,cap:'第 1 波一炸完，全員從起點走進終點（第 1 波剛炸過的點）。之後第 2、3 波都打不到。\n接著株連：8 人分攤，開減傷。\n簡記：最先炸的是終點，記下來；最後炸的是起點，直接走過去。',
       who:[['*','走進終點，分攤株連']]}],
    vary:[`3 波的順序（目前：範圍 ${ORDN}）`],
    opts:[{id:'ord',label:'波次順序',val:ord,options:AJORD.map((x,i)=>[x,`範圍 ${x.split('').join('→')}`])}]});
}

/* ---------- 時空干涉・時間牢獄 ---------- */
function scPrison(){
  const tl=new TL(), T=t=>r2(t-300);
  const init={...SOUTH,MT:[0,-8.5],boss:[0,0]};
  const order=['H1','H2','MT','ST','D1','D2','D3'];
  tl.cast(T(302.8),5,N.ti);
  /* 牢籠 7 個：東北起順時針每 45°、離中心 12.3、半徑 4（萌神神圖；FFLogs 第 1・2 個接的人在 48°／90°、離中心 11～12.7）；
     第 1 個判定＝時間牢獄開讀後 10 秒（cactbot 約 316），之後每 5 秒，第 7 個 346 → 347.6 狂暴 */
  order.forEach((r,i)=>{const p=pol(45+45*i,12.3),t=T(316.4)+i*5;tl.add({k:'tw',t:t-7,d:7.4,x:p[0],y:p[1],r:4,s:String(i+1)});tl.mv(r,t-4,2.4,p)});
  tl.add({k:'tx',t:T(305),d:6,x:0,y:-4,s:'時間牢獄（狂暴前）'});
  return done({id:'tea-p4-prison',title:N.ti+'・'+N.prison,init,bossDir:0,tl,
    steps:[{d:T(312),n:N.ti,cap:'狂暴前：時間牢獄的牢籠（7 個）從東北開始順時針每 5 秒降下一座，每座都要有人進去。',who:[['*','準備進塔']]},
           {d:T(352)-T(312),n:'進塔順序',cap:'牢籠共 7 個，每座 1 人（進去的人會被凍結）。常見順序：補師 → 坦克 → DPS（依隊伍安排）。\n死掉的人要在塔外復活再進自己的塔。',who:[['H1','1 號塔（東北）'],['H2','2 號塔'],['MT','3 號塔'],['ST','4 號塔'],['D1,D2,D3','5～7 號塔'],['D4','不用進塔']]}],
    vary:['進塔順序依隊伍安排（本圖為常見例）']});
}

function build(opts){
  const g=id=>opts[id]||{};
  const SC={};
  SC['tea-p4-fw']=scFW(g('tea-p4-fw'));
  SC['tea-p4-alpha']=scAlpha(g('tea-p4-alpha'));
  SC['tea-p4-punish']=scPunish();
  SC['tea-p4-beta']=scBeta(g('tea-p4-beta'));
  SC['tea-p4-aj']=scAJ(g('tea-p4-aj'));
  SC['tea-p4-prison']=scPrison();
  for(const k in SC) if(window.TEA_applyKF) window.TEA_applyKF(SC[k]);
  return SC;
}
const ROWS=[
 {id:'tea-p4-fw',t:9.1,n:N.fw,sc:'tea-p4-fw',st:1},
 {id:'tea-p4-cmd',t:16.1,n:'命令・強制移動',sc:'tea-p4-fw',st:2},
 {id:'tea-p4-cmd2',t:26.3,n:'第 2 段命令',sc:'tea-p4-fw',st:3},
 {id:'tea-p4-optical',t:36.5,n:N.optical+' 1',sc:'tea-p4-fw',st:4},
 {id:'tea-p4-optical-2',t:42.7,n:N.optical+' 2',sc:'tea-p4-fw',st:5},
 {id:'tea-p4-fate-a',t:57.6,n:N.fa,sc:'tea-p4-alpha',st:1},
 {id:'tea-p4-cal-a',t:82.6,n:N.ca+'（安全點）',sc:'tea-p4-alpha',st:2},
 {id:'tea-p4-cal-a-hit',t:92.8,n:'罰・十字',sc:'tea-p4-alpha',st:3},
 {id:'tea-p4-punish-1',t:108,n:N.ocp+'・'+N.op,tag:'tank',sc:'tea-p4-punish',st:0},
 {id:'tea-p4-fate-b',t:132.3,n:N.fb,sc:'tea-p4-beta',st:1},
 {id:'tea-p4-cal-b',t:170.3,n:N.cb+'（起點）',sc:'tea-p4-beta',st:2},
 {id:'tea-p4-jjump',t:182.5,n:N.jjump,sc:'tea-p4-beta',st:3},
 {id:'tea-p4-optical-b',t:186.5,n:N.optical,sc:'tea-p4-beta',st:4},
 {id:'tea-p4-radiant',t:193.5,n:N.rsac,sc:'tea-p4-beta',st:5},
 {id:'tea-p4-punish-2',t:206.8,n:N.ocp+'・'+N.op,tag:'tank',sc:'tea-p4-punish',st:0},
 {id:'tea-p4-aj',t:226.2,n:N.aj,sc:'tea-p4-aj',st:0},
 {id:'tea-p4-grace',t:242.5,n:N.grace,tag:'stack',sc:'tea-p4-aj',st:2},
 {id:'tea-p4-punish-3',t:252.6,n:N.ocp+'・'+N.op,tag:'tank',sc:'tea-p4-punish',st:0},
 {id:'tea-p4-aj-2',t:271.7,n:N.aj+'（第 2 次）',sc:'tea-p4-aj',st:0},
 {id:'tea-p4-grace-2',t:287.9,n:N.grace,tag:'stack',sc:'tea-p4-aj',st:2},
 {id:'tea-p4-prison',t:302.8,n:N.ti+'・'+N.prison,tag:'enrage',sc:'tea-p4-prison',st:0},
];
UWU.register({floor:'seven',order:4,key:'perfect',label:'P4 完美亞歷山大',build,rows:ROWS,defaultRow:'tea-p4-fw'});
})();
