import pages from './pages.json';
import blog from './blog.json';
export { pages, blog };
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const route = (path = '') => `${base}/${path.replace(/^\//, '')}`;
export const pageFor = (slug: string) => pages.find(p => p.slug === slug)!;
export const imageUrl = (src: string, width = 1600) => {
  if (!src) return '';
  if(src.startsWith('https://mimicproductions.github.io/mimicimmersive-astro-preview/')) return route(src.split('/mimicimmersive-astro-preview/')[1]);
  const original = src.split('/v1/')[0];
  if (!original.includes('static.wixstatic.com/media/')) return src;
  return `${original}/v1/fit/w_${width},h_${Math.round(width * .8)},q_85/${original.split('/').pop()}`;
};
export const imageOriginal = (src: string) => src?.split('/v1/')[0] || '';
export const videoUrl = (video: any) => video?.qualities?.length
  ? `https://video.wixstatic.com/${(video.qualities.find((q: any) => q.quality === '720p') || video.qualities.at(-1)).url}` : '';
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function localLinks(html: string) {
  const aliases:Record<string,string>={'/contact':'/#contact','/contact/':'/#contact','/#contact-us':'/#contact','/post/immersive-retail-experiences-practical-guide-brands':'/post/immersive-retail-experiences-guide-for-brands'};
  return html.replace(/src="https:\/\/mimicproductions\.github\.io\/mimicimmersive-astro-preview\/([^"<> ]*)"/g, (_, path) => `src="${route(path)}"`).replace(/href="https:\/\/www\.mimicimmersive\.com(\/?[^"<> ]*)"/g, (_, path) => `href="${route(aliases[path]||path)}"`);
}
export const logo = 'https://static.wixstatic.com/media/c0d39c_4ae1527712004fef829cfad7ef8a000f~mv2.png/v1/crop/x_0,y_711,w_1920,h_499/fill/w_354,h_92,al_c,q_85/mimic%20immersive%20logo.png';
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
  if (id === 'interactive-avatars') return mimicMindsAvatar;
  const tech = pageFor('tech'), services = pageFor('services');
  const mapping: Record<string, Record<string, any>> = {
    tech: {'immersive-art':tech.images[1], 'virtual-reality':tech.images[4], 'interactive-projection-mapping':services.images[7], 'xr':tech.images[6], '3d-scanning':tech.images[7], 'motion-capture':tech.images[9]},
    services: {'xr':originalConcepts['interactive-floor'], 'events':originalConcepts['experience-design'], '3d-mirror':originalConcepts['digital-mirror'], 'real-time-light-paintings':services.images[5], 'holographic-experiences':originalConcepts['holographic-display'], 'interactive-projection-mapping':services.images[7], 'interactive-shadow-play':services.images[8], 'living-light-portraits':services.images[9], 'ai-art':services.images[10]},
    about: {'about-our-founder':page.images[1], 'photorealism-is-in-our-dna':page.images[2]}
  };
  const image = mapping[page.slug]?.[id];
  const video = image ? [...page.videos,...services.videos].find((v:any)=>image.src.includes(v.videoId)) : null;
  return {image, video};
}

export const originalConcepts = {"experience-design": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-experience-design.png", "alt": "Visitor-responsive amber and turquoise wall installation with curved scrims, original concept illustration"}, "interactive-floor": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-interactive-floor.png", "alt": "Four visitors create ribbons of projected light through their steps, original concept illustration"}, "digital-mirror": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-digital-mirror.png", "alt": "A visitor raises her hand to a matching glass-like digital avatar, original concept illustration"}, "holographic-display": {"src": "https://mimicproductions.github.io/mimicimmersive-astro-preview/concept-holographic-display.png", "alt": "Floating botanical light sculpture inside a transparent display, original concept illustration"}};
