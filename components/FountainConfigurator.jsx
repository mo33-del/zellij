'use client';
import {useMemo,useState} from 'react';
import Icon from './Icon';
import {whatsappUrl,site,formatEur} from '../lib/site';
import {formatPrice} from '../lib/catalogue';

import {GLAZES as ALL,resolvePalette} from '../lib/glazes';
import GlazePicker from './GlazePicker';
// Émaux du nuancier : [nom, code, couleur].
const GLAZES=ALL.map(([n,c,h])=>[n,c,h]);
const ZONES=[['frame','Encadrement'],['archBg','Fond de l’arche'],['archStar','Étoiles'],['archAccent','Accents'],['basin','Bassin']];
const PRESETS={
 'Vert et blanc':resolvePalette({frame:'#205A3C',archBg:'#E8E6E3',archStar:'#205A3C',archAccent:'#8CC3C3',basin:'#205A3C'}),
 'Bleu de Fès':resolvePalette({frame:'#282D7F',archBg:'#E8E6E3',archStar:'#282D7F',archAccent:'#7D94D5',basin:'#282D7F'}),
 'Polychrome':resolvePalette({frame:'#282D7F',archBg:'#E8E6E3',archStar:'#CB3334',archAccent:'#F8BD5C',basin:'#205A3C'}),
 'Turquoise':resolvePalette({frame:'#228D98',archBg:'#E8E6E3',archStar:'#282D7F',archAccent:'#F8BD5C',basin:'#228D98'}),
 'Brun et ocre':resolvePalette({frame:'#644224',archBg:'#E0CAA4',archStar:'#644224',archAccent:'#BD5630',basin:'#644224'}),
 'Naturel':resolvePalette({frame:'#CCB19B',archBg:'#E8E6E3',archStar:'#CCB19B',archAccent:'#CBA069',basin:'#CCB19B'}),
 'Noir et blanc':resolvePalette({frame:'#101111',archBg:'#E8E6E3',archStar:'#101111',archAccent:'#F8BD5C',basin:'#101111'})
};
const glaze=name=>GLAZES.find(g=>g[0]===name)||GLAZES[0];
const code=name=>{const [,c,h]=glaze(name);return 'réf. '+c+' · '+h;};
function initialPreset(finish=''){
 const f=finish.toLowerCase();
 if(f.includes('turquoise'))return 'Turquoise';
 if(f.includes('beige'))return 'Naturel';
 if(f.includes('brun'))return 'Brun et ocre';
 if(f.includes('noir')&&!f.includes('rouge'))return 'Noir et blanc';
 if(f.includes('vert')&&!f.includes('bleu'))return 'Vert et blanc';
 if(f.includes('rouge')||f.includes('multicolore')||f.includes('jaune')||f.includes('orange'))return 'Polychrome';
 if(f.includes('bleu'))return 'Bleu de Fès';
 return 'Polychrome';
}

