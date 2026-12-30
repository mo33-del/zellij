'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {ProductCard} from './CatalogCards';
import Icon from './Icon';
import {FILTERS} from '../lib/fountains';
import {formatPrice,productUrl,productImage} from '../lib/catalogue';
import {whatsappUrl} from '../lib/site';

const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const FAV_KEY='zf-favoris';
const readFavs=()=>{try{return JSON.parse(localStorage.getItem(FAV_KEY)||'[]');}catch{return [];}};
const label=(list,id)=>(list.find(x=>x[0]===id)||[,id])[1];

// Catalogue : recherche (nom ou référence ZF), filtres couleur / style / forme, tri, favoris et comparaison.
export default function CatalogGrid({products}){
 const [search,setSearch]=useState('');
 const [colors,setColors]=useState([]);
 const [style,setStyle]=useState('');
 const [shape,setShape]=useState('');
 const [onlyFavs,setOnlyFavs]=useState(false);
 const [sort,setSort]=useState('selection');
 const [favs,setFavs]=useState([]);
 const [compare,setCompare]=useState([]);
 const [showCompare,setShowCompare]=useState(false);
 const [toast,setToast]=useState('');
 useEffect(()=>{setFavs(readFavs());},[]);
 const samePrice=new Set(products.map(p=>p.price)).size<=1;
 const toggleFav=p=>{
  const next=favs.includes(p.id)?favs.filter(x=>x!==p.id):[...favs,p.id];
  setFavs(next);try{localStorage.setItem(FAV_KEY,JSON.stringify(next));}catch{}
  setToast(favs.includes(p.id)?p.name+' retirée des favoris':p.name+' ajoutée aux favoris');
  setTimeout(()=>setToast(''),2200);
 };
 const toggleCompare=p=>setCompare(c=>c.includes(p.id)?c.filter(x=>x!==p.id):c.length>=3?c:[...c,p.id]);
 const toggleColor=c=>setColors(cs=>cs.includes(c)?cs.filter(x=>x!==c):[...cs,c]);
 const reset=()=>{setSearch('');setColors([]);setStyle('');setShape('');setOnlyFavs(false);setSort('selection');};
 const active=search||colors.length||style||shape||onlyFavs;
 const list=useMemo(()=>{
  const q=normalize(search).replace(/\s+/g,'');
  let items=products.filter(p=>{
   if(q&&!normalize(p.name+p.id+p.id.replace('-','')+p.finish+(p.motif||'')).replace(/\s+/g,'').includes(q))return false;
   if(colors.length&&!colors.every(c=>(p.colors||[]).includes(c)))return false;
   if(style&&p.style!==style)return false;
   if(shape==='sans-robinet'?p.tap!==false:shape&&p.shape!==shape)return false;
   if(onlyFavs&&!favs.includes(p.id))return false;
   return true;
  });
  if(sort==='name')items=[...items].sort((a,b)=>a.name.localeCompare(b.name,'fr'));
  if(sort==='ref')items=[...items].sort((a,b)=>a.id.localeCompare(b.id));
  if(sort==='price-asc')items=[...items].sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
  return items;
 },[products,search,colors,style,shape,onlyFavs,favs,sort]);
 const compared=compare.map(id=>products.find(p=>p.id===id)).filter(Boolean);
 const compareMsg='Bonjour Zellij Fassi, j’hésite entre ces modèles :\n'+compared.map(p=>'• '+p.name+' (réf. '+p.id+')').join('\n');
 return <div className="catalog-browser">
  <div className="catalog-filters" role="region" aria-label="Filtres du catalogue">
   <div className="filter-row">
    <label className="filter-search"><span className="sr-only">Rechercher par nom ou référence</span><input type="search" placeholder="Nom ou référence (ex. ZF-047)" value={search} onChange={e=>setSearch(e.target.value)}/></label>
    <select aria-label="Style du motif" value={style} onChange={e=>setStyle(e.target.value)}><option value="">Tous les styles</option>{FILTERS.styles.map(([id,l])=><option key={id} value={id}>{l}</option>)}</select>
    <select aria-label="Forme" value={shape} onChange={e=>setShape(e.target.value)}><option value="">Toutes les formes</option>{FILTERS.shapes.map(([id,l])=><option key={id} value={id}>{l}</option>)}</select>
    <select aria-label="Trier" value={sort} onChange={e=>setSort(e.target.value)}><option value="selection">Notre sélection</option><option value="name">Nom (A → Z)</option><option value="ref">Référence</option>{!samePrice&&<option value="price-asc">Prix croissant</option>}</select>
   </div>
   <div className="filter-colors" role="group" aria-label="Couleurs dominantes">{FILTERS.colors.map(([id,l,bg])=><button key={id} type="button" aria-pressed={colors.includes(id)} onClick={()=>toggleColor(id)}><i style={{background:bg}}/>{l}</button>)}</div>
   <div className="filter-meta"><p aria-live="polite"><strong>{list.length}</strong> modèle{list.length>1?'s':''}{active?' sur '+products.length:''}</p>
    <button type="button" className={'filter-fav'+(onlyFavs?' is-on':'')} aria-pressed={onlyFavs} onClick={()=>setOnlyFavs(v=>!v)}><Icon name="sparkle" size={15}/>Mes favoris ({favs.length})</button>
    {active?<button type="button" className="filter-reset" onClick={reset}>Réinitialiser les filtres</button>:null}
   </div>
  </div>
  <div className="catalog-grid" id="catalogProducts">{list.map(p=><div key={p.id} className="card-wrap">
   <ProductCard product={p}/>
   <div className="card-tools">
    <button type="button" className={'card-fav'+(favs.includes(p.id)?' is-on':'')} aria-pressed={favs.includes(p.id)} aria-label={(favs.includes(p.id)?'Retirer ':'Ajouter ')+p.name+' des favoris'} onClick={()=>toggleFav(p)}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg></button>
    <label className="card-compare"><input type="checkbox" checked={compare.includes(p.id)} disabled={!compare.includes(p.id)&&compare.length>=3} onChange={()=>toggleCompare(p)}/>Comparer</label>
   </div>
  </div>)}</div>
  {!list.length&&<div className="catalog-empty"><p>Aucun modèle ne correspond à ces critères.</p><button type="button" className="button button-outline" onClick={reset}>Réinitialiser les filtres</button></div>}
  {compared.length>0&&<div className="compare-bar" role="region" aria-label="Comparaison">
   <div className="compare-items">{compared.map(p=><span key={p.id}><Image src={productImage(p)} alt="" width={40} height={50}/>{p.id}<button type="button" aria-label={'Retirer '+p.name+' de la comparaison'} onClick={()=>toggleCompare(p)}>×</button></span>)}<small>{compared.length}/3</small></div>
   <button type="button" className="button" disabled={compared.length<2} onClick={()=>setShowCompare(true)}>Comparer {compared.length>1?compared.length+' modèles':''}</button>
  </div>}
  {showCompare&&<div className="compare-dialog" role="dialog" aria-modal="true" aria-label="Comparaison des modèles" onKeyDown={e=>e.key==='Escape'&&setShowCompare(false)}>
   <div className="compare-panel">
    <div className="compare-head"><h2>Comparer les modèles</h2><button type="button" className="compare-close" aria-label="Fermer" onClick={()=>setShowCompare(false)} autoFocus>×</button></div>
    <div className="compare-table-wrap"><table className="guide-table compare-table"><thead><tr><th scope="col">Modèle</th>{compared.map(p=><th key={p.id} scope="col"><Image src={productImage(p)} alt={p.name} width={120} height={150}/><Link href={productUrl(p)}>{p.name}</Link></th>)}</tr></thead>
     <tbody>{[['Référence',p=>p.id],['Couleurs',p=>p.finish],['Motif',p=>p.motif],['Style',p=>label(FILTERS.styles,p.style)],['Forme',p=>label(FILTERS.shapes,p.shape)+(p.tap===false?', sans robinet':'')],['Dimensions standard',p=>p.size],['Prix standard',p=>formatPrice(p.price)],['Support','Ciment ou résine']].map(([l,f])=><tr key={l}><th scope="row">{l}</th>{compared.map(p=><td key={p.id}>{typeof f==='function'?f(p):f}</td>)}</tr>)}</tbody></table></div>
    <a className="button button-whatsapp" href={whatsappUrl(compareMsg)} target="_blank" rel="noopener" data-track="whatsapp_compare"><Icon name="whatsapp"/>Demander conseil sur ces modèles</a>
   </div>
  </div>}
  {toast&&<div className="fav-toast" role="status">{toast}</div>}
 </div>;
}
