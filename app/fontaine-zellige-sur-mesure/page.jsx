import ContentPage from '../../components/ContentPage';
import {landings} from '../../lib/content/landings';
const page=landings['fontaine-zellige-sur-mesure'];
export const metadata={title:page.title,description:page.description,alternates:{canonical:'/fontaine-zellige-sur-mesure'},openGraph:{title:page.title,description:page.description,url:'/fontaine-zellige-sur-mesure'}};
export default function Page(){return <ContentPage page={page} path="/fontaine-zellige-sur-mesure"/>;}
