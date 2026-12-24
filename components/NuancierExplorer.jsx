'use client';
import {useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
import ZelligePattern from './ZelligePattern';
import {GLAZES,GLAZE_FAMILY_LIST as GLAZE_FAMILIES,glazeByName,nearestGlaze} from '../lib/glazes';
const DEF={star:nearestGlaze('#282D7F'),accent:nearestGlaze('#F8BD5C'),bg:nearestGlaze('#E8E6E3')};
import {whatsappUrl} from '../lib/site';

// Bords irréguliers d’une tesselle taillée à la main, stables pour un même code.
function tileShape(code){
 let seed=[...code].reduce((a,ch)=>a*31+ch.charCodeAt(0),7);
 const r=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
 const j=()=>(r()*5).toFixed(1);
 return `polygon(${j()}% ${j()}%, ${100-j()}% ${j()}%, ${100-j()}% ${100-j()}%, ${j()}% ${100-j()}%)`;
}
export function GlazeTile({glaze:[name,code,hex,,photo],size}){
 return <span className="glaze-tile" style={{'--g':hex,clipPath:tileShape(code),width:size,height:size,backgroundImage:photo?`url(${photo})`:undefined}} aria-hidden="true"/>;
}

const ROLES=[['star','Étoiles'],['accent','Accents'],['bg','Fond']];
export default function NuancierExplorer(){
 const [picks,setPicks]=useState(DEF);
 const [role,setRole]=useState('star');
 const [selection,setSelection]=useState([DEF.star,DEF.accent,DEF.bg]);
 const hex=n=>glazeByName(n)[2];
 const choose=name=>{
  setPicks(p=>({...p,[role]:name}));
  setSelection(s=>s.includes(name)?s:[...s,name].slice(-8));
 };
 const toggle=name=>setSelection(s=>s.includes(name)?s.filter(x=>x!==name):[...s,name].slice(-8));
 const message='Bonjour Zellij Fassi, je souhaite recevoir des échantillons de ces références :\n'+selection.map(n=>{const [,c,h]=glazeByName(n);return '• Réf. '+c+' — '+n+' ('+h+')';}).join('\n');
 const current=glazeByName(picks[role]);
 return <div className="nuancier">
  <aside className="nuancier-lab" aria-label="Atelier de couleurs">
   <div className="lab-preview"><ZelligePattern id="lab-pattern" colors={{bg:hex(picks.bg),star:hex(picks.star),accent:hex(picks.accent),line:'rgba(0,0,0,.18)'}} size={110} label="Aperçu du motif avec les émaux choisis"/>
    <div className="lab-badge"><GlazeTile glaze={current} size={34}/><span><strong>{current[0]}</strong>Réf. {current[1]} · {current[2]}</span></div>
   </div>
   <div className="lab-roles" role="tablist" aria-label="Partie du motif">{ROLES.map(([k,l])=><button key={k} type="button" role="tab" aria-selected={role===k} onClick={()=>setRole(k)}><i style={{background:hex(picks[k])}}/>{l}</button>)}</div>
   <p className="lab-help">Choisissez une partie du motif, puis cliquez sur un émail du nuancier.</p>
   <div className="lab-selection"><p>Ma sélection d’échantillons <span>({selection.length}/8)</span></p>
    <ul>{selection.map(n=><li key={n}><button type="button" onClick={()=>toggle(n)} aria-label={'Retirer '+n}><GlazeTile glaze={glazeByName(n)} size={22}/>{n}<small>{glazeByName(n)[1]}</small><span aria-hidden="true">×</span></button></li>)}</ul>
    <a className="button button-gold" href={whatsappUrl(message)} target="_blank" rel="noopener" data-track="whatsapp_nuancier"><Icon name="whatsapp"/>Demander ces échantillons</a>
    <Link className="text-link" href="/echantillons">Comment fonctionnent les échantillons <Icon name="arrow" size={16}/></Link>
   </div>
  </aside>
  <div className="nuancier-families">
   {GLAZE_FAMILIES.map(([id,title,txt])=>{const list=GLAZES.filter(g=>g[3]===id);return <section key={id} className="glaze-family" aria-labelledby={'fam-'+id}>
    <div className="glaze-family-head"><h2 id={'fam-'+id}>{title}</h2><p>{txt}</p></div>
    <ul className="glaze-grid">{list.map(g=>{const [n,c,h]=g,active=Object.values(picks).includes(n),sel=selection.includes(n);return <li key={c}><button type="button" className={'glaze-card'+(active?' is-active':'')} onClick={()=>choose(n)} aria-pressed={active} aria-label={n+', code '+c}>
     <GlazeTile glaze={g}/><span className="glaze-meta"><strong>{n}</strong><span>Réf. {c} · {h}</span></span>{sel&&<span className="glaze-check" aria-label="Dans ma sélection"><Icon name="check" size={14}/></span>}
    </button></li>;})}</ul>
   </section>;})}
  </div>
 </div>;
}
