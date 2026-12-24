import Link from 'next/link';
import Icon from './Icon';
import {site,socials,whatsappUrl,quoteMessage} from '../lib/site';
export default function Footer(){
 return <footer><div className="shell footer-grid">
 <div><Link className="wordmark footer-mark" href="/"><img className="brand-logo" src="/brand/zellij-fassi-logo.webp" alt="Zellij Fassi — Artisanat Marocain" width="480" height="320"/></Link><p>Fontaines, tables, vasques et décoration en zellige, taillés à la main à Fès et livrés au Maroc, en Europe et à l’international.</p>
 <a href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" className="footer-contact" data-track="whatsapp_footer"><Icon name="whatsapp" size={16}/>{site.phoneLabel}</a><a href={'mailto:'+site.email} className="footer-contact"><Icon name="mail" size={16}/>{site.email}</a>
 {socials.length>0&&<p className="footer-socials">{socials.map(s=><a key={s.url} href={s.url} target="_blank" rel="noopener me">{s.name}</a>)}</p>}</div>
 <div><h3>Collections</h3><Link href="/catalogue.html?categorie=fontaines">Fontaines</Link><Link href="/catalogue.html?categorie=tables">Tables</Link><Link href="/catalogue.html?categorie=vasques">Vasques</Link><Link href="/catalogue.html?categorie=miroirs">Miroirs</Link><Link href="/catalogue.html?categorie=panneaux">Panneaux décoratifs</Link><Link href="/catalogue.html?categorie=jardinieres">Jardinières</Link></div>
 <div><h3>Zellij Fassi</h3><Link href="/atelier">L’atelier</Link><Link href="/guide-zellige">Guide du zellige</Link><Link href="/echantillons">Échantillons</Link><Link href="/contact">Contact et devis</Link></div>
 <div><h3>Informations</h3><Link href="/livraison-retours">Livraison et retours</Link><Link href="/cgv">Conditions générales de vente</Link><Link href="/mentions-legales">Mentions légales</Link><Link href="/confidentialite">Confidentialité</Link></div>
 </div><div className="shell footer-bottom"><span>© Zellij Fassi 2026 · Artisanat de Fès</span><a href="#accueil">Retour en haut ↑</a></div></footer>;
}
