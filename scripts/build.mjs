import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const outputDirectory = join(projectRoot, 'dist', 'server');

const files = {
  '/': {
    body: readFileSync(join(projectRoot, 'index.html'), 'utf8'),
    contentType: 'text/html; charset=utf-8',
  },
  '/index.html': {
    body: readFileSync(join(projectRoot, 'index.html'), 'utf8'),
    contentType: 'text/html; charset=utf-8',
  },
  '/styles.css': {
    body: readFileSync(join(projectRoot, 'styles.css'), 'utf8'),
    contentType: 'text/css; charset=utf-8',
  },
  '/app.js': {
    body: readFileSync(join(projectRoot, 'app.js'), 'utf8'),
    contentType: 'text/javascript; charset=utf-8',
  },
};

const workerSource = `const FILES = ${JSON.stringify(files)};

const securityHeaders = {
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\\/+$/, '') || '/';
    const file = FILES[path];

    if (!file) {
      return new Response('Not found', {
        status: 404,
        headers: {
          ...securityHeaders,
          'Content-Type': 'text/plain; charset=utf-8',
        },
      });
    }

    const headers = {
      ...securityHeaders,
      'Content-Type': file.contentType,
      'Cache-Control': path === '/' || path === '/index.html'
        ? 'no-cache'
        : 'public, max-age=3600',
    };

    return new Response(request.method === 'HEAD' ? null : file.body, {
      status: 200,
      headers,
    });
  },
};
`;

rmSync(join(projectRoot, 'dist'), { recursive: true, force: true });
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, 'index.js'), workerSource, 'utf8');

console.log('Built Cloudflare Worker bundle.');
