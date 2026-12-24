'use client';
import {useEffect,useState} from 'react';
import {GLAZES,GLAZE_FAMILY_LIST,glazeByName} from '../lib/glazes';

// Sélecteur d’émaux par famille (91 références fournisseur) : onglets de famille + pastilles codées.
export default function GlazePicker({value,onPick,label}){
 const current=glazeByName(value);
 const [fam,setFam]=useState(current[3]);
 useEffect(()=>{setFam(glazeByName(value)[3]);},[value]);
 const list=GLAZES.filter(g=>g[3]===fam);
 return <div className="glaze-picker">
  <div className="glaze-fams" role="tablist" aria-label="Familles de couleurs">{GLAZE_FAMILY_LIST.map(([id,t])=>{const sample=GLAZES.filter(g=>g[3]===id);return <button key={id} type="button" role="tab" aria-selected={fam===id} onClick={()=>setFam(id)}><span className="glaze-fam-dots">{[sample[0],sample[Math.floor(sample.length/2)],sample[sample.length-1]].map((g,i)=><i key={i} style={{background:g[2]}}/>)}</span>{t}<small>{sample.length}</small></button>;})}</div>
  <div className="cfg-glazes" role="group" aria-label={label}>{list.map(([n,cd,v])=><button key={cd} type="button" className="cfg-glaze" aria-pressed={value===n} title={n} aria-label={n+', référence '+cd} onClick={()=>onPick(n)}><span style={{background:v}}/><em>{cd.replace('Bejmat ','B')}</em></button>)}</div>
 </div>;
}
