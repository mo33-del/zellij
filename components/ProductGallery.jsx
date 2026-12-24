'use client';
import {useState} from 'react';
import Image from 'next/image';
// focus : point de zoom de la vue « Détail du zellige » (plateau d’une table, cadre d’un miroir…).
export default function ProductGallery({product,main,focus='50% 50%',extra,scenes=[],detail}){
 const images=[
 {src:main,label:'Vue du modèle',alt:product.name+' en zellige, '+product.finish.toLowerCase(),mode:'full'},
 ...scenes.map((src,i)=>({src,label:'En situation'+(scenes.length>1?' '+(i+1):''),alt:product.name+' installée dans un patio, vue '+(i+1),mode:'scene'})),
 detail?{src:detail,label:'Détail du zellige',alt:'Gros plan sur le zellige de '+product.name,mode:'closeup'}:{src:main,label:'Détail du zellige',alt:'Détail du zellige de '+product.name,mode:'detail'},
 ...(extra?[{src:extra.src,label:extra.label,alt:extra.alt,mode:'inspiration'}]:[])
 ];
 const [selected,setSelected]=useState(0),img=images[selected];
 return <figure className={'product-gallery'+(product.image?' gallery-portrait':'')}>
 <div className={'gallery-stage gallery-'+img.mode}><Image key={selected} src={img.src} alt={img.alt} style={img.mode==='detail'?{transformOrigin:focus}:undefined} width={512} height={512} sizes="(max-width: 850px) 100vw, 55vw" priority={selected===0}/><div className="gallery-indicator">{selected+1} / {images.length}</div><button className="gallery-arrow gallery-prev" aria-label="Image précédente" onClick={()=>setSelected((selected+images.length-1)%images.length)}>‹</button><button className="gallery-arrow gallery-next" aria-label="Image suivante" onClick={()=>setSelected((selected+1)%images.length)}>›</button></div>
 <div className="gallery-thumbnails" aria-label="Vues du produit" style={{gridTemplateColumns:'repeat('+images.length+',minmax(0,1fr))'}}>{images.map((item,i)=><button key={i} aria-pressed={selected===i} onClick={()=>setSelected(i)} className="gallery-thumb"><span className={'gallery-thumb-image gallery-'+item.mode}><Image src={item.src} alt="" style={item.mode==='detail'?{transformOrigin:focus}:undefined} width={512} height={512} sizes="220px"/></span><span>{item.label}</span></button>)}</div>
 </figure>;
}
