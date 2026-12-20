/* 絕亞 P3：至尊亞歷山大（時間停止 腦死法、時空潛行陣列、次元斷絕陣列 34 固定）
   座標參考：日服「時間停止脳死」「断絶34固定」、FFLogs 實戰紀錄；時間依 cactbot 時間軸（列表時間＝P3 開始後計時） */
(()=>{
const U=window.UWU,{TL,r2,pol,finalize,endPos,badge,rw,INF}=U;
const N={stasis:'時間停止',surety:'誓約神判',severity:'重罰神判',solidarity:'連帶神判',sword:'阿爾法之劍',flare:'大火炎放射',
  heat:'神罰射線',spear:'神聖火焰',inception:'時空潛行陣列',crystal:'審判結晶',heart:'真心',inc:'時空潛行',sacrament:'聖禮',jump:'超級跳躍',
  wormhole:'次元斷絕陣列',lc:'限制器減檔',link:'系統連接',void:'懺悔區',repent:'罪惡感',charge:'超級摧毀者衝擊',apoc:'末世宣言',
  missile:'導彈齊發',inciner:'淨化射線',enum:'計數',holy:'百萬神聖',summon:'召喚亞歷山大',jstorm:'正義風暴',chakram:'雷射戰輪'};
const R8=['MT','ST','H1','H2','D1','D2','D3','D4'];
const T0=485; const at=t=>r2(t-T0);
const BJ=(x,y,o={})=>({id:'bj',kind:'boss',x,y,r:2.4,col:'#a0702a',n:'正義號',...o});
const CC=(x,y,o={})=>({id:'cc',kind:'boss',x,y,r:2.2,col:'#8a55d6',n:'巡航',...o});
const AL=(x,y,o={})=>({id:'al',kind:'boss',x,y,r:3,col:'#c9a227',n:'亞歷山大',...o});
const done=sc=>finalize({noBoss:1,...sc});
const rotP=(p,g)=>{const e=g*Math.PI/180,c=Math.cos(e),s=Math.sin(e);return[r2(p[0]*c-p[1]*s)+0,r2(p[0]*s+p[1]*c)+0]};
const mir=p=>[-p[0],p[1]];
const DB={near:['接近','#3aa860'],far:['禁止','#3a8ee0'],agg:['加重罪','#d04040'],none:['無','muted']};

/* ---------- 共用：一步走到（約 6 碼/秒，最少 1 秒；原地不動就不產生移動） ---------- */
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function mover(tl,init){
  const cur={...init};
  const go=(id,t,to,d)=>{ if(dist(cur[id],to)<.05) return 0; const dd=d??r2(Math.max(1,dist(cur[id],to)/6)); tl.mv(id,r2(t),dd,to); cur[id]=to; return dd; };
  go.cur=cur; return go;
}

/* ---------- 時間停止（腦死法） ---------- */
function scStasis(o={}){
  const set=o.set!=null?+o.set:1; const S=window.TEA_PRESETS.st[set], bjL=S.bj!=='r', tl=new TL(), T=t=>r2(t-486);
  const M=p=>bjL?p:mir(p);
  const init=Object.fromEntries(R8.map((k,i)=>[k,pol(i*45,1.4)])), go=mover(tl,init);
  tl.actor(AL(0,-12,{dir:180,show:[T(491),T(510)]}));
  tl.actor(BJ(...M([-6,0]),{dir:bjL?90:270,show:[T(496),T(510)]})); tl.actor(CC(...M([6,0]),{dir:bjL?270:90,show:[T(496),T(510)]}));
  tl.cast(T(492),8,N.stasis,'至尊亞歷山大');
  for(const k in DB) for(const r of S[k]) tl.add({k:'badge',on:r,s:DB[k][0],t:T(492.4),d:T(503.1)-T(492.4),col:DB[k][1]});
  /* 站位（亞歷山大在北）：無＝左邊那隻、接近＝右邊那隻（T/H 北・DPS 南）；禁止＝T/H 西牆・DPS 東牆，
     在巡航那側的人直接站到巡航外側標點（吃第 3 刀）；加重罪＝正義號那側牆邊 */
  const farIn=bjL?S.far[1]:S.far[0];
  const P={};
  P[S.none[0]]=[-6,-1.8]; P[S.none[1]]=[-6,1.8]; P[S.near[0]]=[6,-1.8]; P[S.near[1]]=[6,1.8];
  P[S.far[0]]=[-19,0]; P[S.far[1]]=[19,0]; P[farIn]=bjL?[15,0]:[-15,0];
  P[S.agg[0]]=M([-18.4,-4]); P[S.agg[1]]=M([-18.4,4]);
  for(const r of R8) go(r,T(492.6),P[r]);   /* 拿到 debuff 就全員一起一步到位 */
  tl.add({k:'tx',t:T(500),d:9,x:0,y:-17,s:'時間停止中（9 秒）不能動'});
  tl.add({k:'te',a:S.near[0],b:S.near[1],t:T(493),d:T(503.1)-T(493),col:'green'});
  tl.add({k:'te',a:S.far[0],b:S.far[1],t:T(493),d:T(503.1)-T(493),col:'#3a8ee0'});
  for(const r of S.agg) tl.add({k:'c',t:T(502.4),d:.7,on:r,r:.9,self:1});   /* 加重罪只打自己（FFLogs：旁邊 1 碼內有人也沒被打到） */
  /* 巡航那側的 2 人＋禁止 1 人吃劍、正義號那側的 2 人吃火（正義號在左 → 無＝正義號、接近＝巡航；在右則相反）。
     先後順序照該場 FFLogs（每人都只吃 1 下） */
  const ORD=[[['D3','H1','ST'],['H2','D1']],[['MT','D4','D2'],['D1','H2']],[['D3','H1','MT'],['H2','D2']],[['H2','D1','D3'],['MT','D4']],[['H2','D4','D1'],['ST','D2']],[['ST','D4','H1'],['H2','D2']]][set];
  const swords=ORD?ORD[0]:bjL?[S.near[0],S.near[1],farIn]:[S.none[0],S.none[1],farIn], flares=ORD?ORD[1]:bjL?[S.none[0],S.none[1]]:[S.near[0],S.near[1]];
  [505.1,506.1,507.2].forEach((t,i)=>tl.add({k:'v',t:T(t)-.7,d:.7,from:'cc',to:swords[i],arc:90,r:25}));   /* 阿爾法之劍：90° 扇形、射程 25（遊戲資料 4834/486B；萌神神圖約 23） */
  [505.2,507.4].forEach((t,i)=>tl.add({k:'v',t:T(t)-.7,d:.7,from:'bj',to:flares[i],arc:90,r:40,col:'#d4582a'}));   /* 大火炎放射：90° 扇形、射程 100（打到場邊） */
  /* 亞歷山大回中・神罰射線（ST 無敵）：ST 北側、其他 7 人一起到南側（兩排） */
  tl.actor(AL(0,0,{id:'al2',dir:0,show:[T(511.4),INF]}));
  const HEAT={ST:[0,-6],MT:[-2.4,6.5],H1:[0,6.5],H2:[2.4,6.5],D1:[-3.6,8.6],D2:[-1.2,8.6],D3:[1.2,8.6],D4:[3.6,8.6]};
  for(const r of R8) go(r,T(511),HEAT[r]);
  tl.cast(T(516.5),5,N.heat,'至尊亞歷山大'); tl.add({k:'c',t:T(520.8),d:.7,on:'ST',r:5});   /* 神罰射線 半徑 5 */
  badge(tl,'ST','無敵',T(520),T(530));
  [524.6,526.7,528.8].forEach(t=>tl.add({k:'v',t:T(t)-.6,d:.6,x:0,y:0,to:'ST',arc:90,r:24}));   /* 神聖火焰：90° 扇形、射程約 24（萌神神圖；FFLogs 偏 68° 的人沒中） */
  const left=bjL?'正義號':'巡航', right=bjL?'巡航':'正義號';
  return done({id:'tea-p3-stasis',title:N.stasis+'（腦死）',init,tl,
    steps:[
      {d:T(492.4),n:'集合',cap:'進 P3：全員到場中集合。至尊亞歷山大在北邊出現（不能選中）。',who:[['*','場中集合']]},
      {d:T(500)-T(492.4),n:'判決・就位',cap:`讀條時間停止時發 debuff（每種都是 1 名 T/H＋1 名 DPS）：接近（綠線）・禁止（藍線）・加重罪・無。\n以亞歷山大為北，正義號和巡航出現在場中左右兩側（本圖：左＝${left}、右＝${right}）。\n腦死法：只看 debuff，拿到就全員一起一步到位。\n・無 debuff → 左邊那隻：T/H 北側、DPS 南側\n・接近 → 右邊那隻：T/H 北、DPS 南（兩人靠近）\n・禁止 → T/H 西邊牆邊、DPS 東邊牆邊；自己那側是巡航的人直接站巡航外側的標點（吃第 3 刀）\n・加重罪 → 正義號那側的牆邊`,
       who:[[S.none.join(','),'無：左邊那隻（T/H 北・DPS 南）'],[S.near.join(','),'接近：右邊那隻（T/H 北・DPS 南）'],[farIn,'禁止：巡航外側標點'],[S.far.find(r=>r!==farIn),'禁止：正義號那側牆邊'],[S.agg.join(','),'加重罪：正義號那側牆邊']]},
      {d:T(511)-T(500),n:'判決・3 刀 2 火',cap:'時間停止結束時判定 debuff（加重罪只打自己）。\n巡航的阿爾法之劍打最近 3 人、正義號的大火炎放射打最近 2 人（每人只能吃一下）。\n加重罪的人吃傷害後不能再吃劍或火 → 待在牆邊。',
       who:[[swords.join(','),'吃巡航的劍'],[flares.join(','),'吃正義號的火'],[S.agg.join(','),'牆邊不動']]},
      {d:T(521.5)-T(511),n:'亞歷山大回中',cap:'亞歷山大到場中可以選中。ST 到北側拉仇恨準備吃神罰射線，其他 7 人一起到南側。',who:[['ST','亞歷山大北側'],['*','南側']]},
      {d:T(530)-T(521.5),n:N.heat+'・'+N.spear,cap:'神罰射線（仇恨目標的大圓）＋神聖火焰 3 次（大扇形）→ ST 開無敵一起吃，MT 之後挑釁回來。',who:[['ST','無敵吃完'],['MT','之後挑釁'],['*','南側']]}],
    vary:[`正義號在左或右（目前：${left}在左）`,'debuff 的分配（隨機）'],
    opts:[{id:'set',label:'情形',val:String(set),options:TEA_uniq(window.TEA_PRESETS.st.map((x,i)=>[String(i),`正義號在${x.bj==='r'?'右':'左'}`]))}]});
}

/* ---------- 時空潛行陣列 ---------- */
const DIR16=['北','北北東','東北','東北東','東','東南東','東南','南南東','南','南南西','西南','西南西','西','西北西','西北','北北西'];
function scInception(o={}){
  /* 情形 k，或 r<角度>：以情形 1 的分配、亞歷山大在南、真心終點為該角度 */
  const rule=String(o.set||'').startsWith('r'), set=rule?String(o.set):(o.set!=null?+o.set:1);
  const S0=rule?{...window.TEA_PRESETS.inc[0],al:'s',end:+String(o.set).slice(1)}:window.TEA_PRESETS.inc[set], g=S0.al==='s'?180:0, eAbs=(S0.end+(g?0:180))%360, tl=new TL(), T=t=>r2(t-531);
  const S={...S0,cry:R8.filter(r=>!S0.orb.includes(r))};
  /* 正義號固定在西，所以「亞歷山大在南」是把整張圖上下翻（不是旋轉）：臨時北＝亞歷山大那側，真心從對面出來 */
  const sy=g?-1:1, F=p=>[p[0],r2(p[1]*sy)+0];
  const init={MT:[-1,-6],ST:[1,-6],H1:[-2.4,6.5],H2:[0,6.5],D1:[2.4,6.5],D2:[-2.4,8.6],D3:[0,8.6],D4:[2.4,8.6]}, go=mover(tl,init);
  tl.actor(AL(0,0,{dir:0,show:[0,T(541)]}));
  tl.cast(T(533.9),4,N.inception,'至尊亞歷山大');
  tl.actor(AL(...F([0,-21]),{id:'alN',dir:(180+g)%360,show:[T(551),T(588)]}));
  tl.actor(BJ(-21,0,{dir:90,show:[T(548),INF]}));
  tl.actor({id:'ccE',kind:'boss',x:21,y:0,r:2.2,col:'#8a55d6',n:'巡航',dir:270,show:[T(551),T(590)]});   /* 巡航固定在東（伊運期間） */
  tl.actor({id:'shanoa',x:0,y:F([0,21])[1],r:1.5,col:'#c06090',n:'夏諾雅',show:[T(551),T(566)]});
  /* 綠球連線 4 人（交叉拉線打法）：綠球 2 顆貼在「正義號旁」(正西、上下錯開)、2 顆貼在「巡航旁」
     (正東、上下錯開) 出現；連線 4 人跑到「靠近亞歷山大半場、自己球的對側」，兩人「上下對調」讓綠線
     交叉 → 把球從正西/正東拉到「亞歷山大兩側的上方(北半)」，再兩兩拉遠、貼場邊，
     讓 4 顆球飛行距離一致（縮小 3 次、範圍一樣大）、4 個綠圈沿上緣排開互不重疊 */
  const OS=[pol(285,21),pol(255,21),pol(75,21),pol(105,21)].map(F);   /* 0,1＝正西上/下(正義號旁)；2,3＝正東上/下(巡航旁) */
  const OP=[pol(55,19.5),pol(20,19.5),pol(305,19.5),pol(340,19.5)].map(F);   /* 交叉拉到亞歷山大兩側上方、貼邊拉遠：西上球→東北下、西下球→東北上、東上球→西北下、東下球→西北上 */
  /* 結晶 4 人：真心那側（臨時南）排成方形，中間留真心直線通過的通道 */
  const CP=[[5,17.5],[-5,17.5],[-5,7],[5,7]].map(F);
  S.orb.forEach((r,i)=>go(r,T(552.2),OP[i]));
  S.cry.forEach((r,i)=>go(r,T(552.2),CP[i]));
  /* 結晶放完 → 往亞歷山大方向(北)退開離結晶，躲「結晶破裂的距離衰減傷害」
     （後排兩人往外繞、不穿過前排結晶；退到綠球飛行線還沒下來的低位） */
  const CM=[[11,3],[-11,3],[4,0],[-4,0]].map(F);
  S.cry.forEach((r,i)=>go(r,T(554.6),CM[i]));
  S.orb.forEach((r,i)=>{const te=T(561)+i*.6;
    tl.actor({id:'orb'+i,kind:'orb',x:OS[i][0],y:OS[i][1],r:1.4,col:'#4fd18b',show:[T(552),te]});
    tl.add({k:'te',a:'orb'+i,b:r,t:T(552),d:r2(te-T(552)),col:'green'});
    tl.mv('orb'+i,T(558.5),r2(te-T(558.5)),OP[i]);   /* 球先停外圍一會，再飛向對側玩家（斜越全場、飛夠遠才會縮小 3 次） */
    tl.add({k:'c',t:te-.5,d:.5,on:r,r:6,col:'#4fd18b'});   /* 以太炸彈 半徑 6 */
    tl.add({k:'pool',t:te,d:r2(T(586)-te),x:OP[i][0],y:OP[i][1],r:4.5,col:'#4fd18b',safe:1})});   /* 綠圈（減速帶）對玩家無害、但彼此不能重疊；只有真心不能碰 */
  tl.cast(T(549.4),3,N.crystal,'至尊亞歷山大');
  S.cry.forEach((r,i)=>tl.add({k:'c',t:T(556.6),d:1.6,x:CP[i][0],y:CP[i][1],r:3.5}));   /* 結晶在原落點破裂（距離衰減、半徑＝致命近場）；放結晶的人已退開 */
  S.cry.forEach((r,i)=>tl.actor({id:'cry'+i,x:CP[i][0],y:CP[i][1],r:1,col:'#9ad0ff',n:'結晶',show:[T(553.5),T(586)]}));
  /* 真心：從夏諾雅往亞歷山大方向直線移動、碰 4 個結晶後停住，之後飄到亞歷山大要再出現的位置 */
  const end=pol(eAbs,21.5);
  tl.actor({id:'heart',kind:'orb',x:0,y:F([0,21])[1],r:1.6,col:'#ff7fb0',n:N.heart,show:[T(551),T(588)]});
  tl.mv('heart',T(558.5),4,F([0,9])); tl.mv('heart',T(583),3,end);
  /* 集合點（正義號和亞歷山大之間＝臨時西北），8 格 3×3 */
  const G=F([-13,-13]), GS=r=>{const i=R8.indexOf(r);return [r2(G[0]+(i%3-1)*1.1),r2(G[1]+(Math.floor(i/3)-1)*1.1*sy)]};
  /* 綠球「先爆炸、連線組才前往集合區」：連線組在亞歷山大兩側原地等球撞到自己、爆完(T562)才走；
     結晶組放完結晶已先退開躲破裂，之後在低位待命。全部爆完後：兩坦去火位（MT 正義號正前方、
     ST 正義號臨時南側），其餘貼邊去集合點 */
  const TK={MT:[-18.3,0],ST:F([-17.5,8])};
  for(const r of R8) go(r,T(562.8),TK[r]||GS(r));
  /* 場中（偏真心那側）等時空潛行：兩排 */
  const GP={MT:[-3.6,4],ST:[-1.2,4],H1:[1.2,4],H2:[3.6,4],D1:[-3.6,6],D2:[-1.2,6],D3:[1.2,6],D4:[3.6,6]};
  /* 大火炎放射 3 下（486F 後 32.4／34.6／36.9 秒）：MT・ST・集合點 6 人一起吃；兩坦吃完約 1～1.5 秒就到場中 */
  [570.3,572.5,574.8].forEach((t,i)=>tl.add({k:'v',t:T(t)-.7,d:.7,from:'bj',to:['MT','ST','H1'][i],arc:90,r:40,col:'#d4582a',grp:i===2?1:0}));
  go('MT',T(570.6),F(GP.MT)); go('ST',T(572.8),F(GP.ST));
  for(const r of R8) if(r!=='MT'&&r!=='ST') go(r,T(575.2),F(GP[r]));
  /* 時空潛行 debuff → 以真心終點為 12 點：9 點＝兩坦＋集團罪、3 點＝其他 */
  tl.cast(T(577),4,N.inc,'至尊亞歷山大');
  for(const r of S.far) tl.add({k:'badge',on:r,s:'禁止',t:T(576.3),d:T(589.1)-T(576.3),col:'#3a8ee0'});
  for(const r of S.agg) tl.add({k:'badge',on:r,s:'加重罪',t:T(576.3),d:T(589.1)-T(576.3),col:'#d04040'});
  tl.add({k:'badge',on:S.shared,s:'集團罪',t:T(576.3),d:T(589.1)-T(576.3),col:'#d4a000'});
  const nine=['MT','ST',S.shared], three=R8.filter(k=>!nine.includes(k));
  const L=pol(eAbs-90,18), Rr=pol(eAbs+90,18), LS=[[-.9,0],[.9,0],[0,1]], RS=[[-1.2,-.6],[0,-.6],[1.2,-.6],[-.6,.6],[.6,.6]];
  nine.forEach((r,i)=>go(r,T(583.3),[r2(L[0]+LS[i][0]),r2(L[1]+LS[i][1])]));      /* 真心一開始移動就看得出終點 → 全員一起就位 */
  three.forEach((r,i)=>go(r,T(583.3),[r2(Rr[0]+RS[i][0]),r2(Rr[1]+RS[i][1])]));
  tl.add({k:'te',a:S.far[0],b:S.far[1],t:T(578),d:T(589.1)-T(578),col:'#3a8ee0'});
  tl.add({k:'c',t:T(588.4),d:.8,on:S.shared,r:4,share:1,col:'#d4a000'});
  tl.actor(AL(...end,{id:'alE',dir:(eAbs+180)%360,show:[T(588),T(593)]}));
  tl.add({k:'box',t:T(588.6),d:.9,x:end[0],y:end[1],w:16,h:200,rot:eAbs});   /* 十字聖禮：寬 16、兩臂各 100（貫穿全場） */
  tl.add({k:'box',t:T(588.6),d:.9,x:end[0],y:end[1],w:16,h:200,rot:(eAbs+90)%360});
  /* 十字聖禮後：巡航在中央、正義號在西；3 刀＝H1 北・H2 南・禁止 DPS 西；ST 東牆吃超級跳躍；其他 4 人在巡航東側一起 */
  const blueD=S.far.find(r=>r[0]==='D');
  tl.actor(CC(0,0,{dir:0,show:[T(592),T(599)]}));
  const AFT={H1:[0,-2.2],H2:[0,2.2],[blueD]:[-2.4,0],ST:[18.5,0]}, OTH=[[6.4,-.7],[6.4,.7],[7.8,-.7],[7.8,.7]];
  R8.filter(r=>!AFT[r]).forEach((r,i)=>AFT[r]=OTH[i]);
  for(const r of R8) go(r,T(589.6),AFT[r]);
  const sw3=(set===2||set===3)?['H1',blueD,'H2']:['H1','H2',blueD];   /* 先後順序照該場 FFLogs */
  [595.7,596.8,597.8].forEach((t,i)=>tl.add({k:'v',t:T(t)-.6,d:.6,from:'cc',to:sw3[i],arc:90,r:25}));   /* 486F 後 57.8／58.9／59.9 秒 */
  tl.cast(T(594.3),4,N.jump,'殘暴正義號'); tl.add({k:'c',t:T(597.6),d:.7,on:'ST',r:10});   /* 超級跳躍 半徑 10 */
  /* 第 2 次神罰射線・神聖火焰（FFLogs 6 場：4A80 610.9、4A82 616.1／618.2／620.3，都打 MT）：亞歷山大回場中，MT 北側、其他 7 人南側兩排 */
  tl.actor(AL(0,0,{id:'al3',dir:0,show:[T(600),INF]}));
  const HEAT2={MT:[0,-6],ST:[-2.4,6.5],H1:[0,6.5],H2:[2.4,6.5],D1:[-3.6,8.6],D2:[-1.2,8.6],D3:[1.2,8.6],D4:[3.6,8.6]};
  for(const r of R8) go(r,T(600.3),HEAT2[r]);
  tl.cast(T(605.9),5,N.heat,'至尊亞歷山大'); tl.add({k:'c',t:T(610.2),d:.7,on:'MT',r:5});   /* 神罰射線 半徑 5 */
  badge(tl,'MT','無敵',T(609.5),T(622));
  [616.1,618.2,620.3].forEach(t=>tl.add({k:'v',t:T(t)-.6,d:.6,x:0,y:0,to:'MT',arc:90,r:24}));   /* 神聖火焰：90°、射程 24 */
  const tN=g?'南':'北', tS=g?'北':'南';
  return done({id:'tea-p3-inception',title:N.inception,init,tl,
    steps:[
      {d:T(552.2),n:N.inception+' 讀條',cap:`亞歷山大消失後出現在北或南（本圖：${tN}），該方向當作臨時北。正義號固定在西、巡航在東，夏諾雅在對面（臨時南）。\n先打亞歷山大的時間到這裡結束。`,who:[['*','場中']]},
      {d:T(558.4)-T(552.2),n:'綠球・'+N.crystal,cap:`同時有兩組機制，先看好亞歷山大出現在哪邊（當作臨時北）。\n【綠球連線｜${S.orb.join('・')}】綠球 2 顆貼在「正義號旁（西）」、2 顆貼在「巡航旁（東）」出現。跑到自己綠球的「對側、靠近亞歷山大的半場」，兩人上下對調讓綠線交叉 → 把球從兩側拉到「亞歷山大兩側的上方」，再兩兩拉遠、貼場邊，讓球飛夠遠（縮小 3 次才安全）。綠圈（減速帶）彼此絕對不能重疊。\n【審判結晶｜${S.cry.join('・')}】到臨時南（夏諾雅那側）排成 2×2 方形，中間留一條通道給真心直線穿過。`,
       who:[[S.orb.join(','),'綠球：對側交叉 → 亞歷山大兩側上方貼邊'],[S.cry.join(','),'結晶：臨時南排 2×2 方形']]},
      {d:T(563.6)-T(558.4),n:N.heart+'吃結晶',cap:`真心從夏諾雅往亞歷山大直線移動，碰到 4 個結晶會變金色（全員拿到英格瑪秘典，P4 要用）；真心碰到綠圈會團滅，所以中間通道一定要留好。\n★重點：綠球「先爆炸、再去集合區」——不管連線的是哪顆球，都要原地等球撞到自己、爆開後才走；提早跑很容易把球帶去撞到別人。\n結晶破碎有距離衰減傷害，站位時離結晶遠一點。`,who:[[S.orb.join(','),'原地等綠球撞到自己爆'],[S.cry.join(','),'等結晶破碎，別擋真心通道']]},
      {d:T(575.2)-T(563.6),n:N.flare+' 3 下',cap:`綠球都爆完 → 貼邊跑到正義號側集合。真心變金後，正義號對最近 3 人噴大火炎放射（扇形），每人只能吃 1 下、不能重疊：\n第 1 下 MT（站正義號正前方）、第 2 下 ST（站正義號偏南側）、第 3 下集合點的 6 人一起吃。\n兩坦吃完自己那下就往場中（真心那側）。`,who:[['MT','正義號正前方 → 第 1 下後到場中'],['ST','正義號偏南 → 第 2 下後到場中'],['*','集合點貼邊（第 3 下）']]},
      {d:T(583.3)-T(575.2),n:N.inc,cap:'第 3 下吃完 → 其他人也到場中（真心那側）集合。\n時空潛行發 debuff：禁止（藍線）2 人、加重罪 2 人、集團罪 1 人（3 人分攤）。',who:[['*','場中集合']]},
      {d:T(589.6)-T(583.3),n:N.heart+'移動・'+N.sacrament,cap:`真心開始移動（終點＝亞歷山大再出現的位置）→ 全員一起就位：\n以真心終點為 12 點：9 點方向（左）站兩坦＋集團罪（3 人分攤）、3 點方向（右）站其他人。禁止（藍線）一人一邊。\n亞歷山大出現後放十字聖禮（前後左右直線）。`,
       who:[['MT,ST,'+S.shared,'9 點方向（集團罪分攤）'],[three.join(','),'3 點方向']]},
      {d:T(600)-T(589.6),n:N.sword+'・'+N.jump,cap:`十字聖禮結束 → 一起就位：巡航出現在場中、正義號在西。\nH1 北・H2 南・${blueD}（禁止 DPS）西 → 吃 3 刀。\nST 到東邊牆邊吃超級跳躍（跳最遠的人），其他人在巡航東側。`,
       who:[['H1','巡航北側'],['H2','巡航南側'],[blueD,'巡航西側'],['ST','東牆：超級跳躍'],['*','巡航東側']]},
      {d:T(622)-T(600),n:N.heat+'・'+N.spear+'（第 2 次）',cap:'亞歷山大回到場中。MT 到北側拉仇恨，其他 7 人一起到南側。\n神罰射線（仇恨目標的大圓）＋神聖火焰 3 次（大扇形）→ 這次 MT 開無敵吃（ST 第 1 次已用過）。',
       who:[['MT','亞歷山大北側，開無敵吃完'],['*','南側']]}],
    vary:[`亞歷山大出現在北或南（目前：${tN}；6 場裡 5 場在南）`,`真心終點＝亞歷山大再出現的位置（目前：${DIR16[Math.round(eAbs/22.5)%16]}）`,'綠球・結晶・debuff 的分配（隨機）'],
    opts:[{id:'set',label:'情形',val:String(set),options:TEA_uniq([...window.TEA_PRESETS.inc.map((x,i)=>[String(i),`亞歷山大在${x.al==='s'?'南':'北'}・真心終點${DIR16[Math.round(((x.end+(x.al==='s'?0:180))%360)/22.5)%16]}`]),
      ...[22.5,112.5,337.5].map(e=>['r'+e,`亞歷山大在南・真心終點${DIR16[Math.round(e/22.5)%16]}`])])}]});
}

/* ---------- 次元斷絕陣列（34 固定） ---------- */
function scWormhole(o={}){
  const set=o.set!=null?+o.set:1; const W=window.TEA_PRESETS.wh[set], bjNW=W.bj!=='ne', ns=W.nums, tl=new TL(), T=t=>r2(t-623);
  const num=Object.fromEntries(Object.entries(ns).map(([k,v])=>[v,k]));
  /* 紅圈：四個斜角（離中心 19） */
  const NW=pol(315,19),NE=pol(45,19),SW=pol(225,19),SE=pol(135,19);
  /* 懺悔區 2 種位置（萌神神）：a＝東北東／西南西、b＝東南東／西北西，距中心約 13 碼 */
  const VA=W.void==='b'?[290,110]:[250,70], VW=pol(VA[0],13), VE=pol(VA[1],13);
  /* 場邊等待點（西 2 格・東 2 格）：離兩種懺悔區都 7 碼以上 */
  const WN=[-19,-1.2],WS=[-19,1.2],EN=[19,-1.2],ES=[19,1.2];
  const init=Object.fromEntries(R8.map((k,i)=>[k,pol(i*45,1.4)])), go=mover(tl,init);
  tl.actor(AL(0,0,{dir:180,show:[0,T(632)]}));
  tl.cast(T(625.3),4,N.wormhole,'至尊亞歷山大');
  tl.actor(AL(0,22,{id:'alS',dir:0,show:[T(634),T(690)]}));
  /* 正義號和飛機（巡航）出現在 A 點（亞歷山大對面＝北）兩側斜角（本套：正義號 NW、巡航 NE）。
     註：二宏散開示意圖是旋轉過的（圖上看起來在下半場），換算回標準定向後正義號在北側斜角。 */
  const bjP=bjNW?[-15,-15]:[15,-15], ccP=bjNW?[15,-15]:[-15,-15];
  tl.actor(BJ(...bjP,{dir:bjNW?135:225,show:[T(634),INF]})); tl.actor(CC(...ccP,{dir:bjNW?225:135,show:[T(634),INF]}));
  /* 正義號一出現 → 全員先到 A 點、再擠到「正義號腳下」集合（貼著正義號、往圓心一點），引導系統連接生成的 2 個飛輪 */
  const foot=bjNW?pol(315,17):pol(45,17);   /* 正義號腳下集合點（NW；ne 套 NE） */
  for(const r of R8){const i=R8.indexOf(r);go(r,T(628),[r2(foot[0]*.55+(i%4-1.5)*1.2),r2(foot[1]*.55+(Math.floor(i/4)-.5)*1.2)])}
  for(const r of R8){const i=R8.indexOf(r);go(r,T(636),[r2(foot[0]+(i%4-1.5)*1.15),r2(foot[1]+(Math.floor(i/4)-.5)*1.15)])}
  tl.cast(T(634.7),3,N.lc,'巡航驅逐者');
  /* 飛輪（雷射戰輪）在夾住正義號斜角的「兩個正點」生成（正義號 NW → 正北＋正西），讀條結束後各射一道「貫穿全場的直線光束」，兩道交叉於腳下集合點（＝剛才人群位置，人已散開、打空地）；同時飛機點名 1～8 */
  const whl=bjNW?[pol(0,22),pol(270,22)]:[pol(0,22),pol(90,22)];
  tl.actor({id:'whTgt',kind:'orb',x:foot[0],y:foot[1],r:0.01,col:'rgba(0,0,0,0)',show:[T(641.7),T(650)]});
  whl.forEach((w,i)=>{tl.actor({id:'whl'+i,kind:'boss',x:w[0],y:w[1],r:1.5,col:'#d04040',n:'飛輪',show:[T(641.7),T(650)]});
    tl.add({k:'box',t:T(648.5),d:1,from:'whl'+i,toward:'whTgt',w:3,h:44,front:1,col:'#d4582a'})});
  for(const k of R8) tl.add({k:'badge',on:k,s:String(ns[k]),t:T(641.7),d:T(666)-T(641.7),col:ns[k]%2?'#3a8ee0':'#d04040'});
  tl.cast(T(643.5),6,N.chakram,'蒸氣戰輪'); tl.add({k:'tx',t:T(641.7),d:2.1,x:0,y:-7,s:'飛機點名 1～8：到正義號腳下引導飛輪'});
  /* 懺悔區：生成後第 10・14・18 秒判定，半徑 8→6→3（遊戲資料 4869/4868/4867）；每圈只打 1 人（FFLogs：圈內第 2 人沒被打到） */
  for(const v of [VW,VE]){tl.add({k:'tw',t:T(645.6),d:T(655.6)-T(645.6),x:v[0],y:v[1],r:8,s:'懺悔'});tl.add({k:'tw',t:T(655.6),d:4.1,x:v[0],y:v[1],r:6,s:'懺悔'});tl.add({k:'tw',t:T(659.7),d:4.3,x:v[0],y:v[1],r:3,s:'懺悔'})}
  /* 圖上標每個懺悔圈的踩塔順序（像「飛機點名」那樣的提示） */
  tl.add({k:'tx',t:T(645.6),d:T(663)-T(645.6),x:VW[0],y:VW[1]-6.5,s:'西圈踩：5→7→1'});
  tl.add({k:'tx',t:T(645.6),d:T(663)-T(645.6),x:VE[0],y:VE[1]-6.5,s:'東圈踩：6→8→2'});
  /* 第 1・2 次圈大 → 踩外緣（離中心 17／16，FFLogs 實戰也這樣站），避開從角落射來的末世宣言 */
  const VW1=pol(VA[0],17),VE1=pol(VA[1],17),VW2=pol(VA[0],16),VE2=pol(VA[1],16);
  /* 散開：照二宏散開圖（示意圖是旋轉過的，這裡換算回標準定向＝正義號 NW 這套）。
     奇數 1,3,5,7 留正義號同側＝西半、偶數 2,4,6,8 去對側＝東半。
     1 在正義號腳下（NW）、2 在飛機腳下（NE）；3 西南紅點、4 東南紅點；5・7 貼一起在正西、6・8 貼一起在正東（ne 套整體左右鏡像）。 */
  const jump=4;   /* 固定 4 號引導超級跳躍、1 號引導掃射 */
  const mir=d=>bjNW?d:(360-d)%360;   /* ne 套左右鏡像 */
  const SP={1:[330,15],3:[225,19],5:[270,18.4],7:[262,18.4],2:[45,18],4:[135,19],6:[82,18.4],8:[92,18.4]};   /* 1 在正義號偏北腳下（避光束交叉點＋避開西懺悔圈，免得 5 踩第 1 次時 1 也在圈內）；2 貼巡航腳下；5 站正西紅點離光束；6・8 貼正東紅點（8 離東側懺悔圈） */
  const START={};
  for(let n=1;n<=8;n++){const [d,r]=SP[n];START[n]=pol(mir(d),r);}
  for(let n=1;n<=8;n++) go(num[n],T(643.8),START[n]);
  /* 巡航：奇數＝跳到該號碼身旁揮劍（面外）、偶數＝從所在位置朝該號碼衝鋒 */
  const ccAt=(t,pt,dir)=>{tl.mv('cc',T(t)-1.2,.3,pt).turn(T(t)-1.2,dir,.3,'cc')};
  const sw=(n,t,spot,dir)=>{const p=[r2(spot[0]*.86),r2(spot[1]*.86)];ccAt(t,p,dir);tl.add({k:'v',t:T(t)-.7,d:.7,from:'cc',dir,arc:90,r:25});tl.add({k:'mk',s:n+' 號',t:T(t)-1.6,d:1.6,on:num[n],col:'#3a8ee0'})};
  const ch=n=>t=>{tl.add({k:'box',t:T(t)-.8,d:.8,from:'cc',toward:num[n],w:10,h:55,front:1});   /* 衝鋒：寬 10、長 55 */tl.add({k:'mk',s:n+' 號',t:T(t)-1.6,d:1.6,on:num[n],col:'#d04040'})};
  sw(1,650.9,NW,315); ch(2)(652.4); sw(3,655.2,SW,225); ch(4)(656.7); sw(5,659.5,NW,315); ch(6)(660.8); sw(7,663.6,SW,225); ch(8)(665.1);
  /* 超級跳躍 → 離正義號最遠的 3／4 號，正義號落在目標身旁（角落內側） */
  tl.cast(T(647.9),3,N.jump,'殘暴正義號');
  const bjLand=pol(bjNW?135:225,17.4);
  tl.mv('bj',T(650.6),.4,bjLand); tl.add({k:'c',t:T(650.4),d:.6,on:num[jump],r:10});
  /* 末世宣言：從角落朝場中心固定方向放 5.6 秒；90° 扇形、射程 25（遊戲資料 484C；萌神神圖 90°・24～25.5 碼；FFLogs 6 場都沒打到人，偏 44° 離 27 碼的人沒中） */
  tl.add({k:'v',t:T(653.3),d:5.6,from:'bj',dir:(Math.atan2(-bjLand[0],bjLand[1])*180/Math.PI+360)%360,arc:90,r:25,col:'#d4582a'});
  /* 十字聖禮（亞歷山大在南） */
  tl.cast(T(651.9),6,N.sacrament,'至尊亞歷山大');
  tl.add({k:'box',t:T(657.2),d:.9,x:0,y:21.5,w:16,h:200,rot:0}); tl.add({k:'box',t:T(657.2),d:.9,x:0,y:21.5,w:16,h:200,rot:90});   /* FFLogs 4857：亞歷山大在 (0,21.5)，十字寬 16（6 場最近的人 8.1 碼沒被打到）；兩臂各 100（貫穿全場） */
  /* 第 1 次懺悔區（5・6）→ 踩完到北邊紅圈 */
  go(num[5],T(653.8),VW1,1.4); go(num[6],T(653.8),VE1,1.4);
  go(num[5],T(655.7),NW); go(num[6],T(655.7),NE);
  /* 第 2 次懺悔區（7・8）→ 踩完到南邊紅圈；1・2 號讓出北邊紅圈到場邊等；3・4 號讓出南邊紅圈到場邊 */
  go(num[7],T(658),VW2,1.4); go(num[8],T(658),VE2,1.4);
  go(num[1],T(658),WN); go(num[2],T(658),EN);
  go(num[3],T(655.5),WS); go(num[4],T(656.8),ES,1.3);   /* 3・4 號處理完劍／衝鋒馬上讓出南邊紅圈（聖禮十字寬 16，南邊紅圈離十字只有 8 碼） */
  go(num[7],T(659.8),SW); go(num[8],T(659.8),SE);
  /* 第 3 次懺悔區（1・2） */
  go(num[1],T(662),VW); go(num[2],T(662),VE);
  /* 淨化射線：全員中央 8 人分攤 */
  const STK=Object.fromEntries(R8.map((k,i)=>[k,pol(i*45,1.6)]));
  for(const r of R8) go(r,T(666.4),STK[r]);
  tl.cast(T(665.5),4.5,N.inciner,'至尊亞歷山大'); tl.add({k:'c',t:T(669.4),d:.8,x:0,y:0,r:5,share:1});
  /* 計數：北＝兩坦＋1、南＝兩補＋1、其他 2 人在圈外（第 3 人與圈外的人照該場實際） */
  const ENQ=[['D1','D4',{D2:-1,D3:1}],['D1','D4',{D2:-1,D3:-1}],['D4','D3',{D1:-1,D2:1}],['D3','D4',{D1:-1,D2:-1}],['D3','D2',{D1:-1,D4:-1}],['D2','D4',{D1:1,D3:1}]][set]||['D1','D4',{D2:-1,D3:-1}];
  const [eN,eS,OUT]=ENQ, eO=Object.keys(OUT), same=OUT[eO[0]]===OUT[eO[1]];
  const ENU={MT:[-1,-7],ST:[1,-7],[eN]:[0,-8.6],H1:[-1,7],H2:[1,7],[eS]:[0,8.6]};
  eO.forEach((r,i)=>ENU[r]=[7*OUT[r],same?(i?1.2:-1.2):0]);
  for(const r of R8) go(r,T(671),ENU[r]);
  for(const m of ['MT','H1']) tl.add({k:'c',t:T(673.4),d:1.5,on:m,r:5,ghost:1,col:'#e0b000',grp:1});   /* 計數 半徑 5 */
  tl.cast(T(679.2),4,N.holy,'至尊亞歷山大'); rw(tl,T(683.2),1); rw(tl,T(690.4),1);   /* FFLogs 4A83：683.2／690.4 */
  return done({id:'tea-p3-wormhole',title:N.wormhole+'（34 固定）',init,tl,
    steps:[
      {d:T(641.7),n:N.wormhole+'・'+N.lc,cap:`亞歷山大固定在 A 點（南、6 點）；正義號和飛機（巡航）出現在 A 點對面（北）兩側斜角（本套：正義號在${bjNW?'西北':'東北'}、飛機在${bjNW?'東北':'西北'}）。\n★正義號一出現，全員先到「正義號腳下」集合，引導系統連接生成的 2 個飛輪（與 P2 飛輪一樣）。\n限制器減檔：飛機點名 1～8（之後飛輪衝刺時：奇數吃劈砍＋擊退、偶數吃衝鋒）。`,who:[['*','正義號腳下集合']]},
      {d:T(643.8)-T(641.7),n:N.chakram+'・'+N.void,cap:'飛輪讀條結束後，正北＋正西兩道光束交叉在集合點（人群剛才的位置）→ 按號碼散開引導：\n奇數 1,3,5,7 留正義號同側（西半）、偶數 2,4,6,8 去對側（東半）。\n1 在正義號腳下（西北）、2 在飛機腳下（東北）；3 西南、4 東南；5・7 貼在正西、6・8 貼在正東。\n★懺悔區東西各一、生成後判定 3 次（第 10・14・18 秒，每次圈內都要有人否則團滅，圈越來越小）：\n　第 1 次＝5（西）・6（東）、第 2 次＝7（西）・8（東）、第 3 次＝1（西）・2（東）。',who:[[num[1]+','+num[3]+','+num[5]+','+num[7],'散開：奇數留西'],[num[2]+','+num[4]+','+num[6]+','+num[8],'散開：偶數去東'],[num[5]+','+num[6],'懺悔①：5 西・6 東'],[num[7]+','+num[8],'懺悔②：7 西・8 東'],[num[1]+','+num[2],'懺悔③：1 西・2 東']]},
      {d:T(653.8)-T(643.8),n:'就位・1・2 號・'+N.jump,cap:`34 固定，全員一起就位：1 西北、2 東北、3 西南、4 東南的紅圈；5・7 在西邊場邊、6・8 在東邊場邊。\n1 號吃劍（面外）、2 號吃衝鋒。\n超級跳躍跳離正義號最遠的人＝${jump} 號，正義號落在他身旁；接著末世宣言從那個角落朝場中心固定方向放 5 秒多 → 不要進場中。`,
       who:[[num[1],'1 號：西北紅圈，吃劍'],[num[2],'2 號：東北紅圈，吃衝鋒'],[num[jump],jump+' 號：吃超級跳躍'],[num[5]+','+num[7],'西邊場邊等'],[num[6]+','+num[8],'東邊場邊等']]},
      {d:T(658)-T(653.8),n:'3・4 號・'+N.sacrament,cap:'5・6 號一起踩第 1 次懺悔區（西 5、東 6），判定完馬上到北邊紅圈。\n3 號西南吃劍、4 號東南吃衝鋒。\n十字聖禮從亞歷山大（南）放十字：一條貼南側東西向、一條南北向穿過場中。',
       who:[[num[3],'西南：劍'],[num[4],'東南：衝鋒'],[num[5],'西懺悔區 → 西北紅圈'],[num[6],'東懺悔區 → 東北紅圈']]},
      {d:T(662)-T(658),n:'5・6 號',cap:'7・8 號一起踩第 2 次懺悔區（西 7、東 8），判定完到南邊紅圈。\n同時 1・2 號讓出北邊紅圈、3・4 號讓出南邊紅圈，都到自己那側的場邊等。\n5 號西北吃劍、6 號東北吃衝鋒。',
       who:[[num[5],'西北：劍'],[num[6],'東北：衝鋒'],[num[7],'西懺悔區 → 西南紅圈'],[num[8],'東懺悔區 → 東南紅圈'],[num[1]+','+num[3],'西邊場邊'],[num[2]+','+num[4],'東邊場邊']]},
      {d:T(666.4)-T(662),n:'7・8 號',cap:'1・2 號一起踩第 3 次懺悔區（西 1、東 2）。\n7 號西南吃劍、8 號東南吃衝鋒。',
       who:[[num[7],'西南：劍'],[num[8],'東南：衝鋒'],[num[1],'西懺悔區'],[num[2],'東懺悔區']]},
      {d:T(671)-T(666.4),n:N.inciner,cap:'導彈齊發（點 2 人計數）→ 淨化射線：全員一起到中央 8 人分攤，開減傷。',who:[['*','中央分攤']]},
      {d:T(682)-T(671),n:N.enum,cap:`計數：被點的 2 人各自的圈要剛好 3 人 → 全員一起就位。\n北＝兩坦＋${eN}、南＝兩補＋${eS}，${eO.join('・')} 在圈外（本場的分法；被點到時依隊伍規則替換）。`,who:[['MT,ST,'+eN,'北圈'],['H1,H2,'+eS,'南圈'],[eO.join(','),'圈外']]},
      {d:T(694)-T(682),n:N.holy+' ×2',cap:'百萬神聖 2 連（全體）→ 第 1 發前就把 15 秒的減傷開好，才能蓋到第 2 發。',who:[['*','開減傷']]}],
    vary:[`懺悔區位置（目前：${W.void==='b'?'東南東・西北西':'東北東・西南西'}；共 2 種）`,`正義號在西北或東北（目前：${bjNW?'西北':'東北'}；散開奇數留同側、偶數去對側；固定 4 號超跳、1 號掃射）`,'號碼分配（隨機）'],
    opts:[{id:'set',label:'情形',val:String(set),options:TEA_uniq(window.TEA_PRESETS.wh.map((x,i)=>[String(i),`正義號在${x.bj==='nw'?'西北':'東北'}・懺悔區${x.void==='b'?'東南東／西北西':'東北東／西南西'}`]))}]});
}

function scSummon(){
  const tl=new TL(), T=t=>r2(t-695);
  const init={MT:[0,-7],ST:[3,-7],H1:[-1,7],H2:[1,7],D1:[-2,8.5],D2:[2,8.5],D3:[-1,10],D4:[1,10]};
  tl.cast(T(696.4),3,N.summon,'至尊亞歷山大');
  tl.actor(BJ(-8,-6,{dir:90,show:[T(705),INF]})); tl.actor(CC(8,-6,{dir:270,show:[T(705),INF]}));
  tl.add({k:'tx',t:T(706),d:10,x:0,y:0,s:'正義風暴＋正義衝擊狂潮 → 打倒兩隻'});
  tl.each({MT:[-8,-9],ST:[8,-9],H1:[-2,2],H2:[2,2],D1:[-6,-3],D2:[6,-3],D3:[-3,4],D4:[3,4]},T(706),2);
  /* FFLogs：4876 正義風暴 706.2（全體）；4877 正義衝擊狂潮 711.3 起每 3 秒一次全體，直到兩隻被打倒 */
  rw(tl,T(706.2),1); for(let t=711.3;t<716;t+=3.03) rw(tl,T(t),.9);
  return done({id:'tea-p3-summon',title:N.summon,init,tl,
    steps:[{d:T(700),n:N.summon,cap:'百萬神聖後召喚亞歷山大，進入三體（正義號＋巡航再次登場）。',who:[['*','準備']]},
           {d:T(716)-T(700),n:N.jstorm+'・擊倒',cap:'正義風暴（全體）→ 之後每 3 秒一次正義衝擊狂潮（全體，傷害越來越高），直到兩隻被打倒 → 開好減傷、治療持續補。\n打倒正義號和巡航（約 4:07 前，否則黑暗命運）。\n之後亞歷山大的神聖審判演出 → 進入 P4。',who:[['MT,ST','各拉一隻'],['*','輸出']]}],vary:[]});
}

function build(opts){
  const g=id=>opts[id]||{};
  const SC={};
  SC['tea-p3-stasis']=scStasis(g('tea-p3-stasis'));
  SC['tea-p3-inception']=scInception(g('tea-p3-inception'));
  SC['tea-p3-wormhole']=scWormhole(g('tea-p3-wormhole'));
  SC['tea-p3-summon']=scSummon();
  return SC;
}
const ROWS=[
 {id:'tea-p3-stasis',t:at(492),n:N.stasis+'（判決）',sc:'tea-p3-stasis',st:1},
 {id:'tea-p3-stasis-hit',t:at(503.1),n:'判決・劍 3 火 2',sc:'tea-p3-stasis',st:2},
 {id:'tea-p3-heat',t:at(521.5),n:N.heat+'・'+N.spear,tag:'tank',sc:'tea-p3-stasis',st:4},
 {id:'tea-p3-inception',t:at(537.9),n:N.inception,sc:'tea-p3-inception',st:0},
 {id:'tea-p3-crystal',t:at(552.4),n:'綠球・'+N.crystal,sc:'tea-p3-inception',st:1},
 {id:'tea-p3-heart',t:at(558.2),n:N.heart+'吃結晶',sc:'tea-p3-inception',st:2},
 {id:'tea-p3-flare',t:at(569.5),n:N.flare+' 3 下',tag:'tank',sc:'tea-p3-inception',st:3},
 {id:'tea-p3-inc',t:at(577),n:N.inc,sc:'tea-p3-inception',st:4},
 {id:'tea-p3-sac',t:at(583.3),n:N.heart+'移動・'+N.sacrament,sc:'tea-p3-inception',st:5},
 {id:'tea-p3-jump',t:at(595.3),n:N.sword+'・'+N.jump,sc:'tea-p3-inception',st:6},
 {id:'tea-p3-heat-2',t:at(610.9),n:N.heat+'・'+N.spear,tag:'tank',sc:'tea-p3-inception',st:7,note:'MT 吃（ST 已用過無敵）'},
 {id:'tea-p3-wormhole',t:at(629.3),n:N.wormhole+'（1～8 號）',sc:'tea-p3-wormhole',st:0},
 {id:'tea-p3-void',t:at(643.7),n:N.chakram+'・'+N.void,sc:'tea-p3-wormhole',st:1},
 {id:'tea-p3-wh-12',t:at(650.9),n:'1・2 號・'+N.jump,sc:'tea-p3-wormhole',st:2},
 {id:'tea-p3-wh-34',t:at(655.2),n:'3・4 號・'+N.sacrament,sc:'tea-p3-wormhole',st:3},
 {id:'tea-p3-wh-56',t:at(659.5),n:'5・6 號',sc:'tea-p3-wormhole',st:4},
 {id:'tea-p3-wh-78',t:at(663.6),n:'7・8 號',sc:'tea-p3-wormhole',st:5},
 {id:'tea-p3-inciner',t:at(670),n:N.inciner,tag:'stack',sc:'tea-p3-wormhole',st:6},
 {id:'tea-p3-enum',t:at(674.6),n:N.enum,sc:'tea-p3-wormhole',st:7},
 {id:'tea-p3-holy',t:at(682.9),n:N.holy+'（2 連）',tag:'raid',sc:'tea-p3-wormhole',st:8},
 {id:'tea-p3-summon',t:at(699.4),n:N.summon+'（三體）',sc:'tea-p3-summon',st:0},
];
UWU.register({floor:'gear',order:3,key:'prime',label:'P3 至尊亞歷山大',build,rows:ROWS,defaultRow:'tea-p3-stasis'});
})();
