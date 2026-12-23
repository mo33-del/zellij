import {SITE_URL} from '../lib/seo';
// Moteurs de recherche et assistants IA autorisés : le site doit pouvoir être cité.
const aiBots=['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','PerplexityBot','Google-Extended','Applebot-Extended','CCBot'];
export default function robots(){
 return {
  rules:[{userAgent:'*',allow:'/'},...aiBots.map(userAgent=>({userAgent,allow:'/'}))],
  sitemap:SITE_URL+'/sitemap.xml',
  host:SITE_URL
 };
}
