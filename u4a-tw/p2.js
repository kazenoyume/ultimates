/* 絕亞 P2：殘暴正義號＋巡航驅逐者（sep改：一傳 D 逆時針找 TH、三傳 D 找 TH、四傳 DPS 先排）
   走位一律照打法規則（固定點、全員同時一步到位）；FFLogs 6 場只用來決定隨機情形、時間軸、誰拿到毒／誰吃到分攤。
   時間依 FFLogs begincast（列表時間＝轉場後計時） */
(()=>{
const U=window.UWU,{TL,r2,pol,finalize,endPos,badge,rw,INF,angTo}=U;
const N={whirl:'龍捲風',nisi:'非最終審判',link:'系統連接',optical:'制導',chakram:'雷射戰輪',photon:'光子砲',spin:'迴旋碎踢',
  wt:'水 & 雷',water:'水',thunder:'雷',earth:'大地導彈',ice:'寒冰導彈',mine:'隱形地雷散佈',enum:'計數',lc:'限制器減檔',flare:'大火炎放射',
  prop:'螺旋槳強風',gavel:'終審閉庭',punch:'雙重火箭拳擊',jump:'超級跳躍',apoc:'末世宣言',final:'死刑判決',dark:'黑暗命運',hawk:'鷹式破壞砲'};
const R8=['MT','ST','H1','H2','D1','D2','D3','D4'], DD0=['D1','D2','D3','D4'], TH0=['MT','ST','H1','H2'];
const T0=195; const at=t=>r2(t-T0); /* 列表時間 */
const NC={α:'#3a8ee0',β:'#e07a1f',γ:'#9b59b6',δ:'#3aa860'};   /* 毒色＝遊戲判決色：α 藍・β 橙・γ 紫・δ 綠 */
const BJ=(x,y,o={})=>({id:'bj',kind:'boss',x,y,r:2.6,col:'#a0702a',n:'正義號',...o});
const CC=(x,y,o={})=>({id:'cc',kind:'boss',x,y,r:2.2,col:'#8a55d6',n:'巡航',...o});
const done=sc=>finalize({noBoss:1,...sc});

const QCOL=['γ','δ','β','α'];                           /* 四傳排隊：冰牢北側由北到南的顏色順序（6 場皆同） */
/* FFLogs 6 場：每次水雷實際吃到水（4840）的人（雷 4841 都是持雷者＋1 人）。
   已逐場對照打法規則：全部符合 sep改 分配；set 4・5 是 D1・D2 的職責互換（D2 做 D1 的工作：一傳找 MT、一水參加；D1 做 D2 的工作），換回職責後完全一致 */
const WHIT=[[['D1','D3','D4','H2'],['D1','D3','D4'],['D1','D4','H1']],[['D1','D3','D4','H1'],['D1','D3','D4'],['D1','D3','H2']],
  [['D1','D4','H2'],['D1','D3','D4'],['D1','D3','H1']],[['D1','D3','D4','H2'],['D1','D3','D4'],['D3','D4','H1']],
  [['D2','D3','D4','H1'],['D2','D3','D4'],['D2','D4','H2']],[['D3','D4','H1'],['D2','D3','D4'],['D2','D3','H2']]];
/* FFLogs：隱形地雷（4852）兩次都打在 ST 身上的時間與位置 */
const MINE=[[[296.5,3.25,13.98],[297.5,8.2,14.49]],[[296.8,5.16,14.9],[297.8,10.14,14.47]],[[292.3,4.96,13.59],[293,8.17,15.71]],
  [[295.7,4.21,13.77],[296.1,5.71,15.7]],[[295.8,7.35,14.88],[296.5,11.81,13.29]],[[296.9,5.14,15.06],[297.9,10.67,13.2]]];
/* FFLogs 292.7 計數時 D3 在南組（＝D3・D4 交換）的場次：只有 set 3 */
const ENSWAP=[0,0,0,1,0,0];

/* ---------- 招式範圍（依萌神神圖解量測＋FFLogs 6 場夾值，2026-12 重新確認） ---------- */
const AOE={hawk:8, chakW:4, chakOff:2.7, stack:7.5, earth:4.5, mine:6, enumR:5.5, ice:4, iceBig:6.5, jump:9, apocR:22.5, apocArc:90};
/* FFLogs：地雷（4851）放在 D3・D4 於 287.8（讀條開始）時的位置＝地雷中心 [D3 的, D4 的] */
const MINEC=[[[11.67,13.9],[4.13,17.63]],[[11.82,13.54],[6.06,17.07]],[[11.21,13.59],[5.87,16.84]],[[9.05,14.13],[5.3,15.87]],[[10.62,12.78],[3.11,17.78]],[[11.17,12.54],[6.01,16.18]]];

/* ---------- 打法固定點 ---------- */
const TORN=[-14,0];          /* 一水：水奶站西邊 D 點內側 → 第 1 隻水龍捲（之後的冰牢） */
const ICEP=[-12.5,-8];       /* 寒冰導彈：MT 帶正義號站水龍捲北側約 8 碼（FFLogs 6 場平均） */
const TORN2=[16,0];          /* 二水：水 D 站東邊 B 點 → 第 2 隻水龍捲 */
const ANG={MT:0,D1:45,H2:90,D4:135,ST:180,D2:225,H1:270,D3:315};   /* 八方（職責） */
const SPR=j=>pol(ANG[j],4);
/* 計數：上組（北）D1・H1・D3、下組（南）D2・H2・D4（FFLogs 6 場 H1 都在北、H2 都在南） */
const EN={D1:[-1.7,-4.3],H1:[0,-3],D3:[1.4,-4.3],D2:[-1.7,4.3],H2:[0,3],D4:[1.4,4.3]};
const BJAT={D1:[4.5,-13.2],D3:[7.6,-14.2]};                /* 噴火時打正義號的位置（扇形外） */
const CCAT={D2:[-5,9],D4:[-5,13]};                          /* 電漿護盾：巡航正面（面向西） */
const MTF=[8.5,-9];                                         /* 噴火時 MT 站正義號東南 → 噴火燒到東邊水龍捲 */
const STW=[-3,11];                                          /* ST：巡航西側（巡航面向西） */
const Q=[[-14,-12.5],[-14,-9.5],[-14,-6.5],[-14,-3.5]];      /* 四傳格子（北→南 γ・δ・β・α），DPS 在格子東側 1.1 碼 */

/* 職責對應：set 4・5 的 D1・D2 互換（jr 互為反函數：職責→實際角色、實際角色→職責） */
const jr=(c,j)=>c.sw&&(j==='D1'||j==='D2')?(j==='D1'?'D2':'D1'):j;
const near=(p,from,d=1.1)=>{const dx=from[0]-p[0],dy=from[1]-p[1],L=Math.hypot(dx,dy)||1;return [r2(p[0]+dx/L*d),r2(p[1]+dy/L*d)]};
/* 移動：記住每個人目前位置，一步直線走到（d 省略＝依距離，約 6.5 碼/秒） */
function mover(tl,start){const cur={...start};
  const M=(id,t,to,d,via)=>{const p=cur[id]; if(!p) return t; const L=Math.hypot(to[0]-p[0],to[1]-p[1]); if(L<.05) return t;
    const dd=d!=null?d:r2(Math.max(.8,L/6.5)); if(via) tl.walk(id,r2(t),dd,[...via,to]); else tl.mv(id,r2(t),dd,to); cur[id]=to; return r2(t+dd);};
  M.cur=cur; return M;}

function cast(o){
  const PS=window.TEA_PRESETS.p2, set=o.set!=null?+o.set:1, P=PS[set];
  const WH=P.wh, IH=WH==='H1'?'H2':'H1', TD=P.td, WD=P.wd, W3=P.w3;
  const H=WHIT[set];
  const wet=H[0].filter(r=>DD0.includes(r)), w2=H[1].filter(r=>r!==WD), w3o=H[2].find(r=>DD0.includes(r)&&r!==W3);
  const nisiTH=P.nisi==='th', ver=P.ver;
  /* 實戰紀錄：每個人實際拿到毒的時間與顏色 → 每人持毒時段、每次傳毒的配對（給毒的人＝當時持有同色毒的人） */
  const rxT=[{},{},{},{}], pr=[{},{},{},{}], nt={}, hold={...P.col}, since={};
  for(const r in hold) since[r]=241.5;
  P.rx.forEach((m,k)=>Object.entries(m).sort((a,b)=>a[1][0]-b[1][0]).forEach(([r,[t,cl]])=>{
    const g=Object.keys(hold).find(x=>x!==r&&hold[x]===cl);
    if(g){(nt[g]=nt[g]||[]).push([since[g],t,cl]); delete hold[g]; pr[k][r]=g;}
    hold[r]=cl; since[r]=t; rxT[k][r]=t; }));
  for(const r in hold)(nt[r]=nt[r]||[]).push([since[r],1e9,hold[r]]);
  /* 每次傳毒：DPS ↔ TH 的配對與時間 */
  const pairs=pr.map((m,k)=>Object.entries(m).map(([r,g])=>{const d=DD0.includes(r)?r:g;return {d,th:d===r?g:r,t:rxT[k][r]}}));
  const p3=Object.fromEntries(pairs[2].map(x=>[x.d,x.th])), p4=Object.fromEntries(pairs[3].map(x=>[x.th,x.d]));
  const sw=pairs[0].some(x=>x.th==='MT'&&x.d==='D2');
  return {WH,IH,TD,WD,W3,w3o,wet,w2,nisiTH,col0:P.col,ver,pair:{p3,p4},pairs,nt,rxT,pr,set,sw,ensw:!!ENSWAP[set],chak:P.chak!=null?P.chak:90};
}
const verdict=(c,r)=>c.ver[r];
/* 傳毒連線：實際的給毒者與時間（兩人此時一定站在一起） */
function passTe(tl,c,k,T){ for(const x of c.pairs[k-1]) tl.add({k:'te',a:x.d,b:x.th,t:r2(Math.max(0,T(x.t)-.5)),d:.9,col:'accent',solid:1}); }
/* 水龍捲：分攤中心的人走開（離 2.8 碼）之後才畫出來 */
const spawnAfter=(sc,aid,who,tmax)=>{const a=sc.tl.extra.find(x=>x.id===aid); if(!a||!a.show) return; let ts=Math.max(0,a.show[0]);
  for(let q;(q=U.posAt(sc,who,ts))&&Math.hypot(q[0]-a.x,q[1]-a.y)<2.8&&ts<tmax;ts=r2(ts+.1)); a.show=[ts,a.show[1]];};
function nisiBadges(tl,c,T){ for(const r in c.nt) for(const [a,b,s] of c.nt[r]){const e=b>=1e9?INF:T(b); if(e<=0) continue; const t=Math.max(0,T(a)); tl.add({k:'badge',on:r,s:'毒'+s,t,d:e===INF?INF:r2(e-t),col:NC[s]})} }
const swNote=c=>c.sw?['這場 D1・D2 的職責互換（D2 站東北、做 D1 的工作：一傳・二傳找 MT、計數在上組；D1 站西南、做 D2 的工作），圖中照實際角色畫']:[];
const wbadge=(tl,on,s,t0,t1,col)=>tl.add({k:'badge',on,s,t:t0,d:r2(t1-t0),col,dx:-3});
const CHN={0:'南北',45:'東北・西南',90:'東西',135:'西北・東南'};
/* 情形說明：毒・水奶・雷相同的兩場再用戰輪方向區分，6 場都能選 */
const setLabels=()=>{const PS=window.TEA_PRESETS.p2, b=PS.map(x=>`毒給 ${x.nisi==='th'?'TH':'DPS'}・水奶 ${x.wh}・雷 ${x.td}`);
  return PS.map((x,i)=>[String(i),b.filter(l=>l===b[i]).length>1?`${b[i]}・戰輪${CHN[x.chak!=null?x.chak:90]}`:b[i]]);};
/* 計數點名：同組 2 人都被點 → D3・D4 交換。只列出和該場實際站位（有沒有交換）一致的組合 */
const MARKS=['D1D2','D1D3','D1D4','D2D3','D2D4','D3D4'];
const northOf=c=>new Set([jr(c,'D1'),'D3']);
const sameGrp=(c,v)=>{const n=northOf(c);return n.has(v.slice(0,2))===n.has(v.slice(2));};
const markOpts=c=>MARKS.filter(v=>sameGrp(c,v)===c.ensw).map(v=>[v,v.slice(0,2)+'・'+v.slice(2)+(sameGrp(c,v)?'（同組 → D3・D4 換位）':'')]);
const optsOf=(o,keys,c)=>{
  const all={
    set:{id:'set',label:'情形',val:String(o.set!=null?+o.set:1),options:TEA_uniq(setLabels())},
    mark:c&&{id:'mark',label:'計數點名',val:o.mark,options:markOpts(c)}};
  return keys.map(k=>all[k]);
};
const share=(o,c)=>[`戰輪在${CHN[c.chak]}兩側場外（共 4 種，6 場實戰出現南北・東西・東北西南）`,`這次：毒開場給 ${c.nisiTH?'4 名 TH':'4 名 DPS'}、水奶＝${c.WH}、閒奶＝${c.IH}、雷 D＝${c.TD}、一水後拿到水＝${c.WD}（水 D）`,...swNote(c)];

/* 制導往外散開：以戰輪連線為界分兩邊，一傳的 4 組搭檔（MT・D1／H2・D4／ST・D2／H1・D3）各自整組走到自己那一側；
   每側 4 人在場邊（半徑 18）以「垂直戰輪連線的方向」為中心、每 30° 一人排開（FFLogs：東西・南北・東北西南 3 種都是這樣分邊） */
function outAng(c){
  const a=c.chak, res={};
  const grp={};
  for(const [x,y,ctr] of [['MT','D1',22.5],['H2','D4',112.5],['ST','D2',202.5],['H1','D3',292.5]]){
    const p=(a+(Math.sin((ctr-a)*Math.PI/180)>0?90:-90)+360)%360; (grp[p]=grp[p]||[]).push(x,y); }
  for(const p in grp){ const rel=j=>((ANG[j]-p)%360+540)%360-180;
    grp[p].sort((u,v)=>rel(u)-rel(v)).forEach((j,i)=>{res[jr(c,j)]=+p-45+30*i;}); }
  return res;
}

/* ---------- 開場：散開・非最終審判・系統連接・制導 ---------- */
function scOpen(o={}){
  const c=cast(o), tl=new TL(), T=t=>r2(t-229);
  const SP=Object.fromEntries(R8.map(k=>[k,SPR(jr(c,k))]));
  const init=Object.fromEntries(R8.map(k=>[k,SPR(k)]));   /* 接麻將結束的小八角 */
  tl.actor(BJ(0,-6,{dir:180})); tl.actor(CC(0,6,{dir:0}));
  const M=mover(tl,{...init,bj:[0,-6],cc:[0,6]});
  /* 1. 八方散開（全員同時一步到位） */
  for(const k of R8) if(c.sw&&(k==='D1'||k==='D2')) M(k,T(229.3),SP[k],1.6);   /* D1・D2 職責互換的場次才需要交換位置 */
  tl.cast(T(234.3),4,N.whirl,'巡航驅逐者'); rw(tl,T(238.3),1.2);
  tl.cast(T(237.3),4,N.nisi,'殘暴正義號');
  nisiBadges(tl,c,T);
  tl.cast(T(244.4),3,N.link,'殘暴正義號');
  wbadge(tl,c.WH,'水',T(248.1),INF,'#2f86d6'); wbadge(tl,c.TD,'雷',T(248.1),INF,'#b48cff');
  /* 2. 制導：全員同時往外走到場邊（避開戰輪連線），兩坦把王拉到南北 */
  tl.cast(T(253.4),2,N.optical,'巡航驅逐者');
  const A=outAng(c), OUT={}, IN={};
  for(const k of R8){OUT[k]=pol(A[k],18); IN[k]=pol(A[k],7);}   /* 圈半徑約 8 → 往內走到半徑 7（離圈中心 11） */
  for(const k of R8) M(k,T(251),OUT[k],2.2);
  M('bj',T(251),[0,-11],2.2); M('cc',T(251),[0,11],2.2);
  /* 圈落在每個人 255.4（制導讀條結束）的位置；260.4 爆炸（FFLogs 4831 兩次，沒有人被打到） */
  for(const k of R8){const p=OUT[k];tl.add({k:'c',t:T(255.4),d:4.4,x:p[0],y:p[1],r:AOE.hawk,ghost:1,pv:1});tl.add({k:'c',t:T(259.8),d:.6,x:p[0],y:p[1],r:AOE.hawk,np:1})}
  /* 戰輪光束（FFLogs 4855：250.4 讀條、256.3 發射，兩個戰輪互相面對）：沿兩戰輪連線、偏左右各一道（萌神神圖：每道寬約 4、中心離連線約 2.7） */
  for(const sgn of [1,-1]){const o=pol(c.chak+90,sgn*AOE.chakOff);
    tl.add({k:'box',t:T(250.4),d:T(255.7)-T(250.4),x:o[0],y:o[1],w:AOE.chakW,h:43,rot:c.chak,ghost:1,pv:1,col:'#c97a2a'});
    tl.add({k:'box',t:T(255.7),d:.6,x:o[0],y:o[1],w:AOE.chakW,h:43,rot:c.chak,col:'#c97a2a'});}
  /* 3. 圈落下 → 全員同時往內走出圈（停在半徑 7，離自己的圈中心 11） */
  for(const k of R8) M(k,T(256.4),IN[k],1.3);
  for(const [i,a] of [[0,c.chak],[1,c.chak+180]]){const p=pol(a,21.5);tl.actor({id:'chak'+i,kind:'orb',x:p[0],y:p[1],r:1.6,col:'#c97a2a',n:'戰輪',show:[T(247.4),T(261)]})}
  tl.add({k:'tx',t:T(252),d:4.5,x:0,y:0,s:N.chakram+'：不要站在兩個戰輪的連線上'});
  /* 4. 圈爆炸後 → 全員同時回八方（光子砲・一傳） */
  for(const k of R8) M(k,T(260.6),SP[k],1.6);
  tl.cast(T(259.5),3.4,N.photon,'巡航驅逐者'); rw(tl,T(262.9),1);   /* FFLogs 4837：262.9 */
  tl.add({k:'tx',t:T(262.5),d:2,x:0,y:-7,s:'全員 HP 剩 1 → 補滿'});
  const side=CHN[(c.chak+90)%180]||'';
  return done({id:'tea-p2-open',title:'開場・非最終審判・制導',init,tl,
    steps:[
      {d:T(238.3),n:'散開・'+N.whirl,cap:`全員已在麻將結束時的小八角（場中圓環上）：MT 北、${jr(c,'D1')} 東北、H2 東、D4 東南、ST 南、${jr(c,'D2')} 西南、H1 西、D3 西北。\n龍捲風（全體）→ 開減傷。`,
       who:[['*','八方散開']]},
      {d:T(247.4)-T(238.3),n:N.nisi,cap:'4 種「毒」（最終判決 α・β・γ・δ）全部給 TH 或全部給 DPS，每人一種。\n之後要依「傳毒」把毒換來換去。',who:[['*','確認毒在哪一組']]},
      {d:T(251)-T(247.4),n:N.link+'・水雷點名',cap:`水（3 人分攤）點 1 名治療、雷（2 人分攤）點 1 名 DPS。\n本圖：水奶＝${c.WH}、雷 D＝${c.TD}。`,who:[[c.WH,'水奶'],[c.TD,'雷 D']]},
      {d:T(261)-T(251),n:N.optical+'・'+N.chakram,cap:`戰輪在${CHN[c.chak]}兩側 → 以兩個戰輪的連線為界分兩邊。\n戰輪光束沿兩個戰輪的連線發射（兩道直線）→ 全員同時往外走到場邊：一傳的搭檔（MT・${jr(c,'D1')}／H2・D4／ST・${jr(c,'D2')}／H1・D3）整組走到自己那一側，每側 4 人在場邊每 30° 一人排開（本圖往${side}兩側）。坦克順手把王拉到南北。\n制導在每個人腳下留下鷹式破壞砲的大圓圈（半徑約 8）→ 戰輪光束打完後全員同時往內走出圈（離圈中心 11 碼以上）。\n圈爆炸後全員回八方。`,
       who:[['*','往場邊（連線外側）→ 往內出圈 → 回八方']]},
      {d:3.6,n:N.photon,cap:'光子砲：全員 HP 剩 1 → 已回到八方，治療補滿，接著一傳。',who:[['*','八方']]}],
    vary:share(o,c),opts:optsOf(o,['set'])});
}

/* ---------- 一傳・迴旋碎踢・第 1 次水雷 ---------- */
function scWT1(o={}){
  const c=cast(o), tl=new TL(), T=t=>r2(t-263.5);
  const init=Object.fromEntries(R8.map(k=>[k,SPR(jr(c,k))]));
  tl.actor(BJ(0,-11,{dir:180})); tl.actor(CC(0,11,{dir:0}));
  const M=mover(tl,{...init,bj:[0,-11],cc:[0,11]});
  nisiBadges(tl,c,T);
  wbadge(tl,c.WH,'水',0,T(277.3),'#2f86d6'); wbadge(tl,c.TD,'雷',0,T(277.3),'#b48cff');
  const J1=jr(c,'D1'), J2=jr(c,'D2');
  /* 1. 一傳：DPS 往逆時針走到相鄰 TH 旁邊（D2 等一下） */
  for(const [j,th] of [['D1','MT'],['D3','H1'],['D4','H2']]){const d=jr(c,j); M(d,0,near(init[th],init[d]),.5);}
  /* ST 走到巡航南側，讓巡航面向場外（南） */
  M('ST',T(263.6),[0,14],2.2); tl.turn(T(265.2),180,.6,'cc');
  passTe(tl,c,1,T);
  /* 2. 一傳都換完 → 全員同時到水雷位置；MT 把正義號拉到西北（水龍捲北側，之後吃寒冰導彈） */
  const WS={D1:[-11.8,-3],D3:[-11,0],D4:[-11.8,3]};
  const tg=T(267.2), dg=2.8;
  M(c.WH,tg,TORN,dg); for(const d of c.wet) M(d,tg,WS[jr(c,d)],dg);
  if(jr(c,c.TD)!=='D2') M(c.TD,tg,[0,0],dg);
  M(c.IH,tg,EN[c.IH],dg);
  M('MT',tg,ICEP,dg); M('bj',tg,[-9,-9],dg); tl.turn(tg,r2(angTo([-9,-9],ICEP)+360)%360,dg,'bj');
  /* 3. 迴旋碎踢讀條開始（面向鎖定）→ ST 閃到巡航西側，D2 過去和 ST 傳 */
  tl.cast(T(269.7),3,N.spin,'巡航驅逐者'); tl.add({k:'v',t:T(271.7),d:1,from:'cc',dir:180,arc:90,r:10});
  M('ST',T(270),STW,1); M(J2,T(270),[-3.4,12.6],1);
  tl.turn(T(272.8),270,.6,'cc');
  if(jr(c,c.TD)==='D2') M(c.TD,T(272),[0,0],2);
  /* 分攤圈以持有者為中心、半徑 7.5（萌神神圖約 7.3；FFLogs 4840/4841：吃到的人最遠 7.3、沒吃到的人最近 9.4；277.9 結算） */
  tl.add({k:'c',t:T(275.3),d:2.6,on:c.WH,r:AOE.stack,col:'water',grp:1});
  tl.add({k:'c',t:T(275.3),d:2.6,on:c.TD,r:AOE.stack,col:'#b48cff',grp:1});
  tl.cast(T(274.3),3,N.wt,'殘暴正義號');
  wbadge(tl,c.WD,'水',T(278),INF,'#2f86d6'); wbadge(tl,c.IH,'雷',T(278),INF,'#b48cff');
  wbadge(tl,c.WH,'水弱',T(277.9),INF,'muted'); wbadge(tl,c.TD,'雷弱',T(277.9),INF,'muted');
  const out=DD0.filter(d=>d!==c.TD&&!c.wet.includes(d));
  return done({id:'tea-p2-wt1',title:'一傳・迴旋碎踢・第 1 次水雷',init,tl,
    steps:[
      {d:T(266),n:'一傳',cap:`光子砲後馬上傳毒：DPS 往逆時針（右手邊）走到相鄰的 TH 旁邊。\n配對固定：${J1}↔MT、D3↔H1、D4↔H2、${J2}↔ST（毒在 TH 身上也一樣是 DPS 走）。\nST 先走到巡航南側（巡航面向場外），${J2} 等迴旋碎踢讀條時再傳。`,
       who:[[J1,'→ MT'],['D3','→ H1'],['D4','→ H2'],[J2,'等一下再和 ST 傳'],['ST','巡航南側']]},
      {d:T(272.7)-T(266),n:N.spin,cap:`一傳換完 → 全員同時走到水雷位置：水在西邊 D 點內側、雷在場中。\nMT 把正義號拉到西北（水龍捲北側約 8 碼，之後吃寒冰導彈）。\n迴旋碎踢（巡航正面扇形）讀條開始時面向就鎖定 → ST 閃到巡航西側，${J2} 過去和 ST 傳毒（FFLogs：沒有人被打到）。`,
       who:[['ST','讀條後閃到巡航西側'],[J2,'到 ST 旁傳毒'],['MT','正義號拉到西北'],['*','到水／雷的位置']]},
      {d:T(279)-T(272.7),n:'第 1 次水雷',cap:`水（3 人以上分攤）：${c.WH} 站西邊 D 點內側，${c.wet.join('・')} 在東側一起吃。${out.join('・')||'無'} 不參加。\n雷（2 人分攤）：${c.TD}（持雷）在場中、${c.IH}（閒奶）站自己的計數位置一起吃。\n每次水雷都要團減＋群盾。\n分攤後：水轉給 ${c.WD}（之後的「水 D」）、雷轉給 ${c.IH}；${c.WH}・${c.TD} 得到「水弱／雷弱」（約 30 秒），不能再接同一種。\n西邊水分攤的位置會長出活水之怒（水龍捲）。`,
       who:[[c.WH,'西：水分攤中心'],[c.wet.join(','),'西：一起吃水'],[c.TD,'場中：雷分攤中心'],[c.IH,'場中：一起吃雷']]}],
    vary:share(o,c),opts:optsOf(o,['set'])});
}

/* ---------- 導彈・計數・二傳 ---------- */
function scEnum(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-279.5);
  const mopt=markOpts(c), mark=mopt.some(([v])=>v===o.mark)?o.mark:mopt[0][0], swap=sameGrp(c,mark);
  const init=endPos(prev);
  tl.actor(BJ(-9,-9,{dir:r2(angTo([-9,-9],ICEP)+360)%360})); tl.actor(CC(0,11,{dir:270}));
  const M=mover(tl,{...init,bj:[-9,-9],cc:[0,11]});
  tl.actor({id:'tornado',kind:'orb',x:TORN[0],y:TORN[1],r:2.2,col:'water',n:'活水之怒',show:[0,T(297)]});
  tl.actor({id:'icep',kind:'orb',x:TORN[0],y:TORN[1],r:2,col:'#8fd3ff',n:'冰牢',show:[T(297),INF]});
  nisiBadges(tl,c,T);
  wbadge(tl,c.WD,'水',0,INF,'#2f86d6'); wbadge(tl,c.IH,'雷',0,INF,'#b48cff');
  wbadge(tl,c.WH,'水弱',0,INF,'muted'); wbadge(tl,c.TD,'雷弱',0,INF,'muted');   /* 一水的弱化持續到 308.9 */
  /* FFLogs：484D 導彈齊發 281.5、484E 大地導彈 285.6→288.6、4851 地雷 287.7→290.6 */
  tl.cast(T(281.5),3,'導彈齊發','殘暴正義號'); tl.cast(T(285.6),3,N.earth,'殘暴正義號'); tl.cast(T(287.7),2.9,N.mine,'巡航驅逐者');
  /* 1. 一水後全員同時：D3・D4 到東南場邊引導大地導彈，其他人到計數位置
        FFLogs 6 場：大地導彈（484E 285.8 讀條）落在 D3≈(15.6,8.7)、D4≈(-0.3,18.5)；
        地雷（4851 287.8 讀條）也是打最遠的 2 人 → D3・D4 往北跨出大地圈再引導地雷，之後才回計數位置 */
  const BAIT={D3:[15.6,8.7],D4:[-0.3,18.5]}, MB={D3:MINEC[c.set][0],D4:MINEC[c.set][1]};
  const t1=T(279.7);
  M('D3',t1,BAIT.D3,3); M('D4',t1,BAIT.D4,3);
  for(const k of [jr(c,'D1'),jr(c,'D2'),c.WH,c.IH]) M(k,t1,EN[jr(c,k)],3);
  /* 大地導彈：落在 D3・D4 在 285.6（讀條開始）的位置，288.6 落地 → 岩漿留到約 299.5（萌神神：01:46 岩漿消失） */
  for(const d of ['D3','D4']){const p=BAIT[d];tl.add({k:'c',t:T(285.6),d:3,x:p[0],y:p[1],r:AOE.earth,col:'earth'});tl.add({k:'pool',t:T(288.6),d:T(299.5)-T(288.6),x:p[0],y:p[1],r:AOE.earth,col:'earth',s:'岩漿'})}
  /* 2. 大地讀條開始 → D3・D4 跨到地雷位置（離大地圈中心 5.6 碼以上）；地雷讀條開始後回計數位置 */
  M('D3',T(285.9),MB.D3,1.4); M('D4',T(285.9),MB.D4,1.4);
  for(const d of ['D3','D4']){const p=MB[d];tl.add({k:'c',t:T(287.7),d:2.9,x:p[0],y:p[1],r:AOE.mine,ghost:1,pv:1,col:'#b48cff'})}
  /* 3. 計數點名 → 同組 2 人都被點時 D3・D4 交換（跑回來時直接去對方的位置） */
  const mk=[mark.slice(0,2),mark.slice(2)];
  /* 地雷讀條一開始先往場中跨 3 碼（288.6 大地落地前離開大地圈），再跑回計數位置 */
  const DST=swap?{D3:EN.D4,D4:EN.D3}:{D3:EN.D3,D4:EN.D4};
  for(const d of ['D3','D4']){const a=MB[d],b=DST[d],L=Math.hypot(b[0]-a[0],b[1]-a[1]); M(d,T(287.8),[r2(a[0]+(b[0]-a[0])/L*3),r2(a[1]+(b[1]-a[1])/L*3)],.6);}
  M('D3',T(288.4),DST.D3,2.4); M('D4',T(288.4),DST.D4,2.4,swap?[[3.4,1]]:null);
  for(const m of mk){tl.add({k:'mk',s:'計數',t:T(289.7),d:3,on:m,col:'#e0b000'});tl.add({k:'c',t:T(291.2),d:1.5,on:m,r:AOE.enumR,ghost:1,col:'#e0b000',grp:1})}
  /* 寒冰導彈：FFLogs 484F 293.3 打 MT（6 場都是 MT）→ 冰落在 MT 腳下，MT 馬上離開（6 場 MT 都在 2 秒內走出 9 碼外，其他人都沒進去）；
     冰圈 297 擴大後碰到水龍捲 → 凍成冰牢。冰圈不能踩（萌神神：不能踩進去） */
  tl.add({k:'c',t:T(290.3),d:3,on:'MT',r:AOE.ice,col:'#8fd3ff'});
  tl.add({k:'pool',t:T(293.4),d:T(297)-T(293.4),x:ICEP[0],y:ICEP[1],r:AOE.ice,col:'#8fd3ff',s:'冰圈'});
  tl.add({k:'pool',t:T(297),d:T(301.5)-T(297),x:ICEP[0],y:ICEP[1],r:AOE.iceBig,col:'#8fd3ff',s:'冰圈'});
  const MT2=[-3,-11.5];                    /* FFLogs：MT 吃完冰往東走到正義號東側 (-2,-11) 附近，在那裡和 D1 二傳 */
  M('MT',T(293.4),MT2,1.5);
  /* 地雷：中心＝D3・D4 引導的位置、半徑約 6（FFLogs 4852：ST 在離中心 5.3〜5.6 碼就引爆）。ST 開減傷一顆一顆踩（時間・位置取實際命中） */
  const mines=MINE[c.set];
  MINEC[c.set].forEach((mc,i)=>tl.add({k:'pool',t:T(290.6),d:r2(T(mines[i][0])-T(290.6)),x:mc[0],y:mc[1],r:AOE.mine,col:'#b48cff',s:'地雷',soak:1}));
  /* 4. ST 開減傷踩雷（一顆一顆走到） */
  const [m1,m2]=mines;
  tl.mv('ST',T(290.8),r2(T(m1[0])-T(290.8)),[m1[1],m1[2]]); tl.mv('ST',T(m1[0]),r2(m2[0]-m1[0]),[m2[1],m2[2]]); M.cur.ST=[m2[1],m2[2]];
  badge(tl,'ST','減傷',T(290.8),T(m2[0]));
  /* 5. 二傳：搭檔和一傳相同。D3・D4 和本組的治療就在旁邊（不用走）；D1 去找離開冰圈的 MT、D2 等 ST 踩完雷再過去 */
  M(jr(c,'D1'),T(293.9),near(MT2,EN.D1,1.2),1);
  M(jr(c,'D2'),T(m2[0]-.8),near([m2[1],m2[2]],EN.D2,1.2),2);
  passTe(tl,c,2,T);
  const J1=jr(c,'D1'),J2=jr(c,'D2');
  const sc=done({id:'tea-p2-enum',title:'導彈齊發・計數・二傳',init,tl,
    steps:[
      {d:T(289),n:N.earth+'・'+N.ice,cap:`一水結束 → 全員同時移動：\n・D3・D4 到東南場邊引導大地導彈（打離正義號最遠的 2 人）：D4 南邊（C）、D3 東南（BC 之間）。大地讀條一開始就往北跨出大地圈，順便引導地雷（也是打最遠的 2 人），地雷讀條開始後回計數位置。大地導彈落地後留下岩漿（約 11 秒），不能踩。\n・其他人到計數位置（中央兩組縱列）。\n寒冰導彈打正義號的坦克 → MT 原地（水龍捲北側約 8 碼）吃，吃完馬上往東離開冰圈（冰圈不能踩）；冰圈之後擴大，碰到水龍捲就把它凍成冰牢。`,
       who:[['D4','南邊引導大地 → 往北引導地雷 → 回計數位置'],['D3','東南引導大地 → 往北引導地雷 → 回計數位置'],['MT','水龍捲北側吃寒冰導彈 → 往東離開冰圈'],['*','計數位置']]},
      {d:T(293.2)-T(289),n:N.enum,cap:`計數點 2 名 DPS，每個圈裡要剛好 3 人。\n上組（北）＝${J1}・H1・D3，下組（南）＝${J2}・H2・D4。\n同組 2 人都被點 → 只有 D3 和 D4 交換（從地雷位置跑回來時直接去對方的位置），其他 6 人不動。\n地雷（半徑約 6）：ST 開減傷踩掉 2 顆。`,
       who:[[J1,'上組西'],['H1','上組中'],['D3','上組東（交換時去下組）'],[J2,'下組西'],['H2','下組中'],['D4','下組東（交換時去上組）'],['ST','開減傷踩雷']]},
      {d:7,n:'二傳',cap:`搭檔和一傳相同：${J1}↔MT、${J2}↔ST；D3・D4 和本組的治療換（就在旁邊，不用走）。\n${J1} 等 MT 離開冰圈後到 MT 旁邊（正義號東側）；${J2} 等 ST 踩完第 2 顆雷再過去。\n冰圈擴大 → 西邊的水龍捲變成冰牢，一直留到終審閉庭。`,
       who:[[J1,'→ MT'],[J2,'→ ST（踩完雷後）'],['D3','→ 本組治療'],['D4','→ 本組治療']]}],
    vary:[...share(o,c),`計數點名的 2 人（目前：${mk.join('・')}${swap?'，D3・D4 交換':''}）`],opts:optsOf({...o,mark},['set','mark'],c)});
  spawnAfter(sc,'tornado',c.WH,T(284));
  return sc;
}

/* ---------- 第 2 次水雷・終審・電漿護盾・大火炎放射 ---------- */
function scWT2(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-300.5);
  const init=endPos(prev);
  tl.actor(BJ(-9,-9,{dir:r2(angTo([-9,-9],ICEP)+360)%360})); tl.actor(CC(0,11,{dir:270}));
  const M=mover(tl,{...init,bj:[-9,-9],cc:[0,11]});
  tl.actor({id:'icep',kind:'orb',x:TORN[0],y:TORN[1],r:2,col:'#8fd3ff',n:'冰牢'});
  tl.add({k:'pool',t:0,d:T(301.5),x:ICEP[0],y:ICEP[1],r:AOE.iceBig,col:'#8fd3ff',s:'冰圈'});   /* 擴大的冰圈 301.5 消失 */
  nisiBadges(tl,c,T);
  wbadge(tl,c.WD,'水',0,T(307.3),'#2f86d6'); wbadge(tl,c.IH,'雷',0,T(307.3),'#b48cff');
  wbadge(tl,c.WH,'水弱',0,T(308.9),'muted'); wbadge(tl,c.TD,'雷弱',0,T(308.9),'muted');
  const jobSpot=d=>{const j=jr(c,d);return BJAT[j]||CCAT[j];};
  /* 1. 二傳後全員同時：水 D 到東邊 B 點、2 名 DPS 在內側；雷＝兩名治療在計數位置不動；
        MT 把正義號拉到東北（之後噴火燒東邊水龍捲）；ST 回巡航西側 */
  const t1=T(300.6), d1=3;
  M(c.WD,t1,TORN2,d1);
  const w2s=[...c.w2].sort((a,b)=>U.posAt(prev,a,INF)[1]-U.posAt(prev,b,INF)[1]);
  w2s.forEach((d,i)=>M(d,t1,[[12.5,-2.5],[12.5,2.5]][i],d1));
  const free=DD0.filter(d=>d!==c.WD&&!c.w2.includes(d));
  for(const d of free) M(d,t1,jobSpot(d),d1);
  M('MT',t1,MTF,d1); M('bj',t1,[7,-11],d1); tl.turn(t1,r2(angTo([7,-11],MTF)+360)%360,d1,'bj');
  M('ST',t1,STW,d1);
  tl.cast(T(303.7),3,N.wt,'殘暴正義號'); tl.cast(T(304.7),3.9,'終審','殘暴正義號');   /* FFLogs 483B 304.7→308.6，309.6 給判決 */
  /* FFLogs 4840/4841：307.3 結算（水＝水 D＋2 名 DPS、雷＝兩名治療） */
  tl.add({k:'c',t:T(304.7),d:2.6,on:c.WD,r:AOE.stack,col:'water',grp:1}); tl.add({k:'c',t:T(304.7),d:2.6,on:c.IH,r:AOE.stack,col:'#b48cff',grp:1});
  wbadge(tl,c.W3,'水',T(307.7),INF,'#2f86d6'); wbadge(tl,c.WH,'雷',T(307.7),INF,'#b48cff');
  wbadge(tl,c.WD,'水弱',T(307.7),INF,'muted'); wbadge(tl,c.IH,'雷弱',T(307.7),INF,'muted');
  tl.actor({id:'tornado2',kind:'orb',x:TORN2[0],y:TORN2[1],r:2.2,col:'water',n:'活水之怒',show:[T(308.5),T(316)]});
  /* 2. 二水結束 → 水的 3 人同時回各自打王的位置（D1・D3 打正義號、D2・D4 打巡航正面） */
  for(const d of [c.WD,...c.w2]) M(d,T(307.6),jobSpot(d),2.4);
  for(const k of R8){const v=verdict(c,k);tl.add({k:'badge',on:k,s:'判'+v,t:T(309.5),d:INF,col:NC[v],dy:1.15})}
  tl.cast(T(311.8),1.9,N.lc,'巡航驅逐者');
  tl.cast(T(311.8),3.9,N.flare,'殘暴正義號'); tl.add({k:'v',t:T(315),d:1,from:'bj',to:'MT',arc:90,r:30,col:'#d4582a'});
  tl.add({k:'tx',t:T(315),d:2,x:12,y:4,s:'噴火燒掉東邊的水龍捲'});
  /* 3. 噴火後 → 4 名 DPS 同時去找三傳對象（TH 不動） */
  const P3S={H1:[-1.2,-3.5],H2:[-1.2,3.5],MT:near(MTF,[0,0],1.2),ST:[-3.6,9.9]};
  for(const d of DD0) M(d,T(316.1),P3S[c.pair.p3[d]],2);
  const sc=done({id:'tea-p2-wt2',title:'第 2 次水雷・終審・噴火',init,tl,
    steps:[
      {d:T(306.9),n:'第 2 次水雷',cap:`二傳後全員同時移動：\n・水：${c.WD}（水 D）到東邊 B 點，${w2s.join('・')} 站 B 點內側一起吃。\n・雷：${c.IH}（持雷）＋${c.WH}，兩名治療在計數位置不動（上下相距 6 碼）。\n・${free.join('・')} 先去打王的位置；MT 把正義號拉到東北；ST 回巡航西側。\n分攤後：水轉給 ${c.W3}、雷轉給 ${c.WH}；${c.WD} 變水弱、${c.IH} 變雷弱。\n東邊水分攤的位置長出第 2 隻水龍捲。`,
       who:[[c.WD,'B 點：水分攤中心'],[w2s.join(','),'B 點內側一起吃水'],[c.IH+','+c.WH,'場中不動：雷'],['MT','正義號拉到東北']]},
      {d:T(311)-T(306.9),n:'終審（判決）',cap:'全員得到判決 α・β・γ・δ（TH 和 DPS 各一套）。\n終審閉庭時，每個人身上的「毒」顏色要和自己的「判決」一樣。\n→ 三傳（DPS 走）、四傳（DPS 先排，TH 過去）。\n水的 3 人回打王的位置。',
       who:[['*','記住自己的判決顏色']]},
      {d:T(319.5)-T(311),n:N.lc+'・'+N.flare,cap:`巡航上電漿護盾，只有正面打得到 → 巡航面向西（ST 在西側），${jr(c,'D2')}・D4 在巡航正面打護盾；${jr(c,'D1')}・D3 在正義號北側打。\n大火炎放射打最近的人 → MT 站正義號東南，噴火朝東南燒掉東邊的水龍捲（其他人都在扇形外）。\n噴火後 4 名 DPS 同時去找三傳的 TH（TH 不動）。`,
       who:[['MT','讓噴火朝東南燒水龍捲'],['ST','巡航西側'],[jr(c,'D2')+',D4','打巡航的護盾'],[jr(c,'D1')+',D3','打正義號'],['D1,D2,D3,D4','噴火後 → 三傳對象旁']]}],
    vary:[...share(o,c),'判決（隨機）→ 三傳・四傳的對象跟著變'],opts:optsOf(o,['set'])});
  spawnAfter(sc,'tornado2',c.WD,T(313));
  return sc;
}

