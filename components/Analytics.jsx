'use client';
import {useEffect} from 'react';
import Script from 'next/script';

// Mesure d'audience Plausible (sans cookie) : activée si NEXT_PUBLIC_PLAUSIBLE_DOMAIN est défini.
// Chaque élément [data-track] envoie un événement à son clic (ex. whatsapp_header).
const domain=process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
export default function Analytics(){
 useEffect(()=>{
  if(!domain)return;
  const onClick=e=>{const el=e.target.closest?.('[data-track]');if(el)window.plausible?.(el.dataset.track,{props:{page:location.pathname}});};
  document.addEventListener('click',onClick);
  return ()=>document.removeEventListener('click',onClick);
 },[]);
 if(!domain)return null;
 return <><Script src="https://plausible.io/js/script.tagged-events.js" data-domain={domain} strategy="afterInteractive"/><Script id="plausible-init" strategy="afterInteractive">{'window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}'}</Script></>;
}
