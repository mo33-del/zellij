// Contenus de vente communs aux fiches produit, par famille.
export const placements={
 fontaines:[
  ['Patio et riad','Le chant de l’eau au cœur de la maison : la fontaine devient le point de rencontre du patio.'],
  ['Jardin et terrasse','Adossée à un mur extérieur, elle rafraîchit l’atmosphère d’une terrasse ou d’un jardin.'],
  ['Entrée et hall','Une pièce d’accueil spectaculaire qui donne le ton dès la porte d’entrée.'],
  ['Hôtels, restaurants et spas','Un point focal mémorable pour un lobby, une cour de restaurant ou un hammam.']
 ],
 tables:[['Salle à manger','Une table de caractère pour les repas en famille.'],['Terrasse abritée','Un plateau en zellige qui supporte la vie dehors.'],['Salon','En table basse, elle devient la pièce centrale du salon.'],['Cafés et restaurants','Un mobilier durable et singulier pour l’accueil des clients.']],
 vasques:[['Salle de bain','Une vasque à poser qui transforme le plan de toilette.'],['Toilettes invités','Un objet décoratif dans une petite pièce.'],['Hammam et spa','Le zellige, matériau traditionnel des lieux d’eau.'],['Hôtels','Des salles de bain d’exception, chambre après chambre.']],
 miroirs:[['Entrée','Un miroir qui agrandit et accueille.'],['Salon','Une pièce murale forte au-dessus d’une console ou d’un buffet.'],['Chambre','Un reflet encadré de motifs de Fès.'],['Hôtels et boutiques','Une signature décorative remarquée.']],
 panneaux:[['Salon','Une œuvre murale au-dessus d’un canapé ou d’une banquette.'],['Entrée','Une composition graphique dès l’arrivée.'],['Patio','Un tableau de zellige à la lumière naturelle.'],['Restaurants','Un mur signature pour l’identité du lieu.']],
 jardinieres:[['Terrasse','Des plantations mises en valeur par la couleur de l’émail.'],['Entrée','Un accueil végétal soigné.'],['Patio','Un olivier ou un citronnier dans son écrin de zellige.'],['Intérieur','Une plante verte dans un cache-pot unique.']]
};

export const orderSteps=[
 ['Votre demande','Le modèle, vos dimensions et une photo de l’espace, par WhatsApp, email ou formulaire.'],
 ['Proposition et devis','Couleurs, dimensions et prix ferme sous 24 h, sans engagement.'],
 ['Fabrication à Marrakech','Assemblage à la main du zellige de Fès, avec photos de l’avancement.'],
 ['Livraison','Caisse bois sur mesure, suivi d’envoi et conseils d’installation.']
];

export const guideLinks=[
 ['/guide-zellige#fabrication','Comment le zellige est fabriqué','Les six étapes, de l’argile au motif.'],
 ['/guide-zellige#exterieur','Zellige en extérieur et gel','Les précautions selon votre climat.'],
 ['/guide-zellige#entretien','Entretenir le zellige','Les bons gestes pour garder l’éclat de l’émail.'],
 ['/nuancier','Composer ma palette','Choisir les émaux de votre fontaine, avec leurs références.']
];

// Deux supports au choix, même prix : le poids et la durabilité changent.
export const SUPPORTS=[
 ['Ciment','Le support traditionnel : plus lourd, très robuste et durable, idéal en extérieur comme en intérieur.'],
 ['Résine','Plus légère : transport et pose facilités, idéale en intérieur ou à l’abri.']
];

// Taille de base des fontaines murales (hauteur × largeur), réalisables sur mesure.
export const FOUNTAIN_STANDARD={outline:'arch-fountain',w:80,h:120};

// Icônes des idées d’installation, par famille (même ordre que placements).
export const placementIcons={
 fontaines:['arch','leaf','door','building'],
 tables:['door','sun','arch','building'],
 vasques:['drop','door','sparkle','building'],
 miroirs:['door','arch','sparkle','building'],
 panneaux:['arch','door','sun','building'],
 jardinieres:['sun','door','leaf','arch']
};
export const guideIcons=['hand','sun','sparkle','swatch'];

// Points forts de la section éditoriale.
export const editorialFeatures={
 fontaines:[
  ['drop','Eau en circuit fermé','Une pompe recycle l’eau du bassin : pas besoin d’arrivée d’eau permanente.'],
  ['sun','Intérieur et extérieur','Patio, jardin, entrée ou hall d’hôtel, à l’abri du gel en hiver.'],
  ['palette','Votre palette','Le même dessin réalisé dans les couleurs de votre choix.'],
  ['shield','Fait pour durer','Émail cuit au four et tesselles posées une à une au mortier.']
 ],
 default:[
  ['hand','Zellige de Fès','Tesselles de Fès, posées à la main dans notre atelier de Marrakech.'],
  ['palette','Votre palette','Le même dessin réalisé dans les couleurs de votre choix.'],
  ['ruler','Sur mesure','Dimensions adaptées à votre espace.'],
  ['shield','Fait pour durer','Émail cuit au four, entretien simple au quotidien.']
 ]
};