/* ---------- 龍捲風・三傳・第 3 次水雷 ---------- */
function scPass3(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-319.5);
  const init=endPos(prev);
  tl.actor(BJ(7,-11,{dir:r2(angTo([7,-11],MTF)+360)%360})); tl.actor(CC(0,11,{dir:270}));
  const M=mover(tl,{...init,bj:[7,-11],cc:[0,11]});
  tl.actor({id:'icep',kind:'orb',x:TORN[0],y:TORN[1],r:2,col:'#8fd3ff',n:'冰牢'});
  nisiBadges(tl,c,T);
  wbadge(tl,c.W3,'水',0,T(336.8),'#2f86d6'); wbadge(tl,c.WH,'雷',0,T(336.8),'#b48cff');
  wbadge(tl,c.WD,'水弱',0,T(337.4),'muted'); wbadge(tl,c.IH,'雷弱',0,T(337.4),'muted');
  passTe(tl,c,3,T);
  tl.cast(T(323.9),4,N.whirl,'巡航驅逐者'); rw(tl,T(327.9),1);
  /* 三傳全部換完 → 全員同時：三水（東）・三雷（西，冰牢旁）；MT 把正義號拉到冰牢北邊 */
  const t1=T(329), d1=3;
  const IS=c.IH==='H1'?[[11,-2.5],[11,2.5]]:[[11,2.5],[11,-2.5]];
  M(c.W3,t1,[14,0],d1); M(c.IH,t1,IS[0],d1); M(c.w3o,t1,IS[1],d1);
  M(c.WH,t1,[-8.5,0],d1); M(c.WD,t1,[-11,0],d1);   /* 雷圈半徑 7.5：離場中不參加的人 8 碼以上 */
  M('MT',t1,[-7,-13.5],d1); M('bj',t1,[-9,-11],d1); tl.turn(t1,r2(angTo([-9,-11],[-7,-13.5])+360)%360,d1,'bj');
  tl.cast(T(333.2),3,N.wt,'殘暴正義號');
  /* FFLogs 4840/4841：336.8 結算 */
  tl.add({k:'c',t:T(334.2),d:2.6,on:c.W3,r:AOE.stack,col:'water',grp:1}); tl.add({k:'c',t:T(334.2),d:2.6,on:c.WH,r:AOE.stack,col:'#b48cff',grp:1});
  wbadge(tl,c.W3,'水弱',T(337.4),INF,'muted'); wbadge(tl,c.WH,'雷弱',T(337.4),INF,'muted');
  const free=DD0.filter(d=>d!==c.W3&&d!==c.w3o&&d!==c.WD);
  return done({id:'tea-p2-pass3',title:'龍捲風・三傳・第 3 次水雷',init,tl,
    steps:[
      {d:T(327.6),n:'三傳（D 找 TH）',cap:`TH 不動：H1 中央偏北、H2 中央偏南、MT 在正義號東南、ST 在巡航西側。\n${c.nisiTH?'毒現在在 TH 身上 → DPS 去找「身上毒色＝自己判決」的 TH，把毒接過來（三傳後毒在 DPS 身上，四傳再交給 TH）。':'毒現在在 DPS 身上 → DPS 帶著毒去找「判決＝自己毒色」的 TH，把毒交給他（三傳後毒在 TH 身上，四傳再交回 DPS）。'}\n本圖：${Object.entries(c.pair.p3).sort().map(([d,t])=>d+'→'+t).join('、')}（DPS 在噴火後就已經站到對象旁邊）。\n龍捲風（全體）前後完成。`,
       who:[['D1,D2,D3,D4','在三傳對象旁邊'],['MT,ST,H1,H2','原地不動']]},
      {d:T(337)-T(327.6),n:'第 3 次水雷',cap:`三傳換完 → 全員同時移動：\n水：${c.W3}（持水）到東邊，${c.IH}（雷弱奶）、${c.w3o} 站內側一起分攤。\n雷：${c.WH}（持雷）和 ${c.WD}（水弱 D）在冰牢東邊分攤。\nMT 把正義號拉到冰牢北邊（四傳排隊的地方）。${free.length?`\n${free.join('・')} 不參加，原地輸出。`:''}`,
       who:[[c.W3,'東：水'],[c.IH+','+c.w3o,'東：一起吃水'],[c.WH,'西：雷'],[c.WD,'西：一起吃雷'],['MT','正義號拉到冰牢北邊']]}],
    vary:[...share(o,c),'判決的配對（隨機）→ 三傳的對象跟著變'],opts:optsOf(o,['set'])});
}

