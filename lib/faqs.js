// FAQ du site : 10 questions minimum par page, réponses cohérentes avec les engagements affichés.
import {site} from './site';
import {formatPrice} from './catalogue';

const common={
 order:['Comment se passe la commande ?','Envoyez-nous votre demande sur WhatsApp, par email ou via le formulaire. Nous validons ensemble dimensions, couleurs et livraison, puis vous recevez un devis ferme. La fabrication démarre après validation et acompte.'],
 delay:['Quels sont les délais ?','Comptez '+site.leadTime+' de fabrication selon la pièce, puis le transport. Nous vous envoyons des photos de l’avancement pendant la fabrication.'],
 delivery:['Livrez-vous à l’étranger ?','Oui : au Maroc, en Europe et à l’international. Chaque pièce voyage dans une caisse bois fabriquée sur mesure.'],
 customs:['Qui paie la douane hors du Maroc ?','Les droits et taxes d’importation éventuels sont à la charge du destinataire, sauf mention contraire sur le devis.'],
 payment:['Comment se passe le paiement ?','Un acompte est demandé à la validation du devis, le solde avant l’expédition. Les moyens de paiement acceptés sont précisés sur le devis.'],
 origin:['D’où vient votre zellige ?','Les tesselles sont émaillées et taillées à Fès, berceau du zellige. Les pièces sont ensuite assemblées à la main dans notre atelier de Marrakech.'],
 support:['Ciment ou résine : quelle différence ?','Les deux supports sont au même prix. Le ciment, plus lourd, est le plus robuste et durable, idéal en extérieur. La résine, plus légère, facilite le transport et la pose, idéale en intérieur ou à l’abri.'],
 colors:['Puis-je choisir mes couleurs ?','Oui. Chaque modèle se réalise dans les émaux de votre choix parmi les références de notre nuancier ; chaque teinte a sa référence (1018, 1042…).'],
 samples:['Proposez-vous des échantillons ?','Oui. Recevez des échantillons d’émaux pour juger les couleurs chez vous ; leur montant est déduit de votre commande.'],
 fidelity:['Les couleurs à l’écran sont-elles fidèles ?','Un écran ne restitue pas la profondeur d’un émail, et chaque cuisson varie légèrement. Les couleurs vous sont confirmées par photo de tesselles avant fabrication.'],
 care:['Comment entretenir le zellige ?','De l’eau tiède, un peu de savon noir et un chiffon doux suffisent. Évitez les produits acides, javellisés ou abrasifs.'],
 frost:['Le zellige résiste-t-il au gel ?','Le zellige est une terre cuite émaillée : en climat froid, préférez le support ciment, protégez la pièce et videz le bassin avant les gelées.'],
 quote:['Le devis est-il gratuit ?','Oui, gratuit et sans engagement. Nous répondons sous 24 h, du lundi au samedi.'],
 custom:['Réalisez-vous des pièces sur mesure ?','Oui. Dimensions, couleurs et motif sont adaptés à votre espace ; envoyez-nous vos mesures et une photo de l’emplacement.']
};

export const fountainFaqs=p=>[
 ['Quelle est la taille standard de cette fontaine ?','La taille de base est de 120 cm de hauteur pour 80 cm de largeur, au prix de '+formatPrice(p.price)+'. Nous pouvons la réaliser plus grande ou plus compacte, sur devis.'],
 ['La fontaine fonctionne-t-elle avec une pompe ?','Elle fonctionne en circuit fermé avec une pompe de recirculation : l’eau du bassin est recyclée, une prise électrique à proximité suffit.'],
 ['Peut-on l’installer en extérieur ?','Oui, en patio, en jardin ou sur une terrasse. En climat froid, choisissez le support ciment, videz le bassin et protégez la fontaine en hiver.'],
 common.support,
 ['Comment se fixe la fontaine ?','Elle se pose contre un mur porteur, sur un sol stable. Nous vous transmettons les conseils d’installation avec la livraison.'],
 common.colors,common.order,common.delay,common.delivery,common.payment,common.care
];

export const homeFaqs=[
 ['Qu’est-ce que le zellige de Fès ?','Le zellige est une mosaïque de terre cuite émaillée, taillée tesselle par tesselle au marteau puis assemblée à la main en motifs géométriques. Fès en est le berceau historique.'],
 ['Combien coûte une fontaine en zellige ?','Nos fontaines murales en taille standard (120 × 80 cm) sont à 5 200 MAD, support ciment ou résine au même prix. Les tailles sur mesure font l’objet d’un devis gratuit.'],
 common.origin,common.custom,common.support,common.colors,common.samples,common.delay,common.delivery,common.quote
];

export const guideExtraFaqs=[common.origin,common.support,common.colors,common.samples];

