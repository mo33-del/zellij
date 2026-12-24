// Modèle à faire valider par un professionnel du droit avant mise en ligne.
import LegalPage from '../../components/LegalPage';
import {site,legal} from '../../lib/site';

export const metadata={title:'Politique de confidentialité',description:'Comment Zellij Fassi collecte et utilise vos données personnelles lors d’une demande de devis ou d’échantillons.',alternates:{canonical:'/confidentialite'}};

export default function Page(){
 return <LegalPage title="Politique de confidentialité" crumb="Confidentialité" path="/confidentialite" updated="24 décembre 2026" sections={[
  ['Responsable du traitement',<p>{legal.company}, {legal.address}. Contact : {site.email}.</p>],
  ['Données collectées',<p>Lorsque vous nous contactez (formulaire, email ou WhatsApp), nous recevons les informations que vous transmettez : nom, email, téléphone, pays, description du projet et éventuelles photos.</p>],
  ['Finalités',<p>Ces données servent uniquement à répondre à votre demande, établir un devis, suivre votre commande et la livrer. Elles ne sont ni vendues ni louées.</p>],
  ['Durée de conservation',<p>Les demandes sans suite sont conservées au maximum 3 ans après le dernier contact ; les données liées à une commande sont conservées pendant la durée légale applicable aux documents commerciaux.</p>],
  ['Destinataires',<p>Seule l’équipe de l’atelier accède à vos données, ainsi que nos prestataires techniques (hébergement, envoi d’emails) et le transporteur pour la livraison.</p>],
  ['Mesure d’audience',<p>Le site peut utiliser un outil de mesure d’audience respectueux de la vie privée, sans cookie publicitaire ni suivi d’un site à l’autre.</p>],
  ['Vos droits',<p>Conformément à la loi marocaine n° 09-08 et, pour les résidents de l’Union européenne, au RGPD, vous disposez d’un droit d’accès, de rectification, d’opposition et de suppression de vos données. Écrivez-nous à {site.email}.</p>]
 ]}/>;
}
