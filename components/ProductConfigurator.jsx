'use client';
import {useMemo,useState} from 'react';
import Image from 'next/image';
import Icon from './Icon';
import ZelligePattern from './ZelligePattern';
import {glazeByName,glazeCode,resolvePalette} from '../lib/glazes';
import GlazePicker from './GlazePicker';
import {whatsappUrl,site} from '../lib/site';

// Configurateur générique (tables, vasques, miroirs, panneaux, jardinières) : même parcours que les fontaines.
const ZONES=[['main','Couleur principale'],['second','Couleur secondaire'],['accent','Accents'],['bg','Fond']];
const PRESETS={
 'Bleu de Fès':resolvePalette({main:'#282D7F',second:'#7D94D5',accent:'#F8BD5C',bg:'#E8E6E3'}),
 'Émeraude':resolvePalette({main:'#205A3C',second:'#8CC3C3',accent:'#F8BD5C',bg:'#E4DFDA'}),
 'Terres':resolvePalette({main:'#BD5630',second:'#E9C37F',accent:'#644224',bg:'#E0CAA4'}),
 'Turquoise':resolvePalette({main:'#228D98',second:'#282D7F',accent:'#F8BD5C',bg:'#E8E6E3'}),
 'Graphique':resolvePalette({main:'#101111',second:'#B4B2B3',accent:'#CB3334',bg:'#E8E6E3'}),
 'Polychrome':resolvePalette({main:'#282D7F',second:'#205A3C',accent:'#CB3334',bg:'#E8E6E3'})
};
function initialPreset(finish=''){
 const f=finish.toLowerCase();
 if(f.includes('turquoise'))return 'Turquoise';
 if(f.includes('noir'))return 'Graphique';
 if(f.includes('terracotta')||f.includes('ocre')||f.includes('terre'))return 'Terres';
 if(f.includes('vert')&&!f.includes('bleu'))return 'Émeraude';
 if(f.includes('bleu'))return 'Bleu de Fès';
 return 'Polychrome';
}
export default function ProductConfigurator({product,image,standardSize}){
 const start=initialPreset(product.finish);
 const [preset,setPreset]=useState(start);
 const [colors,setColors]=useState(()=>({...PRESETS[start]}));
 const [zone,setZone]=useState('main');
 const [size,setSize]=useState('standard');
 const [dims,setDims]=useState('');
 const [qty,setQty]=useState(1),[notes,setNotes]=useState('');
 const [support,setSupport]=useState('Ciment');
 const hexes=useMemo(()=>Object.fromEntries(Object.entries(colors).map(([k,v])=>[k,glazeByName(v)[2]])),[colors]);
 const zoneLabel=ZONES.find(z=>z[0]===zone)[1];
 const applyPreset=p=>{setPreset(p);setColors({...PRESETS[p]});};
 const pick=n=>{setColors(cs=>({...cs,[zone]:n}));setPreset('Personnalisé');};
 const summary=['Bonjour Zellij Fassi, je souhaite un devis pour cette configuration :',product.name+' (réf. '+product.id+')','Dimensions : '+(size==='standard'?standardSize+' (modèle présenté)':(dims||'à préciser')+' (sur mesure)'),'Support : '+support+(support==='Ciment'?' (plus lourd, plus robuste)':' (plus léger)'),'Harmonie : '+preset,...ZONES.map(([k,l])=>'• '+l+' : '+colors[k]+' — '+glazeCode(colors[k])),'Quantité : '+qty,'Remarques : '+(notes||'—')].join('\n');
 return <div className="configurator">
  <div className="cfg-stage">
   <div className="cfg-preview cfg-preview-product">
    <div className="cfg-photo"><Image src={image} alt={product.name} width={512} height={512} sizes="(max-width: 850px) 100vw, 40vw"/><span className="cfg-dims">{size==='standard'?standardSize:'Sur mesure'}</span></div>
    <div className="cfg-swatch-panel"><ZelligePattern id="cfg-pattern" colors={{bg:hexes.bg,star:hexes.main,accent:hexes.accent,line:hexes.second}} size={88} label="Aperçu du motif dans les couleurs choisies"/><span className="cfg-hint"><Icon name="palette" size={14}/>Votre palette en motif</span></div>
   </div>
   <p className="cfg-note">Aperçu indicatif : le motif illustre votre palette. Le dessin exact reste celui du modèle {product.id} ; les couleurs vous seront confirmées par photo de tesselles avant fabrication.</p>
  </div>
  <div className="cfg-panel">
   <section className="cfg-step"><h3><span className="cfg-num">1</span>Taille</h3>
    <div className="segmented"><button type="button" aria-pressed={size==='standard'} onClick={()=>setSize('standard')}>Modèle {standardSize}</button><button type="button" aria-pressed={size==='custom'} onClick={()=>setSize('custom')}>Sur mesure</button></div>
    {size==='custom'&&<div className="cfg-dims-inputs cfg-dims-single"><label>Dimensions souhaitées<input value={dims} onChange={e=>setDims(e.target.value)} placeholder="Ex. 100 × 60 cm"/></label></div>}
   </section>
   <section className="cfg-step"><h3><span className="cfg-num">2</span>Support</h3><div className="cfg-support"><button type="button" aria-pressed={support==='Ciment'} onClick={()=>setSupport('Ciment')}><strong>Ciment</strong><span>Plus lourd, très robuste, idéal en extérieur</span></button><button type="button" aria-pressed={support==='Résine'} onClick={()=>setSupport('Résine')}><strong>Résine</strong><span>Plus légère, pose et transport facilités</span></button></div><p className="cfg-current">Même prix pour les deux supports.</p></section>
   <section className="cfg-step"><div className="cfg-step-head"><h3><span className="cfg-num">3</span>Couleurs</h3><button type="button" className="cfg-reset" onClick={()=>applyPreset(start)}>Couleurs du modèle</button></div>
    <div className="cfg-presets" role="group" aria-label="Harmonies prêtes">{Object.keys(PRESETS).map(p=><button key={p} type="button" aria-pressed={preset===p} onClick={()=>applyPreset(p)}><span className="cfg-preset-dots">{['main','second','accent'].map(k=><i key={k} style={{background:glazeByName(PRESETS[p][k])[2]}}/>)}</span>{p}</button>)}</div>
    <div className="cfg-zones cfg-zones-4" role="tablist" aria-label="Zone à colorer">{ZONES.map(([k,l])=><button key={k} type="button" role="tab" aria-selected={zone===k} onClick={()=>setZone(k)}><i style={{background:hexes[k]}}/>{l}<small>{glazeByName(colors[k])[1]}</small></button>)}</div>
    <GlazePicker value={colors[zone]} onPick={pick} label={'Émail pour : '+zoneLabel}/>
    <p className="cfg-current">{zoneLabel} : <strong>{colors[zone]}</strong> <span>{glazeCode(colors[zone])}</span></p>
   </section>
   <section className="cfg-step"><h3><span className="cfg-num">4</span>Votre projet</h3>
    <div className="cfg-row"><div className="quantity-stepper"><button type="button" aria-label="Réduire la quantité" disabled={qty<=1} onClick={()=>setQty(q=>q-1)}>−</button><output aria-live="polite">{qty}</output><button type="button" aria-label="Augmenter la quantité" disabled={qty>=50} onClick={()=>setQty(q=>q+1)}>+</button></div>
    <textarea aria-label="Emplacement et remarques" rows={2} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Emplacement, usage, délai souhaité…"/></div>
   </section>
   <div className="cfg-recap"><h3>Votre composition</h3><dl>{ZONES.map(([k,l])=><div key={k}><dt><i style={{background:hexes[k]}}/>{l}</dt><dd>{colors[k]} <span>{glazeCode(colors[k])}</span></dd></div>)}</dl></div>
   <div className="cfg-actions">
    <a className="button button-whatsapp" href={whatsappUrl(summary)} target="_blank" rel="noopener" data-track="whatsapp_configurator"><Icon name="whatsapp"/>Recevoir mon devis sur WhatsApp</a>
    <div className="request-alt"><a className="text-link" href={'mailto:'+site.email+'?subject='+encodeURIComponent('Devis — '+product.name)+'&body='+encodeURIComponent(summary)}><Icon name="mail" size={15}/>Par email</a><a className="text-link" href={'/contact?produit='+encodeURIComponent(product.name+' ('+product.id+')')}><Icon name="chat" size={15}/>Formulaire</a></div>
    <p className="caption">Devis gratuit et sans engagement, sous 24 h. Les codes couleur sont joints à votre message.</p>
   </div>
  </div>
 </div>;
}
