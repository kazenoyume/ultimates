/* 絕亞 P2：殘暴正義號＋巡航驅逐者（sep改：一傳 D 逆時針找 TH、三傳 D 找 TH、四傳 DPS 先排）
   座標參考：sep改 原文（tggfl）、FFLogs 實戰紀錄；時間依 cactbot 時間軸（列表時間＝轉場後計時） */
(()=>{
const U=window.UWU,{TL,r2,pol,finalize,endPos,badge,rw,INF}=U;
const N={whirl:'龍捲風',nisi:'非最終審判',link:'系統連接',optical:'制導',chakram:'雷射戰輪',photon:'光子砲',spin:'迴旋碎踢',
  wt:'水 & 雷',water:'水',thunder:'雷',earth:'大地導彈',ice:'寒冰導彈',mine:'隱形地雷散佈',enum:'計數',lc:'限制器減檔',flare:'大火炎放射',
  prop:'螺旋槳強風',gavel:'終審閉庭',punch:'雙重火箭拳擊',jump:'超級跳躍',apoc:'末世宣言',final:'死刑判決',dark:'黑暗命運',hawk:'鷹式破壞砲'};
const R8=['MT','ST','H1','H2','D1','D2','D3','D4'], DD0=['D1','D2','D3','D4'];
const T0=195; const at=t=>r2(t-T0); /* 列表時間 */
const NC={α:'#e04848',β:'#d4a000',γ:'#3a8ee0',δ:'#3aa860'};
const BJ=(x,y,o={})=>({id:'bj',kind:'boss',x,y,r:2.6,col:'#a0702a',n:'正義號',...o});
const CC=(x,y,o={})=>({id:'cc',kind:'boss',x,y,r:2.2,col:'#8a55d6',n:'巡航',...o});
const done=sc=>finalize({noBoss:1,...sc});

/* 隨機元素（6 場實戰紀錄）→ 職責對應 */
const P1={D1:'MT',D3:'H1',D4:'H2',D2:'ST'};            /* 一傳・二傳固定配對 */
const QCOL=['γ','δ','β','α'];                           /* 四傳排隊：冰牢北側由北到南的顏色順序（6 場皆同） */
/* FFLogs 6 場：每次水雷實際吃到水（4840）的人（雷 4841 都是持雷者＋1 人）。
   已逐場對照打法規則：全部符合 sep改 分配，沒有站錯／多吃／少吃；第 4・5 場和規則字面不同，
   是因為那兩場 D1・D2 的職責互換（D2 做 D1 的工作：一傳找 MT、一水參加；D1 做 D2 的工作），換回職責後完全一致 */
const WHIT=[[['D1','D3','D4','H2'],['D1','D3','D4'],['D1','D4','H1']],[['D1','D3','D4','H1'],['D1','D3','D4'],['D1','D3','H2']],
  [['D1','D4','H2'],['D1','D3','D4'],['D1','D3','H1']],[['D1','D3','D4','H2'],['D1','D3','D4'],['D3','D4','H1']],
  [['D2','D3','D4','H1'],['D2','D3','D4'],['D2','D4','H2']],[['D3','D4','H1'],['D2','D3','D4'],['D2','D3','H2']]];
/* FFLogs：隱形地雷（4852）兩次都打在 ST 身上的時間與位置；寒冰導彈（484F）打在 MT 身上的位置（cactbot 293.3） */
const MINE=[[[296.5,3.25,13.98],[297.5,8.2,14.49]],[[296.8,5.16,14.9],[297.8,10.14,14.47]],[[292.3,4.96,13.59],[293,8.17,15.71]],
  [[295.7,4.21,13.77],[296.1,5.71,15.7]],[[295.8,7.35,14.88],[296.5,11.81,13.29]],[[296.9,5.14,15.06],[297.9,10.67,13.2]]];
const ICE=[[-12.49,-10.25],[-12.98,-7.97],[-12.34,-7.94],[-12.68,-8.1],[-12.03,-7.58],[-12.51,-8.08]];
/* 傳毒的判定時刻：給的人和接的人在實際接毒的那一刻一定站在一起 */
/* 第 1 隻水龍捲（之後的冰牢）＝一水分攤時水奶的實際位置 */
const tornPos=c=>TEA_kfAt('tea-p2-wt1',c.set,c.WH,r2(277.9-263.5))||[-13.9,0];
/* （座標取樣比 debuff 紀錄慢一點 → 取接毒時刻 -0.5～+1 秒內兩人最靠近的那一格） */
const passTimes=(c,k,T,scid)=>{ if(!c.nt) return []; const K=window.TEA_KF&&TEA_KF[scid]&&TEA_KF[scid][c.set], st=window.TEA_KF_STEP||.5;
  return Object.entries(c.pr[k-1]).map(([r,g])=>{ let t=T(c.rxT[k-1][r]);
    if(K&&K[r]&&K[g]){let best=1e9,bt=t; for(let u=t-.5;u<=t+1.01;u+=st){const i=Math.max(0,Math.min(K[r].length-1,Math.round(u/st))),a=K[r][i],b=K[g][i],dd=Math.hypot(a[0]-b[0],a[1]-b[1]); if(dd<best-.3){best=dd;bt=i*st}} t=bt;}
    return [r,g,r2(t)]; }); };
const passAnc=(c,k,T,scid,A={})=>{ for(const [r,g,t] of passTimes(c,k,T,scid)){(A[r]=A[r]||[]).push(t);(A[g]=A[g]||[]).push(t);} return A; };
function cast(o){
  const PS=window.TEA_PRESETS.p2, set=o.set!=null?+o.set:1, P=PS[set];
  const WH=P.wh, IH=WH==='H1'?'H2':'H1', TD=P.td, WD=P.wd, W3=P.w3;
  const H=WHIT[set];
  let wet=['D4','D3','D1'].filter(d=>d!==TD);                         /* 一水分攤的 DPS（通常 D2 不參加） */
  let w2=[W3,...['D3','D4','D1','D2'].filter(d=>d!==WD&&d!==W3)].slice(0,2); /* 二水和水 D 一起吃的人 */
  let w3o=['D3','D4','D1','D2'].find(d=>d!==W3&&d!==WD);               /* 三水另一名分攤者 */
  if(H){ wet=H[0].filter(r=>DD0.includes(r)); w2=H[1].filter(r=>r!==WD); w3o=H[2].find(r=>DD0.includes(r)&&r!==W3)||w3o; }
  const nisiTH=P.nisi==='th';
  const col0={...P.col}; for(const d in P1){if(col0[d]) col0[P1[d]]=col0[d]; else col0[d]=col0[P1[d]];}
  const ver=P.ver, TH=['MT','ST','H1','H2'], DD=['D1','D2','D3','D4'];
  const p3={}, p4={};
  for(const d of DD) p3[d]=TH.find(t=>nisiTH?col0[t]===ver[d]:ver[t]===col0[d]);
  for(const t of TH) p4[t]=DD.find(d=>ver[d]===ver[t]);
  /* 實戰紀錄：每個人實際拿到毒的時間與顏色 → 每人持毒時段（給毒的人＝當時持有同色毒的人） */
  let nt=null; const rxT=[{},{},{},{}], pr=[{},{},{},{}];
  if(P.rx){ const hold={...P.col}, since={}; nt={}; for(const r in hold) since[r]=241.5;
    P.rx.forEach((m,k)=>Object.entries(m).sort((a,b)=>a[1][0]-b[1][0]).forEach(([r,[t,cl]])=>{
      const g=Object.keys(hold).find(x=>x!==r&&hold[x]===cl);
      if(g){(nt[g]=nt[g]||[]).push([since[g],t,cl]); delete hold[g]; pr[k][r]=g;
        const d=DD.includes(r)?r:g, th=d===r?g:r; if(k===2) p3[d]=th; if(k===3) p4[th]=d;}
      hold[r]=cl; since[r]=t; rxT[k][r]=t; }));
    for(const r in hold)(nt[r]=nt[r]||[]).push([since[r],1e9,hold[r]]); }
  return {WH,IH,TD,WD,W3,w3o,wet,w2,nisiTH,col0,ver,pair:{p3,p4},nt,rxT,pr,set,tag:P.tag,chak:P.chak!=null?P.chak:90};
}
const holders=(c,k)=>{const th=['MT','ST','H1','H2'],d=['D1','D2','D3','D4'];return ((k%2===0)===c.nisiTH)?th:d};
/* 第 k 傳之後，持有者 r 的毒顏色：二傳前＝開場顏色（配對固定），三傳・四傳後＝自己的判決 */
const nisiCol=(c,r,k)=>k<=2?c.col0[r]:c.ver[r];
const verdict=(c,r)=>c.ver[r];
/* 傳毒連線：有實戰紀錄時改用實際的給毒者與時間 */
function passTe(tl,c,k,T,scid){
  if(!c.nt) return; tl.fx=tl.fx.filter(f=>f.k!=='te');
  for(const [r,g,t] of passTimes(c,k,T,scid)) tl.add({k:'te',a:r,b:g,t:r2(Math.max(0,t-.5)),d:.9,col:'accent',solid:1});
}
/* 水龍捲：分攤中心的人走開（離 2.8 碼）之後才畫出來（套用實戰座標之後再算） */
const spawnAfter=(sc,aid,who,tmax)=>{const a=sc.tl.extra.find(x=>x.id===aid); if(!a||!a.show) return; let ts=Math.max(0,a.show[0]);
  for(let q;(q=U.posAt(sc,who,ts))&&Math.hypot(q[0]-a.x,q[1]-a.y)<2.8&&ts<tmax;ts=r2(ts+.1)); a.show=[ts,a.show[1]];};
/* 傳毒時兩人一定要碰到：實際座標取樣落後造成相距 2 碼以上時，把較晚到的那個人那一步的終點改到搭檔旁邊 1.2 碼 */
const passFix=sc=>{ for(const f of sc.tl.fx.filter(f=>f.k==='te')){ const t=f.t+.5, a=U.posAt(sc,f.a,t), b=U.posAt(sc,f.b,t); if(!a||!b||Math.hypot(a[0]-b[0],a[1]-b[1])<=2) continue;
  let best=null; for(const [me,pt] of [[f.a,b],[f.b,a]]){ const ms=sc.tl.moves[me]||[]; const j=ms.map(m=>m.t+m.d<=t+.3&&m.t+m.d>=t-4).lastIndexOf(true); if(j>=0&&(!best||ms[j].t+ms[j].d>best.e)) best={me,pt,m:ms[j],e:ms[j].t+ms[j].d}; }
  if(!best) continue; const e=best.m.pts[best.m.pts.length-1], dx=e[0]-best.pt[0], dy=e[1]-best.pt[1], L=Math.hypot(dx,dy)||1;
  best.m.pts[best.m.pts.length-1]=[r2(best.pt[0]+dx/L*1.2),r2(best.pt[1]+dy/L*1.2)]; } };
/* 實戰走位精簡（套在 TEA_applyKF 之後）：
   只在「判定時刻」（範圍結算、傳毒、scene.kfAnchor 指定的時刻）取實際座標，
   兩個判定時刻之間＝一次直線走到下一個實際位置（沒有要躲的東西就不畫中途的小走位）；
   直線會穿過地面區域／水龍捲／冰牢時，才保留實戰路線的轉折點（RDP）。 */
function kfClean(sc){
  const o=(sc.opts||[]).find(x=>x.id==='set'), K=window.TEA_KF&&window.TEA_KF[sc.id];
  if(!o||!K||!K[+o.val]) return sc;
  const fr=K[+o.val], st=window.TEA_KF_STEP||1, A=sc.kfAnchor||{};
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const FX=sc.tl.fx.filter(f=>['c','o','v','box','pool'].includes(f.k)&&!f.pv&&!f.np&&!f.safe&&!f.soak);   /* 無害的冰圈・要踩的地雷不算判定點（踩雷時刻另外指定） */
  const at=(id,t)=>{const q=fr[id];return q&&q[Math.max(0,Math.min(q.length-1,Math.round(t/st)))]};
  /* 每個判定時刻對每個人：是目標或站在範圍邊緣附近 → 精確（差 0.5 碼就要走）；離很遠 → 寬鬆（差 2 碼以內不動） */
  const anchorsOf=id=>{ const L=[];
    for(const f of FX){ const t=f.k==='pool'?f.t:f.t+f.d, me=at(id,t); if(!me) continue;
      const o=f.on?at(f.on,t):f.from?at(f.from,t):(f.x!=null?[f.x,f.y]:null);
      const rel=f.on===id||f.to===id||f.from===id||!o||d(me,o)<=(f.r||Math.max(f.w||0,f.h||0))+3;
      L.push([t,rel?.5:3]); }
    for(const t of (sc.kfPins||[])) L.push([t,.5]);
    for(const t of (A[id]||[])) L.push([t,.8]);
    for(const t of (A['*']||[])) L.push([t,3]);
    return L; };
  /* 中途要繞開的東西：會傷人的地面區域、水龍捲・冰牢 */
  const haz=[...sc.tl.fx.filter(f=>f.k==='pool'&&!f.safe&&!f.soak).map(f=>({x:f.x,y:f.y,r:f.r+.4,a:f.t,b:f.t+f.d})),
    ...sc.tl.extra.filter(a=>/^(tornado|icep)/.test(a.id)).map(a=>({x:a.x,y:a.y,r:a.r+.6,a:a.show?a.show[0]:-1,b:a.show?a.show[1]:1e9}))];
  /* 直線會穿過的第一個障礙 → 在它旁邊加一個繞行點（從離圓心最近的那一側繞過去） */
  const around=(p,q,t0,t1)=>{ for(const h of haz){ const c=[h.x,h.y]; if(d(p,c)<h.r||d(q,c)<h.r) continue;
      const vx=q[0]-p[0],vy=q[1]-p[1],L2=vx*vx+vy*vy||1e-9,u=Math.max(0,Math.min(1,((c[0]-p[0])*vx+(c[1]-p[1])*vy)/L2));
      const t=t0+(t1-t0)*u; if(t<h.a||t>h.b) continue;
      const m=[p[0]+vx*u,p[1]+vy*u], dm=d(m,c); if(dm>=h.r) continue;
      let nx=m[0]-c[0],ny=m[1]-c[1]; if(dm<1e-6){nx=-vy;ny=vx;} const nl=Math.hypot(nx,ny), R=h.r+.3;
      return [r2(c[0]+nx/nl*R),r2(c[1]+ny/nl*R)]; } return null; };
  for(const id in fr){
    const seq=fr[id]; if(!seq||!seq[0]||(sc.kfKeep||[]).includes(id)) continue;
    const n=seq.length, last=n-1, boss=id==='bj'||id==='cc', TH={};
    for(const [t,th] of [[0,0],[last*st,1.3],...anchorsOf(id)]){const i=Math.max(0,Math.min(last,Math.round(t/st)));TH[i]=Math.min(TH[i]??9,boss?Math.max(th,1.5):th);}
    const idx=Object.keys(TH).map(Number).sort((a,b)=>a-b);
    const mv=[]; let cur=seq[0], pinned=false;
    for(let h=1;h<idx.length;h++){
      const ia=idx[h-1], ib=idx[h], pb=seq[ib], D=d(cur,pb), prec=TH[ib]<1;
      /* 精確判定點只差一點點（上一步之後還沒有別的精確判定點時 1.5 碼內）：
         直接把上一步的終點（或起點）改成實際位置，不多畫一小步 */
      if(D<(prec?(pinned?TH[ib]:1.5):TH[ib])){
        if(prec&&D>.05){ if(mv.length){const m=mv[mv.length-1];m.pts[m.pts.length-1]=pb;} else sc.init[id]=pb; cur=pb; }
        if(prec) pinned=true; continue; }
      pinned=prec;
      const tol=Math.max(.8,D*.15);   /* 走到離目的地 15% 以內就算到了（之後的小挪動不畫） */
      let arr=ia+1; while(arr<ib&&d(seq[arr],pb)>tol) arr++;
      let dep=arr-1; while(dep>ia&&d(seq[dep],pb)<D-tol) dep--;
      while(dep>ia&&D/((arr-dep)*st)>7) dep--;
      const maxd=Math.ceil((D/4+1)/st); if(arr-dep>maxd) dep=arr-maxd;   /* 中途停停走走 → 畫成一次走到（約 4 碼/秒） */
      let pts=[pb];
      const w=around(cur,pb,dep*st,arr*st); if(w) pts=[w,pb];
      mv.push({t:r2(dep*st),d:r2(Math.max(st,(arr-dep)*st)),pts}); cur=pb;
    }
    sc.tl.moves[id]=mv;
  }
  return sc;
}
function nisiBadges(tl,c,segs,T){
  if(c.nt&&T){ for(const r in c.nt) for(const [a,b,s] of c.nt[r]){const e=b>=1e9?INF:T(b); if(e<=0) continue; const t=Math.max(0,T(a)); tl.add({k:'badge',on:r,s:'毒'+s,t,d:e===INF?INF:r2(e-t),col:NC[s]})} return; }
  for(const [t0,t1,k] of segs) for(const r of holders(c,k)){const s=nisiCol(c,r,k);tl.add({k:'badge',on:r,s:'毒'+s,t:t0,d:r2(t1-t0),col:NC[s]})}
}
/* 一傳實際配對和固定配對（D1↔MT、D3↔H1、D4↔H2、D2↔ST）不同時加註 */
const pairNote=c=>{ if(!c.nt) return []; const P1x={D1:'MT',D3:'H1',D4:'H2',D2:'ST'};
  const pr=Object.entries(c.pr[0]).map(([r,g])=>DD0.includes(r)?[r,g]:[g,r]);
  return pr.some(([d,t])=>P1x[d]!==t)?[`這場實戰的一傳配對：${pr.sort().map(([d,t])=>d+'↔'+t).join('、')}（D1・D2 的位置和固定配對互換）`]:[]; };
const wbadge=(tl,on,s,t0,t1,col)=>tl.add({k:'badge',on,s,t:t0,d:r2(t1-t0),col,dx:-3});
const SPREAD={MT:[0,-3.4],D1:[2.2,-2.2],H2:[3.6,0],D4:[2.4,2.4],ST:[0,3.4],D2:[-2.4,2.4],H1:[-3.4,0],D3:[-2.3,-2.3]};
/* 情形說明：毒・水奶・雷相同的兩場（實戰 2・6）再用戰輪方向區分，6 場都能選 */
const setLabels=()=>{const PS=window.TEA_PRESETS.p2, b=PS.map(x=>`毒給 ${x.nisi==='th'?'TH':'DPS'}・水奶 ${x.wh}・雷 ${x.td}`);
  return PS.map((x,i)=>[String(i),b.filter(l=>l===b[i]).length>1?`${b[i]}・戰輪${CHN[x.chak!=null?x.chak:90]}`:b[i]]);};
const optsOf=(o,keys)=>{
  const all={
    set:{id:'set',label:'情形',val:String(o.set!=null?+o.set:1),options:TEA_uniq(setLabels())},
    mark:{id:'mark',label:'計數點名',val:o.mark||'D1D2',options:[['D1D2','D1・D2'],['D1D4','D1・D4'],['D3D2','D3・D2'],['D3D4','D3・D4'],['D1D3','D1・D3（換位）'],['D2D4','D2・D4（換位）']].filter(([v])=>!o.markOK||o.markOK.includes(v))}};
  return keys.map(k=>all[k]);
};
const CHN={0:'南北',45:'東北・西南',90:'東西',135:'西北・東南'};
const share=(o,c)=>[`戰輪在${CHN[c.chak]}兩側場外（共 4 種，6 場實戰出現南北・東西・東北西南）`,`這次：毒開場給 ${c.nisiTH?'4 名 TH':'4 名 DPS'}、水奶＝${c.WH}、閒奶＝${c.IH}、雷 D＝${c.TD}、一水後拿到水＝${c.WD}（水 D）`];

/* ---------- 開場：散開・非最終審判・系統連接・制導 ---------- */
function scOpen(o={}){
  const c=cast(o), tl=new TL(), T=t=>r2(t-229);
  const init={...Object.fromEntries(R8.map(k=>[k,[SPREAD[k][0]*1.2,SPREAD[k][1]*1.2]]))};
  tl.actor(BJ(0,-6,{dir:0})); tl.actor(CC(0,6,{dir:180}));
  tl.cast(T(234.3),4,N.whirl,'巡航驅逐者'); rw(tl,T(238.3),1.2);
  tl.cast(T(237.3),4,N.nisi,'殘暴正義號');
  nisiBadges(tl,c,[[T(241.5),INF,0]],T);
  tl.cast(T(244.4),3,N.link,'殘暴正義號');
  wbadge(tl,c.WH,'水',T(248.1),INF,'#2f86d6'); wbadge(tl,c.TD,'雷',T(248.1),INF,'#b48cff');
  /* 制導：每個人腳下留圈 → 往外散開躲戰輪 → 回中 */
  tl.cast(T(253.4),2,N.optical,'巡航驅逐者');
  const OUT={MT:[0,-18.7],ST:[1.2,17.7],H1:[-13.5,-10.6],H2:[12.8,13.5],D1:[4.7,-16.4],D2:[-11.1,14.3],D3:[-6.6,-16.2],D4:[8.1,14.9]};
  tl.each(OUT,T(251),2.2); tl.mv('bj',T(251),2.2,[0,-11]); tl.mv('cc',T(251),2.2,[0,11]);
  /* 圈落在每個人 255.4（制導讀條結束）時的實際位置；260.4 爆炸（FFLogs 4831 兩次，沒有人被打到） */
  for(const k of R8){const p=TEA_kfAt('tea-p2-open',c.set,k,T(255.4))||OUT[k];tl.add({k:'c',t:T(255.4),d:4.4,x:p[0],y:p[1],r:4.2,ghost:1,pv:1});tl.add({k:'c',t:T(259.8),d:.6,x:p[0],y:p[1],r:4.2,np:1})}
  for(const k of R8){const p=OUT[k];tl.mv(k,T(256.4),1.3,[r2(p[0]*.55),r2(p[1]*.55)])}
  /* 蒸氣戰輪：場外對面 2 個，軸線 4 種（萌神神）：0 南北・45 東北西南・90 東西・135 西北東南 */
  for(const [i,a] of [[0,c.chak],[1,c.chak+180]]){const p=pol(a,21.5);tl.actor({id:'chak'+i,kind:'orb',x:p[0],y:p[1],r:1.6,col:'#c97a2a',n:'戰輪',show:[T(247.4),T(261)]})}
  tl.add({k:'tx',t:T(252),d:4.5,x:0,y:0,s:N.chakram+'：躲開戰輪射向的直線'});
  tl.each(init,T(261),1.2);
  tl.cast(T(259.5),3,N.photon,'巡航驅逐者'); rw(tl,T(262.5),1);
  tl.add({k:'tx',t:T(262.5),d:2,x:0,y:-7,s:'全員 HP 剩 1 → 補滿'});
  return done({id:'tea-p2-open',title:'開場・非最終審判・制導',init,tl,kfAnchor:{'*':[T(238.3),T(255.4),T(256.4)]},
    steps:[
      {d:T(238.3),n:'散開・'+N.whirl,cap:'以場中圓環為基準八方散開（MT 北、D1 東北、H2 東、D4 東南、ST 南、D2 西南、H1 西、D3 西北）。\nMT 拉正義號在北、ST 拉巡航在南。\n龍捲風（全體）→ 開減傷。',
       who:[['MT','北（拉正義號）'],['ST','南（拉巡航）'],['*','八方散開']]},
      {d:T(247.4)-T(238.3),n:N.nisi,cap:'4 種「毒」（最終判決 α・β・γ・δ）全部給 TH 或全部給 DPS，每人一種。\n之後要依「傳毒」把毒換來換去。',who:[['*','確認毒在哪一組']]},
      {d:T(251)-T(247.4),n:N.link+'・水雷點名',cap:`水（3 人分攤）點 1 名治療、雷（2 人分攤）點 1 名 DPS。\n本圖：水奶＝${c.WH}、雷 D＝${c.TD}。`,who:[[c.WH,'水奶'],[c.TD,'雷 D']]},
      {d:T(261)-T(251),n:N.optical+'・'+N.chakram,cap:'先往場邊散開（坦克一步把王拉到南北場邊，跟著同方向的近戰一起躲戰輪）。\n制導在每個人腳下留下鷹式破壞砲的圓圈 → 馬上往內走出圈。',who:[['*','往場邊散開 → 走出腳下的圈']]},
      {d:3.6,n:N.photon,cap:'光子砲：全員 HP 剩 1 → 回到中央散開位置，治療補滿。',who:[['*','回中央散開位置']]}],
    vary:share(o,c),opts:optsOf(o,['set'])});
}

/* ---------- 一傳・迴旋碎踢・第 1 次水雷 ---------- */
function scWT1(o={}){
  const c=cast(o), tl=new TL(), T=t=>r2(t-263.5);
  const init={...Object.fromEntries(R8.map(k=>[k,[SPREAD[k][0]*1.2,SPREAD[k][1]*1.2]]))};
  tl.actor(BJ(0,-11,{dir:180})); tl.actor(CC(0,11,{dir:0}));
  nisiBadges(tl,c,[[0,T(265.4),0],[T(265.4),T(272),1],[T(272),INF,1]],T);
  wbadge(tl,c.WH,'水',0,T(277.3),'#2f86d6'); wbadge(tl,c.TD,'雷',0,T(277.3),'#b48cff');
  /* 一傳：DPS 逆時針走到相鄰 TH */
  const P1={D1:'MT',D3:'H1',D4:'H2',D2:'ST'};
  for(const d in P1){if(d==='D2') continue; const t=init[P1[d]],p=init[d];tl.mv(d,T(264.2),1,[r2(t[0]+(p[0]-t[0])*.4),r2(t[1]+(p[1]-t[1])*.4)]);tl.add({k:'te',a:d,b:P1[d],t:T(264.8),d:.9,col:'accent',solid:1})}
  /* ST 把巡航拉到南邊；D2 跟到南邊再傳 */
  tl.mv('cc',T(265),2.4,[0,13]).turn(T(265),180,2.4,'cc'); tl.mv('ST',T(265),2.4,[0,17]);
  tl.walk('D2',T(265.5),2.6,[[-2.6,8],[-2.2,14.5]]); tl.add({k:'te',a:'D2',b:'ST',t:T(271.2),d:.9,col:'accent',solid:1});
  passTe(tl,c,1,T,'tea-p2-wt1');
  tl.cast(T(269.7),3,N.spin,'巡航驅逐者'); tl.add({k:'v',t:T(271.7),d:1,from:'cc',dir:180,arc:90,r:10});
  /* MT 把正義號拉到西北 */
  tl.mv('bj',T(266),3,[-9,-9]).turn(T(266),315,3,'bj'); tl.mv('MT',T(265.8),3,[-11,-13.4]);
  /* 水雷就位 */
  const W1={D1:[-11.7,-3.8],D3:[-10.1,0.6],D4:[-13.4,3.8]};
  tl.mv(c.WH,T(267),3,[-13.9,0]);
  for(const d of c.wet) tl.mv(d,T(268.5),2.6,W1[d]);
  if(c.TD!=='D2') tl.mv('D2',T(273),2,[-2,9]);
  tl.mv(c.IH,T(267),3,[0.6,-0.4]); tl.mv(c.TD,T(273),2.4,[0.8,2.4]);
  /* 分攤圈以持有者為中心、半徑 6（FFLogs 4840/4841：277.9 結算，離持有者 6.5 碼內都有吃到） */
  tl.add({k:'c',t:T(275.3),d:2.6,on:c.WH,r:6.5,col:'water',grp:1});
  tl.add({k:'c',t:T(275.3),d:2.6,on:c.TD,r:6.5,col:'#b48cff',grp:1});
  tl.cast(T(274.3),3,N.wt,'殘暴正義號');
  wbadge(tl,c.WD,'水',T(278),INF,'#2f86d6'); wbadge(tl,c.IH,'雷',T(278),INF,'#b48cff');
  wbadge(tl,c.WH,'水弱',T(277.9),INF,'muted'); wbadge(tl,c.TD,'雷弱',T(277.9),INF,'muted');
  const torn=tornPos(c);
  tl.actor({id:'tornado',kind:'orb',x:torn[0],y:torn[1],r:2.2,col:'water',n:'活水之怒',show:[T(279.6),INF]});
  return done({id:'tea-p2-wt1',title:'一傳・迴旋碎踢・第 1 次水雷',init,tl,kfAnchor:passAnc(c,1,T,'tea-p2-wt1'),
    steps:[
      {d:T(266),n:'一傳',cap:'光子砲後馬上傳毒：DPS 往逆時針（右手邊）走到相鄰的 TH。\n配對固定：D1↔MT、D3↔H1、D4↔H2、D2↔ST（毒在 TH 身上也一樣是 DPS 走）。\nD2 先跟著往南走一小段，等巡航開始讀迴旋碎踢、ST 回頭再傳。',
       who:[['D1','→ MT'],['D3','→ H1'],['D4','→ H2'],['D2','跟 ST 往南，再和 ST 傳'],['ST','把巡航拉到南邊場邊']]},
      {d:T(272.7)-T(266),n:N.spin,cap:'巡航正面扇形（迴旋碎踢）→ ST 讓巡航面向場外。\nMT 把正義號拉到西北。\n水雷準備：水在西（D 點內側），雷在場中。',
       who:[['ST','讓巡航面外'],['MT','正義號拉到西北'],['*','往水／雷的位置移動']]},
      {d:T(279)-T(272.7),n:'第 1 次水雷',cap:`水（3 人以上分攤）：${c.WH} 站 D 點內側（西約 14 碼），${c.wet.join('・')} 在旁邊一起吃。${DD0.filter(d=>d!==c.TD&&!c.wet.includes(d)).join('・')} 不參加。\n雷（2 人分攤）：${c.TD}（持雷）和 ${c.IH}（閒奶）在場中一起吃。\n每次水雷都要團減＋群盾。\n分攤後：水會轉給一名分攤的 DPS（本圖 ${c.WD}＝之後的「水 D」）、雷轉給 ${c.IH}；原本持有的 ${c.WH}・${c.TD} 得到「水弱／雷弱」（約 30 秒），不能再接同一種。\n西邊水分攤的位置會長出活水之怒（水龍捲）。`,
       who:[[c.WH,'西：水分攤中心'],[c.wet.join(','),'西：一起吃水'],[c.TD,'場中：雷分攤中心'],[c.IH,'場中：一起吃雷']]}],
    vary:[...share(o,c),...pairNote(c)],opts:optsOf(o,['set'])});
}

/* ---------- 導彈・計數・二傳 ---------- */
function scEnum(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-279.5);
  /* 實戰紀錄裡 D3・D4 有沒有交換（292.7 計數時 D3 在南組＝交換）→ 只列出和這場實際站位一致的點名 */
  const e3=TEA_kfAt('tea-p2-enum',c.set,'D3',T(292.7)), e4=TEA_kfAt('tea-p2-enum',c.set,'D4',T(292.7));
  const markOK=e3&&e4?(e3[1]>0&&e4[1]<0?['D1D3','D2D4']:['D1D2','D1D4','D3D2','D3D4']):null;
  const mark=markOK&&!markOK.includes(o.mark||'D1D2')?markOK[0]:(o.mark||'D1D2');
  const init=endPos(prev);
  tl.actor(BJ(-9,-9,{dir:315})); tl.actor(CC(0,13,{dir:180}));
  const torn=tornPos(c);
  tl.actor({id:'tornado',kind:'orb',x:torn[0],y:torn[1],r:2.2,col:'water',n:'活水之怒',show:[0,T(297)]});
  tl.actor({id:'icep',kind:'orb',x:torn[0],y:torn[1],r:2,col:'#8fd3ff',n:'冰牢',show:[T(297),INF]});
  nisiBadges(tl,c,[[0,T(294.6),1],[T(294.6),INF,2]],T);
  wbadge(tl,c.WD,'水',0,INF,'#2f86d6'); wbadge(tl,c.IH,'雷',0,INF,'#b48cff');
  wbadge(tl,c.WH,'水弱',0,INF,'muted'); wbadge(tl,c.TD,'雷弱',0,INF,'muted');   /* 一水的弱化持續到 308.9 */
  /* 導彈齊發：大地導彈（最遠 2 人：D3・D4）、寒冰導彈（MT）、地雷（ST） */
  /* FFLogs：484D 導彈齊發 281.5→284.5、484E 大地導彈 285.6→288.6、4851（巡航起手）287.7→290.6 地雷出現 */
  tl.cast(T(281.5),3,'導彈齊發','殘暴正義號'); tl.cast(T(285.6),3,N.earth,'殘暴正義號'); tl.cast(T(287.7),2.9,N.mine,'巡航驅逐者');
  tl.walk('D4',T(281),3.5,[[-6,12],[-0.2,18.4]]); tl.walk('D3',T(281),3.5,[[6,6],[15.7,8.7]]);
  /* 大地導彈：落在 D3・D4 在 285.6（讀條開始）時的位置，288.6 落地（FFLogs 輔助點位置相同、沒有人被打到） */
  for(const d of ['D3','D4']){const p=TEA_kfAt('tea-p2-enum',c.set,d,T(285.6))||(d==='D3'?[15.7,8.7]:[-0.2,18.4]);tl.add({k:'c',t:T(285.6),d:3,x:p[0],y:p[1],r:4.5,col:'earth'})}
  tl.walk('D4',T(288.8),1.6,[[5.6,14.1]]); tl.walk('D3',T(288.8),1.6,[[11.7,13.4]]);
  tl.mv('ST',T(281),3.5,[-9,8.9]);
  /* 寒冰導彈：FFLogs 484F 在 293.3 打在 MT 身上（6 場都是 MT，位置在水龍捲北側約 8 碼）→ 冰落在 MT 腳下，擴大後凍住水龍捲 */
  const iceP=ICE[c.set]||[-12.5,-8];
  tl.add({k:'c',t:T(290.3),d:3,on:'MT',r:4,col:'#8fd3ff'});
  tl.add({k:'pool',t:T(293.3),d:T(297)-T(293.3),x:iceP[0],y:iceP[1],r:4,col:'#8fd3ff',safe:1});
  tl.add({k:'pool',t:T(297),d:3,x:iceP[0],y:iceP[1],r:11,col:'#8fd3ff',safe:1});   /* 冰圈：把水龍捲凍成冰牢，對玩家無害 */
  /* 地雷：FFLogs 4852 兩次都由 ST 踩掉（時間・位置取實際命中） */
  const mines=MINE[c.set]||[[296,2.4,16.6],[297,10.3,12.6]];
  for(const [mt,mx,my] of mines) tl.add({k:'pool',t:T(290.6),d:r2(T(mt)-T(290.6)),x:mx,y:my,r:2.4,col:'#b48cff',s:'雷',soak:1});
  tl.mv('cc',T(281),2,[2,13.5]);
  /* 計數：縱列 */
  const swap=mark==='D1D3'||mark==='D2D4';
  const EN={D1:[-1.5,-5],[c.WH]:[0,-1.7],D3:[1.8,-5],D2:[1.3,5.5],[c.IH]:[0,2.5],D4:[3,3.8]};
  if(swap){const t=EN.D3;EN.D3=EN.D4;EN.D4=t}
  tl.mv(c.WH,T(281.5),2.5,EN[c.WH]); tl.mv(c.IH,T(281.5),2.5,EN[c.IH]); tl.mv('D1',T(281.5),2.5,EN.D1); tl.mv('D2',T(281.5),2.5,EN.D2);
  tl.mv('D3',T(290.6),1.8,EN.D3); tl.mv('D4',T(290.6),1.8,EN.D4);
  tl.mv('MT',T(281),2,[-12.5,-9.5]);
  const mk=[mark.slice(0,2),mark.slice(2)];
  for(const m of mk){tl.add({k:'mk',s:'計數',t:T(289.7),d:3,on:m,col:'#e0b000'});tl.add({k:'c',t:T(291.2),d:1.5,on:m,r:5.5,ghost:1,col:'#e0b000',grp:1})}
  /* ST 踩雷 */
  tl.walk('ST',T(290.8),2.6,[[-3,12],[2.4,16.6],[10.3,12.6]]); badge(tl,'ST','減傷',T(290.8),T(296));
  /* 二傳 */
  tl.walk('MT',T(293.6),1.4,[[-3.5,-9.5]]); tl.walk('D1',T(293.6),1.2,[[-2,-8]]);
  tl.mv('D3',T(293.4),.8,[r2(EN[c.WH][0]+1.4),EN[c.WH][1]]); tl.mv('D4',T(294.2),.8,[r2(EN[c.IH][0]+1.4),EN[c.IH][1]]);
  tl.mv('D2',T(296.4),1.6,[8.4,10.6]);
  for(const [a,b,t] of [['D1','MT',294.9],['D3',c.WH,294.6],['D4',c.IH,295.4],['D2','ST',299.3]]) tl.add({k:'te',a,b,t:T(t),d:.9,col:'accent',solid:1});
  passTe(tl,c,2,T,'tea-p2-enum');
  const anc=passAnc(c,2,T,'tea-p2-enum',{ST:mines.map(m=>T(m[0])),'*':[T(285.6),T(292.7)]});
  return done({id:'tea-p2-enum',title:'導彈齊發・計數・二傳',init,tl,kfAnchor:anc,kfPost:sc=>spawnAfter(sc,'tornado',c.WH,T(284)),
    steps:[
      {d:T(289),n:N.earth+'・'+N.ice,cap:'大地導彈打最遠 2 人 → D4 從南邊（C）、D3 從東南邊（BC 之間的燈）出發，往對方移動放下地火，再往北走。\n寒冰導彈打正義號的坦克 → MT 帶著正義號站在水龍捲北側（約 8 碼），冰落在 MT 腳下，擴大後把水龍捲凍成冰牢。\nST 把巡航拉在西南，準備去東南踩地雷。',
       who:[['D4','南邊場邊引導，往東移'],['D3','東南場邊引導，往西移'],['MT','水龍捲北側吃寒冰導彈'],['ST','巡航在西南，之後踩雷']]},
      {d:T(293.2)-T(289),n:N.enum,cap:`計數點 2 名 DPS，每個圈裡要剛好 3 人。\n中央縱列（北→南）：D1・${c.WH}・${c.IH}・D2，D3 在上組、D4 在下組。\n上組＝D1・${c.WH}・D3，下組＝D2・${c.IH}・D4。\n同組 2 人都被點 → 只有 D3 和 D4 交換，其他 6 人不動。\n地雷：ST 開減傷踩掉 2 顆。`,
       who:[['D1',`北 1`],[c.WH,'北 2'],[c.IH,'南 1'],['D2','南 2'],['D3','上組（被交換時去下組）'],['D4','下組（被交換時去上組）'],['ST','開減傷踩雷']]},
      {d:7,n:'二傳',cap:`D1↔MT、D2↔ST 固定；D3・D4 就近和本組的治療換（D3↔${c.WH}、D4↔${c.IH}）。\nD2 等 ST 踩完雷再過去；ST 踩完就原地等。\n冰圈擴大 → 西邊的水龍捲變成冰牢，一直留到終審閉庭。`,
       who:[['D1','→ MT'],['D2','→ ST（踩完雷後）'],['D3','→ '+c.WH],['D4','→ '+c.IH]]}],
    vary:[...share(o,c),`計數點名的 2 人（目前：${mk.join('・')}${swap?'，D3・D4 交換':''}）`],opts:optsOf({...o,mark,markOK},['set','mark'])});
}

/* ---------- 第 2 次水雷・終審・電漿護盾・大火炎放射 ---------- */
function scWT2(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-300.5);
  const init=endPos(prev);
  tl.actor(BJ(-9,-9,{dir:315})); tl.actor(CC(2,13.5,{dir:0}));
  const torn=tornPos(c); tl.actor({id:'icep',kind:'orb',x:torn[0],y:torn[1],r:2,col:'#8fd3ff',n:'冰牢'});
  nisiBadges(tl,c,[[0,INF,2]],T);
  wbadge(tl,c.WD,'水',0,T(307.3),'#2f86d6'); wbadge(tl,c.IH,'雷',0,T(307.3),'#b48cff');
  wbadge(tl,c.WH,'水弱',0,T(308.9),'muted'); wbadge(tl,c.TD,'雷弱',0,T(308.9),'muted');
  /* MT 把正義號拉到北→東北 */
  tl.mv('bj',T(301),3.5,[7,-11]).turn(T(301),200,3.5,'bj'); tl.walk('MT',T(300.8),3.5,[[0,-15],[8.3,-14.7]]);
  /* 二水：東邊 B */
  const W2=[[11.4,-3.4],[11.8,1.8],[12,4.6]];
  tl.mv(c.WD,T(301.5),3,[16.3,0.2]);
  c.w2.forEach((d,i)=>tl.mv(d,T(301.8),3,W2[i]));
  tl.mv(c.IH,T(301.5),2,[0,2.6]); tl.mv(c.WH,T(301.5),2,[0,-1.7]);
  const free=R8.filter(k=>!['MT','ST',c.WD,c.IH,c.WH,...c.w2].includes(k));
  free.forEach((k,i)=>tl.mv(k,T(301.5),2,[[5,9],[-4,4]][i]||[-3,2]));
  tl.cast(T(303.7),3,N.wt,'殘暴正義號'); tl.cast(T(304.7),3.9,'終審','殘暴正義號');   /* FFLogs 483B 304.7→308.6，309.6 給判決 */
  /* FFLogs 4840/4841：307.3 結算（水＝水 D＋2 名 DPS、雷＝兩名治療） */
  tl.add({k:'c',t:T(304.7),d:2.6,on:c.WD,r:6.5,col:'water',grp:1}); tl.add({k:'c',t:T(304.7),d:2.6,on:c.IH,r:6.5,col:'#b48cff',grp:1});
  wbadge(tl,c.W3,'水',T(307.7),INF,'#2f86d6'); wbadge(tl,c.WH,'雷',T(307.7),INF,'#b48cff');
  wbadge(tl,c.WD,'水弱',T(307.7),INF,'muted'); wbadge(tl,c.IH,'雷弱',T(307.7),INF,'muted');
  const t2=TEA_kfAt('tea-p2-wt2',c.set,c.WD,T(307.3))||[16.3,0.2];
  tl.actor({id:'tornado2',kind:'orb',x:t2[0],y:t2[1],r:2.2,col:'water',n:'活水之怒',show:[T(308.5),T(316)]});
  /* 水 D 走開後才畫出水龍捲（套用實戰座標之後再算） */
  const kfPost=sc=>spawnAfter(sc,'tornado2',c.WD,T(313));
  /* 終審：判決 */
  for(const k of R8){const v=verdict(c,k);tl.add({k:'badge',on:k,s:'判'+v,t:T(309.5),d:INF,col:NC[v],dy:1.15})}
  /* 限制器減檔（電漿護盾）＋大火炎放射 */
  tl.cast(T(311.8),1.9,N.lc,'巡航驅逐者'); tl.mv('cc',T(308),2,[3,13]).turn(T(308),315,2,'cc');
  tl.mv('ST',T(307.5),2,[0,16]);
  tl.mv('D2',T(308),2,[-0.5,9.5]); tl.mv('D4',T(308),2,[1.5,8.6]);
  tl.mv('MT',T(311),2,[10.2,-9.5]);
  tl.cast(T(311.8),3.9,N.flare,'殘暴正義號'); tl.add({k:'v',t:T(315),d:1,from:'bj',to:'MT',arc:90,r:30,col:'#d4582a'});
  tl.add({k:'tx',t:T(315),d:2,x:12,y:4,s:'噴火燒掉東邊的水龍捲'});
  return done({id:'tea-p2-wt2',title:'第 2 次水雷・終審・噴火',init,tl,kfPost,
    steps:[
      {d:T(306.9),n:'第 2 次水雷',cap:`MT 把正義號拉到北邊、再往東北。\n水：${c.WD}（水 D）站 B 點（東約 16 碼），${c.w2.join('・')} 平行往東站到 B 點的內側一起吃。\n雷：${c.IH}（持雷）＋${c.WH} 在場中上下分攤。\n分攤後：水轉給 ${c.W3}（本圖）、雷轉給 ${c.WH}；原本持有的 ${c.WD} 變水弱、${c.IH} 變雷弱（一水的 ${c.WH} 水弱・${c.TD} 雷弱在這時結束）。\n東邊水分攤的位置長出第 2 隻水龍捲。`,
       who:[[c.WD,'B 點：水分攤中心'],[c.w2.join(','),'B 點內側一起吃水'],[c.IH,'場中：雷'],[c.WH,'場中：雷'],['MT','正義號拉到東北']]},
      {d:T(311)-T(306.9),n:'終審（判決）',cap:'全員得到判決 α・β・γ・δ（TH 和 DPS 各一套）。\n終審閉庭時，每個人身上的「毒」顏色要和自己的「判決」一樣。\n→ 三傳（DPS 走）、四傳（TH 走）：把毒交到「判決和毒同色」的人手上。',
       who:[['*','記住自己的判決顏色']]},
      {d:T(317)-T(311),n:N.lc+'・'+N.flare,cap:'巡航上電漿護盾，只有正面打得到 → ST 讓巡航面向西北，D2・D4（＋ST）在正面把護盾打掉；D1・D3 繼續打正義號。\n大火炎放射打最近的人 → MT 在正義號東南側往前一步，讓噴火燒到東邊的水龍捲。',
       who:[['MT','讓噴火朝東燒水龍捲'],['ST','巡航面向西北'],['D2,D4','打巡航的護盾'],['*','打正義號']]}],
    vary:[...share(o,c),'判決（隨機）→ 三傳・四傳的對象跟著變'],opts:optsOf(o,['set'])});
}

