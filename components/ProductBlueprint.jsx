'use client';
import {useState} from 'react';

// Plan coté : silhouette du produit (vue de face + profil), cotes et repère humain, en centimètres.
const VW=560,VH=360,LEFT=74,RIGHT=24,TOP=26,BOTTOM=64,GAP=46,HUMAN_W=46,HUMAN_H=170;
const WALL=['mirror-arch','mirror-round','mirror-rect','panel','panel-round'];
const BASINS=['basin','basin-round','basin-double'];

// Silhouettes en vue de face. Origine : coin bas gauche, y négatif vers le haut.
function Face({o,w,h}){
 const Z='url(#bp-zellige)';
 switch(o){
  case 'arch-fountain':{const a=.1*w,b=.9*w,sp=-.7*h,bh=.32*h;return <>
   <path className="bp-tiles" fill={Z} d={`M${a},${-bh}V${sp}C${a},${-.88*h} ${.36*w},${-.95*h} ${w/2},${-h}C${.64*w},${-.95*h} ${b},${-.88*h} ${b},${sp}V${-bh}Z`}/>
   <path className="bp-line" d={`M${.27*w},${-bh-.04*h}V${-.62*h}C${.27*w},${-.74*h} ${.4*w},${-.8*h} ${w/2},${-.84*h}C${.6*w},${-.8*h} ${.73*w},${-.74*h} ${.73*w},${-.62*h}V${-bh-.04*h}`}/>
   <circle className="bp-line" cx={w/2} cy={-.48*h} r={Math.max(w*.035,2)}/>
   <path className="bp-tiles" fill={Z} d={`M0,${-bh}H${w}V${-.05*h}Q${w},0 ${w-.05*h},0H${.05*h}Q0,0 0,${-.05*h}Z`}/>
   <path className="bp-line" d={`M0,${-bh+.05*h}H${w}`}/>
  </>;}
  case 'garden-fountain':return <>
   <path className="bp-tiles" fill={Z} d={`M0,${-.3*h}H${w}L${.94*w},0H${.06*w}Z`}/>
   <path className="bp-line" d={`M0,${-.25*h}H${w}`}/>
   <path className="bp-tiles" fill={Z} d={`M${.44*w},${-.3*h}H${.56*w}V${-.62*h}H${.44*w}Z`}/>
   <path className="bp-tiles" fill={Z} d={`M${.22*w},${-.72*h}H${.78*w}Q${.7*w},${-.6*h} ${w/2},${-.6*h}Q${.3*w},${-.6*h} ${.22*w},${-.72*h}Z`}/>
   <path className="bp-line" d={`M${.47*w},${-.72*h}V${-.86*h}M${.53*w},${-.72*h}V${-.86*h}M${.38*w},${-.86*h}H${.62*w}Q${.58*w},${-.92*h} ${w/2},${-.92*h}Q${.42*w},${-.92*h} ${.38*w},${-.86*h}M${w/2},${-.92*h}V${-h}`}/>
  </>;
  case 'table':case 'table-round':{const t=Math.max(h*.06,3),lw=Math.max(w*.025,2.5);const legs=o==='table'
   ?`M${.06*w},${-h+t}V0M${.06*w+lw},${-h+t}V0M${.94*w-lw},${-h+t}V0M${.94*w},${-h+t}V0M${.06*w+lw},${-.22*h}H${.94*w-lw}`
   :`M${.2*w},${-h+t}C${.2*w},${-.5*h} ${.08*w},${-.25*h} ${.04*w},0M${.8*w},${-h+t}C${.8*w},${-.5*h} ${.92*w},${-.25*h} ${.96*w},0M${.36*w},${-h+t}C${.36*w},${-.45*h} ${.3*w},${-.2*h} ${.3*w},0M${.64*w},${-h+t}C${.64*w},${-.45*h} ${.7*w},${-.2*h} ${.7*w},0M${.14*w},${-.38*h}Q${w/2},${-.3*h} ${.86*w},${-.38*h}`;
   return <><path className="bp-line bp-metal" d={legs}/><rect className="bp-tiles" fill={Z} x={0} y={-h} width={w} height={t}/></>;}
  case 'basin':return <><rect className="bp-tiles" fill={Z} x={0} y={-h} width={w} height={h}/><path className="bp-line" d={`M${.08*w},${-h}V${-.25*h}H${.92*w}V${-h}`}/></>;
  case 'basin-round':return <><path className="bp-tiles" fill={Z} d={`M0,${-h}H${w}C${w},${-.3*h} ${.8*w},0 ${.62*w},0H${.38*w}C${.2*w},0 0,${-.3*h} 0,${-h}Z`}/><path className="bp-line" d={`M${.03*w},${-.88*h}H${.97*w}`}/></>;
  case 'basin-double':return <><rect className="bp-tiles" fill={Z} x={0} y={-h} width={w} height={h}/><path className="bp-line" d={`M${.05*w},${-h}V${-.3*h}H${.46*w}V${-h}M${.54*w},${-h}V${-.3*h}H${.95*w}V${-h}`}/></>;
  case 'mirror-arch':{const arch=(x0,x1,y0,top)=>`M${x0},${y0}V${top+(x1-x0)*.55}C${x0},${top+(x1-x0)*.2} ${(x0+x1)/2-(x1-x0)*.2},${top+(x1-x0)*.05} ${(x0+x1)/2},${top}C${(x0+x1)/2+(x1-x0)*.2},${top+(x1-x0)*.05} ${x1},${top+(x1-x0)*.2} ${x1},${top+(x1-x0)*.55}V${y0}Z`,f=.14*w;
   return <><path className="bp-tiles" fill={Z} d={arch(0,w,0,-h)}/><path className="bp-glass" d={arch(f,w-f,-f,-h+f*1.4)}/><Glints x0={f} x1={w-f} y0={-f} y1={-h+f*1.4+(w-2*f)*.55}/></>;}
  case 'mirror-round':{const r=w/2;return <><circle className="bp-tiles" fill={Z} cx={r} cy={-r} r={r}/><circle className="bp-glass" cx={r} cy={-r} r={r*.7}/><Glints x0={r*.6} x1={r*1.4} y0={-r*.6} y1={-r*1.4}/></>;}
  case 'mirror-rect':{const f=.12*Math.min(w,h);return <><rect className="bp-tiles" fill={Z} x={0} y={-h} width={w} height={h}/><rect className="bp-glass" x={f} y={-h+f} width={w-2*f} height={h-2*f}/><Glints x0={f} x1={w-f} y0={-f} y1={-h+f}/></>;}
  case 'panel':return <><rect className="bp-tiles" fill={Z} x={0} y={-h} width={w} height={h}/><rect className="bp-line" x={.06*w} y={-h+.06*w} width={w*.88} height={h-.12*w}/><Star cx={w/2} cy={-h/2} r={Math.min(w,h)*.28}/></>;
  case 'panel-round':{const r=w/2;return <><circle className="bp-tiles" fill={Z} cx={r} cy={-r} r={r}/><circle className="bp-line" cx={r} cy={-r} r={r*.86}/><Star cx={r} cy={-r} r={r*.5}/></>;}
  case 'planter-round':return <><path className="bp-tiles" fill={Z} d={`M${.12*w},${-h}H${.88*w}C${1.06*w},${-.7*h} ${w},${-.2*h} ${.78*w},0H${.22*w}C0,${-.2*h} ${-.06*w},${-.7*h} ${.12*w},${-h}Z`}/><path className="bp-line" d={`M${.08*w},${-.9*h}H${.92*w}`}/><Plant x={w/2} y={-h} s={w}/></>;
  case 'pot':return <><path className="bp-tiles" fill={Z} d={`M0,${-h}H${w}V${-.88*h}H${.96*w}V0H${.04*w}V${-.88*h}H0Z`}/><Plant x={w/2} y={-h} s={w}/></>;
  case 'planter-rect':return <><path className="bp-tiles" fill={Z} d={`M0,${-h}H${w}V${-.88*h}H${.97*w}V0H${.03*w}V${-.88*h}H0Z`}/><Plant x={w*.3} y={-h} s={h}/><Plant x={w*.7} y={-h} s={h}/></>;
 }
 return null;
}
// Vue de profil, profondeur d.
function Side({o,d,h}){
 const Z='url(#bp-zellige)';
 if(o==='arch-fountain')return <><rect className="bp-tiles" fill={Z} x={0} y={-h} width={d*.28} height={h}/><path className="bp-tiles" fill={Z} d={`M0,${-.32*h}H${d}V0H0Z`}/><path className="bp-line bp-metal" d={`M${d*.28},${-.48*h}h${d*.18}v${.05*h}`}/></>;
 if(o==='table'){const t=Math.max(h*.06,3);return <><path className="bp-line bp-metal" d={`M${.06*d},${-h+t}V0M${.94*d},${-h+t}V0M${.06*d},${-.22*h}H${.94*d}`}/><rect className="bp-tiles" fill={Z} x={0} y={-h} width={d} height={t}/></>;}
 if(o==='planter-rect')return <path className="bp-tiles" fill={Z} d={`M0,${-h}H${d}V${-.88*h}H${.95*d}V0H${.05*d}V${-.88*h}H0Z`}/>;
 return <rect className="bp-tiles" fill={Z} x={0} y={-h} width={d} height={h}/>;
}
function Glints({x0,x1,y0,y1}){const w=x1-x0,hh=y0-y1;return <path className="bp-glint" d={`M${x0+w*.15},${y0-hh*.35}L${x0+w*.45},${y0-hh*.75}M${x0+w*.3},${y0-hh*.3}L${x0+w*.55},${y0-hh*.62}`}/>;}
function Star({cx,cy,r}){const pts=Array.from({length:16},(_,i)=>{const a=Math.PI/8*i-Math.PI/2,rr=i%2?r*.55:r;return (cx+rr*Math.cos(a))+','+(cy+rr*Math.sin(a));}).join(' ');return <polygon className="bp-star" points={pts}/>;}
function Plant({x,y,s}){const k=s*.5;return <path className="bp-plant" d={`M${x},${y}C${x-k*.1},${y-k*.5} ${x-k*.5},${y-k*.7} ${x-k*.7},${y-k*.6}M${x},${y}C${x+k*.05},${y-k*.6} ${x+k*.4},${y-k*.9} ${x+k*.6},${y-k*.85}M${x},${y}C${x},${y-k*.4} ${x-k*.05},${y-k*.9} ${x+k*.05},${y-k*1.1}`}/>;}
function Human(){return <g className="bp-human"><circle cx={23} cy={-158} r={11}/><path d="M7,-141Q23,-147 39,-141L42,-86L35,-86L33,0L25,0L23,-78L21,0L13,0L11,-86L4,-86Z"/></g>;}

