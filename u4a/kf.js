/* 選「實戰 k」時，把 8 人（和雙王）的走位換成該場 FFLogs 紀錄的實際座標（每 TEA_KF_STEP 秒一格） */
(function(G){
/* 選項去重：同樣說明文字的情形只留第一個 */
G.TEA_uniq=function(opts){const seen=new Set();return opts.filter(([v,l])=>seen.has(l)?false:(seen.add(l),true));};
/* 取某情境「實戰 k」某人在場景第 t 秒的實際座標（規則版／無資料時回 null），讓地面物件落在實際位置 */
G.TEA_KF_ON=false; /* 2026-12-08 使用者要求走位像麻將一樣乾淨：全部照打法規則畫，不再套實戰座標 */
G.TEA_kfAt=function(scid,set,role,t){if(!G.TEA_KF_ON)return null;const K=G.TEA_KF&&G.TEA_KF[scid];if(!K||typeof set!=='number'||isNaN(set))return null;const q=K[set]&&K[set][role];if(!q||!q.length)return null;const st=G.TEA_KF_STEP||1;return q[Math.max(0,Math.min(q.length-1,Math.round(t/st)))]||null;};
/* 把每 st 秒一格的實戰座標整理成「停留點＋一次走到」：
   停留＝連續 ≥ hold 秒都在 hr 碼內（位置用停留期間最後一個判定時刻的實際座標，否則用平均）；
   移動段用 RDP（誤差 eps 碼）留下繞路的轉折點，整段一次走完。 */
G.TEA_kfMoves=function(seq,st,pins=[],opt){ opt=opt||{};
  const hr=opt.hr??1.6, hold=opt.hold??1.5, eps=opt.eps??1.5, n=seq.length;
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), r2=v=>Math.round(v*100)/100;
  /* 1. 停留段 */
  const H=[]; let i=0;
  while(i<n){ let j=i, c=[...seq[i]], k=1;
    while(j+1<n&&d(seq[j+1],c)<=hr){j++;k++;c=[c[0]+(seq[j][0]-c[0])/k,c[1]+(seq[j][1]-c[1])/k];}
    if((j-i)*st>=hold||i===0||j===n-1){ const pin=pins.filter(t=>t>=i*st-1e-6&&t<=j*st+1e-6).pop();
      H.push({a:i,b:j,p:pin!=null?seq[Math.round(pin/st)]:[r2(c[0]),r2(c[1])]}); i=j+1; }
    else i++;
  }
  /* 2. 停留段之間：RDP 留轉折點（判定時刻的點一定留） */
  const keep=new Set(pins.map(t=>Math.round(t/st)));
  const rdp=(a,b,out)=>{ let m=-1,md=-1; const A=seq[a],B=seq[b],L=d(A,B)||1e-9;
    for(let q=a+1;q<b;q++){ const P=seq[q]; const dd=keep.has(q)?1e9:Math.abs((B[0]-A[0])*(A[1]-P[1])-(A[0]-P[0])*(B[1]-A[1]))/L; if(dd>md){md=dd;m=q} }
    if(md>eps){rdp(a,m,out);out.push(m);rdp(m,b,out)} };
  const mv=[]; let cur=H[0].p;
  for(let h=0;h<H.length;h++){
    const S=H[h];
    if(h>0){ const P=H[h-1]; const mid=[]; rdp(P.b,S.a,mid);
      const pts=[...mid.map(q=>seq[q]),S.p].filter((p,ix,arr)=>ix===0?d(p,cur)>.05:d(p,arr[ix-1])>.05);
      if(pts.length) mv.push({t:r2(P.b*st),d:r2(Math.max(st,(S.a-P.b)*st)),pts});
      cur=S.p; }
    else if(d(S.p,seq[0])>.05) mv.push({t:0,d:st,pts:[S.p]});
  }
  return mv;
};
G.TEA_applyKF=function(sc){
  if(!G.TEA_KF_ON) return sc;
  const o=(sc.opts||[]).find(x=>x.id==='set'); const K=G.TEA_KF&&G.TEA_KF[sc.id];
  if(!o||!K||sc.id==='tea-lc'||sc.id.startsWith('tea-p4')) return sc; /* 麻將照 1211 規則畫、P4 照ぬけまる規則畫，不套實戰座標 */ const fr=K[+o.val]; if(!fr) return sc;
  const R=G.UWU.R;
  /* 範圍判定的時間點：這些時刻用實戰座標（實戰在這些時刻沒被打到） */
  const pins=[...new Set(sc.tl.fx.filter(f=>['c','o','v','box','pool'].includes(f.k)&&!f.pv).map(f=>f.k==='pool'?f.t:f.t+f.d))].concat(sc.kfPins||[]).sort((a,b)=>a-b);
  for(const id in fr){
    const seq=fr[id]; if(!seq||!seq[0]) continue;
    if(!R.includes(id)&&id!=='boss'){const a=sc.tl.extra.find(e=>e.id===id); if(!a) continue; a.x=seq[0][0]; a.y=seq[0][1];}
    if(id==='boss'&&!sc.init.boss) continue;
    sc.init[id]=seq[0];
    const st=G.TEA_KF_STEP||1; sc.tl.moves[id]=G.TEA_kfMoves(seq,st,pins,sc.kfOpt&&(sc.kfOpt[id]||sc.kfOpt['*']));
  }
  (sc.vary=sc.vary||[]).push('8 人走位使用實戰紀錄的實際座標，說明文字依打法規則');
  return sc;
};
})(typeof window!=='undefined'?window:globalThis);
