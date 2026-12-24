import Link from 'next/link';
import {getCategory,formatPrice,categoryUrl,productUrl,productImage} from '../lib/catalogue';
export function CatalogArt({category:c,label,hero=false}){
 return <div className="catalog-art" style={{'--art-color':c.color,'--art-image':'url('+(c.image||'/img/catalog-'+c.id+'.webp')+')','--art-position':c.pos}} role="img" aria-label={label||'Illustration de la collection '+c.name}/>;
}
export function CategoryCard({category:c}){
 return <Link className="catalog-category" href={categoryUrl(c.id)}><CatalogArt category={c}/><div className="category-meta"><h3>{c.name}</h3><span aria-hidden="true">↗</span></div><p>{c.desc}</p></Link>;
}
export function ProductCard({product:p}){
 return <Link className={'catalog-product'+(p.image?' is-portrait':'')} href={productUrl(p)}><div className="catalog-art" style={{'--art-color':getCategory(p.category).color,'--art-image':'url('+productImage(p)+')'}} role="img" aria-label={'Illustration de '+p.name}/><div className="product-meta"><h3>{p.name}</h3><span className="price">{p.price==null?<small>Prix sur demande</small>:<><small>dès</small> {formatPrice(p.price)}</>}</span></div><p>{p.image?p.finish+' · '+p.id:p.size}</p></Link>;
}
