// Modèle à faire valider par un professionnel du droit avant mise en ligne.
import LegalPage from '../../components/LegalPage';
import {site,legal} from '../../lib/site';
import {SITE_URL} from '../../lib/seo';

export const metadata={title:'Mentions légales',description:'Mentions légales du site Zellij Fassi : éditeur, hébergeur, propriété intellectuelle.',alternates:{canonical:'/mentions-legales'}};

export default function Page(){
 return <LegalPage title="Mentions légales" path="/mentions-legales" updated="24 décembre 2026" sections={[
  ['Éditeur du site',<><p>Le site {SITE_URL.replace('https://','')} est édité par {legal.company}, {legal.form}, dont le siège est situé {legal.address}.</p><ul><li>ICE : {legal.ice}</li><li>Registre du commerce : {legal.rc}</li><li>Email : {site.email}</li><li>Téléphone : {site.phoneLabel}</li><li>Responsable de la publication : {legal.director}</li></ul></>],
  ['Hébergement',<p>{legal.host}</p>],
  ['Propriété intellectuelle',<p>L’ensemble des contenus du site (textes, photographies, illustrations, plans, logo, motifs) est la propriété de {legal.company} ou de ses partenaires. Toute reproduction, même partielle, sans autorisation écrite préalable est interdite.</p>],
  ['Photographies et visuels',<p>Les visuels présentent des modèles réalisés ou réalisables par l’atelier. Le zellige étant taillé et émaillé à la main, les teintes, les reflets et la forme des tesselles peuvent varier légèrement d’une pièce à l’autre.</p>],
  ['Responsabilité',<p>L’éditeur s’efforce de fournir des informations exactes et à jour. Les prix, dimensions et délais affichés sont indicatifs ; seul le devis accepté fait foi.</p>],
  ['Données personnelles',<p>Le traitement des données collectées via le site est décrit dans notre <a href="/confidentialite">politique de confidentialité</a>.</p>]
 ]}/>;
}