/* ---------- 四傳排隊・螺旋槳強風・終審閉庭 ---------- */
function scQueue(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-337.5);
  const init=endPos(prev);
  tl.actor(BJ(-9,-11,{dir:r2(angTo([-9,-11],[-7,-13.5])+360)%360})); tl.actor(CC(0,11,{dir:270}));
  const M=mover(tl,{...init,bj:[-9,-11],cc:[0,11]});
  tl.actor({id:'icep',kind:'orb',x:TORN[0],y:TORN[1],r:2,col:'#8fd3ff',n:'冰牢'});
  nisiBadges(tl,c,T);
  const slot=r=>QCOL.indexOf(c.ver[r]);
  const DQ=d=>[r2(Q[slot(d)][0]+1.1),Q[slot(d)][1]];
  QCOL.forEach((col,i)=>tl.add({k:'tx',t:T(338.4),d:T(357)-T(338.4),x:-18.6,y:Q[i][1],s:col,size:.8}));
  /* 1. 三水結束 → DPS 同時走到自己判決色的格子（東側）；ST 把巡航拉到冰牢南邊 */
  const arr={};
  for(const d of DD0) arr[d]=M(d,T(337.6),DQ(d),null);
  M('ST',T(337.6),[-11,7.5],null);  /* 之後 TH 波次經冰牢東北側 (-10.5,-1.5) 繞到格子 */ M('cc',T(337.6),[-14,5],2.6); tl.turn(T(337.6),r2(angTo([-14,5],[-11,7.5])+360)%360,1,'cc');
  tl.add({k:'tx',t:T(338.6),d:T(344)-T(338.6),x:-6,y:-8,s:'DPS 先排'});
  /* 2. TH 同時過去重疊（DPS 都到了之後；不晚於實際接毒時刻） */
  const dur={}, from={};
  for(const t of TH0){from[t]=M.cur[t]; const L=t==='ST'?Math.hypot(-10.5-from[t][0],-1.5-from[t][1])+Math.hypot(Q[slot(t)][0]+10.5,Q[slot(t)][1]+1.5):Math.hypot(Q[slot(t)][0]-from[t][0],Q[slot(t)][1]-from[t][1]); dur[t]=r2(Math.max(.8,L/6.5));}
  let tTH=Math.max(...DD0.map(d=>arr[d]));   /* 4 名 DPS 都到格子後 TH 才出發 */
  const lim=Math.min(...c.pairs[3].map(x=>T(x.t)-.1-dur[x.th])); if(tTH>lim) tTH=lim;
  tTH=r2(tTH);
  /* 同時出發；搭檔 DPS 還沒到的 TH 走慢一點，在 DPS 之後才到（仍早於實際接毒時刻） */
  for(const x of c.pairs[3]) dur[x.th]=r2(Math.min(Math.max(dur[x.th],arr[x.d]+.3-tTH),T(x.t)-.1-tTH));
  for(const t of TH0) M(t,tTH,Q[slot(t)],dur[t],t==='ST'?[[-10.5,-1.5]]:null);
  tl.turn(tTH,0,1,'cc');
  passTe(tl,c,4,T);
  /* 螺旋槳強風（FFLogs 4832，實戰沒人被打到）：全場攻擊、只有冰牢擋住的「影子」安全（萌神神：需在冰牢後側躲避）。
     全場閃一下（pv：視線判定，allhit 不檢查；p2chk 另檢查 8 人都在影子裡）＋冰牢北側的影子（寬 5）標成安全 */
  tl.cast(T(348.5),6,N.prop,'巡航驅逐者');
  tl.add({k:'pool',t:T(351.5),d:T(354.6)-T(351.5),x:TORN[0],y:TORN[1],w:5,h:15,rot:0,front:1,col:'safe',safe:1,shadow:1});
  tl.add({k:'c',t:T(353.8),d:.8,x:0,y:0,r:20,col:'#8a55d6',pv:1,los:1});
  tl.add({k:'tx',t:T(352),d:3,x:-5,y:-2,s:'躲在冰牢後面'});
  tl.cast(T(351.6),5.7,N.gavel,'殘暴正義號'); rw(tl,T(357.3),1);   /* FFLogs 483C：357.3 */
  return done({id:'tea-p2-queue',title:'四傳排隊・終審閉庭',init,tl,
    steps:[
      {d:r2(tTH),n:'四傳排隊',cap:`四傳口訣：
① 依「判決」顏色排一列：藍・橙・綠・紫，藍色離冰牢最近（往外依序橙、綠、紫）。冰牢在南端，所以由北到南是 紫(γ)・綠(δ)・橙(β)・藍(α)。
② 有毒的人去排到自己判決色的格子，其他人（沒毒的同色搭檔）去貼上去。
這套 sep改＝固定「DPS 先排」：三水結束後 4 名 DPS 同時到冰牢北側、沿西邊場邊排成一列（此時毒在 DPS），TH 之後再過去重疊。
ST 把巡航拉到冰牢正南；正義號已在冰牢北邊。`,
       who:[['D1,D2,D3,D4','冰牢北側：排到自己判決色的格子（藍離冰最近）'],['ST','把巡航拉到冰牢正南']]},
      {d:T(351)-tTH,n:'四傳（TH 過去重疊）',cap:`DPS 都排好後，TH 同時走到「自己判決顏色」的格子，和那格的 DPS 重疊${c.nisiTH?'把毒交給 DPS':'接回毒'}（換完兩人都不要動）。
本圖（北→南）：${QCOL.map((col,i)=>col+'：'+DD0.find(d=>c.ver[d]===col)+'＋'+TH0.find(t=>c.ver[t]===col)).join('、')}。`,
       who:[['MT,ST,H1,H2','到自己判決色的格子，和 DPS 重疊'],['D1,D2,D3,D4','排好不動']]},
      {d:T(358)-T(351),n:N.prop+'・'+N.gavel,cap:'螺旋槳強風：全場攻擊（中了會混亂亂跑），只有被冰牢擋住的「影子」安全 → 巡航在冰牢正南，全員躲在冰牢正北側的影子裡。\n終審閉庭：每個人的毒和判決顏色一致就過關，冰牢和水龍捲消失。',
       who:[['*','冰牢北側不要動']]}],
    vary:[...share(o,c),'判決（隨機）→ 每個人排的格子跟著變'],
    opts:optsOf(o,['set'])});
}

