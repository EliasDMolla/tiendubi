import { appendFileSync } from 'node:fs';

// Only invoked by preview and branch builds. The production artifact stays indexable.
appendFileSync('dist/capturar-front/browser/_headers', '\n/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n');