// Aperçu : panneau à damier, arche outrepassée à motif étoilé, robinet, bassin. Zones cliquables.
export function Preview({c,w,h,zone,onZone}){
 const s=Math.min(340/w,480/h),W=w*s,H=h*s,x=(400-W)/2,y=520-H;
 const panelH=H*.7,b=Math.max(W*.07,12),ix=x+b,iw=W-2*b,iy=y+b;
 const aw=iw*.64,ax=x+(W-aw)/2,top=iy+H*.07,bottom=y+H*.66,sh=top+aw*.7,st=aw*.05;
 // Arche outrepassée (fer à cheval brisé) avec redents aux épaules, comme sur les fontaines de Fès.
 const arch=`M${ax},${bottom}V${sh+st*2}H${ax+st}V${sh+st}H${ax}V${sh}C${ax-aw*.06},${sh-aw*.34} ${ax+aw*.2},${top+aw*.06} ${ax+aw/2},${top}C${ax+aw*.8},${top+aw*.06} ${ax+aw*1.06},${sh-aw*.34} ${ax+aw},${sh}V${sh+st}H${ax+aw-st}V${sh+st*2}H${ax+aw}V${bottom}Z`;
 const bw=W*.82,bx=x+(W-bw)/2,bTop=y+H*.68,bH=H*.32;
 const basin=`M${bx},${bTop}H${bx+bw}V${bTop+bH*.55}Q${bx+bw},${bTop+bH} 200,${bTop+bH}Q${bx},${bTop+bH} ${bx},${bTop+bH*.55}Z`;
 const t=Math.max(W/9,16),archZone=['archBg','archStar','archAccent'].includes(zone);
 const hit=z=>({onClick:()=>onZone(z),style:{cursor:'pointer'}});
 return <svg viewBox="0 0 400 540" className="cfg-svg" role="img" aria-label="Aperçu de la fontaine avec les couleurs choisies. Cliquez sur une partie pour la colorer.">
  <defs>
   <pattern id="cfg-frame" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill={c.archBg}/><rect width="7" height="7" fill={c.frame}/><rect x="7" y="7" width="7" height="7" fill={c.frame}/></pattern>
   <pattern id="cfg-star" width={t} height={t} patternUnits="userSpaceOnUse"><rect width={t} height={t} fill={c.archBg}/>
    <polygon points={Array.from({length:16},(_,i)=>{const a=Math.PI/8*i,r=i%2?t*.2:t*.42;return (t/2+r*Math.cos(a))+','+(t/2+r*Math.sin(a));}).join(' ')} fill={c.archStar}/>
    <circle cx={t/2} cy={t/2} r={t*.09} fill={c.archAccent}/>
    {[[0,0],[t,0],[0,t],[t,t]].map(([px,py],i)=><rect key={i} x={px-t*.09} y={py-t*.09} width={t*.18} height={t*.18} transform={`rotate(45 ${px} ${py})`} fill={c.archAccent}/>)}
   </pattern>
   <pattern id="cfg-basin" width={18} height={22} patternUnits="userSpaceOnUse"><rect width="18" height="22" fill={c.archBg}/><polygon points="9,2 16,7 16,15 9,20 2,15 2,7" fill={c.basin}/></pattern>
   <linearGradient id="cfg-shade" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".18"/><stop offset=".3" stopColor="#000" stopOpacity="0"/><stop offset=".7" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".22"/></linearGradient>
  </defs>
  <ellipse cx="200" cy="524" rx={W*.62} ry="10" fill="#000" opacity=".12"/>
  <g {...hit('frame')}><rect x={x} y={y} width={W} height={panelH} fill="url(#cfg-frame)" rx="2"/><rect x={x+b*.45} y={y+b*.45} width={W-b*.9} height={panelH-b*.9} fill="none" stroke={c.archBg} strokeWidth={b*.18}/></g>
  <rect x={ix} y={iy} width={iw} height={panelH-b} fill={c.archBg} {...hit('archBg')}/>
  <path d={arch} fill="url(#cfg-star)" stroke={c.frame} strokeWidth={Math.max(W*.018,3)} {...hit('archStar')}/>
  <g transform={`translate(200 ${bottom-H*.14})`} pointerEvents="none"><circle r={Math.max(W*.03,6)} fill="#c9a34a" stroke="#8a6a25" strokeWidth="1.5"/><path d={`M0 ${Math.max(W*.03,6)}v${H*.04}`} stroke="#8fb8d8" strokeWidth="2.5" strokeLinecap="round" opacity=".8"/></g>
  <g {...hit('basin')}><path d={basin} fill="url(#cfg-basin)"/><path d={basin} fill="url(#cfg-shade)"/><rect x={bx-4} y={bTop-8} width={bw+8} height="12" rx="6" fill={c.archBg} stroke="#00000022"/></g>
  {/* Zone sélectionnée */}
  <g className="cfg-focus" pointerEvents="none">
   {zone==='frame'&&<rect x={x-5} y={y-5} width={W+10} height={panelH+10} rx="4"/>}
   {archZone&&<path d={arch} transform={`translate(200 ${(top+bottom)/2}) scale(1.05) translate(-200 ${-(top+bottom)/2})`}/>}
   {zone==='basin'&&<path d={basin} transform={`translate(200 ${bTop+bH/2}) scale(1.05) translate(-200 ${-(bTop+bH/2)})`}/>}
  </g>
 </svg>;
}

