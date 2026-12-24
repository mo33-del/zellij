// Coordonnées et engagements commerciaux affichés sur tout le site.
// À compléter : remplacer les valeurs par défaut ou définir les variables d'environnement.
export const site = {
 whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '212600000000',
 phoneLabel: process.env.NEXT_PUBLIC_PHONE_LABEL || '+212 6 00 00 00 00',
 email: process.env.NEXT_PUBLIC_EMAIL || 'contact@zellijfassi.com',
 city: 'Marrakech, Maroc',
 hours: 'Du lundi au samedi, 9 h – 18 h (heure du Maroc)',
 leadTime: '4 à 8 semaines',
 delivery: 'Maroc, Europe et international',
 // Taux indicatif pour l’affichage « ≈ € » à côté des prix en dirhams.
 eurRate: Number(process.env.NEXT_PUBLIC_EUR_RATE) || 10.8
};

// Liens des réseaux sociaux (Instagram, Facebook, Pinterest, YouTube…) : utilisés dans le pied de page et les données structurées.
export const socials = [
 // {name:'Instagram',url:'https://www.instagram.com/…'},
];

// Informations légales affichées dans les mentions légales, CGV et politique de confidentialité.
export const legal = {
 company: '[Raison sociale à compléter]',
 form: '[Forme juridique et capital à compléter]',
 address: '[Adresse complète à compléter], Marrakech, Maroc',
 ice: '[ICE à compléter]',
 rc: '[Registre du commerce à compléter]',
 director: '[Responsable de la publication à compléter]',
 host: '[Hébergeur à compléter : nom, adresse, téléphone]'
};

export const promises = [
 {icon:'hand',title:'Zellige de Fès',text:'Tesselles émaillées et taillées à Fès, assemblées à la main dans notre atelier de Marrakech.'},
 {icon:'ruler',title:'Sur mesure',text:'Dimensions, couleurs et motifs adaptés à votre espace.'},
 {icon:'truck',title:'Livraison protégée',text:'Emballage en caisse bois, '+site.delivery+'.'},
 {icon:'chat',title:'Devis gratuit sous 24 h',text:'Un conseiller vous répond sur WhatsApp ou par email.'}
];

export const palettes = [
 {name:'Bleu de Fès',colors:['#0d3b7a','#f3ead7']},
 {name:'Vert émeraude',colors:['#0f5a3c','#f3ead7']},
 {name:'Miel et terre',colors:['#b37702','#9a4a2a']},
 {name:'Noir et ivoire',colors:['#17181c','#f3ead7']},
 {name:'Turquoise',colors:['#1f8a8a','#f3ead7']},
 {name:'Multicolore',colors:['#0d3b7a','#0f5a3c','#b37702']}
];

export const formatEur = mad => '≈ '+new Intl.NumberFormat('fr-FR',{maximumFractionDigits:0}).format(Math.round(mad/site.eurRate/10)*10)+' €';
export const whatsappUrl = text => 'https://wa.me/'+site.whatsapp+'?text='+encodeURIComponent(text);
export const quoteMessage = product => product
 ? 'Bonjour Zellij Fassi, je souhaite un devis pour « '+product.name+' » (réf. '+product.id+').'
 : 'Bonjour Zellij Fassi, je souhaite un devis pour un projet en zellige.';
