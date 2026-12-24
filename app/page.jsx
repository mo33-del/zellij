import Link from 'next/link';
import Image from 'next/image';
import { categories, products, formatPrice, productUrl, productImage } from '../lib/catalogue';
import {site,whatsappUrl,quoteMessage,formatEur} from '../lib/site';
import {CategoryCard,ProductCard} from '../components/CatalogCards';
import Icon from '../components/Icon';
import Promises from '../components/Promises';
import FaqList from '../components/FaqList';
import {homeFaqs} from '../lib/faqs';
import HomePalette from '../components/HomePalette';
import {JsonLd,faqLd,webPageLd,itemListLd} from '../lib/seo';
export const metadata={alternates:{canonical:'/'}};
const steps=[
 ['Votre demande','Envoyez-nous le modèle qui vous plaît, vos dimensions et une photo de l’espace.'],
 ['Proposition et devis','Nous vous proposons palette, motif et prix ferme, sans engagement.'],
 ['Fabrication à Marrakech','Vos pièces sont assemblées à la main avec du zellige de Fès, en '+site.leadTime+', photos à l’appui.'],
 ['Livraison et pose','Caisse bois sur mesure, suivi d’envoi et conseils d’installation.']
];
export default function Home(){
 const colors=['#013673','#14649B','#B37702','#01204C','#D59A16','#14649B'];
 const heroProduct=products.find(p=>p.id==='ZF-003');
 const featured=['ZF-003','ZF-047','ZF-002','ZF-099','ZF-039','ZF-105'].map(id=>products.find(p=>p.id===id)).filter(Boolean);
 return <main id="accueil">
 <JsonLd data={webPageLd({name:'Zellij Fassi — Fontaines murales en zellige de Fès',description:'Fontaines murales en zellige de Fès, fabriquées à la main à Marrakech.',path:'/',image:productImage(heroProduct)})}/>
 <JsonLd data={itemListLd({name:'Nos fontaines murales',path:'/',items:featured.map(p=>({url:productUrl(p),name:p.name,image:productImage(p)}))})}/>
 <div className="hero-fold">
 <section className="hero shell">
 <div className="hero-copy"><h1>Le zellige de Fès, taillé main pour votre maison.</h1><p>Fontaines murales réalisées dans notre atelier de Marrakech avec du zellige de Fès, en taille standard 120 × 80 cm ou sur mesure, puis livrées jusqu’à chez vous. Choisissez un modèle, nous l’adaptons à vos couleurs.</p><div className="actions"><a className="button button-whatsapp button-gold button-hero" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_hero"><Icon name="whatsapp"/>Demander un devis gratuit</a><Link className="text-link" href="/catalogue">Voir les {products.length} créations <Icon name="arrow" size={16}/></Link></div><p className="hero-reassure"><Icon name="check" size={16}/>Réponse sous 24 h · Sans engagement</p></div>
 <figure className="hero-picture"><Image src={productImage(heroProduct)} alt={heroProduct.name+' en zellige de Fès, '+heroProduct.finish.toLowerCase()} fill sizes="(max-width: 850px) 100vw, 50vw" priority/><Link href={productUrl(heroProduct)} className="hero-product"><span><strong>{heroProduct.name}</strong>{heroProduct.price!=null?'À partir de '+formatPrice(heroProduct.price)+' · '+formatEur(heroProduct.price):'Sur mesure · devis gratuit'}</span><Icon name="arrow" size={16}/></Link></figure>
 </section>
 <section className="promise-band" aria-label="Nos engagements"><div className="shell"><Promises/></div></section>
 </div>
 <div className="frieze" aria-hidden="true">{Array.from({length:60},(_,i)=><span key={i} style={{'--tile':colors[i%colors.length]}}/>)}</div>
 <section className="section shell featured-section" id="nuancier"><div className="section-heading"><h2>Nos fontaines murales</h2><p>Taille standard 120 × 80 cm à 5 200 MAD, ou sur mesure. Chaque modèle se décline dans vos couleurs.</p></div><div id="featuredProducts" className="catalog-grid">{featured.map(p=><ProductCard key={p.id} product={p}/>)}</div><div className="catalog-end"><Link href="/catalogue" className="button">Voir les {products.length} fontaines <Icon name="arrow" size={16}/></Link></div></section>
 <HomePalette/>
 <section className="heritage" id="savoir-faire"><div className="shell heritage-intro"><div className="heritage-note"><h2>De Fès à Marrakech, un savoir-faire de maîtres</h2><p>Le zellige naît d’une argile de Fès, cuite, émaillée puis taillée tesselle par tesselle au marteau. À Marrakech, nos maâlems assemblent ensuite chaque motif à la main : aucune pièce n’est identique à une autre.</p><ul className="heritage-points"><li><Icon name="sun" size={18}/><span><strong>Émaillé et taillé à Fès</strong>L’argile, l’émail et la taille au menqach, dans le berceau du zellige.</span></li><li><Icon name="hand" size={18}/><span><strong>Assemblé à Marrakech</strong>Le motif composé à l’envers, tesselle par tesselle, puis posé sur ciment ou résine.</span></li><li><Icon name="shield" size={18}/><span><strong>Suivi jusqu’à la livraison</strong>Photos de l’avancement et caisse bois sur mesure.</span></li></ul><a className="button light" href={whatsappUrl('Bonjour Zellij Fassi, j’aimerais en savoir plus sur votre atelier et vos réalisations.')} target="_blank" rel="noopener">Voir l’atelier sur WhatsApp <Icon name="arrow" size={16}/></a></div><figure className="archive-photo"><Image src="/img/artisan.webp" alt="Artisan taillant des tesselles de zellige à Fès" fill sizes="(max-width: 850px) 100vw, 55vw"/></figure></div></section>
 <section className="section shell process" id="commande"><div className="section-heading"><h2>Commander en quatre étapes</h2><p>Un interlocuteur unique, du premier message à la livraison.</p></div><ol className="steps">{steps.map(([t,d],i)=><li key={t}><span className="step-num">{i+1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
 <section className="section shell home-faq" id="questions"><JsonLd data={faqLd(homeFaqs)}/><div className="section-heading"><h2>Vos questions sur le zellige</h2><p>Les réponses de l’atelier aux questions les plus fréquentes.</p></div><FaqList items={homeFaqs}/><div className="catalog-end"><Link href="/guide-zellige" className="text-link">Lire le guide complet du zellige <Icon name="arrow" size={16}/></Link></div></section>
 <section className="final-cta" id="sur-mesure"><div className="shell final-cta-inner"><div><h2>Parlons de votre projet</h2><p>Envoyez une photo de votre espace et vos dimensions : nous revenons vers vous avec une proposition et un devis sous 24 h.</p></div><div className="final-cta-actions"><a className="button button-whatsapp" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_final"><Icon name="whatsapp"/>Écrire sur WhatsApp</a><a className="text-link light-link" href={'mailto:'+site.email+'?subject=Demande de devis zellige'}>Ou par email : {site.email}</a></div></div></section>
 </main>;
}
