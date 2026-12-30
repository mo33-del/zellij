import ContentPage from '../../components/ContentPage';
import {landings} from '../../lib/content/landings';
const page=landings['artisan-zellige-marrakech'];
export const metadata={title:page.title,description:page.description,alternates:{canonical:'/artisan-zellige-marrakech'},openGraph:{title:page.title,description:page.description,url:'/artisan-zellige-marrakech'}};
export default function Page(){return <ContentPage page={page} path="/artisan-zellige-marrakech"/>;}
