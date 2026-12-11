const fs = require('fs');
const matter = require('gray-matter');
const { marked } = require('marked');

const SITE = 'https://prabhatshekhar.netlify.app';
const NAME = 'Prabhat Shekhar';
const HOME_TITLE = 'Hire an AI Search Visibility Expert for SEO, AEO & GEO';
// Google Fonts bina render block kiye
const asyncFont = href => `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${href}" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`;
const DESC = 'Hire an AI search visibility expert for SEO, AEO, and GEO to strengthen organic rankings, entity clarity, and citations across search and AI platforms.';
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

const CSS = `.nav2{background:#081a36!important;border:0!important}.nav2 a{color:#fff!important}.hh{background:#eef5fd;padding:34px 20px}.two{max-width:1180px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:34px;align-items:center}.pill{display:inline-block;background:#dbeafe;color:#1d4ed8;border-radius:20px;padding:2px 14px;font-size:13px}.shot{display:flex;gap:10px}.shot img{border-radius:16px;min-width:0}.share{display:flex;flex-direction:column;gap:8px}.share a{width:38px;height:38px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:13px;font-weight:700;text-decoration:none}.toc ul{padding-left:18px;margin:4px 0}.sum{display:inline-block;border:1px solid #2A72C9;border-radius:8px;padding:4px 16px;text-decoration:none}article tr:first-child>*{background:#00214B;color:#fff}article tr:first-child *{color:#fff!important}.cta,.help{background:linear-gradient(101deg,#00214B,#2A72C9);color:#fff;border-radius:20px;padding:34px;text-align:center;margin:36px 0}.cta h3,.help h2,.help h3{color:#fff;margin-top:0}.cta a{display:inline-block;background:#fff;border-radius:30px;padding:9px 26px;text-decoration:none}details{border:1px solid #e2e8f0;border-radius:12px;padding:12px 18px;margin:10px 0}summary{font-weight:700;cursor:pointer;color:#0f172a}.author{display:flex;gap:18px;background:#eef5fd;border-radius:16px;padding:22px;margin-top:36px}.ava{flex:0 0 64px;height:64px;border-radius:50%;background:#2A72C9;color:#fff;display:grid;place-items:center;font-weight:700}.help{border-radius:0;margin:40px 0 0;text-align:left}.help .box{color:#334155}.help .box h3{color:#0f172a}footer{background:#081a36;color:#cbd5e1;text-align:center;padding:26px}@media(max-width:860px){.two{grid-template-columns:1fr}}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#fff;color:#334155;font:17px/1.8 'Plus Jakarta Sans',system-ui,sans-serif;overflow-wrap:break-word}
a{color:#4f46e5}img{max-width:100%;height:auto}h1,h2,h3,h4{color:#0f172a;line-height:1.3;scroll-margin-top:80px}
.top{position:sticky;top:0;background:#fff;border-bottom:1px solid #e2e8f0;padding:12px 5%;display:flex;justify-content:space-between;z-index:5}.top a{text-decoration:none;font-weight:700;margin-left:18px;color:#0f172a}.top a:first-child{margin:0}
.wrap{max-width:1180px;margin:auto;padding:30px 20px}.hero{text-align:center;background:#eef2ff;padding:50px 20px}.hero input,form input,form textarea{width:100%;max-width:460px;padding:11px 14px;border:1px solid #cbd5e1;border-radius:10px;font:inherit;margin-bottom:10px}
.chips{text-align:center}.chips button,form button{border:1px solid #c7d2fe;background:#fff;border-radius:30px;padding:7px 18px;margin:4px;cursor:pointer;font:inherit}form button{background:#4f46e5;color:#fff}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:26px;margin-top:24px}.card{border:1px solid #e2e8f0;border-radius:14px;overflow:hidden}.card img{width:100%;aspect-ratio:2/1;object-fit:cover;display:block}.card div{padding:18px}.card h2{font-size:19px;margin:8px 0}.card h2 a{color:#0f172a;text-decoration:none}.meta{font-size:13px;color:#64748b}
.cols{display:grid;grid-template-columns:320px minmax(0,1fr);gap:44px;align-items:start}aside{position:sticky;top:70px;max-height:calc(100vh - 90px);overflow:auto}.box{background:#f8fafc;border-radius:14px;padding:16px 20px;margin-bottom:20px}.box ol{padding-left:22px;font-size:14px;max-height:300px;overflow:auto}.box li{margin-bottom:10px}.box a{color:#334155;text-decoration:none}
.key-takeaways-box,article blockquote{background:#f4f4f5!important;border-left:6px solid #4f46e5!important;border-radius:12px!important;padding:20px 26px!important;margin:26px 0!important}
article table{display:block;overflow-x:auto;border-collapse:collapse;max-width:100%}td,th{border:1px solid #cbd5e1;padding:8px 12px}figure{margin:28px 0}
@media(max-width:860px){.cols{display:block}aside{position:static;max-height:none}}`;

