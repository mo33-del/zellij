import Link from 'next/link';
import Icon from '../components/Icon';
import {whatsappUrl} from '../lib/site';
export const metadata={title:'Page introuvable',robots:{index:false}};
export default function NotFound(){
 return <main id="accueil" className="inner-page"><section className="page-hero not-found"><div className="shell">
 <p className="nf-code">404</p>
 <h1>Cette page n’existe pas ou a été déplacée.</h1>
 <p className="guide-lead">La pièce que vous cherchez est peut-être dans le catalogue, ou nous pouvons la réaliser sur mesure.</p>
 <div className="actions"><Link href="/catalogue.html" className="button">Voir le catalogue<Icon name="arrow" size={16}/></Link><Link href="/" className="button button-outline">Retour à l’accueil</Link><a href={whatsappUrl('Bonjour Zellij Fassi, je cherche une pièce que je ne trouve pas sur le site.')} target="_blank" rel="noopener" className="text-link" data-track="whatsapp_404"><Icon name="whatsapp" size={16}/>Nous écrire</a></div>
 </div></section></main>;
}
