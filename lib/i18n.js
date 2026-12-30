// Architecture multilingue préparée. Seul le français est publié ; une langue n’est activée
// (published: true) que lorsque toutes ses pages, métadonnées et textes alternatifs sont traduits.
// Les URL françaises actuelles restent inchangées (langue par défaut, sans préfixe).
export const LOCALES=[
 {code:'fr',hreflang:'fr',label:'Français',dir:'ltr',prefix:'',published:true},
 {code:'en',hreflang:'en',label:'English',dir:'ltr',prefix:'/en',published:false},
 {code:'ar',hreflang:'ar',label:'العربية',dir:'rtl',prefix:'/ar',published:false},
 {code:'es',hreflang:'es',label:'Español',dir:'ltr',prefix:'/es',published:false},
 {code:'de',hreflang:'de',label:'Deutsch',dir:'ltr',prefix:'/de',published:false}
];
// Slugs traduits par page (à compléter lors de la traduction), ex. {'/fontaines':{en:'/en/fountains'}}.
export const TRANSLATED_PATHS={};
// Balises hreflang réciproques pour une page : uniquement les langues publiées et traduites.
export const languageAlternates=path=>{
 const langs={};
 for(const l of LOCALES.filter(l=>l.published)){const p=l.prefix?TRANSLATED_PATHS[path]?.[l.code]:path;if(p)langs[l.hreflang]=p;}
 if(Object.keys(langs).length<2)return undefined; // une seule langue : pas de hreflang
 langs['x-default']=path;return langs;
};
