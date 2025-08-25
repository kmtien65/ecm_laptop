#!/usr/bin/env node
/**
 * Simple sitemap generator reading Angular route config (static paths only) and producing sitemap.xml in dist/ and src/ assets.
 */
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file
function loadEnvFile() {
  const envPath = path.join(__dirname, '..', '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...valueParts] = trimmed.split('=');
        if (key && valueParts.length > 0) {
          const value = valueParts.join('=');
          if (!process.env[key.trim()]) {
            process.env[key.trim()] = value.trim();
          }
        }
      }
    });
  }
}

// Load .env file first
loadEnvFile();

// Configurable base URL (priority: command line env var > .env file > default)
const DOMAIN = process.env.DOMAIN || 'https://example.com';

// Source routing file
const ROUTING_FILE = path.join(__dirname, '..', 'src', 'app', 'app-routing.module.ts');

function extractRoutes(tsContent) {
  // Very lightweight regex to capture path: '...'
  const routeRegex = /path:\s*'([^']+)'/g;
  const paths = new Set();
  let match;
  while ((match = routeRegex.exec(tsContent)) !== null) {
    const p = match[1];
    if (!p) continue;
    if (p === '**') continue; // skip wildcard
    if (p.startsWith(':')) continue; // param only
    // Skip redirects to '' processed separately
    paths.add(p);
  }
  // Always include root
  paths.add('');
  return Array.from(paths)
    .filter(p => !p.includes('/:')) // very naive skip
    .map(p => p.replace(/:\w+/g, '')) // remove any param segments
    .map(p => p.replace(/\/$/, '')); // trim trailing slash
}

function buildXml(urls) {
  const lastmod = new Date().toISOString();
  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(u => `  <url>\n    <loc>${u}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.5</priority>\n  </url>`).join('\n') +
    '\n</urlset>\n';
}

function main() {
  if (!fs.existsSync(ROUTING_FILE)) {
    console.error('Routing file not found:', ROUTING_FILE);
    process.exit(1);
  }
  const content = fs.readFileSync(ROUTING_FILE, 'utf8');
  const routePaths = extractRoutes(content);
  const urls = routePaths.map(p => p ? `${DOMAIN}/${p}`.replace(/\/+$/, '') : DOMAIN);

  const xml = buildXml(urls);

  // Write to src/assets for dev serving and to dist root if built
  const outSrc = path.join(__dirname, '..', 'src', 'assets', 'sitemap.xml');
  fs.writeFileSync(outSrc, xml, 'utf8');
  console.log('Generated', outSrc);

  const distDir = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(distDir)) {
    const outDist = path.join(distDir, 'sitemap.xml');
    fs.writeFileSync(outDist, xml, 'utf8');
    console.log('Generated', outDist);
  } else {
    console.log('Dist directory not found yet (run build first)');
  }
}

main();
