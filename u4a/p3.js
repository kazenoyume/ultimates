/* 絕亞 P3：至尊亞歷山大（時間停止 腦死法、時空潛行陣列、次元斷絕陣列 34 固定）
   座標參考：日服「時間停止脳死」「断絶34固定」、FFLogs 實戰紀錄；時間依 cactbot 時間軸（列表時間＝P3 開始後計時） */
(()=>{
const U=window.UWU,{TL,r2,pol,finalize,endPos,badge,rw,INF}=U;
const N={stasis:'時間停止',surety:'誓約神判',severity:'重罰神判',solidarity:'連帶神判',sword:'阿爾法之劍',flare:'大火炎放射',
  heat:'神罰射線',spear:'神聖火焰',inception:'時空潛行陣列',crystal:'審判結晶',heart:'真心',inc:'時空潛行',sacrament:'聖禮',jump:'超級跳躍',
  wormhole:'次元斷絕陣列',lc:'限制器減檔',link:'系統連接',void:'懺悔區',repent:'罪惡感',charge:'超級摧毀者衝擊',apoc:'末世宣言',
  missile:'導彈齊發',inciner:'淨化射線',enum:'計數',holy:'百萬神聖',summon:'召喚亞歷山大',jstorm:'正義旋風',chakram:'雷射戰輪'};
const R8=['MT','ST','H1','H2','D1','D2','D3','D4'];
const T0=485; const at=t=>r2(t-T0);
const BJ=(x,y,o={})=>({id:'bj',kind:'boss',x,y,r:2.4,col:'#a0702a',n:'正義號',...o});
const CC=(x,y,o={})=>({id:'cc',kind:'boss',x,y,r:2.2,col:'#8a55d6',n:'巡航',...o});
const AL=(x,y,o={})=>({id:'al',kind:'boss',x,y,r:3,col:'#c9a227',n:'亞歷山大',...o});
const done=sc=>finalize({noBoss:1,...sc});
const rotP=(p,g)=>{const e=g*Math.PI/180,c=Math.cos(e),s=Math.sin(e);return[r2(p[0]*c-p[1]*s)+0,r2(p[0]*s+p[1]*c)+0]};
const mir=p=>[-p[0],p[1]];
const DB={near:['接近','#3aa860'],far:['禁止','#3a8ee0'],agg:['加重罪','#d04040'],none:['無','muted']};

/* ---------- 時間停止（腦死法） ---------- */
function scStasis(o={}){
  const set=o.set!=null?+o.set:1; const S=window.TEA_PRESETS.st[set], bjL=S.bj!=='r', tl=new TL(), T=t=>r2(t-486);
  const M=p=>bjL?p:mir(p);
  const init=Object.fromEntries(R8.map((k,i)=>[k,pol(i*45,1.4)]));
  tl.actor(AL(0,-12,{dir:180,show:[T(491),T(510)]}));
  tl.actor(BJ(...M([-6,0]),{dir:bjL?90:270,show:[T(496),T(510)]})); tl.actor(CC(...M([6,0]),{dir:bjL?270:90,show:[T(496),T(510)]}));
  tl.cast(T(492),8,N.stasis,'至尊亞歷山大');
  for(const k in DB) for(const r of S[k]) tl.add({k:'badge',on:r,s:DB[k][0],t:T(492.4),d:T(503.1)-T(492.4),col:DB[k][1]});
  /* 站位（亞歷山大在北；BJ 在左的情況） */
  const POS={};
  POS[S.none[0]]=[-6.1,-2]; POS[S.none[1]]=[-6.1,1.7];
  POS[S.near[0]]=[6.2,-1.5]; POS[S.near[1]]=[5.8,1.5];
  POS[S.far[0]]=[-19,0]; POS[S.far[1]]=[18.6,0];
  POS[S.agg[0]]=[-18.4,-4]; POS[S.agg[1]]=[-18.4,4];
  /* 禁止：自己那側是巡航 → 往巡航走到標點附近吃第 3 刀 */
  const farIn=bjL?S.far[1]:S.far[0];
  /* 無＝左邊那隻、接近＝右邊那隻、禁止＝T/H 西牆・DPS 東牆（都固定）；只有加重罪看正義號在哪側 */
  const P={...POS}; for(const r of S.agg) P[r]=M(POS[r]);
  tl.each(P,T(493.5),3.2);
  tl.mv(farIn,T(497),1.6,bjL?[15.2,0]:[-15.2,0]);
  tl.add({k:'tx',t:T(500),d:9,x:0,y:-17,s:'時間停止中（9 秒）不能動'});
  /* 判定與 3 刀＋2 火 */
  tl.add({k:'te',a:S.near[0],b:S.near[1],t:T(493),d:T(503.1)-T(493),col:'green'});
  tl.add({k:'te',a:S.far[0],b:S.far[1],t:T(493),d:T(503.1)-T(493),col:'#3a8ee0'});
  for(const r of S.agg) tl.add({k:'c',t:T(502.4),d:.7,on:r,r:.9,self:1});   /* 加重罪只打自己（實戰旁邊 1 碼內有人也沒被打到） */
  /* 巡航那側的 2 人＋禁止 1 人吃劍、正義號那側的 2 人吃火（正義號在左 → 無＝正義號、接近＝巡航；在右則相反）。
     先後順序照該場 FFLogs（每場每人都只吃 1 下） */
  const ORD=[[['D3','H1','ST'],['H2','D1']],[['MT','D4','D2'],['D1','H2']],[['D3','H1','MT'],['H2','D2']],[['H2','D1','D3'],['MT','D4']],[['H2','D4','D1'],['ST','D2']],[['ST','D4','H1'],['H2','D2']]][set];
  const swords=ORD?ORD[0]:bjL?[S.near[0],S.near[1],farIn]:[S.none[0],S.none[1],farIn], flares=ORD?ORD[1]:bjL?[S.none[0],S.none[1]]:[S.near[0],S.near[1]];
  [505.1,506.1,507.2].forEach((t,i)=>tl.add({k:'v',t:T(t)-.7,d:.7,from:'cc',to:swords[i],arc:90,r:12}));
  [505.2,507.4].forEach((t,i)=>tl.add({k:'v',t:T(t)-.7,d:.7,from:'bj',to:flares[i],arc:90,r:12,col:'#d4582a'}));
  /* 亞歷山大回中・神罰射線（ST 無敵） */
  tl.actor(AL(0,0,{id:'al2',dir:0,show:[T(511.4),INF]}));
  tl.each({ST:[0,-6.1],MT:[7.9,0.4],H1:[0.2,8.7],H2:[-1.3,8.3],D1:[-3,7.1],D2:[-1.1,8.7],D3:[-0.6,10.1],D4:[2.2,8]},T(511),2.6);
  tl.cast(T(516.5),5,N.heat,'至尊亞歷山大'); tl.add({k:'c',t:T(520.8),d:.7,on:'ST',r:6});
  badge(tl,'ST','無敵',T(520),T(530));
  [524.6,526.7,528.8].forEach(t=>tl.add({k:'v',t:T(t)-.6,d:.6,x:0,y:0,to:'ST',arc:120,r:20}));
  const left=bjL?'正義號':'巡航', right=bjL?'巡航':'正義號';
  return done({id:'tea-p3-stasis',title:N.stasis+'（腦死）',init,tl,
    steps:[
      {d:T(492.4),n:'集合',cap:'進 P3：全員到場中集合。至尊亞歷山大在北邊出現（不能選中）。',who:[['*','場中集合']]},
      {d:T(500)-T(492.4),n:'判決・就位',cap:`讀條時間停止時發 debuff（每種都是 1 名 T/H＋1 名 DPS）：接近（綠線）・禁止（藍線）・加重罪・無。\n以亞歷山大為北，正義號和巡航出現在場中左右兩側（本圖：左＝${left}、右＝${right}）。\n腦死法：只看 debuff，不看哪隻在哪邊。\n・無 debuff → 左邊那隻：T/H 站北側、DPS 站南側\n・接近 → 右邊那隻：T/H 北、DPS 南（兩人靠近）\n・禁止 → T/H 西邊牆邊、DPS 東邊牆邊；自己那側是巡航的人往巡航走到標點附近（吃第 3 刀）\n・加重罪 → 正義號那側的牆邊`,
       who:[[S.none.join(','),'無：左邊那隻（T/H 北・DPS 南）'],[S.near.join(','),'接近：右邊那隻（T/H 北・DPS 南）'],[S.far[0],'禁止：西邊牆邊'],[S.far[1],'禁止：東邊牆邊'],[S.agg.join(','),'加重罪：正義號那側牆邊']]},
      {d:T(509)-T(500),n:'判決・3 刀 2 火',cap:'時間停止結束時判定 debuff。\n巡航的阿爾法之劍打最近 3 人、正義號的大火炎放射打最近 2 人（每人只能吃一下）。\n加重罪的人吃傷害後不能再吃劍或火 → 待在牆邊。',
       who:[[swords.join(','),'吃巡航的劍'],[flares.join(','),'吃正義號的火'],[S.agg.join(','),'牆邊不動']]},
      {d:T(521.5)-T(509),n:'亞歷山大回中',cap:'亞歷山大到場中可以選中。ST 拉仇恨準備吃神罰射線，其他人到南側。',who:[['ST','亞歷山大北側'],['MT','東側待命'],['*','南側']]},
      {d:T(530)-T(521.5),n:N.heat+'・'+N.spear,cap:'神罰射線（仇恨目標的大圓）＋神聖火焰 3 次（大扇形）→ ST 開無敵一起吃，MT 之後挑釁回來。',who:[['ST','無敵吃完'],['MT','之後挑釁'],['*','南側']]}],
    vary:[`正義號在左或右（目前：${left}在左）`,'debuff 的分配（隨機）'],
    opts:[{id:'set',label:'情形',val:String(set),options:TEA_uniq(window.TEA_PRESETS.st.map((x,i)=>[String(i),`正義號在${x.bj==='r'?'右':'左'}`]))}]});
}

/* ---------- 時空潛行陣列 ---------- */
function scInception(o={}){
  /* 實戰 k，或「規則版」r<角度>：以實戰 1 的分配、亞歷山大在南、真心終點為該角度 */
  const rule=String(o.set||'').startsWith('r'), set=rule?String(o.set):(o.set!=null?+o.set:1);
  const S0=rule?{...window.TEA_PRESETS.inc[0],al:'s',end:+String(o.set).slice(1),tag:'規則版'}:window.TEA_PRESETS.inc[set], g=S0.al==='s'?180:0, eAbs=(S0.end+(g?0:180))%360, tl=new TL(), T=t=>r2(t-531);
  const S={...S0,cry:R8.filter(r=>!S0.orb.includes(r))};
  const Q=p=>rotP(p,g);
  const init={MT:[0,-7.5],ST:[0,-6.5],H1:[-1,8],H2:[1,8],D1:[-2,7],D2:[2,7],D3:[-1,9.5],D4:[1,9.5]};
  tl.actor(AL(0,0,{dir:0,show:[0,T(541)]}));
  tl.cast(T(533.9),4,N.inception,'至尊亞歷山大');
  tl.actor(AL(...Q([0,-21]),{id:'alN',dir:(180+g)%360,show:[T(551),T(588)]}));
  tl.actor(BJ(-21,0,{dir:90,show:[T(548),INF]}));
  tl.actor({id:'shanoa',x:Q([0,21])[0],y:Q([0,21])[1],r:1.5,col:'#c06090',n:'夏諾雅',show:[T(551),T(566)]});
  /* 綠球連線 4 人：西北・東北・西・東；結晶 4 人：南側方形 */
  const OP=[[-13,-13.2],[13.3,-13.1],[-18.3,-0.2],[18.1,-0.1]];
  const CP=[[5.2,17.4],[-5,17.5],[-5.2,7.2],[5,6.9]];
  S.orb.forEach((r,i)=>tl.mv(r,T(551.5),3,Q(OP[i])));
  S.cry.forEach((r,i)=>tl.mv(r,T(551.5),3,Q(CP[i])));
  S.orb.forEach((r,i)=>{const p=Q(OP[i]),s=[r2(-p[0]*1.15),r2(-p[1]*1.15)];
    tl.actor({id:'orb'+i,kind:'orb',x:s[0],y:s[1],r:1.4,col:'#4fd18b',show:[T(552),T(561)+i*.6]});
    tl.add({k:'te',a:'orb'+i,b:r,t:T(552),d:T(561)+i*.6-T(552),col:'green'});
    /* 綠球在拉線的人身上爆開（選實戰時用那個人當下的實際位置） */
    const bp=TEA_kfAt('tea-p3-inception',set,r,T(560.5)+i*.6)||[r2(p[0]*.82),r2(p[1]*.82)];
    tl.mv('orb'+i,T(554),T(560.5)+i*.6-T(554),bp);
    tl.add({k:'pool',t:T(561)+i*.6,d:T(586)-T(561),x:bp[0],y:bp[1],r:3,col:'#4fd18b',safe:1})});   /* 綠圈對玩家無害，只有真心不能碰 */
  tl.cast(T(549.4),3,N.crystal,'至尊亞歷山大');
  S.cry.forEach((r,i)=>tl.add({k:'c',t:T(556.6),d:1.6,on:r,r:4}));   /* 結晶落在被點名的人腳下 */
  S.cry.forEach((r,i)=>tl.actor({id:'cry'+i,x:Q(CP[i])[0],y:Q(CP[i])[1],r:1,col:'#9ad0ff',n:'結晶',show:[T(558.2),T(586)]}));
  S.cry.forEach((r,i)=>tl.mv(r,T(558.4),2.6,Q([[-1,-17],[1,-17.5],[-2,-16],[2,-16]][i])));
  /* 真心：從南往北穿過結晶，之後飄到亞歷山大要出現的位置 */
  const end=pol(eAbs,21.5);
  tl.actor({id:'heart',kind:'orb',x:Q([0,21])[0],y:Q([0,21])[1],r:1.6,col:'#ff7fb0',n:N.heart,show:[T(551),T(588)]});
  tl.mv('heart',T(558.5),4,Q([0,9])); tl.mv('heart',T(583),3,end);
  /* 噴火 3 下：MT・ST・北邊的隊友 */
  tl.mv('MT',T(563),2,[-18.2,-0.2]); tl.mv('ST',T(563),2.6,[-17.5,8.1]);
  R8.filter(k=>k!=='MT'&&k!=='ST').forEach((r,i)=>tl.mv(r,T(564.5),3,[r2(-13.4+(i%3)*1.2),r2(-13.6+Math.floor(i/3)*1.3)]));
  /* 時間照 6 場實戰（時空潛行陣列後 32.4／34.6／36.9 秒）；第 3 下打北邊集合的 6 人（實戰 6 場都是 6 人一起吃） */
  [570.3,572.5,574.8].forEach((t,i)=>tl.add({k:'v',t:T(t)-.7,d:.7,from:'bj',to:['MT','ST',S.cry[0]][i],arc:90,r:20,col:'#d4582a',grp:i===2?1:0}));
  /* 時空潛行 debuff → 以真心終點為 12 點：9 點＝兩坦＋集團罪、3 點＝其他 */
  tl.cast(T(577),4,N.inc,'至尊亞歷山大');
  for(const r of S.far) tl.add({k:'badge',on:r,s:'禁止',t:T(576.3),d:T(589.1)-T(576.3),col:'#3a8ee0'});
  for(const r of S.agg) tl.add({k:'badge',on:r,s:'加重罪',t:T(576.3),d:T(589.1)-T(576.3),col:'#d04040'});
  tl.add({k:'badge',on:S.shared,s:'集團罪',t:T(576.3),d:T(589.1)-T(576.3),col:'#d4a000'});
  const nine=['MT','ST',S.shared], three=R8.filter(k=>!nine.includes(k));
  const L=pol(eAbs-90,18), Rr=pol(eAbs+90,18);
  nine.forEach((r,i)=>tl.mv(r,T(582)+i*.2,3,[r2(L[0]+(i-1)*1.2),r2(L[1])]));
  three.forEach((r,i)=>tl.mv(r,T(582)+i*.2,3,[r2(Rr[0]+(i-2)*1.2),r2(Rr[1])]));
  tl.add({k:'te',a:S.far[0],b:S.far[1],t:T(578),d:T(589.1)-T(578),col:'#3a8ee0'});
  tl.add({k:'c',t:T(588.4),d:.8,on:S.shared,r:3.5,share:1,col:'#d4a000'});
  tl.actor(AL(...end,{id:'alE',dir:(eAbs+180)%360,show:[T(588),T(593)]}));
  tl.add({k:'box',t:T(588.6),d:.9,x:end[0],y:end[1],w:7,h:60,rot:eAbs});
  tl.add({k:'box',t:T(588.6),d:.9,x:end[0],y:end[1],w:7,h:60,rot:(eAbs+90)%360});
  /* 十字聖禮後：巡航在中央、正義號在西；3 刀＝H1・H2・禁止 DPS；ST 東牆吃超級跳躍 */
  const blueD=S.far.find(r=>r[0]==='D');
  tl.actor(CC(0,0,{dir:0,show:[T(592),T(599)]}));
  const AFT={H1:[0,-2.2],H2:[0,2.2],[blueD]:[-2.4,0],ST:[18.5,0]};
  for(const r of R8) if(!AFT[r]) AFT[r]=[r2(6.6+R8.indexOf(r)*.15),r2(-1.5+(R8.indexOf(r)%3)*1.2)];
  tl.each(AFT,T(590.6),2.6);
  const sw3=(set===2||set===3)?['H1',blueD,'H2']:['H1','H2',blueD];   /* 先後順序照該場 FFLogs */
  [595.7,596.8,597.8].forEach((t,i)=>tl.add({k:'v',t:T(t)-.6,d:.6,from:'cc',to:sw3[i],arc:90,r:9}));   /* 時間照實戰（時空潛行陣列後 57.8／58.9／59.9 秒） */
  tl.cast(T(594.3),4,N.jump,'殘暴正義號'); tl.add({k:'c',t:T(597.6),d:.7,on:'ST',r:6});
  /* 實戰失誤／紀錄斷訊 → 改成正確站位：[開始秒, 結束秒, x, y] */
  const kfFix=rule?{}:({4:{H1:[[63,64.7,0.1,-2.5]],   /* 第 1 刀時 H1 座標停在西側（斷訊，65 秒才更新到北側）；實戰 D3 沒被第 1 刀打到 */
    H2:[[55,59,-14,-10.3]]}})[set]||{};   /* 實戰 H2 跟坦克站到 9 點吃了集團罪（4 人分攤）→ 依打法站 3 點 */
  return done({id:'tea-p3-inception',kfFix,title:N.inception,init,tl,
    steps:[
      {d:T(551.5),n:N.inception+' 讀條',cap:`亞歷山大消失後出現在北或南（本圖：${g?'南':'北'}），該方向當作臨時北。正義號在西、巡航在東，夏諾雅在對面。\n先打亞歷山大的時間到這裡結束。`,who:[['*','場中']]},
      {d:T(558.4)-T(551.5),n:'綠球・'+N.crystal,cap:`4 顆綠球從場外連線 4 人（本圖：${S.orb.join('・')}）→ 拉到自己的位置附近引爆（綠球碰到別人會直接爆；綠圈不能重疊）。\n審判結晶點另外 4 人（${S.cry.join('・')}）→ 在真心那側（臨時南）排成方形，中間留出讓真心直線通過的通道。`,
       who:[[S.orb.join(','),'拉綠球到西北・東北・西・東'],[S.cry.join(','),'臨時南側排方形放結晶']]},
      {d:T(569)-T(558.4),n:N.heart+'吃結晶',cap:'結晶放完全員往臨時北跑。真心往北移動會碰到 4 個結晶變金色（全員得到英格瑪秘典，P4 要用）。\n真心碰到綠圈 → 團滅（綠圈對玩家無害，可以踩）。',who:[['*','往北跑，避開綠圈']]},
      {d:T(576)-T(569),n:N.flare+' 3 下',cap:'正義號（西）的大火炎放射打最近的 3 人，每人只能吃 1 下。\nMT 第 1 下、ST 第 2 下，第 3 下打北邊集合的其他 6 人（大家一起吃，各吃 1 下）。',who:[['MT','第 1 下'],['ST','第 2 下'],[S.cry[0],'第 3 下'],['*','北邊集合']]},
      {d:T(589.4)-T(576),n:N.inc+'・'+N.sacrament,cap:`亞歷山大會出現在真心的終點，並放十字聖禮。\n以真心終點為 12 點：9 點方向（左）站兩坦＋集團罪（3 人分攤）、3 點方向（右）站其他人。\n禁止（藍線）一人一邊。`,
       who:[['MT,ST,'+S.shared,'9 點方向（集團罪分攤）'],[three.join(','),'3 點方向']]},
      {d:T(600)-T(589.4),n:N.sword+'・'+N.jump,cap:`巡航出現在場中、正義號在西。\n${'H1'} 北・${'H2'} 南・${blueD}（禁止 DPS）西 → 吃 3 刀。\nST 到東邊牆邊吃超級跳躍（跳最遠的人），其他人在巡航和東牆之間。`,
       who:[['H1','巡航北側'],['H2','巡航南側'],[blueD,'巡航西側'],['ST','東牆：超級跳躍'],['*','巡航和東牆之間']]}],
    vary:[`亞歷山大出現在北或南（目前：${g?'南':'北'}；6 場裡 5 場在南）`,`真心終點＝亞歷山大再出現的位置（目前：${['北','北北東','東北','東北東','東','東南東','東南','南南東','南','南南西','西南','西南西','西','西北西','西北','北北西'][Math.round(eAbs/22.5)%16]}）`,'綠球・結晶・debuff 的分配（隨機）'],
    opts:[{id:'set',label:'情形',val:String(set),options:TEA_uniq([...window.TEA_PRESETS.inc.map((x,i)=>[String(i),`亞歷山大在${x.al==='s'?'南':'北'}・真心終點${['北','北北東','東北','東北東','東','東南東','東南','南南東','南','南南西','西南','西南西','西','西北西','西北','北北西'][Math.round(((x.end+(x.al==='s'?0:180))%360)/22.5)%16]}`]),
      ...[22.5,112.5,337.5].map(e=>['r'+e,`亞歷山大在南・真心終點${['北','北北東','東北','東北東','東','東南東','東南','南南東','南','南南西','西南','西南西','西','西北西','西北','北北西'][Math.round(e/22.5)%16]}`])])}]});
}

/* ---------- 次元斷絕陣列（34 固定） ---------- */
function scWormhole(o={}){
  const set=o.set!=null?+o.set:1; const W=window.TEA_PRESETS.wh[set], bjNW=W.bj!=='ne', ns=W.nums, tl=new TL(), T=t=>r2(t-623);
  const num=Object.fromEntries(Object.entries(ns).map(([k,v])=>[v,k]));
  const NW=[-12.8,-13.4],NE=[12.6,-13.4],SW=[-12.7,12.8],SE=[12.5,12.5];
  /* 懺悔區 2 種位置（萌神神）：a＝東北東／西南西、b＝東南東／西北西，距中心約 13 碼 */
  const VA=W.void==='b'?[290,110]:[250,70], VW=pol(VA[0],13), VE=pol(VA[1],13);
  const init=Object.fromEntries(R8.map((k,i)=>[k,pol(i*45,1.4)]));
  tl.actor(AL(0,0,{dir:180,show:[0,T(632)]}));
  tl.cast(T(625.3),4,N.wormhole,'至尊亞歷山大');
  tl.actor(AL(0,22,{id:'alS',dir:0,show:[T(634),T(690)]}));
  const bjP=bjNW?[-15,-15]:[15,-15], ccP=bjNW?[15,-15]:[-15,-15];
  tl.actor(BJ(...bjP,{dir:135,show:[T(634),INF]})); tl.actor(CC(...ccP,{dir:180,show:[T(634),INF]}));
  tl.cast(T(634.7),3,N.lc,'巡航驅逐者');
  for(const k of R8) tl.add({k:'badge',on:k,s:String(ns[k]),t:T(641.7),d:T(666)-T(641.7),col:ns[k]%2?'#3a8ee0':'#d04040'});
  /* 戰輪：全員中央 */
  tl.cast(T(643.5),6,N.chakram,'蒸氣戰輪'); tl.add({k:'tx',t:T(643.5),d:5,x:0,y:-6,s:'全員中央躲戰輪'});
  /* 懺悔區 */
  for(const v of [VW,VE]){tl.add({k:'tw',t:T(645.6),d:T(655.6)-T(645.6),x:v[0],y:v[1],r:6.5,s:'懺悔'});tl.add({k:'tw',t:T(655.6),d:4.1,x:v[0],y:v[1],r:5,s:'懺悔'});tl.add({k:'tw',t:T(659.7),d:4.3,x:v[0],y:v[1],r:3.5,s:'懺悔'})}
  /* 就位 */
  const jump=bjNW?4:3, apocB=bjNW?1:2;
  const START={1:NW,2:NE,3:SW,4:SE,5:[-17,-7.5],6:[17,-7.5],7:[-18.5,-3],8:[18.5,-3]};
  for(let n=1;n<=8;n++) tl.mv(num[n],T(649.2),1.6,START[n]);
  /* 處理順序 */
  const ccAt=(t,pt,dir)=>{tl.mv('cc',T(t)-1.2,.3,pt).turn(T(t)-1.2,dir,.3,'cc')};
  const sw=(n,t,spot,dir)=>{const p=[r2(spot[0]*.86),r2(spot[1]*.86)];ccAt(t,p,dir);tl.add({k:'v',t:T(t)-.7,d:.7,from:'cc',dir,arc:90,r:8});tl.add({k:'mk',s:n+' 號',t:T(t)-1.6,d:1.6,on:num[n],col:'#3a8ee0'})};
  const ch=(n,t,to)=>{tl.add({k:'box',t:T(t)-.8,d:.8,from:'cc',toward:num[n],w:5,h:44,front:1});tl.add({k:'mk',s:n+' 號',t:T(t)-1.6,d:1.6,on:num[n],col:'#d04040'})};
  sw(1,650.9,NW,315); ch(2,652.4); sw(3,655.2,SW,225); ch(4,656.7); sw(5,659.5,NW,315); ch(6,660.8); sw(7,663.6,SW,225); ch(8,665.1);
  /* 超級跳躍 → 離正義號最遠的 3／4 號；末世宣言由 1／2 號引導 */
  tl.cast(T(647.9),3,N.jump,'殘暴正義號');
  const bjLand=TEA_kfAt('tea-p3-wormhole',set,num[jump],T(650.6))||(bjNW?SE:SW);   /* 正義號落在超級跳躍目標身上 */
  tl.mv('bj',T(650.6),.4,bjLand); tl.add({k:'c',t:T(650.4),d:.6,on:num[jump],r:6});
    /* 實戰 6 場：正義號從角落朝場中心（往對角）固定放，射程不到 34 碼（對角場邊 34 碼外的人沒被打到） */
  {const b=bjLand; tl.add({k:'v',t:T(653.3),d:5.6,from:'bj',dir:(Math.atan2(-b[0],b[1])*180/Math.PI+360)%360,arc:40,r:30,col:'#d4582a'});}
  tl.mv(num[jump],T(651.3),1,bjNW?[14.6,14.4]:[-14.6,14.4]);
  /* 十字聖禮（亞歷山大在南） */
  tl.cast(T(651.9),6,N.sacrament,'至尊亞歷山大');
  tl.add({k:'box',t:T(657.2),d:.9,x:0,y:22,w:7,h:60,rot:0}); tl.add({k:'box',t:T(657.2),d:.9,x:0,y:20,w:7,h:60,rot:90});
  /* 踩懺悔區：西 5→7→1、東 6→8→2 */
  const soak=(n,t,v)=>tl.mv(num[n],T(t)-1.8,1.4,v);
  soak(5,655.6,VW); soak(6,655.6,VE); tl.mv(num[5],T(656),2.2,NW); tl.mv(num[6],T(656),2.2,NE);
  soak(7,659.7,VW); soak(8,659.7,VE); tl.mv(num[7],T(660.1),2.2,SW); tl.mv(num[8],T(660.1),2.2,SE);
  tl.mv(num[1],T(660),2.2,VW); tl.mv(num[2],T(660),2.2,VE);
  /* 3・4 號處理完回中；最後全員回中 */
  tl.walk(num[3],T(656),2.6,[[-18,4],[-6,4]]); tl.walk(num[4],T(657.5),2.6,[[18,6],[6,4]]);
  tl.mv(num[jump===4?3:4],T(661),1,[0,4]);
  tl.each(Object.fromEntries(R8.map((k,i)=>[k,pol(i*45,1.6)])),T(666.4),2.4);
  tl.cast(T(665.5),4.5,N.inciner,'至尊亞歷山大'); tl.add({k:'c',t:T(669.4),d:.8,x:0,y:0,r:4,share:1});
  /* 計數：北＝兩坦＋1、南＝兩補＋1、其他 2 人在外（第 3 人照該場實際站位，各隊規則不同；沒有資料時用 D1／D4） */
  const kq=r=>TEA_kfAt('tea-p3-wormhole',set,r,T(674.9)), DD=['D1','D2','D3','D4'];
  const near=(c,ex)=>{const q=kq(c); if(!q) return null; const L=DD.filter(r=>r!==ex&&kq(r)).sort((a,b)=>Math.hypot(kq(a)[0]-q[0],kq(a)[1]-q[1])-Math.hypot(kq(b)[0]-q[0],kq(b)[1]-q[1])); return L[0]||null;};
  const eN=near('MT')||'D1', eS=near('H1',eN)||'D4', eO=DD.filter(r=>r!==eN&&r!==eS);
  const ENU={MT:[0,-7.2],ST:[-0.6,-8.4],D1:[0.8,-6.6],H1:[-0.5,6.7],H2:[0.8,7],D4:[0,5.6],D2:[-7,-1.6],D3:[-7,1.6]};
  tl.each(ENU,T(671),2.2);
  for(const m of ['MT','H1']) tl.add({k:'c',t:T(673.4),d:1.5,on:m,r:4,ghost:1,col:'#e0b000',grp:1});
  tl.cast(T(678.9),4,N.holy,'至尊亞歷山大'); rw(tl,T(682.9),1); rw(tl,T(690),1);
  tl.each({H1:[-1,7],H2:[1,7],D1:[-2,8.5],D2:[2,8.5],D3:[-1,10],D4:[1,10]},T(676),2);
  const posTxt={1:'西北紅圈',2:'東北紅圈',3:'西南紅圈',4:'東南紅圈',5:'西北（偏西）',6:'東北（偏東）',7:'西',8:'東'};
  const kfFix=({0:{D2:[[27,32.5,-18.5,-3]]},   /* 7 號 D2 在 FFLogs 斷訊（座標停在場中）→ 依打法在西側待命（不進懺悔區、末世宣言照不到） */
    4:{ST:[[44.5,47.5,-2.8,0.3]]},   /* 實戰 ST 太晚回中沒吃到淨化射線分攤（只有 7 人）→ 依打法 8 人分攤 */
    5:{D2:[[41.5,42.5,-14.5,5.5]]}})[set]||{};   /* 7 號吃完劍後貼在巡航身旁；實戰沒被 8 號衝鋒打到 → 往北退出衝鋒路線 */
  /* 懺悔區判定：5・6 → 7・8 → 1・2（西奇數、東偶數），判定時只有該踩的人在圈內 */
  const kfZone=[[6.5,5,6],[5,7,8],[3.5,1,2]].flatMap(([r,w,e],j)=>{const tt=[T(655.6),T(659.7),T(664)][j];return [{x:VW[0],y:VW[1],r,t:r2(tt-.05),soak:[num[w]]},{x:VE[0],y:VE[1],r,t:r2(tt-.05),soak:[num[e]]}]});
  return done({id:'tea-p3-wormhole',kfFix,kfZone,title:N.wormhole+'（34 固定）',init,tl,
    steps:[
      {d:T(641.7),n:N.wormhole+'・'+N.lc,cap:`亞歷山大固定出現在南邊。正義號和巡航在北邊的兩個斜角（本圖：正義號在${bjNW?'西北':'東北'}）。\n限制器減檔：1～8 號點名（奇數＝阿爾法之劍、偶數＝衝鋒）。`,who:[['*','場中']]},
      {d:T(649.2)-T(641.7),n:N.chakram+'・'+N.void,cap:'系統連接 → 戰輪光束 → 全員在場中躲。\n東西兩邊出現懺悔區（生成後第 10・14・18 秒判定，每次都要有人在裡面，否則團滅；越來越小）。',who:[['*','場中躲戰輪，記住號碼']]},
      {d:T(654)-T(649.2),n:'1・2 號・'+N.jump,cap:`34 固定：1 西北、2 東北、3 西南、4 東南的紅圈；5・7 在西側、6・8 在東側待命。\n超級跳躍跳離正義號最遠的人＝${jump} 號（3・4 號都要會引導）。\n末世宣言從跳躍落點打最遠的人 → ${apocB} 號留在紅圈上引導，結束前不要動。`,
       who:[[num[1],'1 號：西北紅圈，面外吃劍'],[num[2],'2 號：東北紅圈吃衝鋒'],[num[jump],jump+' 號：吃超級跳躍後往外移'],[num[apocB],'引導末世宣言（不要動）']]},
      {d:T(658)-T(654),n:'3・4 號・'+N.sacrament,cap:'3 號西南吃劍（面外、防擊退）、4 號東南吃衝鋒。\n十字聖禮從亞歷山大（南）放十字：一條貼南側東西向、一條南北向穿過場中。\n5・6 號踩第 1 次懺悔區（西 5、東 6）後馬上沿外圈到北邊紅圈。',
       who:[[num[3],'西南：劍'],[num[4],'東南：衝鋒'],[num[5],'西懺悔區 → 西北紅圈'],[num[6],'東懺悔區 → 東北紅圈']]},
      {d:T(662)-T(658),n:'5・6 號',cap:'5 號西北吃劍、6 號東北吃衝鋒。\n7・8 號踩第 2 次懺悔區（西 7、東 8）後往南到紅圈。\n1・2 號引導完末世宣言 → 從外圈繞到懺悔區準備第 3 次。',
       who:[[num[5],'西北：劍'],[num[6],'東北：衝鋒'],[num[7],'西懺悔區 → 西南紅圈'],[num[8],'東懺悔區 → 東南紅圈'],[num[1]+','+num[2],'第 3 次懺悔區']]},
      {d:T(666.4)-T(662),n:'7・8 號',cap:'7 號西南吃劍、8 號東南吃衝鋒；1・2 號踩第 3 次懺悔區（西 1、東 2）。',
       who:[[num[7],'西南：劍'],[num[8],'東南：衝鋒'],[num[1],'西懺悔區'],[num[2],'東懺悔區']]},
      {d:T(673)-T(666.4),n:N.inciner,cap:'導彈齊發（點 2 人計數）→ 淨化射線：全員到中央 8 人分攤，開減傷。',who:[['*','中央分攤']]},
      {d:T(682)-T(673),n:N.enum,cap:`計數：被點的 2 人各自的圈要剛好 3 人。\n北＝兩坦＋${eN}、南＝兩補＋${eS}，${eO.join('・')} 在圈外（被點到時依隊伍規則替換）。`,who:[['MT,ST,'+eN,'北圈'],['H1,H2,'+eS,'南圈'],[eO.join(','),'圈外']]},
      {d:T(694)-T(682),n:N.holy+' ×2',cap:'百萬神聖 2 連（全體）→ 第 1 發前就把 15 秒的減傷開好，才能蓋到第 2 發。',who:[['*','開減傷']]}],
    vary:[`懺悔區位置（目前：${W.void==='b'?'東南東・西北西':'東北東・西南西'}；共 2 種）`,`正義號在西北或東北（目前：${bjNW?'西北 → 跳 4 號、1 號引導末世宣言':'東北 → 跳 3 號、2 號引導末世宣言'}）`,'號碼分配（隨機）'],
    opts:[{id:'set',label:'情形',val:String(set),options:TEA_uniq(window.TEA_PRESETS.wh.map((x,i)=>[String(i),`正義號在${x.bj==='nw'?'西北':'東北'}・懺悔區${x.void==='b'?'東南東／西北西':'東北東／西南西'}`]))}]});
}

function scSummon(){
  const tl=new TL(), T=t=>r2(t-695);
  const init={MT:[0,-7],ST:[3,-7],H1:[-1,7],H2:[1,7],D1:[-2,8.5],D2:[2,8.5],D3:[-1,10],D4:[1,10]};
  tl.cast(T(696.4),3,N.summon,'至尊亞歷山大');
  tl.actor(BJ(-8,-6,{dir:90,show:[T(705),INF]})); tl.actor(CC(8,-6,{dir:270,show:[T(705),INF]}));
  tl.add({k:'tx',t:T(706),d:10,x:0,y:0,s:'正義旋風＋水波 → 打倒兩隻'});
  tl.each({MT:[-8,-9],ST:[8,-9],H1:[-2,2],H2:[2,2],D1:[-6,-3],D2:[6,-3],D3:[-3,4],D4:[3,4]},T(706),2);
  return done({id:'tea-p3-summon',title:N.summon,init,tl,
    steps:[{d:T(700),n:N.summon,cap:'百萬神聖後召喚亞歷山大，進入三體（正義號＋巡航再次登場）。',who:[['*','準備']]},
           {d:T(716)-T(700),n:N.jstorm+'・擊倒',cap:'正義旋風與水波 → 打倒正義號和巡航（約 4:07 前，否則黑暗命運）。\n之後亞歷山大的神聖審判演出 → 進入 P4。',who:[['MT,ST','各拉一隻'],['*','輸出']]}],vary:[]});
}

/* 實戰走位精簡（只動 P3，套在 TEA_applyKF 之後）：
   只在「判定時刻」取實際座標：自己是目標 → 精確（差 0.5 碼就要走）、站在範圍邊 2 碼內 → 差 1.2 碼才走、離很遠 → 差 3 碼以內不動；
   兩個判定時刻之間＝一次直線走到（約 4～7 碼/秒，FFLogs 座標斷訊造成的瞬移也改成正常跑速）。
   之後逐一檢查：直線走的途中（含末世宣言這種持續數秒的範圍）若走進不該吃的範圍、但實戰當下沒在裡面 → 在那個時刻補一個精確點，重算到沒有為止。
   sc.kfAnchor={角色:[秒…],'*':[秒…]} 可另外指定要照實際位置的時刻；sc.kfFix={角色:[[t0,t1,x,y]]} 把實戰失誤的站位改成正確位置。 */
function kfTidy(sc){
  const o=(sc.opts||[]).find(x=>x.id==='set'), K=window.TEA_KF&&window.TEA_KF[sc.id];
  if(!o||!K||!K[+o.val]) return sc;
  const raw=K[+o.val], st=window.TEA_KF_STEP||1, A=sc.kfAnchor||{}, FIX=sc.kfFix||{};
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), ang=(a,b)=>(Math.atan2(b[0]-a[0],-(b[1]-a[1]))*180/Math.PI+360)%360;
  /* 實戰失誤 → 該時段改站正確位置 */
  const fr={}; for(const id in raw){ const q=raw[id]; if(!q) continue; fr[id]=q.map((p,i)=>{const f=(FIX[id]||[]).find(z=>i*st>=z[0]-1e-6&&i*st<=z[1]+1e-6); return f?[f[2],f[3]]:p}); }
  /* 要踩的圈（sc.kfZone=[{x,y,r,t,soak:[角色]}]）：判定時刻踩圈的人一定在圈內、其他人一定在圈外
     （FFLogs 座標約 3 秒一筆，內插的位置會差幾碼；實戰判定只打到該踩的人） */
  const zoneAnc=[], at0=(id,t)=>fr[id][Math.max(0,Math.min(fr[id].length-1,Math.round(t/st)))];
  for(const z of (sc.kfZone||[])) for(const id of R8){ const q=fr[id]; if(!q) continue; const isS=z.soak.includes(id);
    for(let i=Math.round((z.t-.5)/st);i<=Math.round((z.t+.25)/st);i++){ const p=q[i]; if(!p) continue; const dd=d(p,[z.x,z.y]);
      const want=isS?(dd>z.r-.8?z.r-1:null):(dd<z.r+.8?z.r+1:null); if(want==null) continue;
      const u=dd>1e-6?[(p[0]-z.x)/dd,(p[1]-z.y)/dd]:[Math.sign(z.x)||1,0]; q[i]=[r2(z.x+u[0]*want),r2(z.y+u[1]*want)]; }
    if(isS||d(at0(id,z.t),[z.x,z.y])<z.r+3) zoneAnc.push([id,z.t]); }
  const at=(id,t)=>{const q=fr[id];return q&&q[Math.max(0,Math.min(q.length-1,Math.round(t/st)))]};
  const FX=sc.tl.fx.filter(f=>['c','o','v','box'].includes(f.k)&&!f.pv);
  const DS=(id,t)=>U.dirAt(sc,id,t), RP=(id,t)=>at(id,t)||U.posAt(sc,id,t);
  const ids=Object.keys(fr).filter(id=>sc.tl.moves[id]&&fr[id][0]);
  const tgtOf=(f,t)=>{const s=new Set([f.on,f.to,f.toward].filter(Boolean)); for(const m of sc.tl.fx) if(m.k==='mk'&&m.on&&t>=m.t-.3&&t<=m.t+m.d+.3) s.add(m.on); return s;};
  /* 範圍判定（P=座標來源） */
  const inside=(f,t,p,P,D,m=0)=>{ const oo=f.on?P(f.on,t):(f.from?P(f.from,t):(f.x!=null?[f.x,f.y]:null)); if(!oo||!p) return false;
    const dx=p[0]-oo[0],dy=p[1]-oo[1],r=Math.hypot(dx,dy);
    if(f.w!=null){let rot=f.rot||0; if(f.toward){const tp=P(f.toward,t);if(tp)rot=ang(oo,tp)}
      const th=rot*Math.PI/180,fx=Math.sin(th),fy=-Math.cos(th),al=dx*fx+dy*fy,side=Math.abs(dx*fy-dy*fx);
      return f.front?(al>=-m&&al<=f.h+m&&side<=f.w/2+.3+m):(Math.abs(al)<=f.h/2+m&&side<=f.w/2+.3+m);}
    if(f.arc!=null){let dir=f.dir; if(f.to){const tp=P(f.to,t);if(tp)dir=ang(oo,tp)} if(dir==null) dir=D(f.from,t);
      if(m&&r<=m) return true; return r<=f.r+.3+m&&r>.3&&Math.abs(((ang(oo,p)-dir)+540)%360-180)<=f.arc/2+2+(m?Math.asin(Math.min(1,m/r))*180/Math.PI:0);}
    if(f.r0!=null) return r>=f.r0-m&&r<=f.r1+m;
    return r<=f.r+.3+m; };
  const times=f=>{const e=f.t+f.d; if(f.d<=1.2) return [e]; const L=[]; for(let t=f.t+.25;t<e;t+=.5) L.push(r2(t)); L.push(e); return L;};
  /* 每人的判定時刻：[時刻, 容許誤差] */
  const anchors={};
  for(const id of ids){ const L=[[0,0],[(fr[id].length-1)*st,1.3]];
    for(const f of FX){ const t=f.t+f.d, me=at(id,t); if(!me) continue;
      const own=f.on===id||f.to===id||f.from===id||f.toward===id;
      L.push([t,own?.5:inside(f,t,me,RP,DS,2)?1.2:3]); }
    for(const t of (sc.kfPins||[])) L.push([t,.5]);
    for(const t of (A[id]||[])) L.push([t,.5]);
    for(const t of (A['*']||[])) L.push([t,3]);
    for(const z of (FIX[id]||[])) L.push([z[0],.5],[z[1],.5]);
    for(const [k,t] of zoneAnc) if(k===id) L.push([t,.5]);
    anchors[id]=L; }
  const build1=id=>{ const seq=fr[id], n=seq.length, last=n-1, TH={};
    for(const [t,th] of anchors[id]){const i=Math.max(0,Math.min(last,Math.round(t/st)));TH[i]=Math.min(TH[i]??9,th);}
    const idx=Object.keys(TH).map(Number).sort((a,b)=>a-b);
    const mv=[]; let cur=seq[0], pinned=false, init=seq[0];
    for(let h=1;h<idx.length;h++){
      const ia=idx[h-1], ib=idx[h], pb=seq[ib], D=d(cur,pb), prec=TH[ib]<1;
      if(D<(prec?(pinned?TH[ib]:1.5):TH[ib])){
        if(prec&&D>.05){ if(mv.length){const m=mv[mv.length-1];m.pts[m.pts.length-1]=pb;} else init=pb; cur=pb; }
        if(prec) pinned=true; continue; }
      pinned=prec;
      const tol=Math.max(.8,D*.15);
      let arr=ia+1; while(arr<ib&&d(seq[arr],pb)>tol) arr++;
      let dep=arr-1; while(dep>ia&&d(seq[dep],pb)<D-tol) dep--;
      while(dep>ia&&D/((arr-dep)*st)>7) dep--;
      const maxd=Math.ceil((D/4+1)/st); if(arr-dep>maxd) dep=arr-maxd;
      mv.push({t:r2(dep*st),d:r2(Math.max(st,(arr-dep)*st)),pts:[pb]}); cur=pb; }
    sc.init[id]=init; sc.tl.moves[id]=mv; };
  ids.forEach(build1);
  /* 途中誤入範圍 → 補精確點 */
  const P=(id,t)=>U.posAt(sc,id,t);
  for(let round=0;round<7;round++){ let add=0; sc.kfBad=[];
    for(const f of FX){ if(f.share||f.grp||f.self) continue;
      for(const t of times(f)){ const tg=tgtOf(f,t);
        for(const id of ids){ if(!R8.includes(id)||tg.has(id)) continue;
          if(!inside(f,t,P(id,t),P,DS)) continue;
          if(inside(f,t,RP(id,t),RP,DS)){ sc.kfBad.push([id,f.k,t]); continue; }
          anchors[id].push([t,.5]); add++;
          for(const s of [f.from,f.on,f.to,f.toward]) if(s&&anchors[s]) anchors[s].push([t,.5]); } } }
    if(!add) break; ids.forEach(build1); }
  /* 再精簡：2 碼內的小挪動拿掉、間隔 1.5 秒內的兩段合成一次走完；
     條件：每個判定時刻離實際位置不比原本更遠（或在容許誤差內），且不會多吃到任何範圍 */
  const len=(p0,M)=>{let L=0,q=p0;for(const m of M)for(const r of m.pts){L+=d(q,r);q=r}return L;};
  for(const id of ids){ if(!R8.includes(id)) continue;
    const M0=sc.tl.moves[id], p0=sc.init[id], TH={};
    for(const [t,th] of anchors[id]) TH[t]=Math.min(TH[t]??9,th);
    const posM=(M,t)=>U.posAt({init:{x:p0},tl:{moves:{x:M}}},'x',t);
    const dev0={}; for(const t in TH) dev0[t]=d(posM(M0,+t),at(id,+t));
    const hits=M=>{let n=0; for(const f of FX){ if(f.share||f.grp||f.self) continue; for(const t of times(f)){ if(tgtOf(f,t).has(id)) continue;
      const PP=(k,tt)=>k===id?posM(M,tt):P(k,tt); if(inside(f,t,posM(M,t),PP,DS)) n++; } } return n;};
    const h0=hits(M0);
    const ok=M=>{ for(const t in TH){ const e=d(posM(M,+t),at(id,+t)); if(e>Math.max(TH[t],dev0[t]+.2)) return false; } return hits(M)<=h0; };
    let M=M0.map(m=>({...m,pts:m.pts.slice()})), ch=true;
    while(ch){ ch=false; let cur=p0;
      for(let i=0;i<M.length&&!ch;i++){ const e=M[i].pts[M[i].pts.length-1];
        if(d(cur,e)<2){ const M2=M.slice(0,i).concat(M.slice(i+1)); if(ok(M2)){M=M2;ch=true;} } cur=e; }
      for(let i=0;i+1<M.length&&!ch;i++){ const a=M[i],b=M[i+1]; if(b.t-(a.t+a.d)>1.5) continue;
        const s0=i?M[i-1].pts[M[i-1].pts.length-1]:p0, pts=[b.pts[b.pts.length-1]], span=r2(b.t+b.d-a.t), L=d(s0,pts[0]);
        const df=r2(Math.min(span,Math.max(st,L/6)));
        for(const m of [{t:a.t,d:span},{t:r2(b.t+b.d-df),d:df},{t:a.t,d:df}]){ const M2=[...M.slice(0,i),{...m,pts},...M.slice(i+2)]; if(ok(M2)){M=M2;ch=true;break;} } } }
    sc.tl.moves[id]=M; }
  return sc;
}

function build(opts){
  const g=id=>opts[id]||{};
  const SC={};
  SC['tea-p3-stasis']=scStasis(g('tea-p3-stasis'));
  SC['tea-p3-inception']=scInception(g('tea-p3-inception'));
  SC['tea-p3-wormhole']=scWormhole(g('tea-p3-wormhole'));
  SC['tea-p3-summon']=scSummon();
  for(const k in SC) if(window.TEA_applyKF){ window.TEA_applyKF(SC[k]); kfTidy(SC[k]); }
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
 {id:'tea-p3-inc',t:at(581),n:N.inc+'・'+N.sacrament,sc:'tea-p3-inception',st:4},
 {id:'tea-p3-jump',t:at(595.3),n:N.sword+'・'+N.jump,sc:'tea-p3-inception',st:5},
 {id:'tea-p3-heat-2',t:at(610.9),n:N.heat+'・'+N.spear,tag:'tank',sc:'tea-p3-inception',st:5,note:'MT 吃（ST 已用過無敵）'},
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
