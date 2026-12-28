// Fast path only for the exact, indexable Astro layout. Fall back to the DOM
// parser for other templates, noncanonical pages and ambiguous markup.
export function standardDocument(html, route, section) {
  if (section !== 'guides') return;
  const language = /<html lang="(en|ru|fr|de|uk)">/.exec(html)?.[1];
  if (!language || !html.includes('<meta name="robots" content="index, follow">') ||
      !html.includes('<link rel="canonical" href="https://navi.training'+route+'">') ||
      html.match(/\brobots\s*["']?\s*(?:content|>)/gi)?.length !== 1 ||
      html.match(/rel=["']canonical["']/gi)?.length !== 1) return;
  const start = html.indexOf('<main ');
  const title = html.indexOf('<h1', start);
  if (start < html.indexOf('</head>') || start < 0 || title < start ||
      !/[ >]/.test(html[title+3]) || title > html.indexOf('</main>') ||
      html.match(/<main\b/gi)?.length !== 1) return;
  const content = html.slice(0,start+5)+' data-pagefind-body data-pagefind-filter="section:'+section+'"'+
    html.slice(start+5,title+3)+' data-pagefind-weight="6"'+html.slice(title+3);
  return { language, content };
}