const page = (title, desc, path, body, image, extra = '') => `<!DOCTYPE html>
<html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${meta(title, desc, SITE + path, image)}${extra}
${asyncFont('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700&display=swap')}
<style>${CSS}</style>
</head><body><header class="top nav2"><a href="/">${NAME}</a><nav><a href="/">Home</a><a href="/blog/">Blog</a></nav></header>${body}<footer>© ${new Date().getFullYear()} ${NAME} · SEO &amp; AI Search Visibility Specialist</footer></body></html>`;

const day = d => d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const text = h => h.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const mins = h => Math.max(1, Math.round(text(h).split(' ').length / 220));

const popup = `<div id="pop" role="dialog" aria-label="Send a message" hidden style="position:fixed;right:16px;bottom:16px;width:min(360px,calc(100vw - 32px));max-height:80vh;overflow:auto;background:#fff;border:1px solid #cbd5e1;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.25);padding:18px 20px;z-index:20">
<button type="button" aria-label="Close" style="float:right;border:0;background:none;font-size:26px;line-height:1;cursor:pointer">×</button><h3 style="margin:0 0 12px">Send a message</h3>
<form name="contact" method="POST" action="/blog/thanks/" data-netlify="true" netlify-honeypot="company"><input type="hidden" name="form-name" value="contact"><input type="hidden" name="page" value="__PAGE__"><p hidden><input name="company"></p><input name="name" placeholder="Your name" aria-label="Your name" required><input type="email" name="email" placeholder="Your email" aria-label="Your email" required><textarea name="message" rows="3" placeholder="Your message" aria-label="Your message" required></textarea><button>Send Message</button></form></div>
<script>
(function () {
  const pop = document.getElementById('pop');
  let closed = false;
  try { closed = !!sessionStorage.getItem('popClosed'); } catch (e) {}
  function check() {
    if (!closed && scrollY / (document.documentElement.scrollHeight - innerHeight) >= 0.4) { pop.hidden = false; removeEventListener('scroll', check); }
  }
  pop.querySelector('[aria-label="Close"]').onclick = () => { pop.hidden = true; closed = true; try { sessionStorage.setItem('popClosed', '1'); } catch (e) {} };
  addEventListener('scroll', check, { passive: true });
})();
</script>`;

for (const p of posts) {
  const path = `/blog/${p.slug}/`;
  let html = p.format === 'html' ? p.content : marked.parse(p.content);
  p.mins = mins(html);
  // Sabse upar wali heading H2 bane, aur Table of Contents
  const levels = [...html.matchAll(/<h([2-4])[\s>]/g)].map(m => +m[1]);
  const shift = levels.length ? Math.min(...levels) - 2 : 0;
  const toc = [];
  let n = 0;
  html = html.replace(/<h([2-4])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, l, attrs, inner) => {
    const level = l - shift;
    const id = `s${++n}-${slugify(text(inner))}`;
    if (level <= 3 && text(inner)) { const a = `<a href="#${id}">${text(inner)}</a>`; if (level === 2) toc.push({ a, sub: [] }); else if (toc.length) toc[toc.length - 1].sub.push(`<li>${a}</li>`); }
    return `<h${level} id="${id}"${attrs.replace(/\sid="[^"]*"/, '')}>${inner}</h${level}>`;
  });
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, datePublished: p.date.toISOString(), image: p.thumbnail ? SITE + p.thumbnail : undefined, author: { '@type': 'Person', name: NAME, url: SITE }, mainEntityOfPage: SITE + path }).replace(/</g, '\\u003c');
  // FAQ heading ke neeche wale sawal accordion ban jayein
  html = html.replace(/(<h2[^>]*>(?:(?!<\/h2>)[\s\S])*?(?:FAQ|Frequently Asked)(?:(?!<\/h2>)[\s\S])*<\/h2>)([\s\S]*?)(?=<h2|$)/i, (_, head, rest) =>
    head + rest.replace(/<h([34])[^>]*>([\s\S]*?)<\/h\1>([\s\S]*?)(?=<h[34]|$)/g, (m, l, q, ans) => `<details><summary>${text(q)}</summary>${ans}</details>`));
  // Beech mein CTA banner
  const h2s = [...html.matchAll(/<h2[\s>]/g)];
  if (h2s.length > 2) { const at = h2s[Math.floor(h2s.length / 2)].index; html = html.slice(0, at) + '<div class="cta"><h3>Want better search and AI visibility?</h3><p>Tell me about your website and goals.</p><a href="/contact">Talk to me</a></div>' + html.slice(at); }
  const url = encodeURIComponent(SITE + path);
  const list = toc.map(t => `<li>${t.a}${t.sub.length ? `<ul>${t.sub.join('')}</ul>` : ''}</li>`).join('');
  const more = posts.filter(o => o !== p).slice(0, 3).map(o => `<div class="card">${o.thumbnail ? `<img src="${esc(o.thumbnail)}" alt="${esc(o.alt || o.title)}">` : ''}<div><span class="meta">${esc(o.category)} · ${day(o.date)}</span><h2><a href="/blog/${o.slug}/">${esc(o.title)}</a></h2></div></div>`).join('');
  write(`dist${path}index.html`, page(p.seo_title || p.title, p.excerpt, path,
    `<div class="hh"><div class="two"><div><div class="meta"><a href="/">Home</a> / <a href="/blog/">Blogs</a></div><span class="pill">${esc(p.category)}</span><h1>${esc(p.title)}</h1><div class="meta">by <b>${NAME}</b> · ${day(p.date)} · ${p.mins} min read</div></div>
<div class="shot">${p.thumbnail ? `<img src="${esc(p.thumbnail)}" alt="${esc(p.alt || p.title)}">` : ''}<div class="share"><a href="https://twitter.com/intent/tweet?url=${url}" aria-label="Share on X">X</a><a href="https://www.facebook.com/sharer.php?u=${url}" aria-label="Share on Facebook">f</a><a href="https://wa.me/?text=${url}" aria-label="Share on WhatsApp">WA</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" aria-label="Share on LinkedIn">in</a></div></div></div></div>
<div class="wrap cols"><aside>${list ? `<div class="box toc"><h3>Table of Contents</h3><ol>${list}</ol></div>` : ''}</aside><article>${html}</article></div>
${more ? `<div class="wrap"><h2>Explore more blogs</h2><div class="grid">${more}</div></div>` : ''}
${popup.replace('__PAGE__', path)}`,
    p.thumbnail, `<script type="application/ld+json">${ld}</script>`));
}

