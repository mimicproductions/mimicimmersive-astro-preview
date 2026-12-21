import pages from './pages.json';
import blog from './blog.json';
import imageVariants from './image-variants.json';
export { pages, blog };
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const route = (path = '') => `${base}/${path.replace(/^\//, '')}`;
export const pageFor = (slug: string) => pages.find(p => p.slug === slug)!;
const localImagePath = (src: string) => {
  if (src.startsWith('https://mimicproductions.github.io/mimicimmersive-astro-preview/')) return src.split('/mimicimmersive-astro-preview/')[1];
  if (src.startsWith('/')) return src.slice(base.length + 1);
  return null;
};
export const imageUrl = (src: string, width = 1280) => {
  if (!src) return '';
  const local = localImagePath(src);
  if (local !== null) {
    const entry = (imageVariants as any)[local];
    if (entry) return route((entry.variants.find((v: any) => v.width >= width) || entry.variants.at(-1)).src);
    return route(local);
  }
  const original = src.split('/v1/')[0];
  if (!original.includes('static.wixstatic.com/media/')) return src;
  return `${original}/v1/fit/w_${width},h_${Math.round(width * .8)},q_82,enc_avif,quality_auto/${original.split('/').pop()}`;
};
export function responsiveImage(src: string, sizes = '100vw') {
  if (!src) return {};
  const local = localImagePath(src), entry = local !== null ? (imageVariants as any)[local] : null;
  if (entry) return {src:imageUrl(src),srcset:entry.variants.map((v:any)=>`${route(v.src)} ${v.width}w`).join(', '),sizes,width:entry.width,height:entry.height};
  if (src.includes('static.wixstatic.com/media/')) return {src:imageUrl(src),srcset:[480,800,1280,1920].map(w=>`${imageUrl(src,w)} ${w}w`).join(', '),sizes};
  return {src:imageUrl(src)};
}
export const imageOriginal = (src: string) => src?.split('/v1/')[0] || '';
export const videoUrl = (video: any) => video?.src ? video.src : video?.qualities?.length
  ? `https://video.wixstatic.com/${(video.qualities.find((q: any) => q.quality === '720p') || video.qualities.at(-1)).url}` : '';
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function localLinks(html: string) {
  const aliases:Record<string,string>={'/contact':'/#contact','/contact/':'/#contact','/#contact-us':'/#contact','/post/immersive-retail-experiences-practical-guide-brands':'/post/immersive-retail-experiences-guide-for-brands'};
  html = html.replace(/<img\b[^>]*>/g, tag => {
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    if (!src) return tag;
    const attrs = responsiveImage(src, '(min-width: 901px) 70vw, 100vw');
    const cleaned = tag.replace(/\s(?:src|srcset|sizes|loading|decoding|fetchpriority)="[^"]*"/g, '');
    const escape = (value:any) => String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
    const extra = Object.entries(attrs).filter(([k])=>!['width','height'].includes(k)).map(([k,v])=>`${k}="${escape(v)}"`).join(' ');
    return cleaned.replace(/\s*\/?>$/,  ` ${extra} loading="lazy" decoding="async">`);
  });
  return html.replace(/src="https:\/\/mimicproductions\.github\.io\/mimicimmersive-astro-preview\/([^"<> ]*)"/g, (_, path) => `src="${route(path)}"`).replace(/href="https:\/\/www\.mimicimmersive\.com(\/?[^"<> ]*)"/g, (_, path) => `href="${route(aliases[path]||path)}"`);
}
export const logo = 'https://static.wixstatic.com/media/c0d39c_4ae1527712004fef829cfad7ef8a000f~mv2.png/v1/crop/x_0,y_711,w_1920,h_499/fill/w_354,h_92,al_c,q_85,enc_avif,quality_auto/mimic%20immersive%20logo.png';
export function groups(page: any) {
  const list: any[] = []; let current: any;
  for (const b of page.blocks.slice(1)) {
    if (/^h[1-4]$/.test(b.tag) && b.text.length < 110) {
      current = { title: b.text, paragraphs: [], id: slugify(b.text) }; list.push(current);
    } else if (current) current.paragraphs.push(b.text);
  }
  return list;
}

// Mimic Minds' existing Conversational AI avatar film.
export const mimicMindsAvatar = {
  image: {
    src: 'https://static.wixstatic.com/media/08bc45_cf56f86def4b42e29a24071f37ad28c4f001.jpg',
    alt: 'Red-haired conversational AI avatar from Mimic Minds'
  },
  video: { qualities: [{ quality: '720p', url: 'video/08bc45_cf56f86def4b42e29a24071f37ad28c4/720p/mp4/file.mp4' }] }
};

