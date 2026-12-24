import Link from 'next/link';
import Image from 'next/image';
import PageHero from '../../components/PageHero';
import Icon from '../../components/Icon';
import {site,whatsappUrl} from '../../lib/site';
import FaqList from '../../components/FaqList';
import {JsonLd,faqLd,webPageLd} from '../../lib/seo';
import {atelierFaqs} from '../../lib/faqs';
import {SUPPORTS} from '../../lib/product-content';
import {products} from '../../lib/catalogue';
import {ProductCard} from '../../components/CatalogCards';

export const metadata={title:'L’atelier : le zellige de Fès façonné à Marrakech',description:'Découvrez l’atelier Zellij Fassi à Marrakech : des maâlems qui assemblent à la main le zellige de Fès, de l’argile à la livraison de votre fontaine ou de votre table.',alternates:{canonical:'/atelier'}};

const values=[
 ['hand','Tout est fait à la main','De la taille des tesselles au menqach jusqu’à l’assemblage du motif, chaque pièce passe entre les mains de nos artisans.'],
 ['ruler','Chaque pièce est unique','Nous adaptons dimensions, couleurs et motifs à votre espace. Les variations d’émail font partie de la signature du fait main.'],
 ['truck','Du dessin à votre porte','Proposition, fabrication en '+site.leadTime+' avec photos de l’avancement, puis expédition en caisse bois sur mesure.'],
 ['chat','Un seul interlocuteur','La même personne vous accompagne du premier message à la livraison, en français, en arabe ou en anglais.']
];

const process=[
 ['sun','Fès','Argile et émaillage','L’argile de Fès est façonnée en carreaux, cuite puis émaillée dans les teintes du nuancier.'],
 ['hand','Fès','Taille au menqach','Chaque tesselle est taillée au marteau selon des gabarits transmis de génération en génération.'],
 ['truck','Fès → Marrakech','Arrivée à l’atelier','Les tesselles rejoignent notre atelier de Marrakech, triées par forme et par couleur.'],
 ['swatch','Marrakech','Composition du motif','Le maâlem compose le motif à l’envers, pièce par pièce, de mémoire.'],
 ['shield','Marrakech','Pose sur support','Le motif est appliqué sur ciment ou résine, puis jointoyé et nettoyé.'],
 ['check','Marrakech','Contrôle et emballage','Photos de validation, puis expédition en caisse bois sur mesure.']
];
const showcase=['ZF-003','ZF-099','ZF-047','ZF-041'].map(id=>products.find(p=>p.id===id)).filter(Boolean);

