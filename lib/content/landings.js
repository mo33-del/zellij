// Pages commerciales SEO : une intention de recherche distincte par page.
// Données commerciales reprises du site (120 × 80 cm, 5 200 MAD, ciment ou résine, Fès → Marrakech).
const STD='La taille standard est de 120 cm de hauteur pour 80 cm de largeur, au prix de 5 200 MAD, sur support ciment ou résine au même prix.';
const commonFaq={
 price:['Combien coûte une fontaine en zellige ?','Une fontaine murale en taille standard (120 × 80 cm) coûte 5 200 MAD. Les dimensions sur mesure font l’objet d’un devis gratuit, établi sous 24 h.'],
 delay:['Quel est le délai de fabrication ?','Comptez 4 à 8 semaines de fabrication selon la taille et la finesse du motif, puis le transport.'],
 delivery:['Livrez-vous hors du Maroc ?','Oui, au Maroc, en Europe et à l’international, dans une caisse bois fabriquée sur mesure. Les droits et taxes d’importation éventuels sont à la charge du destinataire.'],
 support:['Ciment ou résine : que choisir ?','Les deux supports sont au même prix. Le ciment, plus lourd, est le plus robuste et durable, idéal en extérieur ; la résine, plus légère, facilite le transport et la pose, idéale en intérieur ou à l’abri.'],
 colors:['Puis-je choisir les couleurs ?','Oui. Chaque modèle se réalise dans les émaux de votre choix parmi les références de notre nuancier ; l’aperçu en ligne est indicatif et chaque teinte est confirmée avec vous.'],
 pump:['La fontaine fonctionne-t-elle en circuit fermé ?','Oui : une pompe de recirculation recycle l’eau du bassin, une prise électrique à proximité suffit.'],
 quote:['Comment obtenir un devis ?','Envoyez sur WhatsApp ou par email le modèle choisi, vos dimensions et une photo de l’emplacement : nous répondons sous 24 h, du lundi au samedi.'],
 origin:['D’où vient votre zellige ?','Les tesselles sont émaillées et taillées à Fès ; les fontaines sont assemblées à la main dans notre atelier de Marrakech.']
};

