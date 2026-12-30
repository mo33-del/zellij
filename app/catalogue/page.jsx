import CatalogView from '../../components/CatalogView';
import {categories} from '../../lib/catalogue';
export const metadata={title:'Catalogue',description:'Toutes les fontaines murales Zellij Fassi en zellige de Fès : filtrez par couleur, style et forme, comparez les modèles et demandez un devis.',alternates:{canonical:categories.length>1?'/catalogue':'/'+categories[0].id}};
export default function Catalog(){return <CatalogView/>;}
