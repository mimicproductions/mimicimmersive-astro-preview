import {defineMiddleware} from 'astro:middleware';
// The reviewed page already defines the business and website entities. Wix's
// legacy embed adds two unkeyed copies, including the former business name.
// Remove only those unkeyed root entities; retain all analytics, consent,
// verification tags and other structured data.
export const onRequest=defineMiddleware(async(_context,next)=>{
 const response=await next();
 if(!response.headers.get('content-type')?.includes('text/html'))return response;
 const original=await response.text();
 // Wix injects legacy favicon links after the page head. Keep the supplied
 // brand icon authoritative, including the touch icon.
 const html=original.replace(/<link\b[^>]*\brel=["'](?:icon|shortcut icon|apple-touch-icon)["'][^>]*>/gi,tag=>tag.includes('/favicon-mimic.png')?tag:'').replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,tag=>{
  const value=tag.replace(/^[\s\S]*?>/,'').replace(/<\/script>\s*$/i,'');
  try{
   const entity=JSON.parse(value),root=String(entity.url||'').replace(/\/$/,'');
   if(!entity['@id']&&root==='https://www.mimicimmersive.com'&&['WebSite','LocalBusiness'].includes(entity['@type']))return '';
  }catch{}
  return tag;
 });
 const headers=new Headers(response.headers);headers.delete('content-length');
 return new Response(html,{status:response.status,statusText:response.statusText,headers});
});