function Cote({x1,y1,x2,y2,label,pos,soft}){
 const v=x1===x2,t=5,ticks=v?`M${x1-t},${y1}H${x1+t}M${x2-t},${y2}H${x2+t}`:`M${x1},${y1-t}V${y1+t}M${x2},${y2-t}V${y2+t}`;
 const tx=pos==='left'?x1-10:pos==='right'?x1+10:(x1+x2)/2,ty=pos==='below'?y1+20:(y1+y2)/2+4;
 return <g className={'bp-cote'+(soft?' bp-cote-soft':'')}><path d={`M${x1},${y1}L${x2},${y2}${ticks}`}/><text x={tx} y={ty} textAnchor={pos==='left'?'end':pos==='right'?'start':'middle'}>{label}</text></g>;
}

export default function ProductBlueprint({dims,name}){
 const {outline:o,w,d,round,kg}=dims,h=dims.h??w;
 const wall=WALL.includes(o),basin=BASINS.includes(o);
 const [unit,setUnit]=useState('cm');
 const [human,setHuman]=useState(Math.max(w,h)>=60);
 const fmt=v=>unit==='cm'?v+' cm':(Math.round(v/2.54*10)/10).toString().replace('.',',')+' in';
 const lift=human?(wall?Math.max(150-h/2,60):basin?82:0):0;
 const side=!round&&d>5;
 const faceW=basin&&human?w+24:w;
 const cmW=faceW+(side?d:0)+(human?HUMAN_W:0),gaps=(side?1:0)+(human?1:0);
 const maxH=Math.max(lift+h,human?HUMAN_H:0);
 const s=Math.min((VW-LEFT-RIGHT-gaps*GAP)/cmW,(VH-TOP-BOTTOM)/maxH);
 const floor=VH-BOTTOM,used=cmW*s+gaps*GAP,start=LEFT+(VW-LEFT-RIGHT-used)/2;
 const faceX=start+(basin&&human?12*s:0),sideX=start+faceW*s+GAP,humanX=start+faceW*s+(side?d*s+GAP:0)+GAP;
 const tile=Math.max(16/s,.5);
 const tr=(x,y=floor-lift*s)=>`translate(${x},${y}) scale(${s})`;
 const rows=[[round?'Diamètre':'Largeur',fmt(w)],[!round||dims.h?'Hauteur':null,dims.h&&fmt(h)],[d>5?'Profondeur':d?'Épaisseur':null,d&&fmt(d)],['Poids indicatif',kg&&kg+' kg']].filter(([l,v])=>l&&v);
 return <figure className="blueprint">
 <div className="bp-head"><dl className="bp-values">{rows.map(([l,v])=><div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
 <div className="bp-tools"><button type="button" className="bp-toggle" aria-pressed={human} onClick={()=>setHuman(v=>!v)}><svg viewBox="0 0 12 20" aria-hidden="true"><circle cx="6" cy="3" r="2.4"/><path d="M2,7Q6,5.6 10,7L10.6,13H8.8L8.4,20H6.6L6,15L5.4,20H3.6L3.2,13H1.4Z"/></svg>Échelle humaine</button>
 <div className="bp-units" role="group" aria-label="Unité">{['cm','in'].map(u=><button key={u} type="button" aria-pressed={unit===u} onClick={()=>setUnit(u)}>{u.toUpperCase()}</button>)}</div></div></div>
 <svg className="bp-svg" viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={'Plan coté de '+name}>
 <defs><pattern id="bp-zellige" width={tile} height={tile} patternUnits="userSpaceOnUse"><rect width={tile} height={tile} className="bp-pat-bg"/><polygon className="bp-pat" points={[0,-.42,.12,-.12,.42,0,.12,.12,0,.42,-.12,.12,-.42,0,-.12,-.12].map((v,i)=>v*tile+tile/2).reduce((a,v,i)=>i%2?a+','+v+' ':a+v,'')}/></pattern></defs>
 <path className="bp-floor" d={`M${LEFT-30},${floor}H${VW-RIGHT+8}`}/>
 {basin&&human&&<g transform={tr(start,floor)}><rect className="bp-counter" x={0} y={-82} width={faceW} height={82}/></g>}
 <g className="bp-obj" transform={tr(faceX)}><Face o={o} w={w} h={h}/></g>
 <Cote x1={faceX-18} y1={floor-lift*s} x2={faceX-18} y2={floor-(lift+h)*s} label={fmt(h)} pos="left"/>
 <Cote x1={faceX} y1={floor-lift*s+16} x2={faceX+w*s} y2={floor-lift*s+16} label={(round?'Ø ':'')+fmt(w)} pos="below"/>
 {lift>0&&<Cote x1={faceX-18} y1={floor} x2={faceX-18} y2={floor-lift*s} label={(wall?'Pose ':'Plan ')+fmt(lift)} pos="left" soft/>}
 <text className="bp-view" x={faceX+w*s/2} y={VH-8} textAnchor="middle">Face</text>
 {side&&<><g className="bp-obj" transform={tr(sideX)}><Side o={o} d={d} h={h}/></g><Cote x1={sideX} y1={floor+16} x2={sideX+d*s} y2={floor+16} label={fmt(d)} pos="below"/><text className="bp-view" x={sideX+d*s/2} y={VH-8} textAnchor="middle">Profil</text></>}
 {human&&<><g transform={tr(humanX,floor)}><Human/></g><text className="bp-view" x={humanX+HUMAN_W*s/2} y={VH-8} textAnchor="middle">{unit==='cm'?'1,70 m':'5′7″'}</text></>}
 </svg>
 <figcaption>Plan indicatif. Chaque pièce peut être réalisée aux dimensions de votre espace.</figcaption>
 </figure>;
}
