import PageHero from '../../components/PageHero';
import QuoteForm from '../../components/QuoteForm';
import Icon from '../../components/Icon';
import {site,whatsappUrl,quoteMessage} from '../../lib/site';
import FaqList from '../../components/FaqList';
import {JsonLd,faqLd,webPageLd} from '../../lib/seo';
import {contactFaqs} from '../../lib/faqs';

export const metadata={title:'Contact et devis gratuit',description:'Contactez l’atelier Zellij Fassi à Marrakech : devis gratuit sous 24 h pour une fontaine, une table ou une pièce sur mesure en zellige, par WhatsApp, email ou formulaire.',alternates:{canonical:'/contact'}};

export default async function Contact({searchParams}){
 const {type,produit}=await searchParams;
 return <main id="accueil" className="inner-page">
 <JsonLd data={faqLd(contactFaqs)}/><JsonLd data={webPageLd({type:'ContactPage',name:'Contact et devis gratuit',description:metadata.description,path:'/contact'})}/>
 <PageHero title="Contact et devis gratuit" path="/contact" crumb="Contact" lead="Décrivez votre projet : nous revenons vers vous avec une proposition de couleurs, de dimensions et un devis ferme sous 24 h, du lundi au samedi."/>
 <div className="shell inner-body contact-layout">
 <section aria-labelledby="form-title"><h2 id="form-title" className="sr-only">Formulaire de demande</h2><QuoteForm defaultType={['Devis','Échantillons','Professionnel','Autre'].includes(type)?type:'Devis'} product={typeof produit==='string'?produit.slice(0,160):''}/></section>
 <aside className="contact-aside">
 <div className="contact-card"><h2>Nous joindre directement</h2>
 <a className="contact-line" href={whatsappUrl(quoteMessage())} target="_blank" rel="noopener" data-track="whatsapp_contact"><Icon name="whatsapp"/><span><strong>WhatsApp</strong>{site.phoneLabel}</span></a>
 <a className="contact-line" href={'mailto:'+site.email}><Icon name="mail"/><span><strong>Email</strong>{site.email}</span></a>
 <div className="contact-line"><Icon name="hand"/><span><strong>Atelier</strong>{site.city}</span></div>
 <div className="contact-line"><Icon name="chat"/><span><strong>Horaires</strong>{site.hours}</span></div>
 </div>
 <div className="contact-note"><h3>Pour un devis précis</h3><ul><li>Le modèle qui vous plaît, ou une photo d’inspiration</li><li>Les dimensions de l’emplacement</li><li>Une photo de l’espace</li><li>Le pays et la ville de livraison</li></ul></div>
 </aside>
 </div>
 <section className="section shell page-faq"><div className="section-heading"><h2>Questions fréquentes</h2></div><FaqList items={contactFaqs}/></section>
 </main>;
}
