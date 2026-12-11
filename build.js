const fs = require('fs');
const matter = require('gray-matter');
const { marked } = require('marked');

const SITE = 'https://prabhatshekhar.netlify.app';
const NAME = 'Prabhat Shekhar';
const DESC = 'Prabhat Shekhar is an SEO and AI search visibility specialist working on technical SEO, GEO and AEO.';
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const slugify = s => String(s).toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const write = (file, text) => { fs.mkdirSync(require('path').dirname(file), { recursive: true }); fs.writeFileSync(file, text); };

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist');
for (const p of ['admin', 'images']) if (fs.existsSync(p)) fs.cpSync(p, 'dist/' + p, { recursive: true });

const dir = 'content/blog';
const posts = (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
  .filter(f => f.endsWith('.md'))
  .map(f => {
    const { data, content } = matter(fs.readFileSync(`${dir}/${f}`, 'utf8'));
    return { ...data, content, slug: slugify(data.url_slug || f.slice(0, -3)), date: new Date(data.date || Date.now()) };
  })
  .filter(p => !p.draft)
  .sort((a, b) => b.date - a.date);

const meta = (title, desc, url, image) => `<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
${image ? `<meta property="og:image" content="${SITE}${esc(image)}">` : ''}`;

const page = (title, desc, path, body, image, extra = '') => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${meta(title, desc, SITE + path, image)}${extra}
<style>body{background:#0a0a0f;color:#e8e8f0;font:18px/1.7 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:24px;overflow-wrap:break-word}a{color:#00e5ff}img{max-width:100%;height:auto}pre,table{display:block;overflow-x:auto}h1{line-height:1.2}blockquote{border-left:4px solid #00e5ff;margin:24px 0;padding:4px 18px;background:#12121a}table{border-collapse:collapse}th,td{border:1px solid #3a3a4a;padding:8px 12px;text-align:left}figure{margin:28px 0}figcaption{font-size:14px;color:#9a9ab0}</style>
</head><body><nav><a href="/">Home</a> · <a href="/blog/">Blog</a></nav><main>${body}</main></body></html>`;

const day = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

for (const p of posts) {
  const path = `/blog/${p.slug}/`;
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, datePublished: p.date.toISOString(), author: { '@type': 'Person', name: NAME, url: SITE }, mainEntityOfPage: SITE + path }).replace(/</g, '\\u003c');
  const img = p.thumbnail ? `<img src="${esc(p.thumbnail)}" alt="${esc(p.alt || p.title)}">` : '';
  write(`dist${path}index.html`, page(p.seo_title || p.title, p.excerpt, path,
    `<article><h1>${esc(p.title)}</h1><p>${day(p.date)} · ${esc(p.category)}</p>${img}${p.format === "html" ? p.content : marked.parse(p.content)}</article>`,
    p.thumbnail, `<script type="application/ld+json">${ld}</script>`));
}

write('dist/blog/index.html', page(`Blog | ${NAME}`, 'Articles on SEO, GEO and AEO.', '/blog/',
  '<h1>Blog</h1>' + (posts.map(p => `<h2><a href="/blog/${p.slug}/">${esc(p.title)}</a></h2><p>${esc(p.excerpt)}</p>`).join('') || '<p>New articles coming soon.</p>')));

const cards = posts.slice(0, 4).map(p => `<div class="blog-card"><div><div class="blog-date">${day(p.date)} · ${esc(p.category)}</div><h3 class="blog-card-title">${esc(p.title)}</h3><p class="blog-excerpt">${esc(p.excerpt)}</p></div><a href="/blog/${p.slug}/" class="blog-link">Read Article →</a></div>`).join('') || '<p>New articles coming soon.</p>';

let home = fs.readFileSync('index.html', 'utf8');
const grid = /<div class="blog-grid">[\s\S]*?(?=\s*<\/section>)/;
if (!grid.test(home)) throw new Error('blog-grid not found in index.html');
home = home.replace(grid, () => `<div class="blog-grid">${cards}</div>`);
if (!home.includes('rel="canonical"')) home = home.replace('</head>', () => meta(`${NAME} — SEO & AI Search Visibility Specialist`, DESC, SITE + '/') + '\n</head>');
write('dist/index.html', home);

if (fs.existsSync('_redirects')) write('dist/_redirects', fs.readFileSync('_redirects', 'utf8').split('\n').filter(l => !l.startsWith('/blog')).join('\n'));
const urls = ['/', '/blog/', ...posts.map(p => `/blog/${p.slug}/`)];
write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${encodeURI(SITE + u)}</loc></url>`).join('')}</urlset>`);
write('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${posts.length} post(s)`);
