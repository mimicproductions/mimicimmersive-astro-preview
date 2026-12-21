import { defineConfig } from 'astro/config';
import wix from '@wix/astro';
import wixPages from '@wix/astro-pages';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';
export default defineConfig({
  site: 'https://www.mimicimmersive.com',
  base: '/',
  integrations: [{name:'mimic-reviewed-seo',hooks:{'astro:config:setup':({addMiddleware})=>addMiddleware({entrypoint:new URL('./src/middleware/seo-guard.ts',import.meta.url),order:'pre'})}},wix(),wixPages()],
  adapter: wixHostingAdapter(),
  output: 'server',
  trailingSlash: 'never',
  security: {checkOrigin:false},
  image: {domains:['static.wixstatic.com']}
});
