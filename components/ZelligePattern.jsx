// Motif zellige original en SVG : étoile à huit branches (khatem) en pavage, croisillons et petites tesselles.
// colors : {bg, star, accent, line}. size : taille d’une tuile en px. Les couleurs s’animent en douceur via CSS.
export default function ZelligePattern({id='zp',colors,size=96,className,label}){
 const {bg,star,accent,line}=colors,t=size,c=t/2;
 const pt=(r,a)=>[c+r*Math.cos(a),c+r*Math.sin(a)];
 const starPts=Array.from({length:16},(_,i)=>pt(i%2?t*.21:t*.4,Math.PI/8*i-Math.PI/8)).map(p=>p.join(',')).join(' ');
 const inner=Array.from({length:8},(_,i)=>pt(t*.13,Math.PI/4*i)).map(p=>p.join(',')).join(' ');
 const kite=(x,y)=>`${x},${y-t*.12} ${x+t*.06},${y} ${x},${y+t*.12} ${x-t*.06},${y}`;
 return <svg className={'zellige-pattern'+(className?' '+className:'')} role={label?'img':undefined} aria-label={label} aria-hidden={label?undefined:true} preserveAspectRatio="xMidYMid slice">
  <defs><pattern id={id} width={t} height={t} patternUnits="userSpaceOnUse">
   <rect width={t} height={t} style={{fill:bg}}/>
   <polygon points={starPts} style={{fill:star,stroke:line}} strokeWidth={t*.018}/>
   <polygon points={inner} style={{fill:accent,stroke:line}} strokeWidth={t*.014}/>
   <circle cx={c} cy={c} r={t*.045} style={{fill:bg}}/>
   {[[0,0],[t,0],[0,t],[t,t]].map(([x,y],i)=><g key={i}><polygon points={kite(x,y)} style={{fill:accent,stroke:line}} strokeWidth={t*.012}/><polygon points={kite(x,y)} transform={`rotate(90 ${x} ${y})`} style={{fill:accent,stroke:line}} strokeWidth={t*.012}/></g>)}
   {[[c,0],[0,c],[t,c],[c,t]].map(([x,y],i)=><rect key={i} x={x-t*.045} y={y-t*.045} width={t*.09} height={t*.09} transform={`rotate(45 ${x} ${y})`} style={{fill:star,stroke:line}} strokeWidth={t*.01}/>)}
  </pattern></defs>
  <rect width="100%" height="100%" fill={`url(#${id})`}/>
 </svg>;
}
