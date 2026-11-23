// Post-build script: render the page to static HTML so the content is in dist/index.html before any JavaScript runs.
// The client bundle then hydrates the same markup (src/main.tsx).
// Because the page is already complete, the bundle starts only once the window "load" event has fired and the first
// content has been painted (with a 3 s fallback): the hero photo and the font get the bandwidth and the main thread
// first, while links, phone/WhatsApp buttons and the FAQ already work without JavaScript.
// The dedicated pages (src/landings.ts) are written to dist/<slug>/index.html from the same template, with their own
// title, description, canonical, Open Graph and JSON-LD.

import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';

const SITE = 'https://ecarota.ro';
const distPath = join(process.cwd(), 'dist');
const ssrPath = join(process.cwd(), 'dist-ssr');
const htmlPath = join(distPath, 'index.html');

const { render, LANDINGS } = await import(pathToFileURL(join(ssrPath, 'entry-server.js')).href);
let html = readFileSync(htmlPath, 'utf-8');
if (!html.includes('<div id="root"></div>')) throw new Error('root placeholder not found in dist/index.html');

const entry = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
if (!entry) throw new Error('entry script not found in dist/index.html');
const loader = `(function(){var loaded=0,painted=0,started=0;function start(){if(started||!loaded||!painted)return;started=1;setTimeout(function(){var s=document.createElement('script');s.type='module';s.src='${entry[1]}';document.head.appendChild(s)},0)}addEventListener('load',function(){loaded=1;start();setTimeout(function(){painted=1;start()},3000)});try{new PerformanceObserver(function(list){if(list.getEntriesByName('first-contentful-paint').length){painted=1;start()}}).observe({type:'paint',buffered:true})}catch(e){painted=1}})()`;
const template = html
  .replace(entry[0], `<script>${loader}</script>`)
  .replace(/<link rel="modulepreload" crossorigin href="[^"]+">\s*/g, '');

writeFileSync(htmlPath, template.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));

// ---- dedicated pages ----
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// every replacement must hit exactly once, so a change in index.html can't silently leave the homepage's tags behind
const swap = (h, re, to) => {
  const hits = h.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g'));
  if (!hits || hits.length !== 1) throw new Error(`expected exactly one match for ${re}, got ${hits ? hits.length : 0}`);
  return h.replace(re, to);
};
const ld = data => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const AREA = ['Suceava', 'Botoșani', 'Rădăuți', 'Fălticeni', 'Vatra Dornei', 'Dorohoi'];

for (const page of LANDINGS) {
  const url = `${SITE}/${page.slug}/`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.short,
      serviceType: 'Carotare beton',
      description: page.description.replace(/\s*☎.*$/, ''),
      url,
      image: `${SITE}/og-image.jpg`,
      provider: {
        '@type': 'HomeAndConstructionBusiness',
        name: 'Carotare Beton Suceava și Botoșani',
        alternateName: 'eCarota',
        url: SITE,
        telephone: '+40758663415',
        address: { '@type': 'PostalAddress', addressLocality: 'Suceava', addressRegion: 'Suceava', addressCountry: 'RO' },
      },
      areaServed: AREA.map(name => ({ '@type': 'City', name })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: page.short, item: url },
      ],
    },
  ];

  let h = template;
  h = swap(h, /<title>[^<]*<\/title>/, `<title>${attr(page.title)}</title>`);
  h = swap(h, /(<meta name="description" content=")[^"]*/, `$1${attr(page.description)}`);
  h = swap(h, /\s*<meta name="keywords"[^>]*>/, '');
  h = swap(h, /(<link rel="canonical" href=")[^"]*/, `$1${url}`);
  h = swap(h, /(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  h = swap(h, /(<meta property="og:title" content=")[^"]*/, `$1${attr(page.title)}`);
  h = swap(h, /(<meta property="og:description" content=")[^"]*/, `$1${attr(page.description)}`);
  h = swap(h, /(<meta name="twitter:title" content=")[^"]*/, `$1${attr(page.title)}`);
  h = swap(h, /(<meta name="twitter:description" content=")[^"]*/, `$1${attr(page.description)}`);
  // the homepage's JSON-LD (business, breadcrumb, organization, website, service catalog) belongs to the homepage only
  const head = h.slice(0, h.indexOf('</head>'));
  const homeLd = head.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || [];
  if (homeLd.length !== 5) throw new Error(`expected 5 JSON-LD blocks in the template head, got ${homeLd.length}`);
  h = head.replace(/\s*<!--[^>]*Schema[^>]*-->/g, '').replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    + `\n    ${schemas.map(ld).join('\n    ')}\n  ` + h.slice(h.indexOf('</head>'));
  h = swap(h, /<div id="root"><\/div>/, `<div id="root">${render(page.slug)}</div>`);

  mkdirSync(join(distPath, page.slug), { recursive: true });
  writeFileSync(join(distPath, page.slug, 'index.html'), h);
}

rmSync(ssrPath, { recursive: true, force: true });
console.log(`✅ Prerendered dist/index.html + ${LANDINGS.length} dedicated pages (bundle starts after load + first paint)`);
