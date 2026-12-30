import Link from 'next/link';
import Icon from './Icon';
import {site,socials,whatsappUrl,quoteMessage} from '../lib/site';
export default function Footer(){
 return <footer><div className="shell footer-grid">
 <div><Link className="wordmark footer-mark" href="/"><img className="brand-logo" src="/brand/zellij-fassi-logo.webp" alt="Zellij Fassi — Artisanat Marocain" width="480" height="320"/></Link><p>Fontaines murales en zellige de Fès, fabriquées à la main à Marrakech et livrées au Maroc, en Europe et à l’international.</p>
 <a href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" className="footer-contact" data-track="whatsapp_footer"><Icon name="whatsapp" size={16}/>{site.phoneLabel}</a><a href={'mailto:'+site.email} className="footer-contact"><Icon name="mail" size={16}/>{site.email}</a>
 {socials.length>0&&<p className="footer-socials">{socials.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener me">{s.name}</a>)}</p>}</div>
 <div><h3>Fontaines</h3><Link href="/fontaines">Toutes les fontaines</Link><Link href="/fontaines/fontaine-murale-prestige-or-ocre-vert-bleu-zf-003">Fontaine Prestige</Link><Link href="/fontaines/fontaine-murale-arche-verte-vert-blanc-zf-002">Fontaine Arche verte</Link><Link href="/fontaines/fontaine-murale-palmier-brun-ocre-zf-039">Fontaines Palmier</Link><Link href="/nuancier">Nuancier des émaux</Link></div>
 <div><h3>Zellij Fassi</h3><Link href="/atelier">L’atelier</Link><Link href="/guide-zellige">Guide du zellige</Link><Link href="/blog">Blog</Link><Link href="/professionnels">Professionnels</Link><Link href="/contact">Contact et devis</Link></div>
 <div><h3>Découvrir</h3><Link href="/fontaine-marocaine">Fontaine marocaine</Link><Link href="/fontaine-zellige-sur-mesure">Fontaine sur mesure</Link><Link href="/fontaine-riad">Fontaine pour riad</Link><Link href="/fontaine-jardin">Fontaine de jardin</Link><Link href="/fontaine-murale-exterieure">Fontaine murale extérieure</Link><Link href="/artisan-zellige-marrakech">Artisan zellige Marrakech</Link></div>
 <div><h3>Informations</h3><Link href="/livraison-retours">Livraison et retours</Link><Link href="/cgv">Conditions générales de vente</Link><Link href="/mentions-legales">Mentions légales</Link><Link href="/confidentialite">Confidentialité</Link></div>
 </div><div className="shell footer-bottom"><span>© Zellij Fassi 2026 · Zellige de Fès, fait main à Marrakech</span><a href="#accueil">Retour en haut ↑</a></div></footer>;
}