// Section names are stable; source image positions are not.
export const dohaPhoto = {src:'https://static.wixstatic.com/media/2471da_e3651faaf66e4d16a2460e4ca1f5bc56~mv2.png',alt:'Red and plum alcoves, scent displays and flowers at the Doha International Book Fair installation'};
export function sectionMedia(page: any, id: string) {
  if (id === 'interactive-avatars') return page.slug==='services'?{image:{...pageFor('').images[4],alt:'Digital avatar in an immersive display concept'}}:{image:null};
  const tech = pageFor('tech'), services = pageFor('services');
  const mapping: Record<string, Record<string, any>> = {
    tech: {'immersive-art':tech.images[1], 'virtual-reality':{...tech.images[4],alt:'Visitor wearing a mixed-reality headset'}, 'interactive-projection-mapping':{src:'https://mimicproductions.github.io/mimicimmersive-astro-preview/tech-projection-map.svg',alt:'Diagram showing projected light aligned with an architectural surface'}, 'xr':null, '3d-scanning':{...tech.images[7],alt:'Multi-camera photogrammetry rig for full-body 3D scanning'}, 'motion-capture':tech.images[9]},
    services: {'xr':originalConcepts['interactive-floor'], 'events':originalConcepts['service-events'], '3d-mirror':originalConcepts['digital-mirror'], 'real-time-light-paintings':originalConcepts['light-painting'], 'holographic-experiences':originalConcepts['holographic-display'], 'interactive-projection-mapping':{src:'https://static.wixstatic.com/media/2471da_5e0c7577a3494229bc5a0b6ccbb2ee1e~mv2.png',alt:'Building facade transformed with projected architectural imagery, concept illustration'}, 'interactive-shadow-play':{...services.images[8],alt:'Visitors facing illuminated human silhouettes on a responsive installation wall, concept illustration'}, 'living-light-portraits':originalConcepts['light-portrait'], 'ai-art':originalConcepts['ai-art']},
    about: {'about-our-founder':page.images[1], 'photorealism-is-in-our-dna':page.images[2]}
  };
  const image = page.slug==='services'&&id==='motion-capture'?null:mapping[page.slug]?.[id];
  const video = image ? [...page.videos,...services.videos].find((v:any)=>image.src.includes(v.videoId)) : null;
  return {image, video};
}

export const originalConcepts = {"experience-design": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-experience-design.png", "alt": "Visitor-responsive amber and turquoise wall installation with curved scrims, original concept illustration"}, "interactive-floor": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-interactive-floor.png", "alt": "Four visitors create ribbons of projected light through their steps, original concept illustration"}, "digital-mirror": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-digital-mirror.png", "alt": "A visitor raises her hand to a matching glass-like digital avatar, original concept illustration"}, "holographic-display": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-holographic-display.png", "alt": "Floating botanical light sculpture inside a transparent display, original concept illustration"}, "service-events": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/service-events.jpg", "alt": "Copper textile canopy in a daylight event atrium, original concept illustration"}, "experience-guide": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/experience-guide.jpg", "alt": "Blue spatial corridors in a white gallery, original concept illustration"}, "brand-activation": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/brand-activation.jpg", "alt": "A visitor activates projected waves around a product plinth, original concept illustration"}, "event-design": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/event-design.jpg", "alt": "Responsive textile pavilion in an outdoor courtyard, original concept illustration"}, "installation-guide": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/installation-guide.jpg", "alt": "Visitor interacting with a woven optical-fiber wall, original concept illustration"}, "customer-avatar": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/customer-avatar.jpg", "alt": "Digital concierge helping a visitor choose a material sample, original concept illustration"}, "holo-story": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/holo-story.jpg", "alt": "Jellyfish light sculpture inside a transparent optical display, original concept illustration"}, "xr-collaboration": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/xr-collaboration.jpg", "alt": "Designers align a tablet-based spatial layer with a physical model, original concept illustration"}, "network-hero": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/network-hero.jpg", "alt": "Connected creative technology studios, original concept illustration"}, "light-portrait": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/light-portrait.jpg", "alt": "Diffraction portrait on a translucent resin panel, original concept illustration"}, "ai-art": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/ai-art.jpg", "alt": "Algorithmic contour sculpture in an exhibition space, original concept illustration"}, "light-painting": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/media/light-painting.jpg", "alt": "Visitor using a tracked wand to paint a projected brushstroke, original concept illustration"}};
