'use client';
import { useMemo,useState } from 'react';
import {ProductCard} from './CatalogCards';
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export default function CatalogGrid({products}){
 const [search,setSearch]=useState('');
 const [sort,setSort]=useState('default');
 const list=useMemo(()=>{
   const q=normalize(search);
   const items=products.filter(p=>normalize(p.name+' '+p.finish).includes(q));
   return sort==='price-asc'?items.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity)):sort==='price-desc'?items.sort((a,b)=>(b.price??-1)-(a.price??-1)):items;
 },[products,search,sort]);
 return <><div className="catalog-toolbar"><span id="productCount">{list.length} produit{list.length===1?'':'s'}</span><div><input type="search" id="catalogSearch" placeholder="Rechercher un produit" aria-label="Rechercher un produit" value={search} onChange={e=>setSearch(e.target.value)}/><select id="sort" aria-label="Trier les produits" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Sélection</option><option value="price-asc">Prix croissants</option><option value="price-desc">Prix décroissants</option></select></div></div><div className="catalog-grid" id="catalogProducts">{list.map(p=><ProductCard key={p.id} product={p}/>)}</div>{!list.length&&<p id="catalogEmpty">Aucun produit correspondant.</p>}</>;
}
