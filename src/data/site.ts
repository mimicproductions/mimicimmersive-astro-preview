import pages from './pages.json';
import blog from './blog.json';
export { pages, blog };
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const route = (path = '') => `${base}/${path.replace(/^\//, '')}`;
export const pageFor = (slug: string) => pages.find(p => p.slug === slug)!;
export const imageUrl = (src: string, width = 1600) => {
  if (!src) return '';
  const original = src.split('/v1/')[0];
  if (!original.includes('static.wixstatic.com/media/')) return src;
  return `${original}/v1/fit/w_${width},h_${Math.round(width * .8)},q_85/${original.split('/').pop()}`;
};
export const imageOriginal = (src: string) => src?.split('/v1/')[0] || '';
export const videoUrl = (video: any) => video?.qualities?.length
  ? `https://video.wixstatic.com/${(video.qualities.find((q: any) => q.quality === '720p') || video.qualities.at(-1)).url}` : '';
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function localLinks(html: string) {
  return html.replace(/href="https:\/\/www\.mimicimmersive\.com(\/?[^"<> ]*)"/g, (_, path) => `href="${route(path)}"`);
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