/* ---------- 龍捲風・三傳・第 3 次水雷 ---------- */
function scPass3(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-319.5);
  const init=endPos(prev);
  tl.actor(BJ(7,-11,{dir:150})); tl.actor(CC(3,13,{dir:315}));
  const torn=tornPos(c); tl.actor({id:'icep',kind:'orb',x:torn[0],y:torn[1],r:2,col:'#8fd3ff',n:'冰牢'});
  nisiBadges(tl,c,[[0,T(326),2],[T(326),INF,3]],T);
  wbadge(tl,c.W3,'水',0,T(336.8),'#2f86d6'); wbadge(tl,c.WH,'雷',0,T(336.8),'#b48cff');
  wbadge(tl,c.WD,'水弱',0,T(337.4),'muted'); wbadge(tl,c.IH,'雷弱',0,T(337.4),'muted');   /* 二水的弱化 → 三水 IH 吃水、WD 吃雷 */
  /* TH 不動、DPS 找 TH */
  const THP={[c.WH]:[0,-1.7],[c.IH]:[0,2.6],MT:[10.8,-4.5],ST:[2.4,8.5]};
  tl.each(THP,T(320.5),2.4); tl.mv('bj',T(320.5),2.4,[7,-9]);
  const off={[c.WH]:[-1.4,0],[c.IH]:[0.9,1.6],MT:[0,0.8],ST:[1.4,-1.6]};
  for(const d of ['D1','D2','D3','D4']){const th=c.pair.p3[d],p=THP[th]||THP[th];tl.mv(d,T(323.4)+(['D1','D2','D3','D4'].indexOf(d))*.35,1.4,[r2(p[0]+off[th][0]),r2(p[1]+off[th][1])]);const rt=c.rxT[2][c.nisiTH?d:th];tl.add({k:'te',a:d,b:th,t:rt?r2(T(rt)-.6):T(325.6),d:1,col:'accent',solid:1})}
  passTe(tl,c,3,T,'tea-p2-pass3');
  tl.cast(T(323.9),4,N.whirl,'巡航驅逐者'); rw(tl,T(327.9),1);
  /* 三水（東）・三雷（西，冰牢旁） */
  tl.mv(c.W3,T(330),2.4,[14.5,0]); tl.mv(c.IH,T(330),2.4,[10.5,2.5]); tl.mv(c.w3o,T(330),2.4,[11.2,-2.4]);
  tl.mv(c.WH,T(330),2.4,[-7.3,0]); tl.mv(c.WD,T(330),2.6,[-10.2,0.4]);
  tl.mv('MT',T(330.5),3,[-12,-12]); tl.mv('bj',T(330.8),3,[-6,-12]);
  tl.cast(T(333.2),3,N.wt,'殘暴正義號');
  /* FFLogs 4840/4841：336.8 結算 */
  tl.add({k:'c',t:T(334.2),d:2.6,on:c.W3,r:6.5,col:'water',grp:1}); tl.add({k:'c',t:T(334.2),d:2.6,on:c.WH,r:6.5,col:'#b48cff',grp:1});
  wbadge(tl,c.W3,'水弱',T(337.4),INF,'muted'); wbadge(tl,c.WH,'雷弱',T(337.4),INF,'muted');
  return done({id:'tea-p2-pass3',title:'龍捲風・三傳・第 3 次水雷',init,tl,kfAnchor:passAnc(c,3,T,'tea-p2-pass3'),
    steps:[
      {d:T(327.6),n:'三傳（D 找 TH）',cap:`TH 不動：${c.WH} 中央偏北、${c.IH} 中央偏南、MT 在東、ST 在南。\n${c.nisiTH?'毒現在在 TH 身上 → DPS 去找「身上毒色＝自己判決」的 TH，把毒接過來（三傳後毒在 DPS 身上，四傳再交給 TH）。':'毒現在在 DPS 身上 → DPS 帶著毒去找「判決＝自己毒色」的 TH，把毒交給他（三傳後毒在 TH 身上，四傳再交回 DPS）。'}\n本圖：${Object.entries(c.pair.p3).map(([d,t])=>d+'→'+t).join('、')}。\n龍捲風（全體）前後完成。`,
       who:[['D1,D2,D3,D4',c.nisiTH?'找毒色＝自己判決的 TH 接毒':'帶毒去找判決＝毒色的 TH'],['MT,ST,H1,H2','原地不動']]},
      {d:T(337)-T(327.6),n:'第 3 次水雷',cap:`水：${c.W3}（持水）在東邊，和 ${c.IH}（雷弱奶）、${c.w3o} 一起分攤。\n雷：${c.WH}（持雷）和 ${c.WD}（水弱 D）在冰牢旁（西）分攤。\nMT 準備把正義號拉到冰牢北邊。`,
       who:[[c.W3,'東：水'],[c.IH+','+c.w3o,'東：一起吃水'],[c.WH,'西：雷'],[c.WD,'西：一起吃雷'],['MT','正義號往西北']]}],
    vary:[...share(o,c),'判決的配對（隨機）→ 三傳的對象跟著變'],opts:optsOf(o,['set'])});
}

