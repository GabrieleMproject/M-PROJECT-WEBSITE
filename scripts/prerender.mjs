import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { SEO_ROUTES } from '../src/data/seoRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHead(route) {
  const safeTitle = escapeHtmlAttr(route.title);
  const safeDesc = escapeHtmlAttr(route.description);
  const safeCanonical = escapeHtmlAttr(route.canonical);
  const ogType = escapeHtmlAttr(route.ogType || 'website');

  return [
    `<title>${safeTitle}</title>`,
    `    <meta name="description" content="${safeDesc}" />`,
    `    <link rel="canonical" href="${safeCanonical}" />`,
    `    <meta property="og:type" content="${ogType}" />`,
    `    <meta property="og:locale" content="it_IT" />`,
    `    <meta property="og:site_name" content="M Project S.r.l." />`,
    `    <meta property="og:url" content="${safeCanonical}" />`,
    `    <meta property="og:title" content="${safeTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta property="og:image" content="https://www.mprojectsrl.it/og-image.png" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="M Project S.r.l. — Software House B2B: Gestionali Cloud, Automazioni AI e App Mobile" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${safeTitle}" />`,
    `    <meta name="twitter:description" content="${safeDesc}" />`,
    `    <meta name="twitter:image" content="https://www.mprojectsrl.it/og-image.png" />`,
  ].join('\n');
}

function buildJsonLdScript(route) {
  const json = JSON.stringify(route.jsonLd, null, 2).replace(/<\//g, '<\\/');
  return `<script type="application/ld+json">\n${json}\n    </script>`;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template HTML non trovato: ${templatePath}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);

  const summary = [];

  for (const route of SEO_ROUTES) {
    const appHtml = render(route.path);
    const metaBlock = `<!--ROUTE_META_START-->\n    ${buildRouteHead(route)}\n    <!--ROUTE_META_END-->`;
    const jsonLdBlock = `<!--ROUTE_JSONLD_START-->\n    ${buildJsonLdScript(route)}\n    <!--ROUTE_JSONLD_END-->`;

    let html = template.replace(
      /<!--ROUTE_META_START-->[\s\S]*?<!--ROUTE_META_END-->/,
      metaBlock
    );
    html = html.replace(
      /<!--ROUTE_JSONLD_START-->[\s\S]*?<!--ROUTE_JSONLD_END-->/,
      jsonLdBlock
    );
    html = html.replace('<!--APP_HTML-->', appHtml);

    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, `${route.path.replace(/^\/+/, '')}.html`);

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');

    const hasH1 = /<h1[\s>]/.test(appHtml);
    const bytes = Buffer.byteLength(html, 'utf-8');
    summary.push({
      route: route.path,
      file: path.relative(rootDir, outPath),
      bytes,
      h1: hasH1 ? 'OK' : 'MISSING',
      jsonLd: route.jsonLd ? 'OK' : 'MISSING',
    });
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log('\nSSG Prerendering completato (10/10 rotte):');
  console.table(summary);

  const missingH1 = summary.filter((s) => s.h1 !== 'OK');
  if (missingH1.length > 0) {
    throw new Error(`Rotte prive di H1 prerenderizzato: ${missingH1.map((s) => s.route).join(', ')}`);
  }
}

run().catch((err) => {
  console.error('Errore durante il prerendering SSG:', err);
  process.exit(1);
});
