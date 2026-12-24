import Link from 'next/link';
import Image from 'next/image';
import { categories, products, formatPrice, productUrl } from '../lib/catalogue';
import {site,whatsappUrl,quoteMessage,formatEur} from '../lib/site';
import {CategoryCard,ProductCard} from '../components/CatalogCards';
import Icon from '../components/Icon';
import Promises from '../components/Promises';
import FaqList from '../components/FaqList';
import {JsonLd,faqLd} from '../lib/seo';
export const metadata={alternates:{canonical:'/'}};
const steps=[
 ['Votre demande','Envoyez-nous le modèle qui vous plaît, vos dimensions et une photo de l’espace.'],
 ['Proposition et devis','Nous vous proposons palette, motif et prix ferme, sans engagement.'],
 ['Fabrication à Fès','Vos pièces sont taillées et assemblées à la main en '+site.leadTime+', photos à l’appui.'],
 ['Livraison et pose','Caisse bois sur mesure, suivi d’envoi et conseils d’installation.']
];
const homeFaqs=[
 ['Qu’est-ce que le zellige de Fès ?','Le zellige est une mosaïque de terre cuite émaillée, taillée tesselle par tesselle au marteau puis assemblée à la main en motifs géométriques. Fès en est le berceau historique et le principal centre de fabrication.'],
 ['Combien coûte une fontaine en zellige ?','Nos fontaines commencent à '+formatPrice(Math.min(...products.filter(p=>p.category==='fontaines').map(p=>p.price)))+' pour une fontaine murale de 80 × 120 cm. Le prix varie selon la taille, la finesse du motif, les couleurs et le système d’eau.'],
 ['Peut-on commander une pièce sur mesure ?','Oui. Chaque modèle peut être adapté en dimensions, couleurs et motif. Envoyez une photo de votre espace et vos mesures : nous répondons avec une proposition et un devis sous 24 h.'],
 ['Livrez-vous en France et à l’étranger ?','Oui, nous livrons au Maroc, en Europe et à l’international. Chaque pièce est fabriquée à Fès en '+site.leadTime+' puis expédiée en caisse bois sur mesure.']
];
export default function Home(){
 const colors=['#013673','#14649B','#B37702','#01204C','#D59A16','#14649B'];
 const heroProduct=products.find(p=>p.category==='fontaines');
 return <main id="accueil">
 <div className="hero-fold">
 <section className="hero shell">
 <div className="hero-copy"><h1>Le zellige de Fès, taillé main pour votre maison.</h1><p>Fontaines, tables, vasques et miroirs réalisés sur mesure par nos artisans fassis, puis livrés jusqu’à chez vous. Choisissez un modèle, nous l’adaptons à votre espace.</p><div className="actions"><a className="button button-whatsapp button-gold button-hero" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_hero"><Icon name="whatsapp"/>Demander un devis gratuit</a><Link className="text-link" href="/catalogue.html">Voir les {products.length} créations <Icon name="arrow" size={16}/></Link></div><p className="hero-reassure"><Icon name="check" size={16}/>Réponse sous 24 h · Sans engagement</p></div>
 <figure className="hero-picture"><Image src="/img/catalog-fontaines.webp" alt="Fontaine murale en zellige bleu de Fès dans un patio" fill sizes="(max-width: 850px) 100vw, 50vw" priority/><Link href={productUrl(heroProduct)} className="hero-product"><span><strong>{heroProduct.name}</strong>À partir de {formatPrice(heroProduct.price)} · {formatEur(heroProduct.price)}</span><Icon name="arrow" size={16}/></Link></figure>
 </section>
 <section className="promise-band" aria-label="Nos engagements"><div className="shell"><Promises/></div></section>
 </div>
 <section className="section shell" id="collections"><div className="section-heading"><h2>Nos collections</h2><p>Six familles de pièces pour la maison, le jardin ou le riad.</p></div><div id="categories" className="category-grid">{categories.map(c=><CategoryCard key={c.id} category={c}/>)}</div></section>
 <div className="frieze" aria-hidden="true">{Array.from({length:60},(_,i)=><span key={i} style={{'--tile':colors[i%colors.length]}}/>)}</div>
 <section className="section shell featured-section" id="nuancier"><div className="section-heading"><h2>Pièces les plus demandées</h2><p>Chaque modèle se décline dans vos couleurs et vos dimensions.</p></div><div id="featuredProducts" className="catalog-grid">{categories.map(c=><ProductCard key={c.id} product={products.find(p=>p.category===c.id)}/>)}</div><div className="catalog-end"><Link href="/catalogue.html" className="button">Voir tout le catalogue <Icon name="arrow" size={16}/></Link></div></section>
 <section className="heritage" id="savoir-faire"><div className="shell heritage-intro"><div className="heritage-note"><h2>Le savoir-faire de Fès</h2><p>Le zellige naît d’une argile de Fès, cuite, émaillée puis taillée tesselle par tesselle au marteau. Nos maâlems assemblent chaque motif à la main : aucune pièce n’est identique à une autre.</p><a className="button light" href={whatsappUrl('Bonjour Zellij Fassi, j’aimerais en savoir plus sur votre atelier et vos réalisations.')} target="_blank" rel="noopener">Voir l’atelier sur WhatsApp <Icon name="arrow" size={16}/></a></div><figure className="archive-photo"><Image src="/img/artisan.webp" alt="Artisan taillant des tesselles de zellige à Fès" fill sizes="(max-width: 850px) 100vw, 55vw"/></figure></div></section>
 <section className="section shell process" id="commande"><div className="section-heading"><h2>Commander en quatre étapes</h2><p>Un interlocuteur unique, du premier message à la livraison.</p></div><ol className="steps">{steps.map(([t,d],i)=><li key={t}><span className="step-num">{i+1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
 <section className="section shell home-faq" id="questions"><JsonLd data={faqLd(homeFaqs)}/><div className="section-heading"><h2>Vos questions sur le zellige</h2><p>Les réponses de l’atelier aux questions les plus fréquentes.</p></div><FaqList items={homeFaqs}/><div className="catalog-end"><Link href="/guide-zellige" className="text-link">Lire le guide complet du zellige <Icon name="arrow" size={16}/></Link></div></section>
 <section className="final-cta" id="sur-mesure"><div className="shell final-cta-inner"><div><h2>Parlons de votre projet</h2><p>Envoyez une photo de votre espace et vos dimensions : nous revenons vers vous avec une proposition et un devis sous 24 h.</p></div><div className="final-cta-actions"><a className="button button-whatsapp" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_final"><Icon name="whatsapp"/>Écrire sur WhatsApp</a><a className="text-link light-link" href={'mailto:'+site.email+'?subject=Demande de devis zellige'}>Ou par email : {site.email}</a></div></div></section>
 </main>;
}
