// Fontaines murales photographiées en studio (référence atelier ZF-xxx).
// Taille standard 120 × 80 cm au prix de 5 200 MAD ; sur mesure sur devis.
// family : modèles identiques déclinés en plusieurs coloris.
// Attributs de filtre du catalogue : couleurs dominantes, style du motif, forme.
const TAGS={
 'ZF-002':[['vert','blanc','turquoise'],'geometrique'],'ZF-003':[['multicolore','jaune'],'polychrome'],
 'ZF-039':[['brun','beige'],'figuratif'],'ZF-040':[['bleu','blanc'],'geometrique'],
 'ZF-041':[['brun','blanc'],'figuratif'],'ZF-042':[['vert','blanc'],'figuratif'],
 'ZF-043':[['bleu','multicolore'],'polychrome'],'ZF-044':[['bleu','rouge','vert'],'polychrome'],
 'ZF-045':[['bleu','rouge','vert','jaune'],'polychrome','arche-ronde'],'ZF-046':[['multicolore','bleu'],'polychrome'],
 'ZF-047':[['turquoise','bleu','multicolore'],'polychrome'],'ZF-048':[['vert','blanc'],'geometrique'],
 'ZF-059':[['bleu','vert','rouge','jaune'],'polychrome'],'ZF-070':[['bleu','blanc'],'geometrique'],
 'ZF-072':[['beige'],'ton-sur-ton'],'ZF-077':[['beige'],'ton-sur-ton','sans-robinet'],
 'ZF-099':[['vert','beige'],'figuratif'],'ZF-101':[['vert'],'ton-sur-ton'],
 'ZF-103':[['bleu','rouge','vert'],'polychrome'],'ZF-104':[['bleu','rouge','noir'],'polychrome'],
 'ZF-105':[['bleu','blanc'],'damier'],'ZF-106':[['bleu','blanc'],'damier'],
 'ZF-107':[['blanc','bleu','rouge','vert'],'polychrome'],'ZF-108':[['bleu','vert','jaune'],'polychrome']
};
export const FILTERS={
 colors:[['bleu','Bleu','#282D7F'],['vert','Vert','#205A3C'],['turquoise','Turquoise','#228D98'],['blanc','Blanc','#E8E6E3'],['beige','Beige','#E0CAA4'],['brun','Brun','#644224'],['jaune','Jaune et or','#F8BD5C'],['rouge','Rouge','#CB3334'],['noir','Noir','#101111'],['multicolore','Multicolore','conic-gradient(#282D7F 0 25%,#CB3334 0 50%,#F8BD5C 0 75%,#205A3C 0)']],
 styles:[['geometrique','Géométrique étoilé'],['polychrome','Polychrome'],['figuratif','Figuratif (palmier, arbre)'],['damier','Damier et losanges'],['ton-sur-ton','Ton sur ton']],
 shapes:[['arche-outrepassee','Arche outrepassée'],['arche-ronde','Arche ronde'],['sans-robinet','Sans robinet']]
};
const list=[
 ['ZF-002','Fontaine murale Arche verte','Vert, blanc et vert d’eau','Rosaces vert d’eau sous une arche verte','fontaine-murale-arche-verte-vert-blanc'],
 ['ZF-003','Fontaine murale Prestige','Or, ocre, vert et bleu','Grande rosace polychrome et encadrement ouvragé','fontaine-murale-prestige-or-ocre-vert-bleu'],
 ['ZF-039','Fontaine murale Palmier','Brun, ocre et blanc','Palmiers dessinés en zellige sous l’arche','fontaine-murale-palmier-brun-ocre','palmier'],
 ['ZF-040','Fontaine murale Classique bleue','Bleu de Fès et blanc','Fine résille étoilée bleue sous l’arche','fontaine-murale-classique-bleu-blanc'],
 ['ZF-041','Fontaine murale Palmier brun','Brun et ivoire','Palmiers dessinés en zellige sous l’arche','fontaine-murale-palmier-brun-ivoire','palmier'],
 ['ZF-042','Fontaine murale Palmier vert','Vert et ivoire','Palmiers dessinés en zellige sous l’arche','fontaine-murale-palmier-vert-ivoire','palmier'],
 ['ZF-043','Fontaine murale Rosaces bleues','Bleu, blanc et multicolore','Étoiles multicolores dans un cadre bleu','fontaine-murale-rosaces-bleu-multicolore'],
 ['ZF-044','Fontaine murale Étoiles','Bleu, rouge, vert et blanc','Semis d’étoiles et bassin rayé','fontaine-murale-etoiles-bleu-rouge-vert'],
 ['ZF-045','Fontaine murale Compacte','Bleu, rouge, vert et jaune','Arche ronde et bassin trilobé, format compact','fontaine-murale-compacte-bleu-rouge-vert-jaune'],
 ['ZF-046','Fontaine murale Grande rosace','Multicolore et bleu','Rosaces polychromes sur toute la hauteur','fontaine-murale-grande-rosace-multicolore'],
 ['ZF-047','Fontaine murale Turquoise','Turquoise, bleu et multicolore','Rosace centrale et bassin turquoise','fontaine-murale-turquoise-bleu-multicolore'],
 ['ZF-048','Fontaine murale Émeraude','Vert émeraude et blanc','Arche ogivale verte et frise de fleurs','fontaine-murale-emeraude-vert-blanc'],
 ['ZF-059','Fontaine murale Andalouse','Bleu, vert, rouge et jaune','Rosace andalouse et bassin à motifs','fontaine-murale-andalouse-bleu-vert-rouge-jaune'],
 ['ZF-070','Fontaine murale Fleurs bleues','Bleu de Fès et blanc','Résille fleurie bleue et bassin blanc','fontaine-murale-fleurs-bleu-blanc'],
 ['ZF-072','Fontaine murale Naturelle','Beige et ivoire','Zellige ton sur ton, robinet laiton','fontaine-murale-naturelle-beige-ivoire','naturelle'],
 ['ZF-077','Fontaine murale Naturelle sans robinet','Beige et ivoire','Zellige ton sur ton, version sans robinet','fontaine-murale-naturelle-sans-robinet-beige','naturelle'],
 ['ZF-099','Fontaine murale Arbre de vie','Vert et beige','Arbre de vie dessiné sous l’arche','fontaine-murale-arbre-de-vie-vert-beige'],
 ['ZF-101','Fontaine murale Vert profond','Vert émaillé','Zellige vert monochrome aux reflets nuancés','fontaine-murale-vert-profond'],
 ['ZF-103','Fontaine murale Médina','Bleu, rouge, vert et blanc','Étoiles polychromes et bordure à damier','fontaine-murale-medina-bleu-rouge-vert'],
 ['ZF-104','Fontaine murale Riad','Bleu, rouge, noir et blanc','Étoiles denses et bassin à chevrons','fontaine-murale-riad-bleu-rouge-noir'],
 ['ZF-105','Fontaine murale Damier bleu','Bleu de Fès et blanc','Grand damier bleu sous l’arche','fontaine-murale-damier-bleu-blanc','damier'],
 ['ZF-106','Fontaine murale Losanges bleus','Bleu de Fès et blanc','Losanges bleus serrés sous l’arche','fontaine-murale-losanges-bleu-blanc','damier'],
 ['ZF-107','Fontaine murale Couronne','Blanc, bleu, rouge et vert','Fleurs polychromes et frise en couronne','fontaine-murale-couronne-blanc-bleu-rouge-vert'],
 ['ZF-108','Fontaine murale Jardin','Bleu, vert, orange et blanc','Fleurs orangées et bassin bleu','fontaine-murale-jardin-bleu-vert-orange']
];
export const fountains=list.map(([id,name,finish,motif,slug,family])=>({
 id,category:'fontaines',name,price:5200,size:'H 120 × L 80 cm (standard)',finish,motif,family:family||null,
 desc:'Fontaine murale en zellige de Fès, '+finish.toLowerCase()+' : '+motif.charAt(0).toLowerCase()+motif.slice(1)+'.',
 slug:slug+'-'+id.toLowerCase(),
 image:'/img/fontaines/'+slug+'-'+id.toLowerCase()+'.webp',
 colors:TAGS[id][0],style:TAGS[id][1],shape:TAGS[id][2]==='arche-ronde'?'arche-ronde':'arche-outrepassee',tap:TAGS[id][2]!=='sans-robinet'
}));
