import LegalPage from '../../components/LegalPage';
import {site} from '../../lib/site';
import {JsonLd,faqLd} from '../../lib/seo';

export const metadata={title:'Livraison et retours',description:'Livraison des pièces en zellige Zellij Fassi au Maroc, en Europe et à l’international : emballage en caisse bois, délais, douane, réception et retours.',alternates:{canonical:'/livraison-retours'}};

const faqs=[
 ['Où livrez-vous ?','Nous livrons au Maroc, en Europe et à l’international.'],
 ['Comment les pièces sont-elles emballées ?','Chaque pièce est calée et expédiée dans une caisse bois fabriquée sur mesure.'],
 ['Qui paie la douane ?','Hors Maroc, les droits et taxes d’importation éventuels sont à la charge du destinataire, sauf mention contraire sur le devis.']
];

export default function Page(){
 return <><JsonLd data={faqLd(faqs)}/><LegalPage title="Livraison et retours" path="/livraison-retours" updated="24 décembre 2026" lead="Votre pièce voyage de notre atelier de Fès jusqu’à chez vous, protégée dans une caisse bois sur mesure." sections={[
  ['Zones de livraison',<p>Nous livrons au Maroc, en Europe et à l’international. Le mode de transport (messagerie, groupage, fret) est choisi selon la taille et le poids de la pièce et précisé sur le devis.</p>],
  ['Délais',<p>La fabrication prend {site.leadTime} selon la pièce. Le délai de transport s’ajoute et dépend de la destination ; il vous est indiqué avant la commande.</p>],
  ['Emballage',<p>Chaque pièce est protégée, calée et expédiée dans une caisse bois fabriquée sur mesure, conçue pour le transport international.</p>],
  ['Frais et douane',<p>Les frais de transport sont chiffrés dans le devis. Hors Maroc, des droits de douane et une TVA d’importation peuvent s’appliquer selon le pays ; ils sont à la charge du destinataire sauf mention contraire.</p>],
  ['Réception',<p>Vérifiez la caisse et la pièce en présence du livreur. En cas de dommage, notez des réserves précises sur le bon de livraison, prenez des photos et prévenez-nous sous 48 heures à {site.email} ou sur WhatsApp.</p>],
  ['Retours',<p>Les pièces sur mesure ou personnalisées ne sont ni reprises ni échangées, sauf défaut de fabrication ou dommage de transport signalé dans les délais. Pour les modèles standard, les conditions de retour figurent sur le devis.</p>]
 ]}/></>;
}
