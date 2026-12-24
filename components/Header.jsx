'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import {site,whatsappUrl,quoteMessage} from '../lib/site';
const links=[['/catalogue.html','Catalogue'],['/catalogue.html?categorie=fontaines','Fontaines'],['/catalogue.html?categorie=tables','Tables'],['/catalogue.html?categorie=vasques','Vasques'],['/atelier','L’atelier'],['/guide-zellige','Guide du zellige'],['/contact','Contact']];
export default function Header() {
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 useEffect(()=>{
  document.body.classList.toggle('menu-open',open);
  if(!open)return;
  const onKey=e=>{if(e.key==='Escape')setOpen(false);};
  document.addEventListener('keydown',onKey);
  return ()=>document.removeEventListener('keydown',onKey);
 },[open]);
 return <header className="site-header" id="header"><div className="shell navigation">
 <Link className="wordmark" href="/" aria-label="Zellij Fassi, accueil" onClick={close}><img className="brand-logo" src="/brand/zellij-fassi-logo.webp" alt="Zellij Fassi — Artisanat Marocain" width="480" height="320"/></Link>
 <nav id="nav" className={open?'open':undefined} aria-label="Navigation principale">
 {links.map(([href,label])=><Link key={href} href={href} onClick={close}>{label}</Link>)}
 <div className="nav-mobile-foot"><a className="button button-gold" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_menu" onClick={close}><Icon name="whatsapp"/>Devis gratuit sur WhatsApp</a><a className="nav-mail" href={'mailto:'+site.email}><Icon name="mail" size={16}/>{site.email}</a></div>
 </nav><div className="nav-tools"><a className="button header-cta" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_header"><Icon name="whatsapp"/><span>Devis gratuit</span></a><button id="menu" aria-label={open?'Fermer le menu':'Ouvrir le menu'} aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(v=>!v)}><i/><i/></button></div></div></header>;
}
