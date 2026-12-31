import { writeFileSync } from 'node:fs';
import { sitemap } from './seo.mjs';
writeFileSync('public/sitemap.xml', sitemap);