const tiles = posts.map(p => `<div class="card" data-cat="${esc(p.category)}">${p.thumbnail ? `<a href="/blog/${p.slug}/"><img src="${esc(p.thumbnail)}" alt="${esc(p.alt || p.title)}"></a>` : ''}<div><span class="meta">${esc(p.category)} · ${day(p.date)} · ${p.mins} min read</span><h2><a href="/blog/${p.slug}/">${esc(p.title)}</a></h2><p>${esc(p.excerpt)}</p></div></div>`).join('') || '<p>New articles coming soon.</p>';
const chips = ['All', ...new Set(posts.map(p => p.category).filter(Boolean))].map(c => `<button>${esc(c)}</button>`).join('');
write('dist/blog/index.html', page(`Blog | ${NAME}`, 'Articles on SEO, GEO and AEO.', '/blog/',
  `<div class="hero"><h1>SEO &amp; AI Search Insights</h1><input id="q" type="search" placeholder="Search articles" aria-label="Search articles"></div><div class="wrap"><div class="chips">${chips}</div><div class="grid">${tiles}</div></div>
<script>let cat='All';const q=document.getElementById('q'),run=()=>document.querySelectorAll('.card').forEach(c=>c.hidden=!((cat==='All'||c.dataset.cat===cat)&&c.textContent.toLowerCase().includes(q.value.toLowerCase())));q.oninput=run;document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{cat=b.textContent;run()})</script>`));
write('dist/blog/thanks/index.html', page('Thank you', 'Message received.', '/blog/thanks/', '<div class="hero"><h1>Thank you!</h1><p>Your message has been received.</p><a href="/blog/">Back to blog</a></div>', '', '<meta name="robots" content="noindex">'));

const cards = posts.slice(0, 4).map(p => `<div class="blog-card"><div><div class="blog-date">${day(p.date)} · ${esc(p.category)}</div><h3 class="blog-card-title">${esc(p.title)}</h3><p class="blog-excerpt">${esc(p.excerpt)}</p></div><a href="/blog/${p.slug}/" class="blog-link">Read Article →</a></div>`).join('') || '<p>New articles coming soon.</p>';

