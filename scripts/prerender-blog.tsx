import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from '../src/App';
import { blogPosts } from '../src/data/blog-posts';
import { BLOG_TITLE, BLOG_DESCRIPTION, SITE_URL, blogUrl, buildBlogJsonLd, buildBlogArticleJsonLd } from '../src/lib/blog-seo';
import sharp from 'sharp';
import { localPages } from '../src/data/local-areas';
import { localTitle, localJsonLd } from '../src/pages/LocalCars';

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
// OG image p/ WhatsApp/redes: sempre PNG 1200x630 (nunca SVG/WebP).
// Gera a partir da capa do artigo no build; se falhar, usa a imagem oficial da home.
const ogFallback = 'https://img.carplusautos.com.br/redes.png';
async function ogImageFor(imagePath: string): Promise<string> {
  const pngPath = imagePath.replace(/\.(svg|webp|jpe?g)$/i, '.png');
  try {
    const input = await fs.readFile(path.join('public', imagePath));
    const output = path.join('dist', pngPath);
    await fs.mkdir(path.dirname(output), { recursive: true });
    await sharp(input).resize(1200, 630, { fit: 'cover', position: 'bottom' }).png().toFile(output);
    return new URL(pngPath, SITE_URL).href;
  } catch { return ogFallback; }
}
// RealFavicon: gera web-app-manifest-192/512 a partir da logo oficial (favicon-512).
try {
  for (const size of [192, 512]) {
    await sharp(await fs.readFile('public/favicon-512x512.png')).resize(size, size).png().toFile(`dist/web-app-manifest-${size}x${size}.png`);
  }
} catch { /* mantem os icones existentes */ }

