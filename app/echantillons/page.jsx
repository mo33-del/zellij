import PageHero from '../../components/PageHero';
import QuoteForm from '../../components/QuoteForm';
import {palettes} from '../../lib/site';
import {JsonLd,faqLd,webPageLd} from '../../lib/seo';
import FaqList from '../../components/FaqList';
import {samplesFaqs as faqs} from '../../lib/faqs';

export const metadata={title:'Échantillons de zellige : voir et toucher les couleurs',description:'Recevez des échantillons de zellige de Fès pour choisir vos couleurs avant de commander une fontaine, une table ou une vasque sur mesure.',alternates:{canonical:'/echantillons'}};


export default function Samples(){
 return <main id="accueil" className="inner-page">
 <JsonLd data={faqLd(faqs)}/><JsonLd data={webPageLd({name:'Échantillons de zellige',description:metadata.description,path:'/echantillons'})}/>
 <PageHero title="Échantillons de zellige" path="/echantillons" crumb="Échantillons" lead="Un écran ne restitue jamais tout à fait la profondeur d’un émail. Recevez des échantillons de nos couleurs pour choisir en toute confiance avant de commander votre pièce."/>
 <div className="shell inner-body contact-layout">
 <div className="prose">
 <h2>Les couleurs disponibles</h2>
 <ul className="sample-swatches">{palettes.map(p=><li key={p.name}><span style={{background:p.colors.length>2?'conic-gradient('+p.colors.map((c,i)=>c+' '+i*120+'deg '+(i+1)*120+'deg').join(',')+')':'linear-gradient(135deg,'+p.colors[0]+' 55%,'+p.colors[1]+' 55%)'}}/>{p.name}</li>)}</ul>
 <h2>Comment ça marche</h2>
 <ol className="guide-steps"><li><h3>Choisissez vos couleurs</h3><p>Indiquez les teintes qui vous intéressent, ou le produit envisagé.</p></li><li><h3>Recevez le kit</h3><p>Nous vous envoyons les échantillons depuis notre atelier de Marrakech.</p></li><li><h3>Commandez sereinement</h3><p>Le montant des échantillons est déduit de votre commande.</p></li></ol>
 </div>
 <aside><QuoteForm defaultType="Échantillons"/></aside>
 </div>
 <section className="section shell page-faq"><div className="section-heading"><h2>Questions sur les échantillons</h2></div><FaqList items={faqs}/></section>
 </main>;
}