let home = fs.readFileSync('index.html', 'utf8');
const grid = /<div class="blog-grid">[\s\S]*?(?=\s*<\/section>)/;
if (!grid.test(home)) throw new Error('blog-grid not found in index.html');
home = home.replace(grid, () => `<div class="blog-grid">${cards}</div>`);
// Home page: meta title/description, speed aur contrast
home = home.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(HOME_TITLE)}</title>`)
  .replace(/<meta name="description"[^>]*>\s*/g, '').replace(/<link rel="canonical"[^>]*>\s*/g, '').replace(/<meta property="og:[^>]*>\s*/g, '')
  .replace('</head>', () => meta(HOME_TITLE, DESC, SITE + '/') + '\n</head>')
  .replace(/<link href="(https:\/\/fonts\.googleapis\.com[^"]+)" rel="stylesheet">/, (_, href) => asyncFont(href))
  .replace(/--muted:\s*#6b6b88/, '--muted: #a3a3bd');
const three = /<script src="(https:\/\/cdnjs[^"]+three\.min\.js)"><\/script>/;
const start = /\/\/ Hero animated visual[^\n]*\n\s*\(function\(\) \{/;
const end = /\}\)\(\);(\s*\/\/ Modal functions)/;
const src = (home.match(three) || [])[1];
if (src && start.test(home) && end.test(home)) {
  // three.js sirf desktop pe, page load hone ke baad
  home = home.replace(three, '').replace(start, 'function initHero() {')
    .replace(end, (_, next) => `}\n  if (matchMedia('(min-width: 901px)').matches) addEventListener('load', () => { const s = document.createElement('script'); s.src = '${src}'; s.onload = initHero; document.head.appendChild(s); });${next}`);
}
// Contact section se phone number hatao
home = home.replace(/\s*<a href="tel:[^"]*"[^>]*>[\s\S]*?<\/a>/g, '');
// Homepage contact section mein form
const field = 'width:100%;margin-bottom:12px;padding:14px;background:var(--surface2);border:1px solid var(--border);color:var(--text);font:inherit';
const contactForm = `<form name="contact" method="POST" action="/blog/thanks/" data-netlify="true" netlify-honeypot="company" style="margin-bottom:40px"><input type="hidden" name="form-name" value="contact"><input type="hidden" name="page" value="/"><p hidden><input name="company"></p><input name="name" placeholder="Your name" aria-label="Your name" required style="${field}"><input type="email" name="email" placeholder="Your email" aria-label="Your email" required style="${field}"><textarea name="message" rows="4" placeholder="Your message" aria-label="Your message" required style="${field}"></textarea><button class="btn-primary" style="border:0">Send Message</button></form>`;
if (!home.includes('<div class="contact-links reveal">')) throw new Error('contact section not found');
home = home.replace('<div class="contact-links reveal">', () => contactForm + '<div class="contact-links reveal">');
// Hero: bada animation beech mein, aur stars poore hero pe
const heroCss = `<style>.hero-photo{top:50%;right:5vw;width:min(46vw,760px);height:min(84vh,760px);pointer-events:none;animation:heroIn 1s .5s forwards}@keyframes heroIn{from{opacity:0;transform:translateY(-46%)}to{opacity:1;transform:translateY(-50%)}}#stars{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}</style>`;
const stars = `<script>
(function () {
  const hero = document.getElementById('hero'), c = document.createElement('canvas');
  c.id = 'stars'; c.setAttribute('aria-hidden', 'true'); hero.appendChild(c);
  const g = c.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dots = [];
  function size() {
    c.width = hero.clientWidth; c.height = hero.clientHeight;
    dots = Array.from({ length: Math.round(c.width * c.height / 6000) }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.3 + 0.3, v: Math.random() * 0.2 + 0.05 }));
  }
  function draw() {
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = 'rgba(0,229,255,0.55)';
    for (const d of dots) { d.y -= d.v; if (d.y < 0) d.y = c.height; g.fillRect(d.x, d.y, d.r, d.r); }
    if (!still) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener('resize', () => { size(); if (still) draw(); });
})();
</script>`;
home = home.replace('</head>', () => heroCss + '\n</head>').replace('</body>', () => stars + '\n</body>')
  .replace('camera.position.z = 18;', 'camera.position.z = 14;').replace('scene.add(particles);', '');
home = home.replace(/<!-- GET IN TOUCH BUTTON -->\s*<div class="reveal"[^>]*>[\s\S]*?<\/button>\s*<\/div>/, '')
  .replace(/<!-- CONTACT MODAL -->[\s\S]*?(?=<!-- FOOTER -->)/, '')
  .replace(/\/\/ Modal functions[\s\S]*?(?=<\/script>)/, '');
write('dist/index.html', home);

if (fs.existsSync('_redirects')) write('dist/_redirects', fs.readFileSync('_redirects', 'utf8').split('\n').filter(l => !l.startsWith('/blog')).join('\n'));
const urls = ['/', '/blog/', ...posts.map(p => `/blog/${p.slug}/`)];
write('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${encodeURI(SITE + u)}</loc></url>`).join('')}</urlset>`);
write('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${posts.length} post(s)`);