/* ---------- 終審閉庭後 ---------- */
function scEnd(prev){
  /* FFLogs 6 場：終審閉庭後兩隻王留在冰牢附近（西），正義號 (-12,0)、巡航 (-14,5)；兩坦在王的西南側並排分攤火箭拳（4847 只打 MT・ST），
     其他人留在冰牢北側的隊列位置（離坦克 8 碼以上）；D3 在拳擊前約 2 秒出發到東邊場邊引導超級跳躍（484A）。 */
  const tl=new TL(), T=t=>r2(t-359);
  const init=endPos(prev), e=k=>{const p=UWU.posAt(prev,k,999);return p?[...p]:null};
  tl.actor(BJ(...(e('bj')||[-9,-11]),{dir:250})); tl.actor(CC(...(e('cc')||[-14,5]),{dir:0}));
  const M=mover(tl,{...init,bj:e('bj')||[-9,-11],cc:e('cc')||[-14,5]});
  const BJP=[-12,0.5], TK={MT:[-16,4.8],ST:[-17.4,3.6]};
  /* 1. 終審閉庭後：MT 把正義號拉到巡航旁（兩隻王並排），兩坦到王的西南側；其他人原地 */
  M('bj',T(359.5),BJP,2); tl.turn(T(359.5),45,2,'bj'); tl.turn(T(359.5),45,1,'cc');
  M('MT',T(359.5),TK.MT); M('ST',T(359.5),TK.ST);
  tl.cast(T(363.8),4.1,N.photon,'巡航驅逐者'); for(const k of ['MT','ST']) tl.add({k:'c',t:T(366.9),d:1,on:k,r:1.2,col:'tank',self:1});   /* FFLogs 4837：367.9 只打 MT・ST（6 場都是） */
  tl.cast(T(370.8),4.7,N.punch,'殘暴正義號'); tl.add({k:'c',t:T(373.8),d:1.7,on:'MT',r:3,col:'tank',share:1});   /* FFLogs 4847：375.5 MT・ST */
  /* 2. 超級跳躍：D3 一步到東邊場邊；正義號跳過去 */
  const JP=[18,-2], JD=pol(r2(angTo([0,0],JP)+18),18.6);
  M('D3',T(373.3),JP,5);
  tl.cast(T(377.9),3.7,N.jump,'殘暴正義號'); tl.add({k:'c',t:T(381.1),d:.5,on:'D3',r:AOE.jump});   /* 萌神神圖：落地圈半徑約 9（附擊退） */
  /* 末世宣言（FFLogs 484B 385.4、484C 連發到 390.3）：正義號面向「最遠的人」＝西邊的大家（6 場都朝人群、相對角 ±25° 內、距離 29〜36 都沒被打到）；
     萌神神圖：扇形約 90°、半徑約 22 → 大家在西邊場邊（離正義號 30 碼以上）就在範圍外；D3 沿場邊往南走一步離開正義號正面 */
  const crowd=R8.filter(k=>k!=='D3').map(k=>M.cur[k]), cc0=[crowd.reduce((a,p)=>a+p[0],0)/crowd.length,crowd.reduce((a,p)=>a+p[1],0)/crowd.length];
  const AD=r2((angTo(JP,cc0)+360)%360);
  tl.mv('bj',T(381.6),.5,JP); tl.turn(T(381.6),AD,.3,'bj');
  tl.mv('D3',T(381.7),.8,JD);
  tl.add({k:'v',t:T(385.2),d:T(390.5)-T(385.2),x:JP[0],y:JP[1],dir:AD,arc:AOE.apocArc,r:AOE.apocR});
  /* 3. 結束後正義號回到 MT 旁、D3 回隊列位置 */
  tl.mv('bj',T(390.6),2.5,BJP); tl.turn(T(390.6),45,.5,'bj'); tl.mv('D3',T(390.6),4.5,init.D3);
  tl.cast(T(391.8),4,N.whirl,'巡航驅逐者'); rw(tl,T(395.8),1); tl.cast(T(400.2),4,N.whirl,'巡航驅逐者'); rw(tl,T(404.2),1);   /* FFLogs 49C2：395.8／404.2（打比較久才會出現） */
  tl.add({k:'tx',t:T(405),d:8,x:0,y:8,s:'兩隻同時打倒（約 3:38 前）'});
  return done({id:'tea-p2-end',title:'雙王收尾',init,tl,
    steps:[
      {d:T(371),n:N.photon,cap:'光子砲：只打 MT・ST（兩坦 HP 剩 1，治療馬上補）。\n終審閉庭後：MT 把正義號拉到巡航旁邊（兩隻王並排在冰牢附近），MT・ST 到王的西南側並排。\n其他人留在冰牢北側原本的隊列位置輸出（離兩坦 8 碼以上）。',who:[['MT,ST','王的西南側並排'],['*','冰牢北側原地輸出']]},
      {d:T(377)-T(371),n:N.punch,cap:'雙重火箭拳擊：只打 MT・ST，兩坦並排分攤（其他人在北側，不會被打到）。\nD3 在拳擊前出發，一步跑到東邊場邊準備引導超級跳躍。',who:[['MT,ST','並排分攤'],['D3','往東邊場邊'],['*','原地輸出']]},
      {d:T(390.8)-T(377),n:N.jump+'・'+N.apoc,cap:'超級跳躍跳最遠的人（6 場實戰都是 D3 在東邊場邊引導），落地圈半徑約 9（只有 D3 在裡面）。\n正義號落地後面向「最遠的人」＝西邊的大家，連續放約 6 秒的大扇形（末世宣言，約 90°、半徑約 22）→ 大家在西邊場邊、離正義號 30 碼以上，打不到；D3 沿場邊往南走一步，離開正義號正面。',who:[['D3','東邊場邊引導跳躍，之後沿場邊往南一步'],['*','西邊原地（扇形打不到）']]},
      {d:T(414)-T(390.8),n:N.whirl+'・擊倒',cap:'正義號回到兩坦旁、D3 回來。龍捲風 2 次（全體）。\n兩隻要差不多同時打倒：正義號先倒 → 立刻死刑判決；巡航先倒 → 黑暗命運。',who:[['*','血量對齊後一起打倒']]}],vary:[]});
}