const template = await fs.readFile('dist/index.html', 'utf8');
const pages = await Promise.all([
  { route: '/blog', title: BLOG_TITLE, description: BLOG_DESCRIPTION, image: await ogImageFor(blogPosts[0].image), type: 'website', imageSize: blogPosts[0].imageSize, imageAlt: blogPosts[0].imageAlt, jsonLd: buildBlogJsonLd() },
  ...localPages.map(page => ({ ...page, title: localTitle(page), image: ogFallback, type: 'website', imageSize: { width: 1200, height: 630 }, imageAlt: 'Carplus Autos, loja no Portão em Curitiba', lastmod: page.lastmod ?? '2026-12-16', jsonLd: localJsonLd(page) })),
  ...blogPosts.map(async post => ({ route: `/blog/${post.slug}`, title: `${post.title} | Carplus Autos`, description: post.description, image: await ogImageFor(post.image), type: 'article', imageSize: post.imageSize, imageAlt: post.imageAlt, jsonLd: buildBlogArticleJsonLd(post) })),
]);
for (const page of pages) {
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`);
  const meta: Record<string, string> = {
    description: page.description, robots: 'index, follow, max-image-preview:large',
    'og:title': page.title, 'og:description': page.description, 'og:url': SITE_URL + page.route, 'og:type': page.type,
    'og:image': page.image, 'og:image:secure_url': page.image, 'og:image:type': 'image/png', 'og:image:alt': page.imageAlt,
    'twitter:title': page.title, 'twitter:description': page.description, 'twitter:image': page.image,
  };
  for (const [key, value] of Object.entries(meta)) {
    const attr = key.startsWith('og:') ? 'property' : 'name';
    const tag = `<meta ${attr}="${key}" content="${escape(value)}" />`;
    const regex = new RegExp(`<meta ${attr}="${key}"[^>]*>`, 'g');
    html = regex.test(html) ? html.replace(regex, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
  }
  html = html.replace(/\s*<meta property="og:image:(?:width|height)"[^>]*>/g, '');
  html = html.replace('</head>', `    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n  </head>`);
  const ld = JSON.stringify(page.jsonLd).replaceAll('<', '\\u003c');
  html = html.replace('</head>', `    <link rel="canonical" href="${SITE_URL + page.route}" />\n    <script type="application/ld+json" id="page-json-ld">${ld}</script>\n  </head>`);
  const body = renderToString(<StaticRouter location={page.route}><AppContent /></StaticRouter>);
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const output = path.join('dist', page.route, 'index.html');
  await fs.mkdir(path.dirname(output), { recursive: true });
  await fs.writeFile(output, html);
  console.log(`Pre-rendered ${page.route}`);
}
let sitemap = await fs.readFile('public/sitemap.xml', 'utf8');
// Falhe o build se uma nova rota local estiver sem HTML útil ou sem regra de entrega.
const localRewrites = JSON.parse(await fs.readFile('vercel.json', 'utf8')).rewrites;
const guideRewrite = localRewrites.findIndex((r: { source: string; destination: string }) => r.source === '/guias-locais/:slug' && r.destination === '/guias-locais/:slug/index.html');
const spaFallback = localRewrites.findIndex((r: { destination: string }) => r.destination === '/index.html');
if (guideRewrite < 0 || spaFallback < 0 || guideRewrite >= spaFallback) throw new Error('Rotas dos guias locais precisam preceder o fallback para a home');
if (new Set(pages.map(page => page.route)).size !== pages.length) throw new Error('Rotas duplicadas nos guias ou blog');
for (const page of localPages) {
  const html = await fs.readFile(path.join('dist', page.route, 'index.html'), 'utf8');
  const h1 = html.match(/<h1\\b[^>]*>([\\s\\S]*?)<\\/h1>/g);
  if (h1?.length !== 1 || !h1[0].includes(escape(page.title)) ||
      !html.includes(`rel="canonical" href="${SITE_URL + page.route}"`) ||
      !html.includes('href="/estoque"') || !html.includes('href="/venda-seu-carro"') ||
      !html.includes('https://wa.me/5541988740258')) throw new Error(`HTML local incompleto: ${page.route}`);
}
const entries = pages.map(page => `<url><loc>${SITE_URL + page.route}</loc><lastmod>${('lastmod' in page ? page.lastmod : blogPosts.find(post => blogUrl(post) === SITE_URL + page.route)?.dateModified) || blogPosts[0].dateModified}</lastmod></url>`).join('\n  ');
sitemap = sitemap.replace('</urlset>', `  <!-- Guias locais e blog: gerados a partir das fontes das páginas -->\n  ${entries}\n</urlset>`);
await fs.writeFile('dist/sitemap.xml', sitemap);
const llms = `# Carplus Autos\n\n> Loja de compra, venda, troca e consignação de veículos no bairro Portão, em Curitiba, Paraná.\n\n## Contato\n- Site oficial: ${SITE_URL}\n- Endereço: Av. Presidente Arthur da Silva Bernardes, 1323, Portão, Curitiba, PR, CEP 80320-300\n- Telefone e WhatsApp: (41) 98874-0258\n\n## Páginas oficiais\n- [Estoque](${SITE_URL}/estoque): consulte a disponibilidade na página de cada veículo e confirme com a loja.\n- [Empresa](${SITE_URL}/empresa)\n- [Contato](${SITE_URL}/contato)\n- [Venda e troca](${SITE_URL}/venda-seu-carro)\n- [Financiamento](${SITE_URL}/financiamento): condições dependem de proposta e análise de crédito.\n- [Consignação](${SITE_URL}/consignacao)\n\n## Guias locais\n${localPages.map(page => `- [${page.title}](${SITE_URL + page.route}): ${page.description}`).join("\n")}\n\n## Guias do blog\n${blogPosts.map(post => `- [${post.title}](${blogUrl(post)}): ${post.description}`).join('\n')}\n\n## Contexto editorial\nOs artigos incluem data, autoria institucional, referências e perguntas frequentes. As imagens de veículos são ilustrativas; podem ser do acervo ou geradas por IA, conforme a legenda, e não indicam disponibilidade. Preços, estoque e condições comerciais devem ser confirmados nas páginas atuais e com a loja. Este arquivo é um índice auxiliar; o conteúdo completo está disponível em HTML nas páginas do blog.\n`;
await fs.writeFile('dist/llms.txt', llms);
