import ContentPage from '../../components/ContentPage';
import {landings} from '../../lib/content/landings';
const page=landings['fontaine-murale-exterieure'];
export const metadata={title:page.title,description:page.description,alternates:{canonical:'/fontaine-murale-exterieure'},openGraph:{title:page.title,description:page.description,url:'/fontaine-murale-exterieure'}};
export default function Page(){return <ContentPage page={page} path="/fontaine-murale-exterieure"/>;}