/* ---------- 四傳排隊・螺旋槳強風・終審閉庭 ---------- */
function scQueue(o={},prev){
  const c=cast(o), tl=new TL(), T=t=>r2(t-337.5);
  const init=endPos(prev);
  tl.actor(BJ(-6,-12,{dir:250})); tl.actor(CC(3,13,{dir:315}));
  const torn=tornPos(c); tl.actor({id:'icep',kind:'orb',x:torn[0],y:torn[1],r:2,col:'#8fd3ff',n:'冰牢'});
  nisiBadges(tl,c,[[0,T(348),3],[T(348),INF,4]],T);
  /* 隊列：冰牢正北、西邊場邊；4 格的顏色固定（北→南 γ・δ・β・α）。DPS 先排，TH 再過去重疊 */
  const Q=[[-12.7,-13.2],[-12.9,-9.5],[-13.5,-6.6],[-14,-3.3]];
  const DD=['D1','D2','D3','D4'], TH=['MT','ST','H1','H2'];
  const slot=r=>QCOL.indexOf(c.ver[r]);
  tl.mv('bj',T(338),3,[-9,-11]).turn(T(338),270,3,'bj');
  tl.mv('cc',T(338.5),4,[-14,5.5]).turn(T(342),0,1,'cc');
  QCOL.forEach((col,i)=>{const d=DD.find(x=>c.ver[x]===col),p=d&&TEA_kfAt('tea-p2-queue',c.set,d,T(352));tl.add({k:'tx',t:T(338.4),d:T(357)-T(338.4),x:-18.6,y:p?r2(p[1]):Q[i][1],s:col,size:.8})});
  DD.forEach(d=>{const i=slot(d);tl.mv(d,T(338.4)+i*.4,3,[r2(Q[i][0]+1.1),r2(Q[i][1]+.3)])});
  tl.add({k:'tx',t:T(338.6),d:T(344)-T(338.6),x:-6,y:-8,s:'DPS 先排'});
  TH.forEach(t=>{const i=slot(t);tl.mv(t,T(343)+i*.4,2.6,Q[i]);const rt=c.rxT[3][c.nisiTH?t:c.pair.p4[t]];tl.add({k:'te',a:c.pair.p4[t],b:t,t:rt?r2(T(rt)-.6):T(346.6)+i*.4,d:1,col:'accent',solid:1})});
  passTe(tl,c,4,T,'tea-p2-queue');
  tl.cast(T(348.5),6,N.prop,'巡航驅逐者'); tl.add({k:'box',t:T(353.8),d:.8,from:'cc',w:9,h:2.5,rot:0,front:1,col:'#8a55d6'});   /* 強風被冰牢擋住：冰牢後面安全（實戰沒人被打到） */
  tl.add({k:'tx',t:T(352),d:3,x:-5,y:-2,s:'躲在冰牢後面'});
  tl.cast(T(351.6),5,N.gavel,'殘暴正義號'); rw(tl,T(356.5),1);
  /* 實戰座標套用後：DPS 先排 → 比搭檔 DPS 早到格子的 TH 延後到「DPS 到了之後」才走進去（不晚於實際接毒時刻） */
  const kfPost=sc=>{
    const P=(id,t)=>U.posAt(sc,id,t);
    const into=(id,t)=>{const ms=sc.tl.moves[id]||[],g=P(id,t);const j=ms.findIndex(m=>{const e=m.pts[m.pts.length-1];return Math.hypot(e[0]-g[0],e[1]-g[1])<1.5});return j<0?null:j;};
    for(const [r,g,tp] of passTimes(c,4,T,'tea-p2-queue')){
      const th=TH.includes(r)?r:g, dp=th===r?g:r, mt=sc.tl.moves[th]||[], md=sc.tl.moves[dp]||[];
      const jt=into(th,tp), jd=into(dp,tp); if(jt==null) continue;
      const aT=mt[jt].t+mt[jt].d, aD=jd==null?0:md[jd].t+md[jd].d; if(aT>=aD+.5) continue;
      const na=Math.max(aT,Math.min(aD+.8,tp,T(c.rxT[3][r]))); let sh=r2(na-aT); if(sh<=0) continue;
      for(let j=jt;j<mt.length;j++){ if(j>jt&&mt[j].t>=mt[j-1].t+mt[j-1].d) break; mt[j].t=r2(mt[j].t+sh); }
      /* 還是幾乎同時到 → DPS 那一步提早（最多 1.5 秒，不早於他前一步結束） */
      if(jd!=null&&na<aD+.5){ const m=md[jd], lo=jd>0?md[jd-1].t+md[jd-1].d:0; m.t=r2(Math.max(lo,m.t-Math.min(1.5,aD+.6-na))); }
      for(const f of sc.tl.fx) if(f.k==='te'&&[f.a,f.b].includes(th)&&[f.a,f.b].includes(dp)) f.t=r2(Math.max(f.t,na-.5));
    }
  };
  return done({id:'tea-p2-queue',title:'四傳排隊・終審閉庭',init,tl,kfAnchor:passAnc(c,4,T,'tea-p2-queue'),kfPost,
    steps:[
      {d:T(343),n:'DPS 先排',cap:`【注意】這套是「DPS 先排」：DPS 先到冰牢北側，沿西邊場邊排成一列，TH 之後再過去重疊。
排的位置看自己的「判決」顏色，由北到南固定是 γ・δ・β・α（α 最靠冰牢）。
ST 把巡航拉到冰牢正南；MT 在三雷快結束時把正義號拉到冰牢北邊（MT 的判決格剛好在那裡時就原地等 DPS 過來）。`,
       who:[['D1,D2,D3,D4','先到冰牢北側：依自己判決色的格子'],['MT','把正義號拉到冰牢北邊'],['ST','把巡航拉到冰牢正南']]},
      {d:T(351)-T(343),n:'四傳（TH 過去重疊）',cap:`TH 到「自己判決顏色」的格子，和那格的 DPS 重疊${c.nisiTH?'接回毒':'把毒交給 DPS'}（換完兩人都不要動）。
本圖（北→南）：${QCOL.map((col,i)=>col+'：'+DD.find(d=>c.ver[d]===col)+'＋'+TH.find(t=>c.ver[t]===col)).join('、')}。`,
       who:[['MT,ST,H1,H2','到自己判決色的格子，和 DPS 重疊'],['D1,D2,D3,D4','排好不動']]},
      {d:T(358)-T(351),n:N.prop+'・'+N.gavel,cap:'螺旋槳強風（混亂）從巡航往北吹 → 全員躲在冰牢後面。\n終審閉庭：每個人的毒和判決顏色一致就過關，冰牢和水龍捲消失。',
       who:[['*','冰牢北側不要動']]}],
    vary:[...share(o,c),'判決（隨機）→ 每個人排的格子跟著變','實戰紀錄裡有幾場是 TH 先走到格子；這裡依團隊約定一律畫成 DPS 先排、TH 後到（拉著正義號本來就在格子上的 MT 除外）'],
    opts:optsOf(o,['set'])});
}

