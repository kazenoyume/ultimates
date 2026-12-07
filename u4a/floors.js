/* 絕亞場地地板花紋（依萌神神圖解量測：場地半徑 20 碼，0°＝北、順時針）
   wheel：P1・P2（燈泡圈＋8 條輻條）／gear：P3（齒輪漩渦）／seven：P4（7 個大圓） */
(function(G){
const r2=v=>Math.round(v*100)/100;
const pol=(deg,r)=>[r2(Math.sin(deg*Math.PI/180)*r),r2(-Math.cos(deg*Math.PI/180)*r)];
const C=(x,y,r,fill)=>`<circle class="${fill?'ar-fillg':'ar-grid'}" cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}"/>`;
const L=(a,b)=>`<line class="ar-grid" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
const P=pts=>`<path class="ar-grid" d="M${pts.map(p=>p[0]+' '+p[1]).join('L')}"/>`;
/* 以 (cx,cy) 為圓心、半徑 r，角度 a0→a1（0°＝北、順時針）的弧線 */
const arc=(cx,cy,r,a0,a1,n=48)=>{const pts=[];for(let i=0;i<=n;i++){const p=pol(a0+(a1-a0)*i/n,r);pts.push([r2(cx+p[0]),r2(cy+p[1])])}return P(pts)};

function wheel(){
  let h=C(0,0,16.4)+C(0,0,13);
  for(let k=0;k<32;k++){const p=pol(k*11.25,15);h+=C(p[0],p[1],.64,1)}
  for(let k=0;k<8;k++){h+=L(pol(k*45,2),pol(k*45,13));const p=pol(k*45,5.9);h+=C(p[0],p[1],.64,1)}
  return h+C(0,0,2,1);
}

/* P4：中央圓＋7 個大圓（北邊空著放 A 的 U 形凹槽）、圓環、外圈 6 條舌狀紋與成對直線 */
function seven(){
  let h=C(0,0,7.3)+C(0,0,3.7,1);
  const ANG=[45,90,135,180,225,270,315];
  for(const a of ANG){
    const c=pol(a,12); h+=C(c[0],c[1],4.5,1);
    /* 大圓外側往場邊的兩條平行線（距輻射方向 ±3.4） */
    for(const s of [-1,1]){
      const o=3.4*s, u=pol(a,1), n=[-u[1],u[0]];
      const t0=12+Math.sqrt(4.5*4.5-o*o), t1=Math.sqrt(400-o*o);
      h+=L([r2(u[0]*t0+n[0]*o),r2(u[1]*t0+n[1]*o)],[r2(u[0]*t1+n[0]*o),r2(u[1]*t1+n[1]*o)]);
    }
  }
  /* 舌狀紋：從場邊往內的膠囊形 */
  for(const a of [67.5,112.5,157.5,202.5,247.5,292.5]){
    const w=.85, u=pol(a,1), n=[-u[1],u[0]], t0=14.4, t1=Math.sqrt(400-w*w);
    /* 場邊 → 內端，再沿半圓繞回場邊（膠囊形） */
    const pts=[[r2(u[0]*t1+n[0]*w),r2(u[1]*t1+n[1]*w)]];
    for(let i=0;i<=12;i++){const f=Math.PI*i/12;pts.push([r2(u[0]*t0+n[0]*w*Math.cos(f)-u[0]*w*Math.sin(f)),r2(u[1]*t0+n[1]*w*Math.cos(f)-u[1]*w*Math.sin(f))])}
    pts.push([r2(u[0]*t1-n[0]*w),r2(u[1]*t1-n[1]*w)]);
    h+=P(pts);
  }
  /* 北邊 A 的 U 形凹槽：小圓＋兩層 U＋下方半圓 */
  h+=C(0,-15.9,1);
  for(const [w,y] of [[1.7,-13.9],[2.8,-12.9]]){
    const pts=[[-w,-19.9],[-w,y-0]];
    for(let i=0;i<=16;i++){const a=Math.PI*i/16;pts.push([r2(-w*Math.cos(a)),r2(y+w*Math.sin(a)*.55)])}
    pts.push([w,-19.9]); h+=P(pts);
  }
  h+=arc(0,-15.6,5.4,90,270);
  return h;
}

/* P3：外圈 8 個凹口＋小圓＋小點，內部齒輪與漩渦（近似） */
function gear(){
  let h='';
  /* 內邊界：r16.8 的圓，每 45° 被以 r18.3 小圓為中心、半徑 2.6 的凹口切進來 */
  const pts=[];
  for(let d=0;d<=360;d+=.75){
    const u=pol(d,1); let r=16.8;
    for(let k=0;k<8;k++){const c=pol(k*45,18.3),b=u[0]*c[0]+u[1]*c[1],disc=b*b-(18.3*18.3-2.6*2.6);if(b>0&&disc>=0){const t=b-Math.sqrt(disc);if(t>0&&t<r)r=t}}
    pts.push([r2(u[0]*r),r2(u[1]*r)]);
  }
  h+=P(pts);
  for(let k=0;k<8;k++){const p=pol(k*45,18.3);h+=C(p[0],p[1],1.1)}
  for(let k=0;k<32;k++){if(k%4===0)continue;const p=pol(k*11.25,18.75);h+=C(p[0],p[1],.22)}
  /* 西北大齒輪與外弧 */
  h+=C(-7.4,-3.4,5.4)+arc(-7.4,-3.4,7.5,215,80,40);
  /* 中央 */
  h+=C(0,0,2.1)+arc(0,0,3.2,-60,250,40);
  /* 東北 */
  h+=C(3.9,-6.9,2.6)+C(3.9,-6.9,3.6);
  /* 東南漩渦 */
  h+=C(9.4,7,2.1)+arc(9.4,7,4.8,-80,200,40);
  /* 漩渦曲線（近似） */
  h+=arc(4,-14.5,4.5,180,280,20)+arc(-1,-12,6,95,170,20)+arc(14,-6,6,200,290,20);
  h+=arc(10,16,13,250,320,24)+arc(10,16,11.5,250,322,24)+arc(-10,6,4,100,250,20)+arc(-4,9,3,60,200,20);
  return h;
}

G.TEA_FLOORS={wheel,gear,seven};
})(typeof window!=='undefined'?window:globalThis);
