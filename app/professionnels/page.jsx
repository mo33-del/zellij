import ContentPage from '../../components/ContentPage';
import QuoteForm from '../../components/QuoteForm';

// Espace B2B : aucune référence client, certification ou témoignage n’est affiché tant qu’il n’est pas fourni et vérifié.
const page={
 title:'Fontaines en zellige pour professionnels : hôtels, riads, architectes',
 description:'Espace professionnels Zellij Fassi : fontaines murales en zellige de Fès sur mesure pour architectes, décorateurs, hôtels, riads, paysagistes, promoteurs et revendeurs. Devis projet sous 24 h.',
 h1:'Espace professionnels',crumb:'Professionnels',
 lead:'Architectes, décorateurs, hôteliers, paysagistes, promoteurs ou revendeurs : nous fabriquons à Marrakech des fontaines en zellige de Fès adaptées à vos projets, à l’unité ou en série.',
 answer:'Zellij Fassi fabrique pour les professionnels des fontaines murales en zellige sur mesure : dimensions, couleurs, quantités et calendrier adaptés au projet. Décrivez votre projet dans le formulaire ci-dessous ; nous revenons vers vous sous 24 h avec une proposition.',
 sections:[
  {id:'publics',title:'Pour qui ?',body:[{table:{head:['Profil','Ce que nous proposons'],rows:[['Architectes et décorateurs','Pièces sur mesure intégrées à vos plans, choix des émaux par références.'],['Hôtels et riads','Fontaines de patio, de lobby ou de spa, à l’unité ou pour plusieurs espaces.'],['Paysagistes','Fontaines murales pour jardins et terrasses, sur support ciment.'],['Promoteurs immobiliers','Séries homogènes pour résidences et parties communes.'],['Revendeurs','Modèles du catalogue et déclinaisons de couleurs.']]}}]},
  {id:'fabrication',title:'Possibilités de fabrication',body:[{list:['<strong>Dimensions personnalisables</strong> : largeur, hauteur, bassin et robinet.','<strong>Couleurs</strong> : choix parmi les références de notre <a href="/nuancier">nuancier</a>, avec un code par émail.','<strong>Support</strong> : ciment ou résine, au même prix.','<strong>Séries</strong> : plusieurs pièces identiques ou déclinées.','<strong>Base de départ</strong> : nos <a href="/fontaines">24 modèles</a> ou votre dessin.']},'La taille standard est de 120 × 80 cm à 5 200 MAD l’unité. Les conditions pour les projets en quantité sont précisées dans le devis.']},
  {id:'accompagnement',title:'Accompagnement du projet',body:[{steps:[['Brief','Type de projet, quantités, dimensions, destination et échéance.'],['Proposition','Modèles, couleurs et chiffrage sous 24 h.'],['Validation','Validation des teintes et du calendrier, acompte.'],['Fabrication','À Marrakech, avec photos de l’avancement.'],['Livraison','Caisses bois sur mesure, Maroc et international.']]}]}
 ],
 keyPoints:['Fabrication sur mesure, à l’unité ou en série.','Couleurs choisies par références du nuancier.','Ciment ou résine au même prix.','Proposition et chiffrage sous 24 h.'],
 products:['ZF-003','ZF-046','ZF-104','ZF-047','ZF-048','ZF-072'],productsTitle:'Une sélection pour vos projets',
 faqs:[['Proposez-vous des conditions pour les quantités ?','Oui, les conditions des projets en quantité sont précisées dans le devis, selon le nombre de pièces et les dimensions.'],['Pouvez-vous suivre un plan d’architecte ?','Oui : envoyez-nous vos plans ou dimensions, nous adaptons la fontaine.'],['Quels délais pour un projet en série ?','Le calendrier dépend du nombre de pièces ; il est fixé avec vous dans le devis.'],['Livrez-vous à l’international ?','Oui, en caisses bois sur mesure ; les droits et taxes d’importation éventuels sont à la charge du destinataire.'],['Peut-on visiter l’atelier ?','Oui, sur rendez-vous à Marrakech.'],['Comment choisir les couleurs pour un projet ?','Composez votre palette dans le nuancier : chaque émail a une référence que nous reprenons dans le devis.'],['Ciment ou résine pour un hôtel ?','Le ciment est conseillé en extérieur et dans les espaces très fréquentés ; la résine, plus légère, facilite la pose en étage.'],['Quelles informations envoyer ?','Type de projet, quantités, dimensions, pays et ville de destination, échéance souhaitée et photos des emplacements.']],
 whatsapp:'Bonjour Zellij Fassi, je suis un professionnel et je souhaite un devis pour un projet de fontaines en zellige.',ctaTitle:'Parlons de votre projet professionnel'
};
export const metadata={title:page.title,description:page.description,alternates:{canonical:'/professionnels'},openGraph:{title:page.title,description:page.description,url:'/professionnels'}};
export default function Page(){
 return <ContentPage page={page} path="/professionnels"><section id="demande" className="pro-form"><h2>Votre demande professionnelle</h2><QuoteForm defaultType="Professionnel" pro/></section></ContentPage>;
}
