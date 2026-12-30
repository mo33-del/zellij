'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import Image from 'next/image';
import Icon from './Icon';
// Galerie produit : miniatures, navigation clavier et tactile, plein écran avec zoom.
// focus : point de zoom de la vue « Détail du zellige » quand aucun gros plan dédié n’existe.
export default function ProductGallery({product,main,focus='50% 50%',extra,scenes=[],detail}){
 const images=[
 {src:main,label:'Vue du modèle',alt:product.name+' en zellige, '+product.finish.toLowerCase(),mode:'full'},
 ...scenes.map(s=>({...s,mode:s.scene?'scene':'view',badge:s.scene?'Mise en situation illustrative':'Perspective indicative'})),
 detail?{src:detail,label:'Détail du zellige',alt:'Médaillon du motif zellige de '+product.name,mode:'closeup'}:{src:main,label:'Détail du zellige',alt:'Détail du zellige de '+product.name,mode:'detail'},
 ...(extra?[{src:extra.src,label:extra.label,alt:extra.alt,mode:'inspiration'}]:[])
 ];
 const [selected,setSelected]=useState(0),img=images[selected];
 const [full,setFull]=useState(false),[zoom,setZoom]=useState(false),[origin,setOrigin]=useState('50% 50%');
 const touch=useRef(null),closeRef=useRef(null);
 const go=useCallback(d=>{setZoom(false);setSelected(s=>(s+d+images.length)%images.length);},[images.length]);
 useEffect(()=>{
  if(!full)return;
  closeRef.current?.focus();
  document.body.classList.add('menu-open');
  const onKey=e=>{if(e.key==='Escape')setFull(false);if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);};
  document.addEventListener('keydown',onKey);
  return ()=>{document.removeEventListener('keydown',onKey);document.body.classList.remove('menu-open');};
 },[full,go]);
 const swipe={
  onTouchStart:e=>{touch.current=e.touches[0].clientX;},
  onTouchEnd:e=>{if(touch.current==null||zoom)return;const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>40)go(dx<0?1:-1);touch.current=null;}
 };
 const toggleZoom=e=>{const r=e.currentTarget.getBoundingClientRect();setOrigin(((e.clientX-r.left)/r.width*100).toFixed(1)+'% '+((e.clientY-r.top)/r.height*100).toFixed(1)+'%');setZoom(z=>!z);};
 return <figure className={'product-gallery'+(product.image?' gallery-portrait':'')}>
 <div className={'gallery-stage gallery-'+img.mode} {...swipe}><Image key={selected} src={img.src} alt={img.alt} style={img.mode==='detail'?{transformOrigin:focus}:undefined} width={512} height={512} sizes="(max-width: 850px) 100vw, 55vw" priority={selected===0}/>
  <div className="gallery-indicator">{selected+1} / {images.length}</div>{img.badge&&<div className="gallery-badge">{img.badge}</div>}
  <button type="button" className="gallery-expand" aria-label="Afficher en plein écran" onClick={()=>setFull(true)}><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg></button>
  <button type="button" className="gallery-arrow gallery-prev" aria-label="Image précédente" onClick={()=>go(-1)}>‹</button><button type="button" className="gallery-arrow gallery-next" aria-label="Image suivante" onClick={()=>go(1)}>›</button></div>
 <div className="gallery-thumbnails" aria-label="Vues du produit" style={{gridTemplateColumns:'repeat('+images.length+',minmax(0,1fr))'}}>{images.map((item,i)=><button type="button" key={i} aria-pressed={selected===i} onClick={()=>{setZoom(false);setSelected(i);}} className="gallery-thumb"><span className={'gallery-thumb-image gallery-'+item.mode}><Image src={item.src} alt="" style={item.mode==='detail'?{transformOrigin:focus}:undefined} width={512} height={512} sizes="220px"/></span><span>{item.label}</span></button>)}</div>
 {full&&<div className="lightbox" role="dialog" aria-modal="true" aria-label={'Galerie plein écran — '+product.name} {...swipe}>
  <div className="lightbox-bar"><span>{img.label} · {selected+1} / {images.length}{img.badge?' · '+img.badge:''}</span><button ref={closeRef} type="button" className="lightbox-close" aria-label="Fermer" onClick={()=>setFull(false)}>×</button></div>
  <div className={'lightbox-stage'+(zoom?' is-zoomed':'')} onClick={toggleZoom} role="button" tabIndex={0} aria-label={zoom?'Dézoomer':'Zoomer'} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setZoom(z=>!z);}}}>
   <Image key={'f'+selected} src={img.src} alt={img.alt} fill sizes="100vw" quality={90} style={{transformOrigin:origin}}/>
  </div>
  <button type="button" className="lightbox-arrow lightbox-prev" aria-label="Image précédente" onClick={()=>go(-1)}>‹</button><button type="button" className="lightbox-arrow lightbox-next" aria-label="Image suivante" onClick={()=>go(1)}>›</button>
  <p className="lightbox-hint">{zoom?'Cliquez pour dézoomer':'Cliquez sur l’image pour zoomer'} · ← → pour naviguer · Échap pour fermer</p>
 </div>}
 </figure>;
}
