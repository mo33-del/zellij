import ContentPage from '../../components/ContentPage';
import {landings} from '../../lib/content/landings';
const page=landings['fontaine-jardin'];
export const metadata={title:page.title,description:page.description,alternates:{canonical:'/fontaine-jardin'},openGraph:{title:page.title,description:page.description,url:'/fontaine-jardin'}};
export default function Page(){return <ContentPage page={page} path="/fontaine-jardin"/>;}
