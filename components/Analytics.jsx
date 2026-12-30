'use client';
import {useEffect} from 'react';
import Script from 'next/script';

// Google Tag Manager (conteneur GTM-K9NGWBJL par défaut, remplaçable par NEXT_PUBLIC_GTM_ID ; vide = désactivé)
// et Plausible (sans cookie) si NEXT_PUBLIC_PLAUSIBLE_DOMAIN est défini.
// Chaque élément [data-track] envoie un événement à son clic (ex. whatsapp_header) :
// « zf_click » dans le dataLayer GTM (variable track_name) et événement Plausible.
const gtm=process.env.NEXT_PUBLIC_GTM_ID??'GTM-K9NGWBJL';
const domain=process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
export default function Analytics(){
 useEffect(()=>{
  if(!domain&&!gtm)return;
  const onClick=e=>{
   const el=e.target.closest?.('[data-track]');if(!el)return;
   if(gtm)(window.dataLayer=window.dataLayer||[]).push({event:'zf_click',track_name:el.dataset.track,page_path:location.pathname});
   if(domain)window.plausible?.(el.dataset.track,{props:{page:location.pathname}});
  };
  document.addEventListener('click',onClick);
  return ()=>document.removeEventListener('click',onClick);
 },[]);
 return <>
  {gtm&&<Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');`}</Script>}
  {domain&&<><Script src="https://plausible.io/js/script.tagged-events.js" data-domain={domain} strategy="afterInteractive"/><Script id="plausible-init" strategy="afterInteractive">{'window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}'}</Script></>}
 </>;
}
