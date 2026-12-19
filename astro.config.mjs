// @ts-check
import { defineConfig } from 'astro/config';

// The pilot is served from https://timothymcmackin.github.io/editable-single-page/.
// To serve from the root path later (a <account>.github.io repo or a custom domain),
// change `site` to the new address and set `base` to '/'.
export default defineConfig({
  site: 'https://timothymcmackin.github.io',
  base: '/editable-single-page',
});