export default function FountainConfigurator({product}){
 const start=initialPreset(product.finish);
 const [preset,setPreset]=useState(start);
 const [colors,setColors]=useState(()=>({...PRESETS[start]}));
 const [zone,setZone]=useState('frame');
 const [size,setSize]=useState('standard');
 const [w,setW]=useState(80),[h,setH]=useState(120);
 const [qty,setQty]=useState(1),[notes,setNotes]=useState('');
 const [support,setSupport]=useState('Ciment');
 const dims=size==='standard'?{w:80,h:120}:{w:Math.min(Math.max(+w||80,40),300),h:Math.min(Math.max(+h||120,60),300)};
 const hexes=useMemo(()=>Object.fromEntries(Object.entries(colors).map(([k,v])=>[k,glaze(v)[2]])),[colors]);
 const zoneLabel=ZONES.find(z=>z[0]===zone)[1];
 const applyPreset=p=>{setPreset(p);setColors({...PRESETS[p]});};
 const pick=name=>{setColors(cs=>({...cs,[zone]:name}));setPreset('Personnalisé');};
 const summary=[
  'Bonjour Zellij Fassi, je souhaite un devis pour cette configuration :',
  product.name+' (réf. '+product.id+')',
  'Dimensions : '+(size==='standard'?'H 120 × L 80 cm (standard)':'L '+dims.w+' × H '+dims.h+' cm (sur mesure)'),
  'Support : '+support+(support==='Ciment'?' (plus lourd, plus robuste)':' (plus léger)'),'Harmonie : '+preset,
  ...ZONES.map(([k,l])=>'• '+l+' : '+colors[k]+' — '+code(colors[k])),
  'Quantité : '+qty,'Estimation : '+(size==='standard'&&product.price?formatPrice(product.price*qty):'sur devis'),
  'Remarques : '+(notes||'—')
 ].join('\n');
 return <div className="configurator">
  <div className="cfg-stage">
   <div className="cfg-preview"><Preview c={hexes} w={dims.w} h={dims.h} zone={zone} onZone={setZone}/><span className="cfg-dims">L {dims.w} × H {dims.h} cm</span><span className="cfg-hint"><Icon name="hand" size={14}/>Cliquez sur une partie pour la colorer</span></div>
   <p className="cfg-note">Aperçu indicatif. Le dessin exact du motif reste celui du modèle {product.id} ; les couleurs choisies vous seront confirmées par photo de tesselles avant fabrication.</p>
  </div>
  <div className="cfg-panel">
   <section className="cfg-step"><h3><span className="cfg-num">1</span>Taille</h3>
    <div className="segmented"><button type="button" aria-pressed={size==='standard'} onClick={()=>setSize('standard')}>Standard 120 × 80 cm</button><button type="button" aria-pressed={size==='custom'} onClick={()=>setSize('custom')}>Sur mesure</button></div>
    {size==='custom'&&<div className="cfg-dims-inputs"><label>Largeur (cm)<input type="number" min="40" max="300" value={w} onChange={e=>setW(e.target.value)}/></label><label>Hauteur (cm)<input type="number" min="60" max="300" value={h} onChange={e=>setH(e.target.value)}/></label></div>}
   </section>
   <section className="cfg-step"><h3><span className="cfg-num">2</span>Support</h3><div className="cfg-support"><button type="button" aria-pressed={support==='Ciment'} onClick={()=>setSupport('Ciment')}><strong>Ciment</strong><span>Plus lourd, très robuste, idéal en extérieur</span></button><button type="button" aria-pressed={support==='Résine'} onClick={()=>setSupport('Résine')}><strong>Résine</strong><span>Plus légère, pose et transport facilités</span></button></div><p className="cfg-current">Même prix pour les deux supports.</p></section>
   <section className="cfg-step"><div className="cfg-step-head"><h3><span className="cfg-num">3</span>Couleurs</h3><button type="button" className="cfg-reset" onClick={()=>applyPreset(start)}>Couleurs du modèle</button></div>
    <div className="cfg-presets" role="group" aria-label="Harmonies prêtes">{Object.keys(PRESETS).map(p=><button key={p} type="button" aria-pressed={preset===p} onClick={()=>applyPreset(p)}><span className="cfg-preset-dots">{['frame','archStar','archAccent'].map(k=><i key={k} style={{background:glaze(PRESETS[p][k])[2]}}/>)}</span>{p}</button>)}</div>
    <div className="cfg-zones" role="tablist" aria-label="Zone à colorer">{ZONES.map(([k,l])=><button key={k} type="button" role="tab" aria-selected={zone===k} onClick={()=>setZone(k)}><i style={{background:hexes[k]}}/>{l}<small>{glaze(colors[k])[1]}</small></button>)}</div>
    <GlazePicker value={colors[zone]} onPick={pick} label={'Émail pour : '+zoneLabel}/>
    <p className="cfg-current">{zoneLabel} : <strong>{colors[zone]}</strong> <span>{code(colors[zone])}</span></p>
   </section>
   <section className="cfg-step"><h3><span className="cfg-num">4</span>Votre projet</h3>
    <div className="cfg-row"><div className="quantity-stepper"><button type="button" aria-label="Réduire la quantité" disabled={qty<=1} onClick={()=>setQty(q=>q-1)}>−</button><output aria-live="polite">{qty}</output><button type="button" aria-label="Augmenter la quantité" disabled={qty>=20} onClick={()=>setQty(q=>q+1)}>+</button></div>
    <textarea aria-label="Emplacement et remarques" rows={2} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Emplacement, arrivée d’eau, délai souhaité…"/></div>
   </section>
   <div className="cfg-recap"><h3>Votre composition</h3><p className="cfg-estimate"><span>Estimation</span><strong>{size==='standard'&&product.price?formatPrice(product.price*qty):'Sur devis'}</strong>{size==='standard'&&product.price?<small>{formatEur(product.price*qty)} · support {support.toLowerCase()}</small>:<small>Sur mesure : prix selon dimensions</small>}</p><dl>{ZONES.map(([k,l])=><div key={k}><dt><i style={{background:hexes[k]}}/>{l}</dt><dd>{colors[k]} <span>{code(colors[k])}</span></dd></div>)}</dl></div>
   <div className="cfg-actions">
    <a className="button button-whatsapp" href={whatsappUrl(summary)} target="_blank" rel="noopener" data-track="whatsapp_configurator"><Icon name="whatsapp"/>Recevoir mon devis sur WhatsApp</a>
    <div className="request-alt"><a className="text-link" href={'mailto:'+site.email+'?subject='+encodeURIComponent('Devis — '+product.name)+'&body='+encodeURIComponent(summary)}><Icon name="mail" size={15}/>Par email</a><a className="text-link" href={'/contact?produit='+encodeURIComponent(product.name+' ('+product.id+')')}><Icon name="chat" size={15}/>Formulaire</a></div>
    <p className="caption">Devis gratuit et sans engagement, sous 24 h. Les codes couleur sont joints à votre message.</p>
   </div>
  </div>
 </div>;
}