export const landings={
 'fontaine-marocaine':{
  title:'Fontaine marocaine en zellige : modèles et prix',
  description:'Fontaines marocaines murales en zellige de Fès, fabriquées à la main à Marrakech : 24 modèles, taille standard 120 × 80 cm à 5 200 MAD, sur mesure et livraison internationale.',
  h1:'Fontaine marocaine en zellige',crumb:'Fontaine marocaine',
  lead:'La fontaine murale en zellige est l’une des pièces les plus emblématiques de l’artisanat marocain. Découvrez nos modèles, leurs caractéristiques et la façon dont nous les fabriquons.',
  answer:'Une fontaine marocaine est un point d’eau mural habillé de zellige, mosaïque de terre cuite émaillée taillée à la main. Chez Zellij Fassi, chaque fontaine est réalisée avec du zellige de Fès dans notre atelier de Marrakech. '+STD,
  sections:[
   {id:'definition',title:'Qu’est-ce qu’une fontaine marocaine ?',body:[
    'Dans les riads, les médersas et les maisons traditionnelles, la fontaine est le cœur du patio : un panneau mural décoré, une arche, un robinet et un bassin qui recueille l’eau. Le décor est réalisé en <a href="/guide-zellige">zellige</a>, une mosaïque composée de tesselles émaillées taillées une à une.',
    'Nos fontaines reprennent cette composition classique : un encadrement, une arche souvent outrepassée, un motif central (étoiles, rosaces, palmiers, damier) et un bassin en demi-lune ou trilobé.']},
   {id:'modeles',title:'Les familles de modèles',body:[
    'Notre catalogue réunit 24 fontaines murales, que l’on peut regrouper par style :',
    {list:['<strong>Géométriques étoilées</strong> : résilles d’étoiles et de rosaces, en bleu de Fès, vert ou turquoise.','<strong>Polychromes</strong> : compositions riches mêlant bleu, vert, rouge et jaune, comme la fontaine Prestige.','<strong>Figuratives</strong> : palmiers ou arbre de vie dessinés en zellige.','<strong>Damier et losanges</strong> : motifs graphiques en bleu et blanc.','<strong>Ton sur ton</strong> : zellige beige ou vert monochrome pour un esprit plus contemporain.']},
    {image:'ZF-003'}]},
   {id:'caracteristiques',title:'Dimensions, prix et supports',body:[
    {table:{head:['Caractéristique','Fontaine standard'],rows:[['Dimensions','120 cm de hauteur × 80 cm de largeur'],['Prix','5 200 MAD'],['Support','Ciment ou résine, au même prix'],['Fabrication','4 à 8 semaines, à Marrakech'],['Personnalisation','Dimensions, couleurs, bassin et robinet sur mesure']]}},
    'Le choix du support change le poids et l’usage : le ciment est plus lourd et plus robuste, la résine plus légère. Le <a href="/blog/zellige-ciment-ou-resine">comparatif ciment ou résine</a> détaille les différences.']},
   {id:'fabrication',title:'De Fès à Marrakech',body:[
    'Le zellige est émaillé et taillé à Fès, berceau historique de cet art. Les tesselles rejoignent ensuite notre <a href="/atelier">atelier de Marrakech</a>, où le maâlem compose le motif à l’envers, pièce par pièce, puis l’applique sur le support choisi.',
    'Chaque fontaine est emballée dans une caisse bois sur mesure pour être livrée au Maroc, en Europe ou à l’international.']}
  ],
  keyPoints:['La fontaine marocaine associe un panneau mural, une arche et un bassin, décorés de zellige.','Taille standard 120 × 80 cm à 5 200 MAD.','Support ciment ou résine au même prix.','24 modèles déclinables dans vos couleurs.','Zellige de Fès, fabrication à la main à Marrakech.'],
  products:['ZF-003','ZF-047','ZF-002','ZF-040','ZF-099','ZF-105'],
  faqs:[commonFaq.price,commonFaq.origin,commonFaq.support,commonFaq.colors,commonFaq.pump,commonFaq.delay,commonFaq.delivery,commonFaq.quote],
  links:[['/fontaine-zellige-sur-mesure','Fontaine sur mesure','Adapter dimensions et couleurs à votre mur.'],['/fontaine-riad','Fontaine pour riad','Choisir le modèle de votre patio.'],['/blog/prix-fontaine-marocaine-zellige','Prix d’une fontaine','Ce qui fait varier le prix.'],['/nuancier','Nuancier des émaux','Composer votre palette.']]
 },
 'fontaine-zellige-sur-mesure':{
  title:'Fontaine en zellige sur mesure : dimensions et couleurs',
  description:'Faites réaliser une fontaine en zellige sur mesure : largeur, hauteur, bassin, robinet et couleurs adaptés à votre espace. Zellige de Fès, atelier à Marrakech, devis sous 24 h.',
  h1:'Fontaine en zellige sur mesure',crumb:'Fontaine sur mesure',
  lead:'Votre mur est plus large, votre patio plus intime, votre palette différente ? Chaque fontaine de notre catalogue peut être adaptée à votre projet.',
  answer:'Toutes nos fontaines peuvent être réalisées sur mesure : dimensions, profondeur du bassin, position du robinet et couleurs des émaux. La taille standard (120 × 80 cm) est à 5 200 MAD ; une taille sur mesure fait l’objet d’un devis gratuit sous 24 h.',
  sections:[
   {id:'personnaliser',title:'Ce que vous pouvez personnaliser',body:[
    {list:['<strong>Dimensions</strong> : largeur et hauteur adaptées à votre mur.','<strong>Bassin</strong> : forme et profondeur.','<strong>Robinet</strong> : position, ou version sans robinet.','<strong>Couleurs</strong> : encadrement, fond, motif, accents et bassin, choisis dans notre <a href="/nuancier">nuancier</a>.','<strong>Support</strong> : ciment ou résine, au même prix.']},
    'Le configurateur de chaque fiche produit vous permet de visualiser ces choix et de nous envoyer un récapitulatif complet, avec les références des émaux.']},
   {id:'etapes',title:'Comment se déroule un projet sur mesure',body:[
    {steps:[['Votre demande','Le modèle de départ, les dimensions de l’emplacement et une photo.'],['Proposition','Nous confirmons la faisabilité, les couleurs et le prix ; devis gratuit sous 24 h.'],['Validation','Vous validez le devis et versez l’acompte ; les teintes sont confirmées avec vous.'],['Fabrication','4 à 8 semaines à Marrakech, avec photos de l’avancement.'],['Livraison','Caisse bois sur mesure et conseils d’installation.']]}]},
   {id:'mesurer',title:'Bien préparer vos mesures',body:[
    'Mesurez la largeur et la hauteur disponibles sur le mur, la distance par rapport aux angles et aux ouvertures, et repérez la prise électrique la plus proche pour la pompe. Une photo de face de l’emplacement nous aide à proposer les bonnes proportions.',
    {note:'Les dimensions sur mesure sont confirmées dans le devis ; nous n’annonçons pas de prix sur mesure avant d’avoir étudié votre projet.'}]}
  ],
  keyPoints:['Dimensions, bassin, robinet et couleurs adaptables.','Taille standard 120 × 80 cm à 5 200 MAD ; sur mesure sur devis.','Devis gratuit sous 24 h.','Fabrication en 4 à 8 semaines.'],
  products:['ZF-046','ZF-059','ZF-103','ZF-070','ZF-101','ZF-045'],
  faqs:[['Le sur mesure coûte-t-il plus cher ?','Le prix dépend des dimensions et du motif ; il est indiqué dans un devis gratuit. La taille standard reste à 5 200 MAD.'],['Peut-on faire une fontaine plus petite ?','Oui, la plupart des modèles peuvent être réalisés dans un format plus compact.'],commonFaq.colors,commonFaq.support,commonFaq.delay,commonFaq.quote,commonFaq.delivery,commonFaq.pump],
  links:[['/fontaines','Toutes les fontaines','Choisir un modèle de départ.'],['/nuancier','Nuancier des émaux','Composer votre palette.'],['/professionnels','Espace professionnels','Projets en série et hôtellerie.']]
 },
 'fontaine-riad':{
  title:'Fontaine pour riad en zellige : choisir son modèle',
  description:'Bien choisir la fontaine en zellige de votre riad ou de votre patio : proportions, emplacement, couleurs et modèles adaptés. Zellige de Fès, fabrication à Marrakech.',
  h1:'Une fontaine en zellige pour votre riad',crumb:'Fontaine pour riad',
  lead:'Dans un riad, la fontaine organise le patio : elle attire le regard, rafraîchit l’air et donne le ton de la décoration.',
  answer:'Pour un riad, choisissez une fontaine murale proportionnée au mur principal du patio, dans des couleurs qui répondent aux zelliges et enduits existants. La taille standard de 120 × 80 cm convient à la plupart des patios ; elle peut être agrandie sur mesure.',
  sections:[
   {id:'emplacement',title:'Où placer la fontaine dans le patio',body:[
    'On installe généralement la fontaine sur le mur que l’on voit en entrant, ou dans l’axe d’une ouverture, pour qu’elle devienne le point focal. Prévoyez un mur porteur, un sol stable et une prise électrique à proximité pour la pompe.']},
   {id:'proportions',title:'Choisir les bonnes proportions',body:[
    'La fontaine doit rester lisible sans écraser l’espace. Sur un mur étroit, un modèle standard de 80 cm de large suffit ; dans un grand patio, une version sur mesure plus large ou plus haute équilibre la composition.']},
   {id:'style',title:'Accorder le style au riad',body:[
    {list:['Riad traditionnel aux zelliges colorés : modèles <strong>polychromes</strong> ou <strong>étoilés</strong>.','Patio aux enduits clairs (tadelakt, chaux) : modèles <strong>bleu de Fès</strong>, <strong>vert</strong> ou <strong>ton sur ton</strong>.','Ambiance jardin : motifs <strong>palmier</strong> ou <strong>arbre de vie</strong>.']},
    {image:'ZF-099'}]}
  ],
  keyPoints:['Placer la fontaine dans l’axe de la vue principale.','Prévoir mur porteur, sol stable et prise électrique.','Taille standard 120 × 80 cm, agrandissable sur mesure.','Accorder les couleurs aux zelliges et enduits existants.'],
  products:['ZF-104','ZF-099','ZF-048','ZF-003','ZF-043','ZF-072'],
  faqs:[['Quelle taille de fontaine pour un patio ?','La taille standard de 120 × 80 cm convient à la plupart des patios ; nous l’adaptons sur mesure pour les grands murs.'],['Faut-il une arrivée d’eau ?','Non, la fontaine fonctionne en circuit fermé avec une pompe ; une prise électrique à proximité suffit.'],commonFaq.support,commonFaq.colors,commonFaq.price,commonFaq.delay,commonFaq.delivery,commonFaq.quote],
  links:[['/blog/quelle-fontaine-choisir-riad','Quelle fontaine pour un riad ?','Le guide complet.'],['/fontaine-marocaine','Fontaine marocaine','Nos modèles et prix.'],['/professionnels','Riads et hôtels','Projets professionnels.']]
 },
 'fontaine-jardin':{
  title:'Fontaine de jardin en zellige : modèles muraux',
  description:'Fontaine murale en zellige pour jardin et terrasse : modèles, support ciment conseillé, emplacement et entretien. Zellige de Fès, fabrication à la main à Marrakech.',
  h1:'Fontaine de jardin en zellige',crumb:'Fontaine de jardin',
  lead:'Adossée à un mur de jardin ou de terrasse, une fontaine en zellige crée un point de fraîcheur et de couleur au milieu de la végétation.',
  answer:'Pour un jardin, choisissez une fontaine murale sur support ciment, plus robuste en extérieur, installée contre un mur porteur et sur un sol stable. En climat froid, videz le bassin et protégez la fontaine en hiver. Taille standard 120 × 80 cm à 5 200 MAD.',
  sections:[
   {id:'choisir',title:'Choisir une fontaine pour l’extérieur',body:[
    'Toutes nos fontaines sont murales : elles s’adossent à un mur de clôture, de façade ou de terrasse. Le <strong>support ciment</strong> est conseillé à l’extérieur pour sa robustesse ; la résine convient mieux aux espaces abrités.']},
   {id:'ambiance',title:'Créer une ambiance de jardin',body:[
    'Les verts, les turquoises et les motifs végétaux (palmier, arbre de vie) prolongent naturellement le jardin. Les tons bleu de Fès apportent un contraste lumineux avec le feuillage.',
    {image:'ZF-042'}]},
   {id:'entretien',title:'Entretien au fil des saisons',body:[
    {list:['Nettoyez le zellige à l’eau tiède et au savon noir, sans produit acide ni abrasif.','Retirez régulièrement les feuilles du bassin.','En climat froid, videz le bassin et la pompe avant les gelées.']},
    'Notre article sur <a href="/blog/fontaine-zellige-exterieur">la fontaine en zellige en extérieur</a> détaille les précautions selon votre climat.']}
  ],
  keyPoints:['Support ciment conseillé en extérieur.','Mur porteur et sol stable.','Vider bassin et pompe avant les gelées.','Verts, turquoises et motifs végétaux pour le jardin.'],
  products:['ZF-042','ZF-099','ZF-101','ZF-002','ZF-047','ZF-108'],
  faqs:[commonFaq.support,['Le zellige résiste-t-il au gel ?','Le zellige est une terre cuite émaillée : en climat froid, protégez la fontaine et videz le bassin avant les gelées.'],commonFaq.pump,['Comment nettoyer une fontaine de jardin ?','À l’eau tiède et au savon noir, avec un chiffon doux ; évitez les produits acides et abrasifs.'],commonFaq.price,commonFaq.colors,commonFaq.delay,commonFaq.delivery],
  links:[['/fontaine-murale-exterieure','Fontaine murale extérieure','Les points techniques.'],['/blog/entretenir-fontaine-zellige','Entretenir une fontaine','Les bons gestes.'],['/fontaines','Toutes les fontaines','Voir les 24 modèles.']]
 },
 'fontaine-murale-exterieure':{
  title:'Fontaine murale extérieure en zellige : guide technique',
  description:'Installer une fontaine murale en zellige à l’extérieur : support ciment, mur porteur, alimentation de la pompe, exposition au soleil et au gel. Devis gratuit sous 24 h.',
  h1:'Fontaine murale extérieure en zellige',crumb:'Fontaine murale extérieure',
  lead:'Façade, mur de clôture, terrasse : les points techniques à vérifier avant d’installer une fontaine en zellige à l’extérieur.',
  answer:'Une fontaine murale extérieure doit être posée contre un mur porteur, sur un sol stable, avec une prise électrique protégée à proximité pour la pompe. Le support ciment est conseillé ; en climat froid, la fontaine doit être vidée et protégée l’hiver.',
  sections:[
   {id:'mur',title:'Le mur et le sol',body:[
    'Le panneau et le bassin forment une pièce lourde, surtout sur support ciment. Elle se pose contre un mur porteur et sur un sol stable et de niveau. Faites vérifier le support par un professionnel si vous avez un doute.']},
   {id:'electricite',title:'Pompe et électricité',body:[
    'La fontaine fonctionne en circuit fermé : une pompe recycle l’eau du bassin. Prévoyez une prise extérieure protégée, installée selon les normes en vigueur par un électricien.']},
   {id:'exposition',title:'Soleil, pluie et gel',body:[
    {table:{head:['Situation','Recommandation'],rows:[['Plein soleil','Pas de contrainte particulière pour l’émail ; surveillez le niveau d’eau.'],['Climat doux','Usage toute l’année.'],['Climat froid','Support ciment, vidange avant les gelées, protection l’hiver.'],['Mur exposé à la pluie','Entretien régulier des joints.']]}}]}
  ],
  keyPoints:['Mur porteur et sol stable indispensables.','Prise extérieure protégée pour la pompe.','Support ciment conseillé.','Vidange et protection en climat froid.'],
  products:['ZF-105','ZF-106','ZF-040','ZF-048','ZF-044','ZF-107'],
  faqs:[commonFaq.support,['Faut-il une arrivée d’eau ?','Non, la fontaine fonctionne en circuit fermé ; il suffit de remplir le bassin et de compléter le niveau.'],['Qui installe la fontaine ?','Nous fournissons les conseils d’installation ; la pose et le raccordement électrique sont à confier à un professionnel.'],['Le zellige résiste-t-il au gel ?','En climat froid, videz le bassin, protégez la fontaine et préférez le support ciment.'],commonFaq.price,commonFaq.delay,commonFaq.delivery,commonFaq.quote],
  links:[['/blog/installer-fontaine-murale-marocaine','Installer une fontaine murale','Le guide étape par étape.'],['/fontaine-jardin','Fontaine de jardin','Ambiance et modèles.'],['/blog/poids-fontaine-artisanale','Poids d’une fontaine','Ce qui le fait varier.']]
 },
 'artisan-zellige-marrakech':{
  title:'Artisan zellige à Marrakech : fontaines sur mesure',
  description:'Zellij Fassi, artisan zellige à Marrakech : fontaines murales en zellige de Fès fabriquées à la main, sur mesure, pour particuliers, riads et professionnels.',
  h1:'Artisan zellige à Marrakech',crumb:'Artisan zellige Marrakech',
  lead:'Notre atelier de Marrakech assemble à la main des fontaines murales en zellige de Fès, pour les maisons, les riads et les projets professionnels.',
  answer:'Zellij Fassi est un atelier de Marrakech spécialisé dans les fontaines murales en zellige. Le zellige vient de Fès ; nos maâlems composent et assemblent chaque fontaine à la main, en taille standard (120 × 80 cm, 5 200 MAD) ou sur mesure.',
  sections:[
   {id:'savoir-faire',title:'Un savoir-faire entre Fès et Marrakech',body:[
    'Les tesselles sont émaillées et taillées à Fès. À Marrakech, l’atelier compose le motif à l’envers, tesselle par tesselle, puis l’applique sur un support ciment ou résine. Découvrez les étapes sur la page <a href="/atelier">L’atelier</a>.']},
   {id:'travailler',title:'Travailler avec l’atelier',body:[
    {list:['Choisissez un modèle parmi nos 24 fontaines, ou partez d’une inspiration.','Composez vos couleurs dans le <a href="/nuancier">nuancier</a>.','Recevez un devis gratuit sous 24 h.','Visite de l’atelier sur rendez-vous, ou vidéo des pièces en cours.']}]},
   {id:'pour-qui',title:'Pour les particuliers et les professionnels',body:[
    'Nous réalisons des pièces uniques pour les particuliers comme des projets en plusieurs exemplaires pour les riads, les hôtels et les décorateurs. Les professionnels disposent d’un <a href="/professionnels">espace dédié</a>.',
    {image:'ZF-002'}]}
  ],
  keyPoints:['Atelier à Marrakech, zellige de Fès.','Fontaines murales sur mesure.','Visite sur rendez-vous.','Devis gratuit sous 24 h.'],
  products:['ZF-002','ZF-003','ZF-047','ZF-099','ZF-041','ZF-072'],
  faqs:[commonFaq.origin,['Peut-on visiter l’atelier ?','Oui, sur rendez-vous à Marrakech ; nous pouvons aussi vous envoyer une vidéo des pièces en cours.'],['Livrez-vous à Marrakech ?','Oui, au Maroc comme à l’international ; les modalités sont précisées dans le devis.'],commonFaq.price,commonFaq.support,commonFaq.colors,commonFaq.delay,commonFaq.quote],
  links:[['/atelier','L’atelier','Notre façon de travailler.'],['/professionnels','Espace professionnels','Architectes, hôtels, riads.'],['/blog/reconnaitre-zellige-de-fes','Reconnaître le zellige de Fès','Les signes du fait main.']]
 }
};