function build(opts){
  const g=id=>opts[id]||{};
  const pick=['set','mark'], shared={};
  for(const id of Object.keys(opts)) for(const k of pick) if(opts[id]&&opts[id][k]!=null) shared[k]=opts[id][k];
  const S=id=>({...shared,...g(id)});
  const SC={};
  SC['tea-p2-open']=scOpen(S('tea-p2-open'));
  SC['tea-p2-wt1']=scWT1(S('tea-p2-wt1'));
  SC['tea-p2-enum']=scEnum(S('tea-p2-enum'),SC['tea-p2-wt1']);
  SC['tea-p2-wt2']=scWT2(S('tea-p2-wt2'),SC['tea-p2-enum']);
  SC['tea-p2-pass3']=scPass3(S('tea-p2-pass3'),SC['tea-p2-wt2']);
  SC['tea-p2-queue']=scQueue(S('tea-p2-queue'),SC['tea-p2-pass3']);
  SC['tea-p2-end']=scEnd(SC['tea-p2-queue']);
  return SC;
}
const ROWS=[
 {id:'tea-p2-whirlwind',t:at(238.3),n:N.whirl,tag:'raid',sc:'tea-p2-open',st:0},
 {id:'tea-p2-nisi',t:at(241.3),n:N.nisi,sc:'tea-p2-open',st:1},
 {id:'tea-p2-linkup',t:at(247.4),n:N.link+'（水雷點名）',sc:'tea-p2-open',st:2},
 {id:'tea-p2-optical',t:at(255.4),n:N.optical+'・'+N.chakram,sc:'tea-p2-open',st:3},
 {id:'tea-p2-photon',t:at(262.5),n:N.photon,tag:'raid',sc:'tea-p2-open',st:4},
 {id:'tea-p2-pass1',t:at(265),n:'一傳',sc:'tea-p2-wt1',st:0},
 {id:'tea-p2-spin',t:at(272.7),n:N.spin,tag:'tank',sc:'tea-p2-wt1',st:1},
 {id:'tea-p2-wt-1',t:at(277.3),n:'第 1 次水雷',tag:'stack',sc:'tea-p2-wt1',st:2},
 {id:'tea-p2-missile',t:at(288.6),n:N.earth+'・'+N.ice,sc:'tea-p2-enum',st:0},
 {id:'tea-p2-enumeration',t:at(292.7),n:N.enum+'・地雷',sc:'tea-p2-enum',st:1},
 {id:'tea-p2-pass2',t:at(295),n:'二傳',sc:'tea-p2-enum',st:2},
 {id:'tea-p2-wt-2',t:at(306.7),n:'第 2 次水雷',tag:'stack',sc:'tea-p2-wt2',st:0},
 {id:'tea-p2-verdict',t:at(309.5),n:'終審（判決）',sc:'tea-p2-wt2',st:1},
 {id:'tea-p2-flare',t:at(315.5),n:N.lc+'・'+N.flare,sc:'tea-p2-wt2',st:2},
 {id:'tea-p2-pass3',t:at(325),n:'三傳（D 找 TH）',sc:'tea-p2-pass3',st:0},
 {id:'tea-p2-whirlwind-2',t:at(327.6),n:N.whirl,tag:'raid',sc:'tea-p2-pass3',st:0},
 {id:'tea-p2-wt-3',t:at(336.2),n:'第 3 次水雷',tag:'stack',sc:'tea-p2-pass3',st:1},
 {id:'tea-p2-queue',t:at(340),n:'DPS 先排（依判決色）',sc:'tea-p2-queue',st:0,note:'注意：這套是 DPS 先排，TH 再過去重疊'},
 {id:'tea-p2-pass4',t:at(346),n:'四傳（TH 過去重疊）',sc:'tea-p2-queue',st:1},
 {id:'tea-p2-gavel',t:at(356.5),n:N.prop+'・'+N.gavel,sc:'tea-p2-queue',st:2},
 {id:'tea-p2-photon-2',t:at(367.9),n:N.photon,tag:'tank',sc:'tea-p2-end',st:0},
 {id:'tea-p2-punch',t:at(375.5),n:N.punch,tag:'tank',sc:'tea-p2-end',st:1},
 {id:'tea-p2-jump',t:at(382.1),n:N.jump+'・'+N.apoc,sc:'tea-p2-end',st:2},
 {id:'tea-p2-kill',t:at(403.1),n:N.whirl+'・同時擊倒',tag:'enrage',sc:'tea-p2-end',st:3,note:'死刑判決 3:38／黑暗命運 3:48'},
];
UWU.register({floor:'wheel',order:2,key:'bjcc',label:'P2 正義號・巡航',build,rows:ROWS,defaultRow:'tea-p2-nisi'});
})();
