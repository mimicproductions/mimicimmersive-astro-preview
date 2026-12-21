import type {APIRoute} from 'astro';
import {pages} from '../data/site';
import {livePosts,liveCategories} from '../data/live-blog';
export const prerender=false;
const escape=(v:string)=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export const GET:APIRoute=async()=>{
 try{
  const [posts,categories]=await Promise.all([livePosts(),liveCategories()]);
  const entries=new Map<string,string>();
  pages.filter(p=>!p.slug.startsWith('post/')&&!p.slug.startsWith('blog/categories/')).forEach(p=>entries.set(p.canonical,''));
  posts.forEach(p=>entries.set('https://www.mimicimmersive.com/post/'+p.slug,p.dateISO));
  categories.forEach(c=>entries.set('https://www.mimicimmersive.com/blog/categories/'+c.slug,''));
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...entries].map(([url,date])=>`<url><loc>${escape(url)}</loc>${date?`<lastmod>${escape(date)}</lastmod>`:''}</url>`).join('')+'</urlset>';
  return new Response(xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=0, s-maxage=60'}});
 }catch(error){console.error('Sitemap source read failed',error);return new Response('Sitemap temporarily unavailable',{status:503,headers:{'Retry-After':'60'}})}
};
