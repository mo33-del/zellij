'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
import ZelligePattern from './ZelligePattern';
import {Preview} from './FountainConfigurator';
import {GLAZES,GLAZE_FAMILY_LIST,glazeByName,resolvePalette} from '../lib/glazes';
import {whatsappUrl} from '../lib/site';

// Studio de palette : le client compose les couleurs de sa fontaine, les voit appliquées en direct,
// puis transmet sa palette (références fournisseur) sur WhatsApp. Aucun échantillon n’est envoyé.
const ROLES=[['frame','Encadrement'],['archBg','Fond'],['archStar','Motif'],['archAccent','Accents'],['basin','Bassin']];
const START=resolvePalette({frame:'#282D7F',archBg:'#E8E6E3',archStar:'#282D7F',archAccent:'#F8BD5C',basin:'#282D7F'});
const IDEAS=[
 ['Médina',{frame:'#282D7F',archBg:'#E8E6E3',archStar:'#282D7F',archAccent:'#F8BD5C',basin:'#282D7F'}],
 ['Émeraude',{frame:'#205A3C',archBg:'#E8E6E3',archStar:'#205A3C',archAccent:'#8CC3C3',basin:'#205A3C'}],
 ['Kasbah',{frame:'#644224',archBg:'#E0CAA4',archStar:'#BD5630',archAccent:'#F8BD5C',basin:'#644224'}],
 ['Lagon',{frame:'#228D98',archBg:'#E8E6E3',archStar:'#282D7F',archAccent:'#F8BD5C',basin:'#228D98'}],
 ['Graphique',{frame:'#101111',archBg:'#E8E6E3',archStar:'#101111',archAccent:'#CB3334',basin:'#101111'}],
 ['Sable',{frame:'#CCB19B',archBg:'#E8E6E3',archStar:'#CBA069',archAccent:'#F8BD5C',basin:'#CCB19B'}]
].map(([n,p])=>[n,resolvePalette(p)]);

export default function NuancierExplorer(){
 const [palette,setPalette]=useState(START);
 const [role,setRole]=useState('frame');
 const [query,setQuery]=useState('');
 const hex=n=>glazeByName(n)[2];
 const hexes=useMemo(()=>Object.fromEntries(Object.entries(palette).map(([k,v])=>[k,hex(v)])),[palette]);
 const q=query.trim().toLowerCase();
 const roleLabel=ROLES.find(r=>r[0]===role)[1];
 const pick=name=>{setPalette(p=>({...p,[role]:name}));const i=ROLES.findIndex(r=>r[0]===role);if(i<ROLES.length-1)setRole(ROLES[i+1][0]);};
 const message='Bonjour Zellij Fassi, voici la palette souhaitée pour ma fontaine :\n'+ROLES.map(([k,l])=>{const [n,c,h]=glazeByName(palette[k]);return '• '+l+' : réf. '+c+' ('+n+', '+h+')';}).join('\n')+'\nPouvez-vous me proposer un modèle et un devis ?';
 return <div className="pal">
  <div className="pal-stage">
   <div className="pal-preview">
    <div className="pal-fountain"><Preview c={hexes} w={80} h={120} zone={role} onZone={setRole}/></div>
    <div className="pal-pattern"><ZelligePattern id="pal-pattern" colors={{bg:hexes.archBg,star:hexes.archStar,accent:hexes.archAccent,line:hexes.frame}} size={52} label="Motif zellige dans votre palette"/></div>
   </div>
   <p className="pal-note"><Icon name="sparkle" size={14}/>Aperçu numérique indicatif : la teinte réelle de chaque émail est confirmée avec vous avant fabrication.</p>
  </div>
  <div className="pal-panel">
   <section aria-labelledby="pal-roles"><h2 id="pal-roles" className="pal-h">1. Choisissez la partie à colorer</h2>
    <div className="pal-roles" role="tablist">{ROLES.map(([k,l])=>{const [n,c]=glazeByName(palette[k]);return <button key={k} type="button" role="tab" aria-selected={role===k} onClick={()=>setRole(k)}><i style={{background:hex(palette[k])}}/><span><strong>{l}</strong><small>Réf. {c}</small></span></button>;})}</div>
   </section>
   <section aria-labelledby="pal-lib"><div className="pal-lib-head"><h2 id="pal-lib" className="pal-h">2. Choisissez l’émail · {roleLabel}</h2><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Référence (ex. 1042)" aria-label="Rechercher une référence"/></div>
    <div className="pal-library">{GLAZE_FAMILY_LIST.map(([id,title])=>{const list=GLAZES.filter(g=>g[3]===id&&(!q||g[1].toLowerCase().includes(q)||g[0].toLowerCase().includes(q)));if(!list.length)return null;return <div key={id} className="pal-family"><p>{title}</p><div className="pal-swatches">{list.map(([n,c,h])=><button key={c} type="button" className="pal-swatch" aria-pressed={palette[role]===n} title={n} aria-label={n+', référence '+c} onClick={()=>pick(n)}><span style={{background:h}}/><em>{c.replace('Bejmat ','B')}</em></button>)}</div></div>;})}</div>
   </section>
   <section className="pal-ideas" aria-labelledby="pal-ideas"><h2 id="pal-ideas" className="pal-h">Ou partez d’une harmonie</h2>
    <div>{IDEAS.map(([n,p])=><button key={n} type="button" onClick={()=>setPalette(p)}><span>{['frame','archStar','archAccent'].map(k=><i key={k} style={{background:hex(p[k])}}/>)}</span>{n}</button>)}</div>
   </section>
   <section className="pal-summary" aria-labelledby="pal-sum"><h2 id="pal-sum" className="pal-h">Ma palette</h2>
    <ul>{ROLES.map(([k,l])=>{const [n,c,h]=glazeByName(palette[k]);return <li key={k}><i style={{background:h}}/><span>{l}</span><strong>Réf. {c}</strong><small>{n}</small></li>;})}</ul>
    <div className="pal-actions"><a className="button button-whatsapp" href={whatsappUrl(message)} target="_blank" rel="noopener" data-track="whatsapp_nuancier"><Icon name="whatsapp"/>Envoyer ma palette sur WhatsApp</a><Link className="text-link" href="/fontaines">Choisir une fontaine <Icon name="arrow" size={16}/></Link></div>
   </section>
  </div>
 </div>;
}