export const nuancierFaqs=[
 common.fidelity,
 ['Peut-on mélanger plusieurs émaux sur une pièce ?','Oui. Une fontaine associe souvent trois à six émaux : un fond, une couleur principale pour le motif et des accents.'],
 ['À quoi servent les codes ?','Chaque émail a une référence (par exemple 1018 ou 1042). Indiquez-la dans votre demande sur WhatsApp : elle garantit que nous parlons de la même teinte.'],
 ['Comment demander des échantillons ?','Composez votre sélection dans le nuancier (jusqu’à 8 émaux) puis envoyez-la sur WhatsApp, ou passez par la page Échantillons.'],
 common.samples,
 ['Les émaux sont-ils tous disponibles ?','Toutes les références du nuancier sont réalisables à la commande. Une teinte particulière peut être étudiée sur demande.'],
 ['Quelle couleur choisir pour l’extérieur ?','Tous nos émaux supportent l’extérieur ; les tons clairs restent plus frais au soleil, les tons profonds mettent en valeur les motifs.'],
 ['Puis-je reproduire les couleurs d’une photo ?','Oui. Envoyez-nous la photo : nous vous proposons les émaux les plus proches avec leurs codes.'],
 common.care,common.quote
];

export const samplesFaqs=[
 ['Que contient le kit d’échantillons ?','Des tesselles et un fragment de carreau émaillé dans les couleurs de votre choix, pour juger l’émail et les reflets à la lumière de votre intérieur.'],
 ['Combien coûtent les échantillons ?','Le tarif et les frais d’envoi dépendent du pays de livraison ; ils vous sont communiqués avec votre demande. Le montant est déduit de votre commande.'],
 ['Sous quel délai les reçoit-on ?','Ils sont expédiés depuis notre atelier de Marrakech sous quelques jours ouvrés, puis livrés selon le transporteur et le pays.'],
 ['Combien d’émaux puis-je demander ?','Jusqu’à 8 émaux par kit. Pour un projet plus large, écrivez-nous.'],
 ['Comment choisir mes échantillons ?','Composez votre palette dans le nuancier : vous voyez les émaux dans un motif, avec leurs codes, avant de les demander.'],
 common.fidelity,common.colors,common.delivery,common.customs,common.quote
];

export const atelierFaqs=[
 common.origin,
 ['Peut-on visiter l’atelier ?','Écrivez-nous pour organiser une visite à Marrakech, ou demandez une vidéo des pièces en cours de fabrication.'],
 ['Qui fabrique les pièces ?','Nos maâlems, maîtres artisans formés à la composition du zellige, assemblent chaque motif à la main.'],
 ['Combien de temps faut-il pour une fontaine ?','Comptez '+site.leadTime+' selon la taille et la finesse du motif.'],
 common.support,common.custom,
 ['Travaillez-vous pour les professionnels ?','Oui : architectes, décorateurs, hôtels, riads et restaurants. Indiquez « Professionnel » dans votre demande.'],
 common.colors,common.delivery,common.quote
];

export const contactFaqs=[
 common.quote,
 ['Quelles informations envoyer pour un devis précis ?','Le modèle choisi, les dimensions de l’emplacement, une photo de l’espace et la ville de livraison.'],
 ['Puis-je vous écrire sur WhatsApp ?','Oui, c’est le moyen le plus rapide. Vous pouvez aussi utiliser le formulaire ou l’email.'],
 ['Quels sont vos horaires ?',site.hours+'.'],
 ['Parlez-vous anglais et arabe ?','Oui, nous vous répondons en français, en arabe ou en anglais.'],
 common.order,common.payment,common.delay,common.delivery,common.samples
];

export const shippingFaqs=[
 common.delivery,
 ['Comment les pièces sont-elles emballées ?','Chaque pièce est calée et expédiée dans une caisse bois fabriquée sur mesure, conçue pour le transport international.'],
 common.customs,
 ['Combien coûte la livraison ?','Les frais de transport dépendent du poids, du support choisi et de la destination ; ils sont chiffrés dans votre devis.'],
 ['Le support change-t-il le transport ?','Oui : la résine, plus légère, réduit le poids à transporter ; le ciment est plus lourd mais plus robuste.'],
 ['Que faire si la pièce arrive abîmée ?','Notez des réserves précises sur le bon de livraison, prenez des photos et prévenez-nous sous 48 heures.'],
 ['Puis-je retourner une pièce ?','Les pièces sur mesure ne sont ni reprises ni échangées, sauf défaut de fabrication ou dommage de transport signalé dans les délais.'],
 ['Suivez-vous l’expédition ?','Oui, nous vous transmettons les informations de suivi dès le départ de l’atelier.'],
 common.delay,common.payment
];
