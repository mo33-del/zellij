'use client';
import { useState } from 'react';
import Link from 'next/link';
export default function Header() {
 const [open,setOpen]=useState(false);
 const close=()=>setOpen(false);
 return <header className="site-header" id="header"><div className="shell navigation">
 <Link className="wordmark" href="/" aria-label="Zellij Fassi, accueil" onClick={close}><img className="brand-logo" src="/brand/zellij-fassi-logo.png" alt="Zellij Fassi — Artisanat Marocain" width="1536" height="1024"/></Link>
 <nav id="nav" className={open?'open':undefined} aria-label="Navigation principale">
 <Link href="/catalogue.html?categorie=fontaines" onClick={close}>Fontaines</Link><Link href="/catalogue.html?categorie=tables" onClick={close}>Tables</Link><Link href="/catalogue.html?categorie=vasques" onClick={close}>Vasques</Link><Link href="/#collections" onClick={close}>Décoration</Link><Link href="/#savoir-faire" onClick={close}>Savoir-faire</Link>
 </nav><div className="nav-tools"><Link className="catalog-link" href="/catalogue.html" onClick={close}>Catalogue <span>↗</span></Link><button id="menu" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(v=>!v)}><i/><i/></button></div></div></header>;
}
