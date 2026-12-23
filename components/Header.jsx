'use client';
import { useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import {whatsappUrl,quoteMessage} from '../lib/site';
export default function Header() {
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <header className="site-header" id="header"><div className="shell navigation">
 <Link className="wordmark" href="/" aria-label="Zellij Fassi, accueil" onClick={close}><img className="brand-logo" src="/brand/zellij-fassi-logo.webp" alt="Zellij Fassi — Artisanat Marocain" width="480" height="320"/></Link>
 <nav id="nav" className={open?'open':undefined} aria-label="Navigation principale">
 <Link href="/catalogue.html?categorie=fontaines" onClick={close}>Fontaines</Link><Link href="/catalogue.html?categorie=tables" onClick={close}>Tables</Link><Link href="/catalogue.html?categorie=vasques" onClick={close}>Vasques</Link><Link href="/catalogue.html?categorie=miroirs" onClick={close}>Miroirs</Link><Link href="/guide-zellige" onClick={close}>Guide du zellige</Link><Link href="/catalogue.html" onClick={close}>Tout le catalogue</Link>
 </nav><div className="nav-tools"><a className="button header-cta" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_header"><Icon name="whatsapp"/><span>Devis gratuit</span></a><button id="menu" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(v=>!v)}><i/><i/></button></div></div></header>;
}
