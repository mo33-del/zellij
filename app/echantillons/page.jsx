import PageHero from '../../components/PageHero';
import QuoteForm from '../../components/QuoteForm';
import {palettes} from '../../lib/site';
import {JsonLd,faqLd} from '../../lib/seo';

export const metadata={title:'Échantillons de zellige : voir et toucher les couleurs',description:'Recevez des échantillons de zellige de Fès pour choisir vos couleurs avant de commander une fontaine, une table ou une vasque sur mesure.',alternates:{canonical:'/echantillons'}};

const faqs=[
 ['Que contient le kit d’échantillons ?','Des tesselles et un fragment de carreau émaillé dans les couleurs de votre choix, pour juger l’émail, les reflets et les nuances à la lumière de votre intérieur.'],
 ['Combien coûtent les échantillons ?','Le tarif et les frais d’envoi dépendent du pays de livraison ; ils vous sont communiqués avec votre demande. Le montant est déduit de votre commande si vous passez commande ensuite.'],
 ['Sous quel délai les reçoit-on ?','Les échantillons sont expédiés depuis Fès sous quelques jours ouvrés, puis livrés selon le transporteur et le pays.']
];

export default function Samples(){
 return <main id="accueil" className="inner-page">
 <JsonLd data={faqLd(faqs)}/>
 <PageHero title="Échantillons de zellige" path="/echantillons" crumb="Échantillons" lead="Un écran ne restitue jamais tout à fait la profondeur d’un émail. Recevez des échantillons de nos couleurs pour choisir en toute confiance avant de commander votre pièce."/>
 <div className="shell inner-body contact-layout">
 <div className="prose">
 <h2>Les couleurs disponibles</h2>
 <ul className="sample-swatches">{palettes.map(p=><li key={p.name}><span style={{background:p.colors.length>2?'conic-gradient('+p.colors.map((c,i)=>c+' '+i*120+'deg '+(i+1)*120+'deg').join(',')+')':'linear-gradient(135deg,'+p.colors[0]+' 55%,'+p.colors[1]+' 55%)'}}/>{p.name}</li>)}</ul>
 <h2>Comment ça marche</h2>
 <ol className="guide-steps"><li><h3>Choisissez vos couleurs</h3><p>Indiquez les teintes qui vous intéressent, ou le produit envisagé.</p></li><li><h3>Recevez le kit</h3><p>Nous vous envoyons les échantillons depuis l’atelier de Fès.</p></li><li><h3>Commandez sereinement</h3><p>Le montant des échantillons est déduit de votre commande.</p></li></ol>
 <h2>Questions fréquentes</h2>
 <div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>
 </div>
 <aside><QuoteForm defaultType="Échantillons"/></aside>
 </div>
 </main>;
}
