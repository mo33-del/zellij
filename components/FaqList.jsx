// FAQ en deux colonnes indépendantes sur desktop : ouvrir une question ne décale pas l'autre colonne.
export default function FaqList({items}){
 const half=Math.ceil(items.length/2),cols=[items.slice(0,half),items.slice(half)];
 return <div className="faq-list faq-columns">{cols.map((col,c)=><div key={c} className="faq-col">{col.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div>)}</div>;
}
