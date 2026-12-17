import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { loadEnv } from 'vite';
import { brand, pages, products, productionOrigin, renderPage } from '../node_modules/.cache/hapse-ssr/prerender.js';

const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const origin = productionOrigin(env.VITE_SITE_URL || env.VITE_VERCEL_PROJECT_PRODUCTION_URL ||
  env.VERCEL_PROJECT_PRODUCTION_URL);
const output = resolve('dist');
const template = await readFile(resolve(output, 'index.html'), 'utf8');
const languages = ['mr', 'en'];
const urls = [];

function escape(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function graph(page, language, metadata) {
  const organizationId = origin ? origin + '/#farm' : '#farm';
  const organization = {
    '@type': 'Organization', '@id': organizationId, name: brand,
    ...(origin ? { url: origin + '/', image: origin + '/farm-poster.webp' } : {}),
    email: 'hapselegacyfarms@gmail.com', telephone: '+91 9075431967',
    location: {
      '@type': 'Place', name: language === 'en' ? 'Tambewadi, Deolali' : 'तांबेवाडी, देवळाली',
      address: { '@type': 'PostalAddress', addressLocality: 'Tambewadi, Deolali', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    },
  };
  const nodes = [organization];
  if (origin) {
    nodes.push({
      '@type': 'WebSite', '@id': origin + '/#website', name: brand, url: origin + '/',
      inLanguage: languages, publisher: { '@id': organizationId },
    }, {
      '@type': page.key === 'contact' ? 'ContactPage' : 'WebPage',
      '@id': metadata.canonical, url: metadata.canonical, name: metadata.title,
      description: metadata.description, inLanguage: language, isPartOf: { '@id': origin + '/#website' },
      about: { '@id': organizationId },
    });
  }
  if (page.key === 'harvest') {
    nodes.push({
      '@type': 'ItemList',
      itemListElement: products.map((crop, index) => ({ '@type': 'ListItem', position: index + 1, name: crop.name[language] })),
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}

for (const language of languages) {
  for (const page of pages) {
    const metadata = await renderPage(page, language, origin);
    const { html, location, title, description, canonical, alternates, robots } = metadata;
    const socialImage = origin + (page.crop?.image || '/farm-poster.webp');
    const links = canonical ? [
      `<link data-site-language rel="canonical" href="${escape(canonical)}">`,
      ...Object.entries({ ...alternates, 'x-default': alternates.mr }).map(([lang, href]) =>
        `<link data-site-language rel="alternate" hreflang="${lang}" href="${escape(href)}">`),
      `<meta name="site-origin" content="${escape(origin)}">`,
      `<meta property="og:url" content="${escape(canonical)}">`,
      `<meta property="og:image" content="${escape(socialImage)}">`,
      `<meta name="twitter:image" content="${escape(socialImage)}">`,
    ] : [];
    const head = [
      ...links, '<meta property="og:type" content="website">', `<meta property="og:site_name" content="${brand}">`,
      `<meta property="og:title" content="${escape(title)}">`,
      `<meta property="og:description" content="${escape(description)}">`,
      `<meta property="og:locale" content="${language}_IN">`,
      '<meta name="twitter:card" content="summary_large_image">',
      `<meta name="twitter:title" content="${escape(title)}">`,
      `<meta name="twitter:description" content="${escape(description)}">`,
      `<script type="application/ld+json">${graph(page, language, metadata)}</script>`,
    ].join('\n    ');
    const document = template.replace(/<html lang="[^"]*">/, `<html lang="${language}">`)
      .replace(/<title>.*?<\/title>/, () => `<title>${escape(title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${escape(description)}">`)
      .replace(/<meta name="robots"[^>]*>/, () => `<meta name="robots" content="${robots}">`)
      .replace('</head>', () => `  ${head}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root" data-rendered-path="${escape(location)}">${html}</div>`);
    const destination = resolve(output, location === '/' ? 'index.html' : '.' + location + '.html');
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, document);
    if (canonical) urls.push(`  <url><loc>${escape(canonical)}</loc></url>`);
  }
}

if (origin) {
  await writeFile(resolve(output, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  await writeFile(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`);
} else {
  console.log('Set VITE_SITE_URL to generate canonical URLs, language alternates and the sitemap.');
}
console.log(`Rendered ${pages.length * languages.length} pages to HTML.`);
