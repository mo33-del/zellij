// Articles du blog : contenus factuels, sans chiffre non vérifié (poids, tarifs de transport, taxes exactes).
const D='2026-12-29';
const F={
 price:['Combien coûte une fontaine en zellige chez Zellij Fassi ?','Une fontaine murale en taille standard (120 × 80 cm) coûte 5 200 MAD, sur support ciment ou résine au même prix. Une taille sur mesure fait l’objet d’un devis gratuit sous 24 h.'],
 support:['Ciment ou résine : que choisir ?','Les deux supports sont au même prix. Le ciment, plus lourd, est le plus robuste et durable, idéal en extérieur ; la résine, plus légère, facilite le transport et la pose, idéale en intérieur ou à l’abri.'],
 delay:['Quel est le délai de fabrication ?','Comptez 4 à 8 semaines selon la taille et la finesse du motif, puis le transport.'],
 quote:['Comment obtenir un devis ?','Envoyez le modèle, vos dimensions et une photo de l’emplacement sur WhatsApp ou par email : réponse sous 24 h, du lundi au samedi.'],
 colors:['Puis-je choisir les couleurs ?','Oui, parmi les références de notre nuancier ; l’aperçu en ligne est indicatif et chaque teinte est confirmée avec vous avant fabrication.'],
 care:['Comment entretenir le zellige ?','Eau tiède, un peu de savon noir et un chiffon doux ; évitez les produits acides, javellisés ou abrasifs.'],
 delivery:['Livrez-vous hors du Maroc ?','Oui, au Maroc, en Europe et à l’international, dans une caisse bois sur mesure ; les droits et taxes d’importation éventuels sont à la charge du destinataire.'],
 pump:['Faut-il une arrivée d’eau ?','Non : la fontaine fonctionne en circuit fermé avec une pompe de recirculation ; une prise électrique à proximité suffit.']
};
const STD='La taille standard de nos fontaines murales est de 120 × 80 cm, au prix de 5 200 MAD, sur support ciment ou résine au même prix.';

