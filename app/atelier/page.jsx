import Link from 'next/link';
import Image from 'next/image';
import PageHero from '../../components/PageHero';
import Icon from '../../components/Icon';
import {site,whatsappUrl} from '../../lib/site';

export const metadata={title:'L’atelier : le zellige taillé main à Fès',description:'Découvrez l’atelier Zellij Fassi à Fès : des maâlems qui taillent et assemblent le zellige à la main, de l’argile à la livraison de votre fontaine ou de votre table.',alternates:{canonical:'/atelier'}};

const values=[
 ['hand','Tout est fait à la main','De la taille des tesselles au menqach jusqu’à l’assemblage du motif, chaque pièce passe entre les mains de nos artisans.'],
 ['ruler','Chaque pièce est unique','Nous adaptons dimensions, couleurs et motifs à votre espace. Les variations d’émail font partie de la signature du fait main.'],
 ['truck','Du dessin à votre porte','Proposition, fabrication en '+site.leadTime+' avec photos de l’avancement, puis expédition en caisse bois sur mesure.'],
 ['chat','Un seul interlocuteur','La même personne vous accompagne du premier message à la livraison, en français, en arabe ou en anglais.']
];

export default function Atelier(){
 return <main id="accueil" className="inner-page">
 <PageHero title="L’atelier : le zellige taillé main à Fès" path="/atelier" crumb="L’atelier" lead="À Fès, berceau du zellige, nos artisans perpétuent un savoir-faire transmis de maître à apprenti. Ils conçoivent des fontaines, des tables, des vasques et des pièces murales sur mesure, pour les maisons, les riads et les hôtels du monde entier."/>
 <div className="shell inner-body">
 <section className="atelier-intro">
 <figure className="atelier-photo"><Image src="/img/artisan.webp" alt="Artisan de l’atelier taillant des tesselles de zellige au marteau" width={1024} height={1536} sizes="(max-width: 850px) 100vw, 40vw" priority/></figure>
 <div className="prose">
 <h2>Un métier de patience</h2>
 <p>Le zellige naît d’une argile de la région de Fès, façonnée en carreaux, cuite, émaillée puis cuite une seconde fois. Vient ensuite l’étape qui fait toute la différence : la taille. Au marteau, l’artisan découpe chaque tesselle en suivant des gabarits, puis le maâlem compose le motif à l’envers, pièce par pièce, de mémoire.</p>
 <p>Une fontaine murale demande ainsi plusieurs milliers de tesselles et plusieurs semaines de travail. C’est ce temps, et ces mains, qui donnent au zellige ses reflets, ses nuances et son caractère.</p>
 <p><Link href="/guide-zellige#fabrication" className="text-link">Les six étapes de fabrication <Icon name="arrow" size={16}/></Link></p>
 </div>
 </section>
 <section className="atelier-values" aria-labelledby="values-title"><h2 id="values-title">Notre façon de travailler</h2>
 <ul>{values.map(([icon,t,d])=><li key={t}><Icon name={icon} size={22}/><h3>{t}</h3><p>{d}</p></li>)}</ul></section>
 <section className="inner-cta"><div><h2>Visitez l’atelier en vidéo</h2><p>Demandez-nous des photos ou une courte vidéo de l’atelier et des pièces en cours de fabrication.</p></div><a className="button button-gold" href={whatsappUrl('Bonjour Zellij Fassi, pourriez-vous m’envoyer des photos ou une vidéo de votre atelier ?')} target="_blank" rel="noopener" data-track="whatsapp_atelier"><Icon name="whatsapp"/>Demander une vidéo</a></section>
 </div>
 </main>;
}
