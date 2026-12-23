import Link from 'next/link';
import Icon from './Icon';
import {site,whatsappUrl,quoteMessage} from '../lib/site';
export default function Footer(){
 return <footer><div className="shell footer-grid">
 <div><Link className="wordmark footer-mark" href="/"><img className="brand-logo" src="/brand/zellij-fassi-logo.webp" alt="Zellij Fassi — Artisanat Marocain" width="480" height="320"/></Link><p>Fontaines, tables, vasques et décoration en zellige, taillés à la main à Fès et livrés au Maroc, en Europe et à l’international.</p><Link href="/guide-zellige" className="footer-guide">Guide du zellige de Fès →</Link></div>
 <div><h3>Collections</h3><Link href="/catalogue.html?categorie=fontaines">Fontaines</Link><Link href="/catalogue.html?categorie=tables">Tables</Link><Link href="/catalogue.html?categorie=vasques">Vasques</Link></div>
 <div><h3>Décoration</h3><Link href="/catalogue.html?categorie=miroirs">Miroirs</Link><Link href="/catalogue.html?categorie=panneaux">Panneaux décoratifs</Link><Link href="/catalogue.html?categorie=jardinieres">Jardinières</Link></div>
 <div><h3>Contact</h3><a href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" className="footer-contact" data-track="whatsapp_footer"><Icon name="whatsapp" size={16}/>{site.phoneLabel}</a><a href={'mailto:'+site.email} className="footer-contact"><Icon name="mail" size={16}/>{site.email}</a><p>Réponse sous 24 h, du lundi au samedi.</p></div>
 </div><div className="shell footer-bottom"><span>© Zellij Fassi 2026 · Artisanat de Fès</span><a href="#accueil">Retour en haut ↑</a></div></footer>;
}
