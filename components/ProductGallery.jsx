'use client';
import {useState} from 'react';
export default function ProductGallery({product,category}){
 const main='/img/products/'+product.slug+'.jpg';
 const images=[
 {src:main,label:'Vue du modèle',alt:product.name+' — illustration du modèle',mode:'full'},
 {src:main,label:'Détail du zellige',alt:'Agrandissement de la texture du modèle '+product.name,mode:'detail'},
 {src:'/img/catalog-'+category.id+'.png',label:'Inspiration de collection',alt:'Inspiration de la collection '+category.name,mode:'inspiration'}
 ];
 const [selected,setSelected]=useState(0),img=images[selected];
 return <figure className="product-gallery">
 <div className={'gallery-stage gallery-'+img.mode}><img key={img.mode} src={img.src} alt={img.alt} width="512" height="512" fetchPriority={selected===0?'high':undefined}/><div className="gallery-indicator">{selected+1} / {images.length}</div><button className="gallery-arrow gallery-prev" aria-label="Image précédente" onClick={()=>setSelected((selected+images.length-1)%images.length)}>‹</button><button className="gallery-arrow gallery-next" aria-label="Image suivante" onClick={()=>setSelected((selected+1)%images.length)}>›</button></div>
 <div className="gallery-thumbnails" aria-label="Vues du produit">{images.map((item,i)=><button key={item.mode} aria-pressed={selected===i} onClick={()=>setSelected(i)} className="gallery-thumb"><span className={'gallery-thumb-image gallery-'+item.mode}><img src={item.src} alt="" loading="lazy"/></span><span>{item.label}</span></button>)}</div>
 <figcaption className="caption">Visuels de démonstration. Les détails réels seront confirmés avec le modèle définitif.</figcaption>
 </figure>;
}
