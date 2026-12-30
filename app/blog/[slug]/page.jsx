import {notFound} from 'next/navigation';
import ContentPage from '../../../components/ContentPage';
import {articles,getArticle} from '../../../lib/content/articles';
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}){
 const {slug}=await params,a=getArticle(slug);
 if(!a)return {};
 return {title:a.title,description:a.description,alternates:{canonical:'/blog/'+a.slug},openGraph:{type:'article',title:a.title,description:a.description,url:'/blog/'+a.slug,publishedTime:a.date}};
}
export default async function Article({params}){
 const {slug}=await params,a=getArticle(slug);
 if(!a)notFound();
 return <ContentPage page={a} kind="article" path={'/blog/'+a.slug} crumbs={[['Accueil','/'],['Blog','/blog'],[a.h1,'/blog/'+a.slug]]}/>;
}