export default function Atelier(){
 return <main id="accueil" className="inner-page">
 <JsonLd data={faqLd(atelierFaqs)}/><JsonLd data={webPageLd({type:'AboutPage',name:'L’atelier Zellij Fassi',description:metadata.description,path:'/atelier',image:'/img/artisan.webp'})}/>
 <PageHero title="L’atelier : le zellige de Fès façonné à Marrakech" path="/atelier" crumb="L’atelier" lead="Notre zellige vient de Fès, son berceau historique. Dans notre atelier de Marrakech, nos maâlems perpétuent un savoir-faire transmis de maître à apprenti et donnent forme à des fontaines murales sur mesure, pour les maisons, les riads et les hôtels du monde entier."/>
 <div className="shell inner-body">
 <section className="atelier-intro">
 <figure className="atelier-photo"><Image src="/img/artisan.webp" alt="Artisan de l’atelier taillant des tesselles de zellige au marteau" width={1024} height={1536} sizes="(max-width: 850px) 100vw, 45vw" priority/><figcaption>La taille des tesselles au menqach</figcaption></figure>
 <div className="prose">
 <h2>Un métier de patience</h2>
 <p>Le zellige naît d’une argile de la région de Fès, façonnée en carreaux, cuite, émaillée puis cuite une seconde fois. Les tesselles sont taillées au marteau, puis rejoignent notre atelier de Marrakech, où le maâlem compose le motif à l’envers, pièce par pièce, et l’applique sur un support en ciment ou en résine.</p>
 <p>Une fontaine murale demande ainsi plusieurs milliers de tesselles et plusieurs semaines de travail. C’est ce temps, et ces mains, qui donnent au zellige ses reflets, ses nuances et son caractère.</p>
 <ul className="atelier-facts"><li><strong>Fès</strong><span>Origine du zellige</span></li><li><strong>Marrakech</strong><span>Atelier d’assemblage</span></li><li><strong>{site.leadTime}</strong><span>De fabrication</span></li><li><strong>120 × 80 cm</strong><span>Taille standard</span></li></ul>
 </div>
 </section>
 <section className="atelier-process" aria-labelledby="process-title"><div className="section-heading"><h2 id="process-title">De Fès à Marrakech, étape par étape</h2><p>Le chemin d’une fontaine, de l’argile à votre mur.</p></div>
 <ol className="process-line">{process.map(([icon,place,t,d])=><li key={t}><span className="feature-icon"><Icon name={icon} size={20}/></span><div><small>{place}</small><h3>{t}</h3><p>{d}</p></div></li>)}</ol></section>
 <section className="atelier-split">
 <div className="atelier-mosaic"><Image src="/img/fontaines/fontaine-murale-arche-verte-vert-blanc-zf-002-2.webp" alt="Fontaine murale en zellige vert installée dans un patio" width={1122} height={1080} sizes="(max-width: 850px) 100vw, 30vw"/><Image src="/img/fontaines/fontaine-murale-arche-verte-vert-blanc-zf-002-detail.webp" alt="Médaillon de zellige géométrique vert, noir et blanc" width={600} height={600} sizes="(max-width: 850px) 50vw, 15vw"/><Image src="/img/fontaines/fontaine-murale-prestige-or-ocre-vert-bleu-zf-003-detail.webp" alt="Détail du motif polychrome d’une fontaine Prestige" width={560} height={560} sizes="(max-width: 850px) 50vw, 15vw"/></div>
 <div className="prose">
 <h2>Deux supports, même exigence</h2>
 <p>Chaque fontaine est réalisée sur le support de votre choix, au même prix : seuls le poids et l’usage changent.</p>
 <ul className="support-mini">{SUPPORTS.map(([n,txt])=><li key={n}><strong>{n}</strong><span>{txt}</span></li>)}</ul>
 <p>Avant fabrication, nous vous envoyons une photo des tesselles dans les émaux choisis, puis des photos de l’avancement jusqu’à l’emballage en caisse bois.</p>
 <p><Link href="/nuancier" className="text-link">Découvrir le nuancier des émaux <Icon name="arrow" size={16}/></Link></p>
 </div>
 </section>
 <section className="atelier-values" aria-labelledby="values-title"><h2 id="values-title">Notre façon de travailler</h2>
 <ul>{values.map(([icon,t,d])=><li key={t}><span className="feature-icon"><Icon name={icon} size={20}/></span><h3>{t}</h3><p>{d}</p></li>)}</ul></section>
 <section className="atelier-fountains"><div className="section-heading"><h2>Quelques fontaines de l’atelier</h2></div><div className="catalog-grid">{showcase.map(p=><ProductCard key={p.id} product={p}/>)}</div><div className="catalog-end"><Link href="/fontaines" className="text-link">Voir les {products.length} fontaines <Icon name="arrow" size={16}/></Link></div></section>
 <section className="inner-cta"><div><h2>Visitez l’atelier en vidéo</h2><p>Demandez-nous des photos ou une courte vidéo de l’atelier et des pièces en cours de fabrication.</p></div><a className="button button-gold" href={whatsappUrl('Bonjour Zellij Fassi, pourriez-vous m’envoyer des photos ou une vidéo de votre atelier ?')} target="_blank" rel="noopener" data-track="whatsapp_atelier"><Icon name="whatsapp"/>Demander une vidéo</a></section>
 </div>
 <section className="section shell page-faq"><div className="section-heading"><h2>Questions sur l’atelier</h2></div><FaqList items={atelierFaqs}/></section>
 </main>;
}
