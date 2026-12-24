'use client';
import {useState} from 'react';
import Image from 'next/image';
// focus : point de zoom de la vue « Détail du zellige » (plateau d’une table, cadre d’un miroir…).
export default function ProductGallery({product,category,focus='50% 50%'}){
 const main='/img/products/'+product.slug+'.jpg';
 const images=[
 {src:main,label:'Vue du modèle',alt:product.name+' — illustration du modèle',mode:'full'},
 {src:main,label:'Détail du zellige',alt:'Agrandissement de la texture du modèle '+product.name,mode:'detail'},
 {src:'/img/catalog-'+category.id+'.webp',label:'Autre coloris',alt:'Variante de couleur de la collection '+category.name,mode:'inspiration'}
 ];
 const [selected,setSelected]=useState(0),img=images[selected];
 return <figure className="product-gallery">
 <div className={'gallery-stage gallery-'+img.mode}><Image key={img.mode} src={img.src} alt={img.alt} style={img.mode==='detail'?{transformOrigin:focus}:undefined} width={512} height={512} sizes="(max-width: 850px) 100vw, 55vw" priority={selected===0}/><div className="gallery-indicator">{selected+1} / {images.length}</div><button className="gallery-arrow gallery-prev" aria-label="Image précédente" onClick={()=>setSelected((selected+images.length-1)%images.length)}>‹</button><button className="gallery-arrow gallery-next" aria-label="Image suivante" onClick={()=>setSelected((selected+1)%images.length)}>›</button></div>
 <div className="gallery-thumbnails" aria-label="Vues du produit">{images.map((item,i)=><button key={item.mode} aria-pressed={selected===i} onClick={()=>setSelected(i)} className="gallery-thumb"><span className={'gallery-thumb-image gallery-'+item.mode}><Image src={item.src} alt="" style={item.mode==='detail'?{transformOrigin:focus}:undefined} width={512} height={512} sizes="220px"/></span><span>{item.label}</span></button>)}</div>
 </figure>;
}
