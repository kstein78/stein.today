import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://stein.today',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Короткая ссылка на резюме: язык человек переключит уже на странице.
  redirects: { '/cv': '/en/cv/' },
});
