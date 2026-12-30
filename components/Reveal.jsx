'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
// Apparition progressive et discrète des sections au défilement (désactivée si « réduire les animations »).
export default function Reveal(){
 const path=usePathname();
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const els=[...document.querySelectorAll('main section.section, main .page-faq, main .dimension-band, main .home-palette, main .heritage, main .atelier-process, main .atelier-split, main .atelier-values, main .atelier-fountains')].filter(el=>el.getBoundingClientRect().top>window.innerHeight*.9);
  els.forEach(el=>el.classList.add('reveal'));
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach(el=>io.observe(el));
  // Sécurité : tout le contenu reste visible même si l’observateur ne se déclenche pas (impression, robots).
  const t=setTimeout(()=>els.forEach(el=>el.classList.add('is-visible')),4000);
  return ()=>{io.disconnect();clearTimeout(t);};
 },[path]);
 return null;
}
