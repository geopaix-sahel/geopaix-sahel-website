// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Adresse publique du site. Utilisée pour les liens de partage (WhatsApp, LinkedIn, Facebook).
  // Le jour où vous aurez votre propre nom de domaine, changez seulement cette ligne.
  site: 'https://geopaix-sahel.org',

  integrations: [sitemap()],
});