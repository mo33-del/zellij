import ContentPage from '../../components/ContentPage';
import {landings} from '../../lib/content/landings';
const page=landings['fontaine-marocaine'];
export const metadata={title:page.title,description:page.description,alternates:{canonical:'/fontaine-marocaine'},openGraph:{title:page.title,description:page.description,url:'/fontaine-marocaine'}};
export default function Page(){return <ContentPage page={page} path="/fontaine-marocaine"/>;}
