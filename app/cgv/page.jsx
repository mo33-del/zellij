// Modèle à faire valider par un professionnel du droit avant mise en ligne.
import LegalPage from '../../components/LegalPage';
import {site,legal} from '../../lib/site';

export const metadata={title:'Conditions générales de vente',description:'Conditions générales de vente de Zellij Fassi : devis, commande sur mesure, acompte, fabrication, livraison et garanties.',alternates:{canonical:'/cgv'}};

export default function Page(){
 return <LegalPage title="Conditions générales de vente" crumb="CGV" path="/cgv" updated="24 décembre 2026" lead={'Les présentes conditions s’appliquent à toute commande passée auprès de '+legal.company+', atelier de zellige situé à Marrakech.'} sections={[
  ['Objet',<p>Les présentes conditions régissent la vente de pièces en zellige (fontaines, tables, vasques, miroirs, panneaux, jardinières et échantillons) fabriquées à la main, en modèle standard ou sur mesure.</p>],
  ['Devis et commande',<><p>Toute commande est précédée d’un devis gratuit précisant le modèle, les dimensions, les couleurs, le prix, le délai de fabrication et les conditions de livraison. Le devis est valable 30 jours.</p><p>La commande est ferme après acceptation écrite du devis (email ou WhatsApp) et réception de l’acompte.</p></>],
  ['Prix et paiement',<><p>Les prix sont exprimés en dirhams marocains (MAD), hors frais de livraison sauf mention contraire. Les montants en euros affichés sur le site sont indicatifs.</p><p>Un acompte, dont le montant figure sur le devis, est demandé à la commande ; le solde est réglé avant l’expédition. Les moyens de paiement acceptés sont indiqués sur le devis.</p></>],
  ['Fabrication',<p>Chaque pièce est fabriquée à la main dans notre atelier de Marrakech, avec du zellige de Fès, dans un délai indicatif de {site.leadTime} à compter de l’acompte. Des photos de l’avancement peuvent être transmises. Les variations de teinte, de reflet et de forme propres au zellige artisanal ne constituent pas un défaut.</p>],
  ['Livraison',<p>Les pièces sont expédiées en caisse bois sur mesure, au Maroc, en Europe et à l’international. Les délais et frais de transport figurent sur le devis. Hors Maroc, les droits de douane et taxes d’importation éventuels sont à la charge du client, sauf mention contraire. Les modalités détaillées figurent dans la page <a href="/livraison-retours">Livraison et retours</a>.</p>],
  ['Réception',<p>À la livraison, le client vérifie l’état de la caisse et de la pièce en présence du transporteur et formule ses réserves éventuelles sur le bon de livraison, avec photos, puis nous en informe sous 48 heures.</p>],
  ['Droit de rétractation',<p>Les pièces fabriquées selon les spécifications du client ou nettement personnalisées sont exclues du droit de rétractation, conformément aux règles applicables à la vente à distance. Pour les modèles standard non personnalisés, les conditions de retour sont précisées sur le devis.</p>],
  ['Garanties',<p>Le client bénéficie des garanties légales applicables. Les dommages dus à une mauvaise installation, au gel, à un entretien inadapté ou à l’usage de produits abrasifs ou acides sont exclus.</p>],
  ['Litiges',<p>En cas de difficulté, le client contacte d’abord l’atelier à {site.email} afin de trouver une solution amiable. À défaut, le litige relève des juridictions compétentes selon le droit applicable.</p>]
 ]}/>;
}
