/* 選「實戰 k」時，把 8 人（和雙王）的走位換成該場 FFLogs 紀錄的實際座標（每 1 秒一格） */
(function(G){
/* 選項去重：同樣說明文字的情形只留第一個 */
G.TEA_uniq=function(opts){const seen=new Set();return opts.filter(([v,l])=>seen.has(l)?false:(seen.add(l),true));};
G.TEA_applyKF=function(sc){
  const o=(sc.opts||[]).find(x=>x.id==='set'); const K=G.TEA_KF&&G.TEA_KF[sc.id];
  if(!o||!K||sc.id==='tea-lc') return sc; /* 麻將照 1211 規則畫，不套實戰座標 */ const fr=K[+o.val]; if(!fr) return sc;
  const R=G.UWU.R;
  for(const id in fr){
    const seq=fr[id]; if(!seq||!seq[0]) continue;
    if(!R.includes(id)&&id!=='boss'){const a=sc.tl.extra.find(e=>e.id===id); if(!a) continue; a.x=seq[0][0]; a.y=seq[0][1];}
    if(id==='boss'&&!sc.init.boss) continue;
    sc.init[id]=seq[0];
    sc.tl.moves[id]=seq.slice(1).map((p,i)=>({t:i,d:1,pts:[p]}));
  }
  (sc.vary=sc.vary||[]).push('8 人走位使用實戰紀錄的實際座標（每秒一格），說明文字依打法規則');
  return sc;
};
})(typeof window!=='undefined'?window:globalThis);