export const articles=[
 {slug:'prix-fontaine-marocaine-zellige',date:D,readTime:6,
  title:'Prix d’une fontaine marocaine en zellige : ce qui le fait varier',
  description:'Quel est le prix d’une fontaine marocaine en zellige ? Notre prix standard, les facteurs qui font varier un devis sur mesure et les frais à prévoir.',
  h1:'Quel est le prix d’une fontaine marocaine en zellige ?',
  lead:'Le prix d’une fontaine en zellige dépend surtout de sa taille, de la finesse du motif et du support. Voici comment nous le calculons.',
  answer:'Chez Zellij Fassi, une fontaine murale en zellige de taille standard (120 × 80 cm) coûte 5 200 MAD, sur support ciment ou résine au même prix. Une fontaine sur mesure est chiffrée sur devis selon ses dimensions et son décor ; le transport et les éventuelles taxes d’importation s’ajoutent.',
  sections:[
   {id:'standard',title:'Le prix d’une fontaine standard',body:['Nos 24 modèles de fontaines murales partagent la même taille de référence : 120 cm de hauteur pour 80 cm de largeur. À cette taille, le prix est de <strong>5 200 MAD</strong>, quel que soit le modèle et quel que soit le support, ciment ou résine.','Ce prix comprend la fabrication à la main dans notre atelier de Marrakech, avec du zellige de Fès, dans les couleurs choisies parmi notre nuancier.',{table:{head:['Élément','Fontaine standard'],rows:[['Dimensions','120 × 80 cm'],['Prix','5 200 MAD'],['Support','Ciment ou résine, même prix'],['Couleurs','Au choix dans le nuancier']]}}]},
   {id:'facteurs',title:'Ce qui fait varier un devis sur mesure',body:['Dès que l’on sort de la taille standard, le prix est établi sur devis. Quatre facteurs comptent :',{list:['<strong>La surface de zellige</strong> : une fontaine plus grande demande plus de tesselles et plus de temps de pose.','<strong>La finesse du motif</strong> : plus les tesselles sont petites et nombreuses, plus la taille et l’assemblage sont longs.','<strong>La structure</strong> : profondeur du bassin, position du robinet, adaptations particulières.','<strong>La quantité</strong> : un projet de plusieurs fontaines est chiffré globalement.']},'Nous n’annonçons pas de prix sur mesure sans avoir étudié le projet : envoyez-nous vos dimensions et une photo de l’emplacement pour un devis précis.']},
   {id:'frais',title:'Les frais à prévoir en plus',body:['Le transport dépend du poids, du support choisi et de la destination ; il est chiffré dans le devis. Hors du Maroc, des droits de douane et une TVA d’importation peuvent s’appliquer selon le pays : ils sont à la charge du destinataire. Notre article sur <a href="/blog/importer-fontaine-marocaine-france">l’importation en France</a> détaille ces points.']},
   {id:'comparer',title:'Comparer les offres',body:['Pour comparer deux fontaines, vérifiez les dimensions exactes, la nature du zellige (taillé à la main ou carreaux industriels), le support et ce qui est compris (pompe, robinet, emballage). Un prix bas cache parfois un zellige moulé ou une mosaïque industrielle.',{figure:'inline'}]}
  ],
  keyPoints:['Fontaine standard 120 × 80 cm : 5 200 MAD.','Ciment ou résine au même prix.','Sur mesure : devis selon surface, motif et structure.','Transport et taxes d’importation en sus.'],
  products:['ZF-003','ZF-047','ZF-002'],
  faqs:[F.price,['Le prix change-t-il selon le modèle ?','Non : à la taille standard de 120 × 80 cm, tous nos modèles sont au même prix de 5 200 MAD.'],F.support,['Le transport est-il compris ?','Non, il est chiffré dans le devis selon la destination et le poids de la pièce.'],F.delay,F.quote,F.delivery,F.colors],
  links:[['/fontaine-marocaine','Fontaine marocaine','Nos modèles et prix.'],['/blog/zellige-ciment-ou-resine','Ciment ou résine','Comparer les supports.'],['/fontaine-zellige-sur-mesure','Sur mesure','Adapter la fontaine à votre mur.']]
 },
 {slug:'installer-fontaine-murale-marocaine',date:D,readTime:6,
  title:'Comment installer une fontaine murale marocaine',
  description:'Installer une fontaine murale marocaine en zellige : choisir le mur, préparer le sol et l’électricité, poser, remplir et mettre en service la pompe.',
  h1:'Comment installer une fontaine murale marocaine ?',
  lead:'Une fontaine en zellige est une pièce lourde et durable : une installation soignée garantit sa stabilité et son bon fonctionnement.',
  answer:'Une fontaine murale marocaine s’installe contre un mur porteur, sur un sol stable et de niveau, avec une prise électrique à proximité pour la pompe. Elle fonctionne en circuit fermé : il suffit de remplir le bassin. La pose et le raccordement électrique sont à confier à un professionnel.',
  sections:[
   {id:'emplacement',title:'Choisir l’emplacement',body:['Choisissez un mur porteur, capable de supporter une pièce lourde, et un sol stable, plan et de niveau. Vérifiez l’espace disponible : la taille standard est de 120 cm de hauteur pour 80 cm de largeur, plus la profondeur du bassin.','À l’intérieur, éloignez la fontaine des meubles sensibles à l’humidité ; à l’extérieur, préférez un mur abrité des vents dominants.']},
   {id:'preparer',title:'Préparer le support et l’électricité',body:[{list:['Vérifiez la planéité du sol et corrigez-la si nécessaire.','Prévoyez une prise électrique proche, protégée à l’extérieur, installée selon les normes par un électricien.','Prévoyez un passage discret pour le câble de la pompe.']}]},
   {id:'poser',title:'Les étapes de pose',body:[{steps:[['Déballage','Sortez la fontaine de sa caisse bois avec précaution, à plusieurs personnes.'],['Positionnement','Placez-la contre le mur et vérifiez le niveau.'],['Fixation','Fixez-la au mur selon les conseils fournis avec la livraison.'],['Raccordement','Branchez la pompe sur la prise prévue.'],['Mise en eau','Remplissez le bassin, puis mettez la pompe en marche.']]},{note:'Nous transmettons les conseils d’installation avec chaque fontaine ; la pose et l’électricité relèvent d’un professionnel qualifié.'}]},
   {id:'apres',title:'Après l’installation',body:['Surveillez le niveau d’eau, surtout en été, et complétez-le régulièrement pour que la pompe ne tourne jamais à vide. Nettoyez le zellige au savon noir, sans produit acide. Voir notre article <a href="/blog/entretenir-fontaine-zellige">entretenir une fontaine en zellige</a>.']}
  ],
  keyPoints:['Mur porteur et sol stable de niveau.','Prise électrique proche, protégée en extérieur.','Circuit fermé : pas d’arrivée d’eau.','Pose et électricité par un professionnel.'],
  products:['ZF-040','ZF-105','ZF-048'],
  faqs:[F.pump,['Faut-il un plombier ?','Pas d’arrivée d’eau nécessaire ; en revanche, la fixation et l’électricité sont à confier à des professionnels.'],['La fontaine est-elle livrée prête à poser ?','Elle est livrée en caisse bois avec des conseils d’installation.'],['Peut-on l’installer à l’étage ?','Oui si le plancher le permet ; le support résine, plus léger, facilite la pose en étage.'],F.support,F.care,F.delivery,F.quote],
  links:[['/fontaine-murale-exterieure','Fontaine murale extérieure','Les points techniques.'],['/blog/poids-fontaine-artisanale','Poids d’une fontaine','Ce qui le fait varier.'],['/fontaines','Toutes les fontaines','Voir les modèles.']]
 },
 {slug:'zellige-ciment-ou-resine',date:D,readTime:5,
  title:'Zellige sur ciment ou sur résine : quelles différences ?',
  description:'Fontaine en zellige sur ciment ou sur résine : poids, robustesse, usage intérieur ou extérieur. Même prix chez Zellij Fassi, comment choisir ?',
  h1:'Zellige sur ciment ou sur résine : quelles différences ?',
  lead:'Chez Zellij Fassi, le zellige de chaque fontaine peut être appliqué sur un support ciment ou résine. Les deux coûtent le même prix ; leur poids et leur usage diffèrent.',
  answer:'Le ciment et la résine sont proposés au même prix. Le support ciment, plus lourd, est le plus robuste et durable, idéal en extérieur. Le support résine, plus léger, facilite le transport et la pose, idéal en intérieur ou dans un espace abrité. Le zellige et le motif sont identiques dans les deux cas.',
  sections:[
   {id:'comparatif',title:'Le comparatif',body:[{table:{head:['Critère','Ciment','Résine'],rows:[['Prix','Identique','Identique'],['Poids','Plus lourd','Plus léger'],['Robustesse','La plus élevée','Bonne'],['Usage conseillé','Extérieur et intérieur','Intérieur et espaces abrités'],['Transport et pose','Plus exigeants','Facilités'],['Aspect du zellige','Identique','Identique']]}}]},
   {id:'ciment',title:'Quand choisir le ciment',body:['Le ciment est le support traditionnel. Sa masse lui donne une grande stabilité et une excellente durabilité : c’est le choix conseillé pour un jardin, une terrasse, une façade ou un espace très fréquenté. En climat froid, il reste nécessaire de vider la fontaine et de la protéger l’hiver.']},
   {id:'resine',title:'Quand choisir la résine',body:['La résine allège la pièce : elle est plus simple à transporter, à manipuler et à installer, notamment en étage ou dans un appartement. Elle convient parfaitement à un salon, une entrée, un hall ou un patio couvert.']},
   {id:'choisir',title:'Comment trancher',body:['Posez-vous trois questions : la fontaine sera-t-elle à l’extérieur ? Le plancher ou l’accès imposent-ils une pièce légère ? Le transport est-il long ? En cas de doute, indiquez-nous l’emplacement dans votre demande : nous vous conseillons le support adapté.',{figure:'inline'}]}
  ],
  keyPoints:['Même prix pour le ciment et la résine.','Ciment : plus lourd, plus robuste, idéal en extérieur.','Résine : plus légère, transport et pose facilités.','Le zellige et le motif sont identiques.'],
  products:['ZF-047','ZF-002','ZF-101'],
  faqs:[F.support,['Le zellige est-il différent selon le support ?','Non, les tesselles et le motif sont identiques ; seul le support change.'],['Peut-on mettre une fontaine en résine dehors ?','Elle convient surtout aux espaces abrités ; pour un jardin exposé, le ciment est conseillé.'],['Le support change-t-il le transport ?','Oui : la résine réduit le poids à transporter, ce qui peut influencer les frais.'],F.price,F.delay,F.pump,F.quote],
  links:[['/fontaine-jardin','Fontaine de jardin','Modèles pour l’extérieur.'],['/blog/fontaine-zellige-exterieur','Fontaine en extérieur','Précautions selon le climat.'],['/blog/poids-fontaine-artisanale','Poids d’une fontaine','Ce qui le fait varier.']]
 },
 {slug:'entretenir-fontaine-zellige',date:D,readTime:5,
  title:'Comment entretenir une fontaine en zellige',
  description:'Entretenir une fontaine en zellige : nettoyage au savon noir, produits à éviter, entretien de l’eau et de la pompe, précautions d’hiver.',
  h1:'Comment entretenir une fontaine en zellige ?',
  lead:'Le zellige est un matériau durable qui demande peu d’entretien, à condition d’éviter quelques erreurs.',
  answer:'Nettoyez le zellige à l’eau tiède avec un peu de savon noir et un chiffon doux, sans produit acide, javellisé ou abrasif. Maintenez le niveau d’eau pour protéger la pompe, nettoyez le bassin régulièrement et, en climat froid, videz la fontaine avant les gelées.',
  sections:[
   {id:'nettoyage',title:'Le nettoyage du zellige',body:['Un chiffon doux, de l’eau tiède et un peu de savon noir suffisent. Rincez, puis essuyez pour éviter les traces de calcaire. Pour les joints, une brosse souple fait l’affaire.',{list:['À éviter : vinaigre, détartrants acides, eau de Javel, crèmes abrasives, éponges grattantes.','Ces produits ternissent l’émail et attaquent les joints.']}]},
   {id:'eau',title:'L’eau et la pompe',body:['Complétez régulièrement le niveau d’eau, surtout l’été, pour que la pompe ne tourne jamais à vide. Videz et nettoyez le bassin de temps en temps pour limiter le dépôt de calcaire et les algues ; une eau peu calcaire limite les traces.']},
   {id:'saisons',title:'Les précautions saisonnières',body:['En extérieur et en climat froid, videz le bassin et la pompe avant les premières gelées, puis protégez la fontaine. Au printemps, nettoyez-la avant de la remettre en eau.']},
   {id:'imperfections',title:'Des irrégularités normales',body:['Les variations de teinte, de reflet et de forme des tesselles sont la signature du zellige taillé à la main : ce ne sont pas des défauts et elles ne demandent aucun traitement particulier.',{figure:'inline'}]}
  ],
  keyPoints:['Eau tiède, savon noir, chiffon doux.','Jamais d’acide, de Javel ni d’abrasif.','Maintenir le niveau d’eau pour la pompe.','Vider avant les gelées en climat froid.'],
  products:['ZF-099','ZF-070','ZF-043'],
  faqs:[F.care,['Comment enlever le calcaire ?','Nettoyez régulièrement à l’eau tiède et essuyez ; évitez les détartrants acides, qui abîment l’émail et les joints.'],['À quelle fréquence vider le bassin ?','De temps en temps, selon l’usage et la qualité de l’eau, pour limiter le calcaire et les algues.'],['Faut-il protéger la fontaine l’hiver ?','En climat froid, oui : videz le bassin et la pompe avant les gelées.'],F.pump,F.support,F.price,F.quote],
  links:[['/guide-zellige#entretien','Guide du zellige','Tout sur le matériau.'],['/blog/fontaine-zellige-exterieur','Fontaine en extérieur','Selon votre climat.'],['/fontaines','Toutes les fontaines','Voir les modèles.']]
 },
 {slug:'importer-fontaine-marocaine-france',date:D,readTime:6,
  title:'Comment importer une fontaine marocaine en France',
  description:'Importer une fontaine en zellige du Maroc vers la France : devis, transport en caisse bois, dédouanement, droits et TVA à l’importation. Les points à vérifier.',
  h1:'Comment importer une fontaine marocaine en France ?',
  lead:'Commander une fontaine fabriquée à Marrakech et la recevoir en France est simple, à condition d’anticiper le transport et les formalités douanières.',
  answer:'Pour importer une fontaine marocaine en France, validez le devis, laissez l’atelier préparer la caisse bois et l’expédition, puis prévoyez le dédouanement à l’arrivée : droits de douane éventuels et TVA à l’importation sont à la charge du destinataire. Les montants exacts dépendent de la marchandise et sont à vérifier auprès de la douane française.',
  sections:[
   {id:'commande',title:'De la commande à l’expédition',body:[{steps:[['Devis','Modèle, dimensions, couleurs et adresse de livraison.'],['Fabrication','4 à 8 semaines à Marrakech.'],['Emballage','Caisse bois fabriquée sur mesure.'],['Expédition','Mode de transport précisé dans le devis selon la taille et le poids.']]}]},
   {id:'douane',title:'Les formalités douanières',body:['Une fontaine expédiée du Maroc vers la France est une importation hors Union européenne : elle fait l’objet d’un dédouanement. Il faut généralement s’acquitter de la TVA à l’importation et, le cas échéant, de droits de douane, calculés selon la classification de la marchandise.','L’accord d’association entre l’Union européenne et le Maroc peut permettre un traitement préférentiel des marchandises d’origine marocaine, sous réserve des justificatifs d’origine. Renseignez-vous avant la commande.',{note:'Ces informations sont générales : vérifiez votre situation sur le site officiel de la douane française (douane.gouv.fr) ou auprès de votre transporteur.'}]},
   {id:'reception',title:'À la réception',body:['Vérifiez l’état de la caisse et de la fontaine en présence du livreur, notez des réserves précises en cas de dommage, prenez des photos et prévenez-nous sous 48 heures. Voir notre page <a href="/livraison-retours">Livraison et retours</a>.']},
   {id:'conseils',title:'Nos conseils',body:[{list:['Indiquez dès la demande la ville et le code postal de livraison.','Vérifiez l’accès (étage, ascenseur, largeur des passages) : la résine allège la pièce.','Prévoyez le budget transport et dédouanement en plus du prix de la fontaine.']}]}
  ],
  keyPoints:['Importation hors UE : dédouanement à l’arrivée.','TVA à l’importation et droits éventuels à la charge du destinataire.','Vérifier sa situation sur douane.gouv.fr.','Caisse bois sur mesure, réserves sous 48 heures.'],
  products:['ZF-040','ZF-046','ZF-108'],
  faqs:[F.delivery,['Qui s’occupe du dédouanement ?','Le transporteur ou un commissionnaire en douane l’effectue généralement ; les frais sont à la charge du destinataire.'],['Combien coûtent les taxes ?','Elles dépendent de la marchandise et de sa valeur ; vérifiez sur douane.gouv.fr ou auprès du transporteur.'],['Comment est emballée la fontaine ?','Dans une caisse bois fabriquée sur mesure, conçue pour le transport international.'],['Que faire en cas de dommage ?','Notez des réserves sur le bon de livraison, prenez des photos et prévenez-nous sous 48 heures.'],F.price,F.delay,F.quote],
  links:[['/livraison-retours','Livraison et retours','Nos conditions.'],['/blog/prix-fontaine-marocaine-zellige','Prix d’une fontaine','Ce qui le fait varier.'],['/fontaines','Toutes les fontaines','Voir les modèles.']]
 },
 {slug:'poids-fontaine-artisanale',date:D,readTime:4,
  title:'Quel poids pour une fontaine artisanale en zellige ?',
  description:'Le poids d’une fontaine en zellige dépend du support (ciment ou résine), des dimensions et du bassin. Ce qu’il faut savoir pour l’installation et le transport.',
  h1:'Quel poids pour une fontaine artisanale en zellige ?',
  lead:'Le poids d’une fontaine en zellige influence son installation et son transport. Il varie surtout selon le support choisi.',
  answer:'Le poids d’une fontaine en zellige dépend d’abord du support : le ciment est nettement plus lourd que la résine, à dimensions égales. Les dimensions, la profondeur du bassin et le volume d’eau comptent aussi. Nous communiquons le poids de votre fontaine dans le devis.',
  sections:[
   {id:'facteurs',title:'Ce qui fait varier le poids',body:[{list:['<strong>Le support</strong> : le ciment est plus lourd, la résine plus légère.','<strong>Les dimensions</strong> : la taille standard est de 120 × 80 cm ; une version sur mesure plus grande pèse davantage.','<strong>Le bassin</strong> : sa forme et sa profondeur.','<strong>L’eau</strong> : une fois le bassin rempli, le poids total augmente.']},{note:'Nous ne publions pas de poids générique : il est indiqué pour votre fontaine dans le devis.'}]},
   {id:'installation',title:'Les conséquences pour l’installation',body:['Une fontaine sur ciment demande un mur porteur et un sol stable ; à l’étage, vérifiez la capacité du plancher ou choisissez la résine. La manutention se fait à plusieurs personnes.']},
   {id:'transport',title:'Les conséquences pour le transport',body:['Le poids et l’encombrement de la caisse bois déterminent le mode de transport et son coût, chiffrés dans le devis. La résine peut réduire ces frais.',{figure:'inline'}]}
  ],
  keyPoints:['Le support est le premier facteur de poids.','Ciment plus lourd, résine plus légère.','Poids communiqué dans le devis.','Vérifier mur, sol et accès avant la pose.'],
  products:['ZF-101','ZF-072','ZF-106'],
  faqs:[['Combien pèse votre fontaine standard ?','Le poids dépend du support choisi ; il est indiqué dans le devis de votre fontaine.'],F.support,['Une fontaine peut-elle être installée à l’étage ?','Oui si le plancher le permet ; le support résine, plus léger, facilite la pose.'],['Le poids influence-t-il le prix du transport ?','Oui, avec l’encombrement de la caisse ; les frais sont chiffrés dans le devis.'],F.pump,F.price,F.delay,F.quote],
  links:[['/blog/zellige-ciment-ou-resine','Ciment ou résine','Comparer les supports.'],['/blog/installer-fontaine-murale-marocaine','Installer une fontaine','Le guide de pose.'],['/fontaines','Toutes les fontaines','Voir les modèles.']]
 },
 {slug:'reconnaitre-zellige-de-fes',date:D,readTime:5,
  title:'Comment reconnaître le véritable zellige de Fès',
  description:'Reconnaître le zellige de Fès authentique : tesselles taillées à la main, variations d’émail, terre cuite visible, différence avec les carreaux industriels.',
  h1:'Comment reconnaître le véritable zellige de Fès ?',
  lead:'Entre zellige taillé à la main et imitations industrielles, quelques indices permettent de faire la différence.',
  answer:'Le véritable zellige se reconnaît à ses tesselles taillées à la main, aux bords légèrement irréguliers et biseautés, à ses variations de teinte et de reflet d’une pièce à l’autre, et à la terre cuite visible sur la tranche. Un motif parfaitement uniforme, imprimé ou moulé, signale un produit industriel.',
  sections:[
   {id:'tesselles',title:'Des tesselles taillées une à une',body:['Le zellige est fabriqué à partir de carreaux de terre cuite émaillés, puis taillés au marteau en petites pièces. Chaque tesselle a donc des bords légèrement irréguliers, souvent biseautés vers l’arrière, ce qui permet l’assemblage du motif.']},
   {id:'email',title:'Un émail vivant',body:['L’émail présente des nuances, des reflets et parfois de petites bulles ou variations d’épaisseur. D’une tesselle à l’autre, la teinte varie légèrement : c’est ce qui donne au zellige sa profondeur, très différente d’une surface uniforme.']},
   {id:'imitations',title:'Les signes d’une imitation',body:[{table:{head:['Indice','Zellige taillé main','Imitation'],rows:[['Bords','Irréguliers, biseautés','Nets et identiques'],['Couleur','Nuances d’une pièce à l’autre','Uniforme'],['Motif','Composé tesselle par tesselle','Imprimé ou moulé'],['Tranche','Terre cuite visible','Céramique ou matériau homogène']]}}]},
   {id:'fes',title:'Pourquoi Fès',body:['Fès est le berceau historique du zellige et reste son principal centre de production. Chez Zellij Fassi, les tesselles viennent de Fès et sont assemblées dans notre atelier de Marrakech. Pour aller plus loin, voir notre <a href="/guide-zellige">guide du zellige</a>.',{figure:'inline'}]}
  ],
  keyPoints:['Bords irréguliers et biseautés.','Nuances d’émail d’une tesselle à l’autre.','Terre cuite visible sur la tranche.','Un motif parfaitement uniforme trahit l’industriel.'],
  products:['ZF-046','ZF-059','ZF-044'],
  faqs:[['Les irrégularités sont-elles des défauts ?','Non, elles sont la signature du fait main.'],['Le zellige de Fès est-il plus cher ?','Le travail manuel explique son prix ; nos fontaines standard sont à 5 200 MAD.'],['D’où vient votre zellige ?','Les tesselles sont émaillées et taillées à Fès, puis assemblées dans notre atelier de Marrakech.'],['Comment différencier zellige et mosaïque ?','La mosaïque industrielle est régulière et découpée à la machine ; le zellige est taillé à la main.'],F.care,F.colors,F.price,F.quote],
  links:[['/guide-zellige','Guide du zellige','Fabrication et histoire.'],['/artisan-zellige-marrakech','Artisan zellige Marrakech','Notre atelier.'],['/nuancier','Nuancier','Les émaux disponibles.']]
 },
 {slug:'quelle-fontaine-choisir-riad',date:D,readTime:5,
  title:'Quelle fontaine choisir pour un riad ?',
  description:'Choisir la fontaine en zellige de son riad : emplacement dans le patio, proportions, style et couleurs, support ciment ou résine.',
  h1:'Quelle fontaine choisir pour un riad ?',
  lead:'Dans un riad, la fontaine est souvent la première chose que l’on voit. Voici comment choisir la bonne.',
  answer:'Pour un riad, choisissez une fontaine murale placée dans l’axe de la vue principale du patio, proportionnée au mur, dans des couleurs qui répondent aux zelliges et enduits existants. Notre taille standard (120 × 80 cm, 5 200 MAD) convient à la plupart des patios et peut être agrandie sur mesure.',
  sections:[
   {id:'place',title:'La place de la fontaine dans le patio',body:['Le patio s’organise autour de l’eau. Placez la fontaine sur le mur que l’on découvre en entrant ou face au salon principal, pour qu’elle devienne le point focal. Vérifiez le mur porteur, le sol et la prise électrique.']},
   {id:'taille',title:'La bonne taille',body:['Pour un mur de largeur courante, la taille standard de 80 cm de large suffit. Pour un grand patio ou un mur très haut, une version sur mesure équilibre la composition. Envoyez-nous une photo de face du mur pour un conseil précis.']},
   {id:'style',title:'Style et couleurs',body:[{table:{head:['Ambiance du riad','Modèles conseillés'],rows:[['Traditionnelle et colorée','Polychromes, étoilés (Prestige, Médina, Riad)'],['Enduits clairs, tadelakt','Bleu de Fès, vert, ton sur ton'],['Patio végétal','Palmier, arbre de vie, verts'],['Contemporaine','Naturelle, vert profond, damier']]}},'Composez votre palette dans le <a href="/nuancier">nuancier</a> pour l’accorder aux zelliges du sol et des murs.']},
   {id:'support',title:'Ciment ou résine',body:['Dans un patio à ciel ouvert, le ciment est conseillé pour sa robustesse. Dans un patio couvert ou à l’étage, la résine, plus légère, simplifie la pose. Les deux sont au même prix.',{figure:'inline'}]}
  ],
  keyPoints:['Placer la fontaine dans l’axe de la vue principale.','Taille standard 120 × 80 cm, agrandissable.','Accorder les couleurs aux zelliges existants.','Ciment pour un patio ouvert, résine pour un patio couvert.'],
  products:['ZF-104','ZF-003','ZF-099'],
  faqs:[['Quelle taille pour un patio ?','La taille standard de 120 × 80 cm convient à la plupart des patios ; elle peut être agrandie sur mesure.'],F.pump,F.support,F.colors,['Faites-vous plusieurs fontaines pour un riad-hôtel ?','Oui, voir notre espace professionnels.'],F.price,F.delay,F.quote],
  links:[['/fontaine-riad','Fontaine pour riad','Nos modèles pour patio.'],['/professionnels','Riads et hôtels','Projets professionnels.'],['/blog/choisir-couleurs-zellige','Choisir ses couleurs','Le guide.']]
 },
 {slug:'choisir-couleurs-zellige',date:D,readTime:5,
  title:'Comment choisir les couleurs de son zellige',
  description:'Choisir les couleurs d’une fontaine en zellige : rôle de chaque partie, harmonies classiques, lumière et environnement, références du nuancier.',
  h1:'Comment choisir les couleurs de son zellige ?',
  lead:'Une fontaine en zellige associe souvent trois à six émaux. Voici une méthode simple pour composer une palette harmonieuse.',
  answer:'Choisissez d’abord la couleur dominante de l’encadrement, puis une couleur de fond claire ou contrastée, une couleur de motif et un ou deux accents. Tenez compte de la lumière et des matériaux autour de la fontaine, puis visualisez votre palette dans notre nuancier avant de nous envoyer les références.',
  sections:[
   {id:'parties',title:'Les parties à colorer',body:[{list:['<strong>L’encadrement</strong> : il structure la fontaine et donne la couleur dominante.','<strong>Le fond</strong> : souvent clair (blanc, ivoire, beige) pour faire ressortir le motif.','<strong>Le motif</strong> : étoiles, rosaces ou dessin central.','<strong>Les accents</strong> : petites touches (jaune, rouge, turquoise) qui animent la composition.','<strong>Le bassin</strong> : souvent dans la couleur de l’encadrement.']}]},
   {id:'harmonies',title:'Les harmonies classiques',body:[{table:{head:['Harmonie','Esprit'],rows:[['Bleu de Fès et blanc','Classique, lumineux'],['Vert et blanc','Frais, végétal'],['Polychrome','Traditionnel, festif'],['Brun et ocre','Chaleureux, terre'],['Ton sur ton beige','Contemporain, discret'],['Noir et blanc','Graphique']]}}]},
   {id:'lumiere',title:'Tenir compte de la lumière et du lieu',body:['En plein soleil, les couleurs paraissent plus claires ; à l’ombre, plus profondes. Les tons clairs agrandissent un petit patio, les tons soutenus donnent du caractère à un grand mur. Accordez enfin la palette aux sols, enduits et boiseries existants.']},
   {id:'nuancier',title:'Visualiser et transmettre sa palette',body:['Dans notre <a href="/nuancier">nuancier</a>, choisissez une couleur pour chaque partie de la fontaine et voyez le résultat en direct. Chaque émail a une référence fournisseur (par exemple 1042 ou 1096) : envoyez votre palette sur WhatsApp, nous la confirmons avec vous avant fabrication.',{note:'L’aperçu numérique est indicatif : un écran ne restitue pas la profondeur réelle d’un émail.'}]}
  ],
  keyPoints:['Encadrement, fond, motif, accents, bassin.','Un fond clair fait ressortir le motif.','Tenir compte de la lumière et des matériaux.','Visualiser sa palette dans le nuancier.'],
  products:['ZF-047','ZF-108','ZF-039'],
  faqs:[F.colors,['Combien de couleurs sur une fontaine ?','Souvent trois à six émaux : un fond, une dominante, un motif et des accents.'],['L’aperçu est-il fidèle ?','Il est indicatif ; chaque teinte est confirmée avec vous avant fabrication.'],['Puis-je reproduire les couleurs d’une photo ?','Oui, envoyez-nous la photo : nous proposons les références les plus proches.'],['À quoi servent les références ?','Elles identifient chaque émail sans ambiguïté dans votre demande et dans le devis.'],F.price,F.delay,F.quote],
  links:[['/nuancier','Nuancier des émaux','Composer votre palette.'],['/fontaines','Toutes les fontaines','Choisir un modèle.'],['/blog/quelle-fontaine-choisir-riad','Fontaine pour riad','Le guide.']]
 },
 {slug:'fontaine-zellige-exterieur',date:D,readTime:5,
  title:'Fontaine en zellige pour une utilisation extérieure',
  description:'Utiliser une fontaine en zellige à l’extérieur : support ciment, emplacement, gel, soleil, entretien de l’eau et de la pompe.',
  h1:'Une fontaine en zellige pour l’extérieur : les bonnes pratiques',
  lead:'Jardin, terrasse, façade : le zellige vit très bien dehors, à condition de choisir le bon support et de prendre quelques précautions.',
  answer:'Une fontaine en zellige peut s’installer à l’extérieur. Choisissez le support ciment, plus robuste, posez-la contre un mur porteur sur un sol stable, prévoyez une prise protégée pour la pompe et, en climat froid, videz-la et protégez-la avant les gelées.',
  sections:[
   {id:'support',title:'Le bon support',body:['Le ciment est conseillé à l’extérieur : plus lourd et plus robuste, il résiste mieux aux conditions climatiques et aux chocs. La résine est réservée aux espaces abrités. Voir le <a href="/blog/zellige-ciment-ou-resine">comparatif ciment ou résine</a>.']},
   {id:'climat',title:'Selon votre climat',body:[{table:{head:['Climat','Précautions'],rows:[['Doux (Maroc, sud de l’Europe)','Usage toute l’année, entretien courant.'],['Tempéré','Surveiller les épisodes de gel, vider si nécessaire.'],['Froid','Vider bassin et pompe avant les gelées, protéger l’hiver.']]}}]},
   {id:'installation',title:'Installation extérieure',body:['Mur porteur, sol stable et de niveau, prise extérieure protégée installée par un électricien : ce sont les trois prérequis. Abritez si possible la fontaine des vents dominants pour limiter l’évaporation et les projections.']},
   {id:'entretien',title:'Entretien en extérieur',body:['Retirez les feuilles et débris du bassin, complétez le niveau d’eau en été et nettoyez le zellige au savon noir. Voir <a href="/blog/entretenir-fontaine-zellige">notre guide d’entretien</a>.',{figure:'inline'}]}
  ],
  keyPoints:['Support ciment conseillé dehors.','Mur porteur, sol stable, prise protégée.','Vider et protéger avant les gelées.','Entretien simple au savon noir.'],
  products:['ZF-105','ZF-042','ZF-002'],
  faqs:[['Le zellige résiste-t-il au soleil ?','Oui, l’émail ne craint pas le soleil ; surveillez surtout le niveau d’eau.'],['Le zellige résiste-t-il au gel ?','En climat froid, videz la fontaine et protégez-la ; préférez le support ciment.'],F.support,F.pump,F.care,F.price,F.delivery,F.quote],
  links:[['/fontaine-jardin','Fontaine de jardin','Nos modèles.'],['/fontaine-murale-exterieure','Fontaine murale extérieure','Les points techniques.'],['/blog/installer-fontaine-murale-marocaine','Installer une fontaine','Le guide de pose.']]
 }
];
export const getArticle=slug=>articles.find(a=>a.slug===slug);
