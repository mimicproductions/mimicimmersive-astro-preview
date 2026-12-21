import {fetchPosts,fetchPostBySlug} from '../wix/blog/posts';
import {fetchBlogCategories} from '../wix/blog/taxonomy';
import {pages,blog as reviewedPosts} from './site';
const ORIGIN='https://www.mimicimmersive.com';
const PREVIEW='https://mimicproductions.github.io/mimicimmersive-astro-preview/';
export const productionMetadata=(value:any):any=>({...value,metas:JSON.parse(JSON.stringify(value.metas||[]).replaceAll(PREVIEW,ORIGIN+'/')),jsonld:JSON.parse(JSON.stringify(value.jsonld||[]).replaceAll(PREVIEW,ORIGIN+'/'))});
const escape=(v:string)=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const text=(v:string)=>v.replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&quot;','"').replaceAll('&#39;',"'").replaceAll('&lt;','<').replaceAll('&gt;','>');
const cache=new Map<string,{until:number,value:any}>(),pending=new Map<string,Promise<any>>();
async function cached<T>(key:string,read:()=>Promise<T>):Promise<T>{
 const found=cache.get(key);if(found&&found.until>Date.now())return found.value;
 let promise=pending.get(key);if(!promise){promise=read().then(value=>{cache.set(key,{until:Date.now()+60000,value});return value}).finally(()=>pending.delete(key));pending.set(key,promise)}
 return promise;
}
export async function livePosts(){return cached('posts',async()=>{
 const items=[];let cursor:string|null=null;
 do{const page=await fetchPosts({limit:20,...(cursor?{cursor}:{})});items.push(...page.posts);cursor=page.nextCursor}while(cursor);
 return items;
});}
export async function liveCategories(){return cached('categories',async()=>{
 const categories=await fetchBlogCategories();
 if(!categories.length)throw new Error('Wix blog categories could not be loaded.');
 return categories;
});}
export function presentationPost(post:any){
 const reviewed=reviewedPosts.find(p=>p.id===post.id);
 const cover=reviewed?.media?.wixMedia?.image||reviewed?.heroImage;
 return {...post,firstPublishedDate:post.dateISO,lastPublishedDate:post.updatedISO||post.dateISO,
  ...(cover?{media:{wixMedia:{image:cover},altText:reviewed?.media?.altText||reviewed?.heroImage?.altText}}:post.coverUrl?{media:{wixMedia:{image:{url:post.coverUrl}},altText:post.coverAlt}}:{})};
}
function pageMetadata(slug:string,title:string,description:string,image?:string){
 const canonical=ORIGIN+'/'+slug;
 const metas=[{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:url',content:canonical},{property:'og:type',content:slug.startsWith('post/')?'article':'website'},{property:'og:site_name',content:'Mimic Immersive'},{name:'twitter:card',content:'summary_large_image'},{name:'twitter:title',content:title},{name:'twitter:description',content:description}];
 if(image)metas.push({property:'og:image',content:image},{name:'twitter:image',content:image});
 return {slug,title,canonical,metas,jsonld:[],blocks:[],body:'',images:[],videos:[],links:[]};
}
export async function livePostPage(slug:string){
 const post=await cached('post:'+slug,()=>fetchPostBySlug(slug));if(!post)return null;
 const path='post/'+slug,reviewed=pages.find(p=>p.slug===path),snapshot=reviewedPosts.find(p=>p.id===post.id);
 let page:any=reviewed?structuredClone(reviewed):pageMetadata(path,post.seoTitle,post.seoDescription,post.coverUrl);
 const contentChanged=!snapshot||Date.parse(post.updatedISO||post.dateISO)>Date.parse(snapshot.lastPublishedDate||snapshot.firstPublishedDate);
 if(contentChanged){
  const fresh=pageMetadata(path,post.seoTitle,post.seoDescription);
  page.title=fresh.title;
  for(const key of ['description','og:title','og:description','twitter:title','twitter:description']){
   const meta=page.metas.find((m:any)=>(m.name||m.property)===key),next=fresh.metas.find((m:any)=>(m.name||m.property)===key);
   if(meta&&next)meta.content=next.content;
  }
  page.body=(post.bodyHtml||post.paragraphs.map((p:string)=>`<p>${escape(p)}</p>`).join('')).replace(/<(\/?)[hH]1\b/g,'<$1h2');
  page.blocks=[{tag:'h1',text:post.title},...[...page.body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map(m=>({tag:'h2',text:text(m[1])}))];
 }
 if(!reviewed)page.jsonld=[{'@context':'https://schema.org','@type':'BlogPosting',headline:post.title,datePublished:post.dateISO,dateModified:post.updatedISO||post.dateISO,mainEntityOfPage:ORIGIN+'/'+path,publisher:{'@type':'Organization',name:'Mimic Immersive',url:ORIGIN+'/'},...(post.coverUrl?{image:post.coverUrl}:{})}];
 return {page:productionMetadata(page),post:presentationPost(post)};
}
export async function liveJournal(slug:string){
 const categories=await liveCategories();
 const categorySlug=slug.startsWith('blog/categories/')?slug.slice('blog/categories/'.length):null;
 const category=categorySlug?categories.find(c=>c.slug===categorySlug):null;
 if(categorySlug&&!category)return null;
 const posts=(await livePosts()).map(presentationPost);
 const reviewed=pages.find(p=>p.slug===slug);
 const page=productionMetadata(reviewed||{...pageMetadata(slug,`${category?.label||'Immersive Technology'} Articles | Mimic Immersive`,category?.description||'Insights on immersive art, XR and interactive experiences.'),blocks:[{tag:'h1',text:category?.label||'The immersive journal.'}]});
 return {page,posts,categories,categoryId:category?.id||null};
}
