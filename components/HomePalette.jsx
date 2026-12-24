'use client';
import {useState} from 'react';
import Link from 'next/link';
import Icon from './Icon';
import ZelligePattern from './ZelligePattern';
import {glazeByName,nearestGlaze} from '../lib/glazes';

// Section d’accueil compacte : un panneau de motif zellige qui change d’harmonie au survol ou au clic.
const HARMONIES=[
 ['Médina','#282D7F','#F8BD5C','#E8E6E3'],
 ['Émeraude','#205A3C','#8CC3C3','#E4DFDA'],
 ['Kasbah','#BD5630','#E9C37F','#E0CAA4'],
 ['Nuit de Fès','#091031','#228D98','#282D7F'],
 ['Graphique','#101111','#CB3334','#E8E6E3'],
 ['Jardin','#1D3217','#EB9275','#E4DFDA']
].map(([n,...cs])=>[n,...cs.map(nearestGlaze)]);
export default function HomePalette(){
 const [i,setI]=useState(0);
 const [name,star,accent,bg]=HARMONIES[i],hex=n=>glazeByName(n)[2];
 return <section className="home-palette section" aria-labelledby="paletteTitle"><div className="shell home-palette-inner">
  <div className="home-palette-art">
   <ZelligePattern id="home-pattern" colors={{bg:hex(bg),star:hex(star),accent:hex(accent),line:'rgba(0,0,0,.16)'}} size={64} label={'Motif zellige, harmonie '+name}/>
   <span className="home-palette-tag"><strong>{name}</strong>{[star,accent,bg].map(n=><span key={n}><i style={{background:hex(n)}}/>{glazeByName(n)[1]}</span>)}</span>
  </div>
  <div className="home-palette-copy">
   <h2 id="paletteTitle">Vos couleurs, notre zellige</h2>
   <p>Plus de 90 références d’émaux de Fès, une infinité de compositions. Survolez une harmonie pour voir le motif changer.</p>
   <ul className="harmony-list">{HARMONIES.map(([n,...cs],k)=><li key={n}><button type="button" aria-pressed={i===k} onMouseEnter={()=>setI(k)} onFocus={()=>setI(k)} onClick={()=>setI(k)}><span className="harmony-dots">{cs.map(c=><i key={c} style={{background:hex(c)}}/>)}</span>{n}</button></li>)}</ul>
   <div className="actions"><Link href="/nuancier" className="button">Explorer le nuancier<Icon name="arrow" size={16}/></Link><Link href="/echantillons" className="text-link">Recevoir des échantillons <Icon name="arrow" size={16}/></Link></div>
  </div>
 </div></section>;
}
