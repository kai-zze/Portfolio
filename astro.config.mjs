// @ts-check
import { defineConfig } from 'astro/config';

// Static output. Vercel detects Astro and serves the `dist` folder as-is.
export default defineConfig({
  output: 'static',
  image: {
    // Screenshots and certificates are converted to WebP by astro:assets.
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
