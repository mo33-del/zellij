import {fountains} from "./fountains";
const allCategories = [
  {
    "id": "fontaines",
    "name": "Fontaines",
    "image": "/img/fontaines/fontaine-murale-turquoise-bleu-multicolore-zf-047.webp",
    "desc": "Pour les patios, riads et jardins.",
    "color": "#244b70",
    "pos": "0% 0%"
  },
  {
    "id": "tables",
    "name": "Tables",
    "desc": "Des pièces de caractère pour la maison.",
    "color": "#536f53",
    "pos": "50% 0%"
  },
  {
    "id": "vasques",
    "name": "Vasques",
    "desc": "Des objets singuliers pour la salle de bain.",
    "color": "#91a29a",
    "pos": "100% 0%"
  },
  {
    "id": "miroirs",
    "name": "Miroirs",
    "desc": "Des encadrements inspirés des motifs de Fès.",
    "color": "#b19b7e",
    "pos": "0% 100%"
  },
  {
    "id": "panneaux",
    "name": "Panneaux décoratifs",
    "desc": "Des compositions murales et œuvres décoratives.",
    "color": "#747449",
    "pos": "50% 100%"
  },
  {
    "id": "jardinieres",
    "name": "Jardinières",
    "desc": "Des pièces artisanales pour les espaces végétalisés.",
    "color": "#a65f44",
    "pos": "100% 100%"
  }
];
// Les familles sans produit (tables, vasques…) sont masquées automatiquement jusqu’à l’ajout de leurs produits.

export const products = [...fountains];
export const categories = allCategories.filter(c=>products.some(p=>p.category===c.id));
export const getCategory = id => categories.find(c=>c.id===id);
export const getProduct = slug => products.find(p=>p.slug===slug);
export const formatPrice = n => n==null ? "Prix sur demande" : new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(n)+" MAD";
export const productImage = p => p.image || "/img/products/"+p.slug+".jpg";
export const priced = list => list.filter(p=>p.price!=null);
export const getVariants = p => p.family ? products.filter(x=>x.family===p.family&&x.id!==p.id) : [];
export const categoryUrl = id => id ? "/"+id : "/catalogue";
export const productUrl = p => "/"+p.category+"/"+p.slug;