/* ---------- 終審閉庭後 ---------- */
function scEnd(){
  const tl=new TL(), T=t=>r2(t-359);
  const init={MT:[0,-6],ST:[1.6,-6],H1:[-2,4],H2:[2,4],D1:[-1,2.6],D2:[1,2.6],D3:[-3,5.4],D4:[3,5.4]};
  tl.actor(BJ(-1.2,-9,{dir:180})); tl.actor(CC(1.2,-9,{dir:180}));
  tl.cast(T(363.8),3,N.photon,'巡航驅逐者');
  tl.cast(T(370.8),4,N.punch,'殘暴正義號'); tl.add({k:'c',t:T(373.8),d:1.7,on:'MT',r:3,col:'tank',share:1});   /* FFLogs 4847：375.5 MT・ST */
  tl.mv('ST',T(372),1,[0.6,-6.2]);
  /* FFLogs 6 場：超級跳躍（484A）都打在 D3 身上，D3 在東邊場邊引導 */
  tl.cast(T(377.9),3.9,N.jump,'殘暴正義號'); tl.mv('D3',T(376.5),2.5,[16.5,0.5]); tl.add({k:'c',t:T(381.6),d:.6,on:'D3',r:5});
  tl.add({k:'v',t:T(383),d:4,on:'D3',dir:90,arc:90,r:8});
  tl.mv('D3',T(383.2),1,[15.5,-3]);
  tl.cast(T(392),3,N.whirl,'巡航驅逐者'); rw(tl,T(395),1); rw(tl,T(403.1),1);
  tl.add({k:'tx',t:T(405),d:8,x:0,y:0,s:'兩隻同時打倒（約 3:38 前）'});
  return done({id:'tea-p2-end',title:'雙王收尾',init,tl,
    steps:[
      {d:T(371),n:N.photon,cap:'兩隻王拉在一起。光子砲只打兩坦。',who:[['MT,ST','兩隻王拉在一起'],['*','王的南側輸出']]},
      {d:T(377)-T(371),n:N.punch,cap:'雙重火箭拳擊：兩坦分攤。',who:[['MT,ST','重疊分攤'],['*','輸出']]},
      {d:T(386)-T(377),n:N.jump+'・'+N.apoc,cap:'超級跳躍跳最遠的人（6 場實戰都是 D3 到東邊場邊引導），接著末世宣言對最遠的人連續扇形 → 往旁邊跨一步。',who:[['D3','東邊場邊引導跳躍，之後橫移'],['*','留在王附近']]},
      {d:T(414)-T(386),n:N.whirl+'・擊倒',cap:'龍捲風 2 次（全體）。\n兩隻要差不多同時打倒：正義號先倒 → 立刻死刑判決；巡航先倒 → 黑暗命運。',who:[['*','血量對齊後一起打倒']]}],vary:[]});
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
  SC['tea-p2-end']=scEnd();
  for(const k in SC) if(window.TEA_applyKF){ window.TEA_applyKF(SC[k]); kfClean(SC[k]); if(SC[k].kfPost) SC[k].kfPost(SC[k]); passFix(SC[k]); }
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
 {id:'tea-p2-photon-2',t:at(366.8),n:N.photon,tag:'tank',sc:'tea-p2-end',st:0},
 {id:'tea-p2-punch',t:at(375.5),n:N.punch,tag:'tank',sc:'tea-p2-end',st:1},
 {id:'tea-p2-jump',t:at(382.1),n:N.jump+'・'+N.apoc,sc:'tea-p2-end',st:2},
 {id:'tea-p2-kill',t:at(403.1),n:N.whirl+'・同時擊倒',tag:'enrage',sc:'tea-p2-end',st:3,note:'死刑判決 3:38／黑暗命運 3:48'},
];
UWU.register({floor:'wheel',order:2,key:'bjcc',label:'P2 正義號・巡航',build,rows:ROWS,defaultRow:'tea-p2-nisi'});
})();
