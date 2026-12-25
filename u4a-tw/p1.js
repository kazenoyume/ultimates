/* 絕亞 P1：有生命活水（狩獵人偶無視）＋ 限制器減檔（麻將 1211）
   走位照打法規則畫（ふうcだよ「ヤークト完全無視」解說、巴哈 1211）；FFLogs 6 場用來對時間軸・目標・狀態；時間依 cactbot 時間軸 */
(()=>{
const U=window.UWU,{TL,r2,pol,finalize,endPos,posAt,badge,rw,INF,angTo}=U;
const N={swing:'流體擺動',strike:'流體強襲',cascade:'傾瀉',parting:'離別之手',prayer:'祈禱之手',pain:'苦痛之手',protean:'萬變水波',
  exhaust:'污染蒸氣',embolus:'填充水壓',rage:'活水之怒',doll:'狩獵人偶',hand:'活水之手',body:'有生命活水',
  lc:'限制器減檔',hawk:'鷹式破壞砲',middle:'中間衝擊波',sword:'阿爾法之劍',charge:'超級摧毀者衝擊',jkick:'正義飛踢'};
const R8=['MT','ST','H1','H2','D1','D2','D3','D4'];
const DIRN=['北','東北','東','東南','南','西南','西','西北'];
/* 相對羅盤角（0=北、順時針；以缺口為南的相對座標）＋場景旋轉量 g → 本場實際方位名。
   水圈相對角：北水圈 0、東水圈 90、西水圈 270；側向：南 180、西南 225…。
   讓文字方位詞跟著圖一起旋轉（g 必為 45 的倍數，故可直接查 DIRN）。 */
const RN=(rel,g)=>DIRN[((((rel+g)%360)+360)%360)/45|0];
const rotP=(p,g)=>{const e=g*Math.PI/180,c=Math.cos(e),s=Math.sin(e);return[r2(p[0]*c-p[1]*s)+0,r2(p[0]*s+p[1]*c)+0]};
const rotM=(m,g)=>Object.fromEntries(Object.entries(m).map(([k,p])=>[k,rotP(p,g)]));
const LQ={bossName:N.body,bossCol:'var(--water)',bossR:2.6};


/* ================= 有生命活水 ================= */
/* 走位全部照打法規則（不套實戰座標）。座標以「水圈缺口＝南」為準，再依選項旋轉 g 度；
   開場（還沒出水圈）用絕對方向：王在場中面北、MT 北、其他人在王的南側。
   FFLogs 6 場只用來決定：缺口方向、人偶刷新、水球來源、挑釁時間、坦克分工、誰該被打到。 */
const POOLS={n:[0,-15],e:[15,0],w:[-15,0]};
/* 狩獵人偶 2 種刷新（萌神神）：以缺口為南時，四隻在 22.5° 或 67.5° 起每 90° 一隻，距中心 7 碼 */
let DOLLS=[22.5,112.5,202.5,292.5].map(a=>pol(a,7));
const setDolls=off=>{DOLLS=[0,90,180,270].map(a=>pol(a+off,7))};
function liquidCommon(tl,g,t0,{pools=true,dolls=false,dollFrom=0}={}){
  if(pools) for(const k in POOLS){const p=rotP(POOLS[k],g);tl.add({k:'pool',t:t0,d:INF,x:p[0],y:p[1],r:7,col:'water'});tl.actor({id:'rage'+k,kind:'orb',x:p[0],y:p[1],r:1.5,col:'water',n:N.rage,show:[t0,INF]})}
  if(dolls) DOLLS.forEach((p,i)=>{const q=rotP(p,g);tl.actor({id:'doll'+i,x:q[0],y:q[1],r:1.1,col:'#c0392b',n:'人偶',show:[dollFrom,INF]})});
}
const handActor=(x,y,o={})=>({id:'hand',kind:'boss',x,y,r:2,col:'var(--water)',n:'手',...o});
const dst=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* 一步走到：跑速約 6 碼/秒；路線會碰到水圈就在水圈外側加一個轉折點 */
function go(tl,id,t,from,to,spd=6){
  let pts=[to];
  for(const k in POOLS){const c=POOLS[k],dx=to[0]-from[0],dy=to[1]-from[1],L2=dx*dx+dy*dy; if(!L2) continue;
    const u=Math.max(0,Math.min(1,((c[0]-from[0])*dx+(c[1]-from[1])*dy)/L2)), q=[from[0]+u*dx,from[1]+u*dy], dd=dst(q,c);
    if(dd<7.6){const n=dd>1e-6?[(q[0]-c[0])/dd,(q[1]-c[1])/dd]:[-dy/Math.sqrt(L2),dx/Math.sqrt(L2)];pts=[[r2(c[0]+n[0]*8.3),r2(c[1]+n[1]*8.3)],to];}}
  let L=0,p=from; for(const q of pts){L+=dst(p,q);p=q}
  tl.walk(id,t,r2(Math.max(.8,L/spd)),pts);
}

/* 分裂後（缺口＝南）的固定站位 */
const SPLIT={boss:[0,12.2],MT:[0,18.6],hand0:[0,-2.5],ST0:[0,-6.4],
  /* 本體後方（北側）的人群：近戰貼王背、其他人在後面一排 */
  D1:[-3.4,11.4],D2:[3.4,11.4],ST:[-3.4,8.8],H2:[3.4,8.8],D3:[0,8.4],
  /* 引導：東・西水圈南側外圈、北水圈西南側 */
  H1:[17,8],D4:[-17,8],D3b:[-7.5,-11.5],
  /* 第 1 次萬變水波的預兆定住後橫移（同時也是第 2 次的引導位置） */
  H1s:[14.2,9.6],D4s:[-14.2,9.6],
  hand:[2.6,15.4]};
/* 打倒本體：本體拉到西水圈南側（西南場邊），王面向場邊；人群在本體後方、西水圈與人偶範圍之間 */
const BURN={boss:[-10,11.6],hand:[-8.4,13.8],MT:[-11.2,16.2],ST:[-5.2,16.6],
  /* 3 排×2（沿著西水圈外緣斜排）：近戰 D1・D2 最靠本體 */
  H1:[-16.5,8],D3:[-15,8],H2:[-16,9.5],D1:[-14.5,9.5],D4:[-15.5,11],D2:[-14,11]};

function scOpen(o={}){
  const g=((o.gap!=null?+o.gap:4)*45+180)%360, A=p=>rotP(p,-g), tl=new TL();
  /* 場景時間 0 = 戰鬥 6.0 秒。開場集合（絕對方向）：王場中面北、MT 北、ST 西側，近戰貼王背、其他 4 人後面一排 */
  const F={boss:[0,-1],MT:[0,-5.4],ST:[-3.6,0.4],D1:[-1.5,2.4],D2:[1.5,2.4],H1:[-3.3,5],D3:[-1.1,5],D4:[1.1,5],H2:[3.3,5]};
  const init=Object.fromEntries(Object.entries(F).map(([k,p])=>[k,A(p)]));
  tl.add({k:'v',t:4.6,d:.8,from:'boss',to:'MT',arc:90,r:12,col:'tank'});
  tl.cast(9.3,4.2,N.cascade); rw(tl,13.5,1.6);
  liquidCommon(tl,0,13.5);
  tl.actor(handActor(...SPLIT.hand0,{show:[14.6,INF],dir:0}));
  /* 分裂・就位（14.0）：全員同時一步到位 */
  const T=14;
  tl.mv('boss',T,3.6,SPLIT.boss).turn(T,180,3.6); go(tl,'MT',T,init.MT,SPLIT.MT,4.8);
  go(tl,'ST',T,init.ST,SPLIT.ST0);
  go(tl,'H1',T,init.H1,SPLIT.H1); go(tl,'D4',T,init.D4,SPLIT.D4); go(tl,'D3',T,init.D3,SPLIT.D3b);
  for(const k of ['D1','D2','H2']) go(tl,k,T,init[k],SPLIT[k]);
  const sc=finalize({...LQ,id:'tea-l-open',title:'開怪・傾瀉',init:rotM(init,g),bossDir:0,tl:rot(tl,g),
    steps:[
      {d:4.6,n:'開怪',cap:'MT 把有生命活水拉在場中，王面北。\nST 在王的西側，近戰貼王背，其他 4 人在後面一排。',who:[['MT','王的北邊拉王'],['ST','王的西側'],['D1,D2','王背後'],['H1,D3,D4,H2','王背後第二排']]},
      {d:4.7,n:N.swing,cap:'對 MT 的正面扇形死刑（流體擺動），其他人都在王的背後，不動。',who:[['MT','吃死刑'],['*','原地不動']]},
      {d:4.2,n:N.cascade+' 讀條',cap:'全體攻擊（傾瀉）。\n爆發時機：傾瀉讀條時吃藥，落地瞬間開爆發（另一種做法是落地後 2～3 個 GCD 再爆發，ST 也一起）。',who:[['*','吃藥，準備爆發']]},
      {d:6.6,n:'分裂・就位',cap:`場邊出現 3 個水圈（不能踩），以「沒有水圈的方向」當作南。\n活水之手在場中分出來（血量平分）。\n全員同時一步就位：\nMT 把本體拉到${RN(180,g)}邊場邊（王面向場邊）；ST 去場中${RN(0,g)}側拿手。\nH1 到${RN(90,g)}水圈${RN(180,g)}側外圈、D4 到${RN(270,g)}水圈${RN(180,g)}側外圈、D3 到${RN(0,g)}水圈${RN(225,g)}側（準備引導萬變水波）。\nD1・D2・H2 到本體後方（${RN(0,g)}側）。\n只打本體，不要用範圍攻擊。`,
       who:[['MT',`把本體拉到${RN(180,g)}邊場邊`],['ST',`場中${RN(0,g)}側拿手`],['H1',`${RN(90,g)}水圈${RN(180,g)}側外圈`],['D4',`${RN(270,g)}水圈${RN(180,g)}側外圈`],['D3',`${RN(0,g)}水圈${RN(225,g)}側外圈`],['D1,D2,H2','本體後方']]}],
    vary:[`水圈缺口的方向（目前：${DIRN[(o.gap!=null?+o.gap:4)]}）→ 分裂後以缺口當南`],
    opts:[{id:'set',label:'情形',val:String(o.set!=null?+o.set:1),options:TEA_uniq(window.TEA_PRESETS.p1.map((x,i)=>[String(i),`缺口在${DIRN[x.gap]}`]))}]});
  return sc;
}

/* 將以「缺口＝南」寫好的時間軸整個旋轉 g 度 */
function rot(tl,g){
  if(!g) return tl;
  const P=p=>rotP(p,g);
  for(const id in tl.moves) for(const m of tl.moves[id]) m.pts=m.pts.map(P);
  for(const id in tl.turns) for(const t of tl.turns[id]) t.dir=(t.dir+g)%360;
  for(const f of tl.fx){
    if(f.x!=null&&f.y!=null&&f.k!=='tx'){const q=P([f.x,f.y]);f.x=q[0];f.y=q[1]}
    if(f.x2!=null){const q=P([f.x2,f.y2]);f.x2=q[0];f.y2=q[1]}
    if(f.dir!=null&&!f.to&&!f.face) f.dir=(f.dir+g)%360;
    if(f.rot!=null&&!f.toward) f.rot=(f.rot+g)%360;
  }
  for(const a of tl.extra){if(a.x!=null){const q=P([a.x,a.y]);a.x=q[0];a.y=q[1]} if(a.dir!=null) a.dir=(a.dir+g)%360}
  return tl;
}
/* 水球（填充水壓）從 2 個水圈慢慢往分裂時的本體位置移動；u=走了幾成 */
const orbAt=(k,u)=>{const p=POOLS[k],b=SPLIT.boss;return[r2(p[0]+(b[0]-p[0])*u),r2(p[1]+(b[1]-p[1])*u)]};
const ORBS={nw:['n','w'],ne:['n','e'],ew:['e','w']};

function scSplit(o={}){
  const g=((o.gap!=null?+o.gap:4)*45+180)%360, orbs=o.orbs||'ew', tl=new TL(), S=SPLIT;
  /* 場景時間 0 = 戰鬥 26.0 秒 */
  /* 二宏打法：本體貼南場邊、MT 在本體右邊(東)、D1/D2/H2/ST 在本體身後(北側人群)；
     死刑時本體打 MT、手打 ST（ST 出列到手的正西引導手，使手扇形背對東邊的 MT，兩扇形不重疊） */
  const G={boss:[1,16.8],MT:[6.8,16.8],hand:[-2.5,16.8],STbait:[-7.6,16.8],ST:[-3,11.5],D1:[-1,12.5],D2:[3.2,12.5],H2:[1,10.6]};
  const init={boss:G.boss,MT:G.MT,ST:S.ST0,H1:S.H1,D4:S.D4,D3:S.D3b,H2:G.H2,D1:G.D1,D2:G.D2};
  liquidCommon(tl,0,-1,{dolls:true,dollFrom:12.4});
  tl.actor(handActor(...S.hand0,{dir:0}));
  /* 手發光（4.0 = 30 秒）→ 布 */
  tl.add({k:'tx',t:3.6,d:3,on:'hand',x:0,y:0,s:'布'});
  /* MT 挑釁手把手拉到本體西側定位；同時 ST 回本體身後的人群（還不引導） */
  const tp=[6.1,6.7,6.4,7.1,6.3,5.8][o.set]??6.3;
  tl.add({k:'mk',icon:'target',s:'挑釁',t:tp,d:1.2,on:'MT'});
  tl.mv('hand',tp,3,G.hand).turn(tp,180,3,'hand');
  go(tl,'ST',tp,S.ST0,G.ST);
  /* 死刑快來：ST 出列到手的正西側引導手（手扇形朝西、背對東邊的 MT） */
  go(tl,'ST',9.8,G.ST,G.STbait);
  tl.turn(10.6,angTo(G.hand,G.STbait),.4,'hand');
  tl.cast(4.6,5.2,N.parting,'活水之手');
  tl.add({k:'tx',t:9.8,d:1.6,x:0,y:4,s:N.parting+'：少量傷害'});
  /* 萬變水波（FFLogs 6 場）：
     第 1 次 49B5 讀條 33.4→36.4：預兆在讀條開始（7.6）就朝最近的人定住 → 引導的人看到預兆後橫移躲開，6 場都沒人被打到。
     第 2 次 49B6 38.5 判定（12.7）：沒預兆、朝當下最近的人、射程很長（FFLogs：33.9 碼處仍被打到）。
     扇形寬度：萌神神圖約 20°；FFLogs 夾值 17°～31°（第 2 次偏 8.6° 仍被打到、第 1 次偏 18° 沒被打到）→ 兩次都畫 20°。
     第 1 次（有預兆）長度依萌神神圖約 18 碼。
       北水圈的這道沿著跑回人群的 D3 一路打到後方人群 → 6 場都是 8 人各吃 1 下（全員易傷 4 秒），屬於打法內的正常傷害。 */
  const bait={n:'D3',e:'H1',w:'D4'};
  for(const k in POOLS){const p=POOLS[k];
    tl.add({k:'v',t:7.6,d:3.1,x:p[0],y:p[1],lockTo:bait[k],lockT:7.6,dir:0,arc:20,r:18});
    tl.add({k:'v',t:11.4,d:1.3,x:p[0],y:p[1],to:bait[k],arc:20,r:35,ghost:1,...(k==='n'?{grp:1}:{})});}
  /* 9.4：H1・D4 橫移（往水圈內側）＝躲第 1 次、同時引導第 2 次；D3 同時經場中跑回本體後方 */
  go(tl,'H1',9.4,S.H1,S.H1s); go(tl,'D4',9.4,S.D4,S.D4s); go(tl,'D3',9.4,S.D3b,S.D3);
  /* 雙死刑 37.7（11.7）：本體朝 MT(東)、手朝 ST(西)，兩扇形背對背不重疊，各自坦克吃 */
  tl.add({k:'v',t:11.1,d:.6,from:'boss',to:'MT',arc:90,r:12,col:'tank'});
  tl.add({k:'v',t:11.1,d:.6,from:'hand',to:'ST',arc:90,r:12,col:'tank'});
  /* 人偶污染蒸氣 481E（39.5 判定）：以人偶為中心約 8.7 碼（FFLogs：8.7 碼內有人被打到、8.8 碼外沒有），0 傷害、留下減益 5 秒。
     打法無視人偶：本體後方的人群吃 1 層沒關係（6 場都有 1～5 人吃到），2 層才會死 → 減益在 build 依站位標上 */
  DOLLS.forEach(p=>tl.add({k:'c',t:12.7,d:1,x:p[0],y:p[1],r:8.7,grp:1,vapor:1}));
  /* 狀態（FFLogs）：第 2 次萬變水波後 8 人都有易傷 4 秒 */
  R8.forEach(k=>tl.add({k:'badge',on:k,s:'易傷',t:12.7,d:4,col:'#8a55d6',dy:.9}));
  /* 水球（填充水壓）41.6（15.6）：從 2 個水圈往王移動（FFLogs 6 場依序 東西・北東・東西・東西・北西・東西） */
  ORBS[orbs].forEach((k,i)=>{const p=POOLS[k];tl.actor({id:'orb'+i,kind:'orb',x:p[0],y:p[1],r:1.3,col:'#2f9be0',show:[15.6,INF]});
    tl.mv('orb'+i,15.6,3.4,orbAt(k,.32));
    tl.add({k:'arrow',t:15.6,d:3.4,x:p[0],y:p[1],x2:orbAt(k,.75)[0],y2:orbAt(k,.75)[1],col:'#2f9be0'})});
  tl.cast(13.6,3.2,N.pain,'活水之手'); rw(tl,16.8,1.4);
  tl.add({k:'tx',t:15.2,d:3.6,x:0,y:-4,s:'全團減傷硬吃（不調血量）'});
  const sc=finalize({...LQ,id:'tea-l-split',title:'手的猜拳・萬變水波・苦痛之手',init:rotM(init,g),bossDir:(90+g)%360,tl:rot(tl,g),
    steps:[
      {d:4,n:'打本體',cap:`分裂後 MT 已把本體拉到${RN(180,g)}邊場邊、本體面向${RN(90,g)}（右邊）的 MT；D1・D2・H2 和 ST 在本體身後（${RN(0,g)}側）。\nST 先在場中${RN(0,g)}側把手拉開，讓手和本體保持距離。\nH1・D4・D3 已在水圈旁等著引導萬變水波。\n全員只打本體（不要用範圍攻擊，會把人偶拉過來）。`,who:[['MT',`${RN(180,g)}邊場邊拉本體，本體面${RN(90,g)}`],['ST',`場中${RN(0,g)}側拿手，之後回身後人群`],['*','只打本體']]},
      {d:5.4,n:'手變布',cap:`手和本體距離遠 → 手發藍光變成「布」。\nMT 看到布就挑釁手，把手拉到本體${RN(270,g)}側定位；ST 同時回到本體身後的人群。\n接著手放離別之手（布＋兩隻靠近 → 只有少量傷害）。\n同時 3 個水圈出現扇形預兆（萬變水波第 1 次），一出現就朝最近的人（H1・D4・D3）定住。`,
       who:[['MT',`挑釁手，把手拉到本體${RN(270,g)}側`],['ST','回本體身後人群'],['H1,D4,D3','站在水圈旁讓預兆朝自己'],['*','繼續打本體']]},
      {d:3.3,n:N.protean,cap:`3 個水圈裡的活水之怒各放 2 次扇形，都朝最近的人。\n第 1 次（有預兆、方向已定住）：H1・D4 往水圈內側橫移一步躲開，原地等第 2 次；D3 同時經場中跑回本體身後。\n第 2 次（沒預兆、很長）：${RN(90,g)}・${RN(270,g)}兩道打 H1・D4，${RN(0,g)}邊那道沿著 D3 打進身後人群 → 全員各吃 1 下（易傷 4 秒），只吃 1 下就沒事。\n同時本體和手的死刑一起來：ST 從人群出列到手的${RN(270,g)}側引導手 → 本體朝${RN(90,g)}打 MT、手朝${RN(270,g)}打 ST，兩個扇形背對背不會重疊，MT 和 ST 各吃各的（不用無敵）。`,
       who:[['MT',`在本體${RN(90,g)}側吃本體的死刑`],['ST',`出列到手${RN(270,g)}側，吃手的死刑`],['H1',`${RN(90,g)}水圈：橫移一步，引導第 2 次`],['D4',`${RN(270,g)}水圈：橫移一步，引導第 2 次`],['D3',`${RN(0,g)}水圈引導後跑回本體身後（第 2 次會帶進人群）`],['*','本體身後']]},
      {d:5.4,n:N.pain,cap:'4 隻狩獵人偶出現，放污染蒸氣（人偶周圍約 9 碼，0 傷害、減益 5 秒）→ 不處理，吃 1 層沒關係。\n2 個水圈出現藍色水球，慢慢往王移動（碰到人或王會爆）。\n苦痛之手：本體和手血量差距大會變成大傷害 → 這套打法不調血量，全團開減傷硬吃（H1・D4 在原地也在治療範圍內，不用回來）。\n減傷時機：離別之手前後開、雙死刑時補上；護盾在萬變水波之後。牽制・昏亂・雪仇・武器破壞一律放在「手」身上。',
       who:[['*','原地不動，減傷全開'],['MT','繼續拿本體'],['ST','繼續拿手']]}],
    vary:[`水圈缺口的方向（目前：${DIRN[(o.gap!=null?+o.gap:4)]}）`,'狩獵人偶有 2 種刷新位置',`出現水球的 2 個水圈（目前：${{nw:`${RN(0,g)}・${RN(270,g)}`,ne:`${RN(0,g)}・${RN(90,g)}`,ew:`${RN(90,g)}・${RN(270,g)}`}[orbs]}）`],
    opts:[{id:'set',label:'情形',val:String(o.set!=null?+o.set:1),options:TEA_uniq(window.TEA_PRESETS.p1.map((x,i)=>[String(i),`缺口在${DIRN[x.gap]}`]))},
          {id:'orbs',label:'水球出現',val:orbs,options:[['nw',`${RN(0,g)}・${RN(270,g)}水圈`],['ne',`${RN(0,g)}・${RN(90,g)}水圈`],['ew',`${RN(90,g)}・${RN(270,g)}水圈`]]}]});
  return sc;
}

function scBurn(o={}){
  const g=((o.gap!=null?+o.gap:4)*45+180)%360, tl=new TL(), S=SPLIT, B=BURN;
  /* 場景時間 0 = 戰鬥 45.0 秒；起點＝苦痛之手時的站位 */
  const init={boss:S.boss,MT:S.MT,ST:S.ST,H1:S.H1s,D4:S.D4s,D3:S.D3,H2:S.H2,D1:S.D1,D2:S.D2};
  liquidCommon(tl,0,-1,{dolls:true});
  tl.actor(handActor(...S.hand,{dir:angTo(S.hand,S.MT),show:[-1,21]}));
  ORBS[o.orbs||'ew'].forEach((k,i)=>{tl.actor({id:'orb'+i,kind:'orb',x:orbAt(k,.32)[0],y:orbAt(k,.32)[1],r:1.3,col:'#2f9be0'});tl.mv('orb'+i,0,14,orbAt(k,.62))});
  /* ST 挑釁哪一隻依實戰（FFLogs 挑釁紀錄＋本體 49B0／手 49B7 死刑目標）：情形 0・1・4・5 ST 挑釁本體、MT 留手；情形 2・3 ST 挑釁手。
     挑釁時間依實戰（ST 到位前的就延到到位後） */
  const SP=[[3.1,'boss'],[3,'boss'],[5,'hand'],[4,'hand'],[3.5,'boss'],[8.4,'boss']][o.set]||[5,'hand'];
  const tP=Math.max(SP[0],3.8), byBoss=SP[1]==='boss';
  /* 0.4：全員同時一步走到西水圈南側；MT 拉著兩隻王到場邊，ST 到另一個坦克點 */
  tl.mv('boss',.4,3.4,B.boss).turn(.4,angTo(B.boss,B.MT),3.4);
  tl.mv('hand',.4,3.4,B.hand).turn(.4,angTo(B.hand,B.MT),3.4,'hand');
  go(tl,'MT',.4,S.MT,B.MT,3.6);
  for(const k of ['ST','H1','H2','D1','D2','D3','D4']) go(tl,k,.4,init[k],B[k]);
  tl.add({k:'mk',icon:'target',s:'挑釁'+(byBoss?'本體':'手'),t:tP,d:1.2,on:'ST'});
  if(byBoss) tl.turn(tP,angTo(B.boss,B.ST),.5); else tl.turn(tP,angTo(B.hand,B.ST),.5,'hand');
  tl.add({k:'v',t:11.1,d:.6,from:'boss',to:byBoss?'ST':'MT',arc:90,r:12,col:'tank'});
  tl.add({k:'v',t:11.1,d:.6,from:'hand',to:byBoss?'MT':'ST',arc:90,r:12,col:'tank'});
  tl.add({k:'tx',t:5,d:4,x:-6,y:12,s:'人偶打不到的區域'});
  /* 污染蒸氣第 2・3 次：50.2・60.9 秒（FFLogs）；打法是全員待在打不到的區域 → 0 人吃到（實戰有人吃到是站位失誤，不畫） */
  for(const t of [4.3,15]) DOLLS.forEach(p=>tl.add({k:'c',t,d:1,x:p[0],y:p[1],r:8.7}));
  tl.add({k:'tx',t:16,d:6,x:0,y:0,s:'第 2 次苦痛之手（1:10）前打倒本體'});
  tl.cast(21.9,3,N.pain,'活水之手');
  const sc=finalize({...LQ,id:'tea-l-burn',title:`拉到${RN(270,g)}水圈・打倒本體`,init:rotM(init,g),bossDir:(180+g)%360,bossShow:[0,21],tl:rot(tl,g),
    steps:[
      {d:tP,n:`拉到${RN(270,g)}水圈${RN(180,g)}側`,cap:`苦痛之手後，全員同時一步移動：\nMT 把本體和手一起拉到${RN(270,g)}水圈${RN(180,g)}側的場邊（王面向場邊）；ST 到 MT ${RN(90,g)}邊的場邊（第二個坦克點）。\n其他人到本體後方、${RN(270,g)}水圈和人偶之間（人偶的污染蒸氣打不到的區域）。`,
       who:[['MT',`拉兩隻王到${RN(270,g)}水圈${RN(180,g)}側場邊`],['ST',`MT ${RN(90,g)}邊的場邊`],['*',`本體後方（靠${RN(270,g)}水圈）`]]},
      byBoss
       ?{d:r2(11.7-tP),n:'ST 拿本體',cap:'ST 挑釁本體（本體轉向 ST），MT 留著手（另一種分法是 ST 挑釁手，結果一樣）。\n本體和手的死刑同時來 → MT・ST 分開站，各吃各的，其他人在王背後不會被掃到。',who:[['ST','挑釁本體'],['MT','留著手'],['*','原地輸出']]}
       :{d:r2(11.7-tP),n:'ST 拿手',cap:'ST 挑釁手（手轉向 ST），MT 留著本體。\n本體和手的死刑同時來 → MT・ST 分開站，各吃各的，其他人在王背後不會被掃到。',who:[['ST','挑釁手'],['MT','留著本體'],['*','原地輸出']]},
      {d:10,n:'打倒本體',cap:'全員待在原地（人偶的範圍打不到、水球也碰不到），全力輸出。\n第 2 次苦痛之手（約 1:10）之前打倒本體 → 直接進入轉場。',who:[['*','原地全力輸出']]}],
    vary:[`水圈缺口的方向（目前：${DIRN[(o.gap!=null?+o.gap:4)]}）`,`ST 接哪一隻王（目前：${byBoss?'本體':'手'}）`],
    opts:[{id:'set',label:'情形',val:String(o.set!=null?+o.set:1),options:TEA_uniq(window.TEA_PRESETS.p1.map((x,i)=>[String(i),`缺口在${DIRN[x.gap]}`]))}]});
  return sc;
}

/* ================= 限制器減檔（麻將 1211） ================= */
/* 起點 S0：第 1 發的其中一點。南北→北、東西→東、斜向→北半邊。砲順時針每 45° 前進。 */
const HAWK_T=[200.0,202.2,204.4,206.6,208.8,211.0,213.2,215.5,217.7,219.9]; /* 第 5・10 發在場中 */
const LCP=()=>window.TEA_PRESETS.lc;
function scLC(o={}){
  const set=o.set!=null?+o.set:1, PR=LCP()[set], start=PR.start, S0={n:0,e:90,ne:45,nw:315}[start], ns=PR.nums, tl=new TL();
  const T=t=>r2(t-196.5); /* 場景時間 0 = cactbot 196.5 */
  const num=Object.fromEntries(Object.entries(ns).map(([k,v])=>[v,k]));
  const P=(deg,r)=>pol(deg,r);
  const init={}; R8.forEach((k,i)=>init[k]=pol(i*45,1.2));
  /* 號碼 */
  for(const k of R8) tl.add({k:'badge',on:k,s:String(ns[k]),t:T(198),d:T(226)-T(198),col:ns[k]%2?'#3a8ee0':'#d04040'});
  /* 鷹式破壞砲 */
  HAWK_T.forEach((t,i)=>{
    if(i===4||i===9){tl.add({k:'c',t:T(t)-1.6,d:1.6,x:0,y:0,r:10});return}
    const a=S0+45*(i<4?i:i-1);
    for(const b of [a,a+180]){const c=P(b,14);tl.add({k:'c',t:T(t)-1.6,d:1.6,x:c[0],y:c[1],r:10})}
  });
  /* 巴哈 1211：人群走燈泡圈（r15）跟在砲後面順時針；輪到的奇數去場邊（面向場外、比偶數略偏右），
     偶數同一條放射線往內、不超過內側紅圈；處理完回到人群。不套用 FFLogs 座標（各場時間差 1～2 秒會對不上砲）。 */
  const CROWD=[[200.1,-8],[202.3,37],[204.5,82],[206.7,127],[211.1,172],[213.3,217],[215.6,254]];   /* 相對 S0 */
  const GO={1:202.3,2:202.3,3:206.7,4:206.7,5:213.3,6:213.3,7:217.9,8:217.9};
  const hitT={1:207.4,2:208.9,3:212.1,4:213.6,5:216.8,6:218.3,7:221.4,8:222.9};
  const SPOT=n=>{const a=S0+slotRel[n]; if(n===5||n===6) return n===5?P(a+6,19):P(a+3.5,12.6);   /* 6 號要站在分隔線右邊，否則會被第 9 發追到 */
    return n%2?P(a+3,19):P(a-2.5,12.6);};
  const slotRel={1:45,2:45,3:135,4:135,5:180,6:180,7:225,8:225};
  for(const k of R8){
    const n=ns[k], ix=R8.indexOf(k), off=((ix*5)%8-3.5)*1.2, rr=14.4+(ix%2?1.4:0);
    const at=a=>P(S0+a+off,rr);
    for(const [t,a] of CROWD) if(t<GO[n]) tl.mv(k,T(t),1.5,at(a));
    tl.mv(k,T(GO[n]),1.6,SPOT(n));
    const back=n%2?hitT[n+1]+.3:hitT[n]+.5;   /* 奇數等巡航衝完偶數再動 */ let cur=0; for(const [t,a] of CROWD) if(t<=back) cur=a;
    if(T(back)+1.5<=T(224)) tl.mv(k,T(back),1.5,at(cur));   /* 7・8 號處理完直接去集合點（不先回人群） */
    for(const [t,a] of CROWD) if(t>back) tl.mv(k,T(t),1.5,at(a));
  }
  /* 範圍（萌神神圖量）：阿爾法之劍 90° 扇形半徑約 21 碼；超級摧毀者衝擊寬約 7 碼（FFLogs：旁邊 4.8 碼外沒被打到）。
     巡航驅逐者：出現在奇數號身後（往場中 2 碼）、扇形朝外只打奇數號；衝鋒是從巡航往偶數號方向、貫穿全場的長直線
     → 奇數略偏右、偶數略偏左，直線才會斜離人群（巴哈 1211 奇數偶數重點 1） */
  tl.actor({id:'cc',kind:'boss',x:0,y:-25,r:2.2,col:'#8a55d6',n:'巡航',show:[T(206),T(223.4)]});
  for(let n=1;n<=8;n+=2){
    const t1=T(hitT[n]), t2=T(hitT[n+1]);
    const po=SPOT(n), pe=SPOT(n+1);
    const ro=Math.hypot(po[0],po[1]), a=(Math.atan2(po[0],-po[1])*180/Math.PI+360)%360;
    const p=[po[0]*(ro-2)/ro,po[1]*(ro-2)/ro];
    const dx=pe[0]-p[0], dy=pe[1]-p[1], len=Math.hypot(dx,dy), rc=(Math.atan2(dx,-dy)*180/Math.PI+360)%360;
    tl.mv('cc',t1-1.4,.3,p).turn(t1-1.4,a,.3,'cc');
    tl.add({k:'v',t:t1-.9,d:.9,from:'cc',dir:a,arc:90,r:21});
    tl.turn(t1+.2,rc,.3,'cc');
    tl.add({k:'box',t:t2-.9,d:.9,from:'cc',w:7,h:40,rot:rc,front:1});
    tl.add({k:'mk',s:n+' 號',t:t1-1.6,d:1.6,on:num[n],col:'#3a8ee0'});
    tl.add({k:'mk',s:(n+1)+' 號',t:t2-1.6,d:1.6,on:num[n+1],col:'#d04040'});
  }
  rw(tl,T(226.1),1.2);
  /* 正義飛踢：8 號衝鋒結束後全員同時一步到場中小八角（職責固定方位，和 P2 開場八方相同）：
     MT 北、D1 東北、H2 東、D4 東南、ST 南、D2 西南、H1 西、D3 西北（半徑 4） */
  const OCT={MT:0,D1:45,H2:90,D4:135,ST:180,D2:225,H1:270,D3:315};
  tl.each(Object.fromEntries(R8.map(k=>[k,pol(OCT[k],4)])),T(223.1),2.6);
  const SN={n:'南北 → 北邊起手',e:'東西 → 東邊起手',ne:'東北・西南 → 東北起手',nw:'西北・東南 → 西北起手'};
  const who=k=>R8.filter(r=>ns[r]===k)[0];
  const sc=finalize({id:'tea-lc',title:N.lc+'（麻將 1211）',init,tl,noBoss:1,
    steps:[
      {d:T(200.2),n:'點名・起點',cap:'頭上出現 1～8 號（奇數藍色＝阿爾法之劍，偶數紅色＝衝鋒）。\n數字之後會消失，要記住自己的號碼。\n第 1 發鷹式破壞砲在外圈對角兩點 → 依第 1 發決定起點：'+SN[start]+'。\n全員先在場中等，第 1 發炸完就進起點。',
       who:[['*','記住號碼，第 1 發後進起點']]},
      {d:T(207)-T(200.2),n:'跟著砲前進',cap:'砲每 2.2 秒順時針前進 45°，人群走燈泡圈、跟在砲後面走（靠分隔線左邊，不要跨到下一發的範圍）。\n第 5 發打場中 → 不要往內切。\n1211：1・2 號在起點再過 1 格、3・4 號再過 2 格、5・6 號再過 1 格、7・8 號再過 1 格處理。',
       who:[['*','跟著砲走中圈']]},
      {d:T(209.6)-T(207),n:'1・2 號',cap:`起點過 1 格（${who(1)}・${who(2)}）。\n奇數站外圈、面向場外（巡航會出現在背後砍扇形），開防擊退。\n偶數在同一條放射線往內（不超過內側紅圈）、面向巡航吃衝鋒。\n衝鋒是貫穿全場的長直線 → 奇數比偶數略偏右（面向場外時），直線才不會掃進人群；等巡航衝完再動。\n處理完回到燈泡圈追上人群。`,
       who:[[who(1),'外圈面向外吃劍（防擊退）'],[who(2),'內側面向巡航吃衝鋒'],['*','繼續跟砲走']]},
      {d:T(214.2)-T(209.6),n:'3・4 號',cap:`再過 2 格（${who(3)}・${who(4)}）。\n常見失誤是少走一格（變成 1111）→ 第 4 發炸完才進去。`,
       who:[[who(3),'外圈吃劍'],[who(4),'內側吃衝鋒'],['*','跟砲走']]},
      {d:T(219)-T(214.2),n:'5・6 號',cap:`再過 1 格（${who(5)}・${who(6)}）。\n6 號面向場外一定要站在分隔線右邊，不然會被第 9 發追到。`,
       who:[[who(5),'外圈吃劍'],[who(6),'內側吃衝鋒'],['*','停在第 8 發炸過的位置']]},
      {d:T(223.4)-T(219),n:'7・8 號',cap:`再過 1 格（${who(7)}・${who(8)}）。\n其他人停在第 8 發炸過的位置，不要超過第 9 發。`,
       who:[[who(7),'外圈吃劍'],[who(8),'內側吃衝鋒'],['*','原地等']]},
      {d:3.6,n:N.jkick,cap:'8 號吃完衝鋒後，全員同時一步走到場中排成小八角（MT 北、D1 東北、H2 東、D4 東南、ST 南、D2 西南、H1 西、D3 西北）。\n殘暴正義號登場，全體攻擊（正義飛踢）→ 開減傷。站好的位置就是 P2 開場的八方。',who:[['*','場中小八角，開減傷']]}],
    vary:[`第 1 發的方向（目前：${SN[start]}）。6 場實戰都是順時針`,'號碼分配（隨機）'],
    opts:[{id:'set',label:'情形',val:String(set),options:TEA_uniq(LCP().map((x,i)=>[String(i),{n:'北邊開始',e:'東邊開始',ne:'東北開始',nw:'西北開始'}[x.start]]))}]});
  return sc;
}

function scWaymarks(){
  return finalize({id:'tea-waymarks',title:'場地標點',init:{},tl:new TL(),noBoss:1,
    steps:[{d:1,n:'擺放方式',cap:'A 北・B 東・C 南・D 西（場中內圈），1 西北場邊、2 東邊偏中。\nP1 不看標點，以水圈缺口為南；P2 以後才用到標點。\n（標點依各隊習慣，這裡只是示意）',who:[]}],vary:[]});
}


function build(opts){
  const g=id=>opts[id]||{};
  /* 三段共用同一場：缺口方向・人偶刷新取自該情形 */
  let set=1; for(const id of ['tea-l-open','tea-l-split','tea-l-burn']) if(opts[id]&&opts[id].set!=null) set=+opts[id].set;
  const gap=window.TEA_PRESETS.p1[set].gap; setDolls(window.TEA_PRESETS.p1[set].doll||22.5);
  /* 水球（填充水壓 4829）從哪 2 個水圈出來：FFLogs 6 場依序 東西・北東・東西・東西・北西・東西；可手動改 */
  const orbs=(opts['tea-l-split']&&opts['tea-l-split'].orbs)||['ew','ne','ew','ew','nw','ew'][set];
  const share=o=>({orbs,...o,set,gap});
  const SC={};
  SC['tea-waymarks']=scWaymarks();
  SC['tea-l-open']=scOpen(share(g('tea-l-open')));
  SC['tea-l-split']=scSplit(share(g('tea-l-split')));
  SC['tea-l-burn']=scBurn(share(g('tea-l-burn')));
  SC['tea-lc']=scLC(g('tea-lc'));
  /* 讀條開始就定住方向的扇形（第 1 次萬變水波）：朝定住當下引導者的位置 */
  for(const k in SC) for(const f of SC[k].tl.fx) if(f.lockTo){const p=posAt(SC[k],f.lockTo,f.lockT); if(p) f.dir=r2((angTo([f.x,f.y],p)+360)%360);}
  /* split 的污染蒸氣：依站位標上吃到的人（人群吃 1 層屬正常） */
  const sp=SC['tea-l-split'], C=sp.tl.fx.filter(f=>f.vapor), tv=C[0].t+C[0].d;
  for(const k of R8){const p=posAt(sp,k,tv-.05); if(C.some(f=>Math.hypot(p[0]-f.x,p[1]-f.y)<=f.r)) sp.tl.fx.push({k:'badge',on:k,s:'蒸氣',t:tv,d:5,col:'#5a8f3c',dx:-3});}
  return SC;
}
const fmtLC=t=>r2(t-195); /* 轉場後時間（第 1 發約 0:05） */
const ROWS=[
 {id:'tea-waymarks',t:null,n:'場地標點',sc:'tea-waymarks',st:0},
 {id:'tea-fluid-swing',t:11.4,n:N.swing,tag:'tank',sc:'tea-l-open',st:1},
 {id:'tea-cascade',t:19.5,n:N.cascade,tag:'raid',sc:'tea-l-open',st:2},
 {id:'tea-split',t:21,n:'分裂・各自就位',sc:'tea-l-open',st:3},
 {id:'tea-hand-glow',t:30,n:'手變布 → MT 挑釁',sc:'tea-l-split',st:1},
 {id:'tea-parting',t:35.8,n:N.parting,sc:'tea-l-split',st:1},
 {id:'tea-protean',t:36.7,n:N.protean+'（活水之怒 2 次）',sc:'tea-l-split',st:2},
 {id:'tea-swing-2',t:37.7,n:N.swing+'＋'+N.strike,tag:'tank',sc:'tea-l-split',st:2,note:'本體→MT、手→ST'},
 {id:'tea-exhaust',t:39.7,n:N.doll+'出現（不處理）',sc:'tea-l-split',st:3},
 {id:'tea-pain',t:42.8,n:N.pain,tag:'raid',sc:'tea-l-split',st:3,note:'全團減傷硬吃，減益放在手身上'},
 {id:'tea-drag-west',t:45,n:'拉本體・打倒',sc:'tea-l-burn',st:0},
 {id:'tea-swing-3',t:56.7,n:N.swing+'＋'+N.strike,tag:'tank',sc:'tea-l-burn',st:1},
 {id:'tea-kill-liquid',t:66,n:'打倒本體',sc:'tea-l-burn',st:2,note:'第 2 次苦痛之手（1:10）前'},
 {id:'tea-lc-marks',t:fmtLC(198),n:N.lc+'（1～8 號）',sc:'tea-lc',st:0,grp:'限制器減檔（轉場後計時）'},
 {id:'tea-lc-hawk',t:fmtLC(200),n:N.hawk+'（10 連）',sc:'tea-lc',st:1,grp:'限制器減檔（轉場後計時）'},
 {id:'tea-lc-12',t:fmtLC(207.4),n:'1・2 號',sc:'tea-lc',st:2,grp:'限制器減檔（轉場後計時）'},
 {id:'tea-lc-34',t:fmtLC(212.1),n:'3・4 號',sc:'tea-lc',st:3,grp:'限制器減檔（轉場後計時）'},
 {id:'tea-lc-56',t:fmtLC(216.8),n:'5・6 號',sc:'tea-lc',st:4,grp:'限制器減檔（轉場後計時）'},
 {id:'tea-lc-78',t:fmtLC(221.4),n:'7・8 號',sc:'tea-lc',st:5,grp:'限制器減檔（轉場後計時）'},
 {id:'tea-jkick',t:fmtLC(226.1),n:N.jkick,tag:'raid',sc:'tea-lc',st:6,grp:'限制器減檔（轉場後計時）'},
];
UWU.register({floor:'wheel',order:1,key:'liquid',label:'P1 活水・麻將',build,rows:ROWS,defaultRow:'tea-cascade'});
})();
