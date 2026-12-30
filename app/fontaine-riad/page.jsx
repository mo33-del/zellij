import ContentPage from '../../components/ContentPage';
import {landings} from '../../lib/content/landings';
const page=landings['fontaine-riad'];
export const metadata={title:page.title,description:page.description,alternates:{canonical:'/fontaine-riad'},openGraph:{title:page.title,description:page.description,url:'/fontaine-riad'}};
export default function Page(){return <ContentPage page={page} path="/fontaine-riad"/>;}
