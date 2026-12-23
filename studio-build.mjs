import {mkdirSync, copyFileSync, cpSync, readFileSync, writeFileSync} from 'node:fs';

// Retain the Vite/React entry point for existing routes.
for (const route of ['services','servicos','projects','projetos','investigative-journalism','osint']) {
  mkdirSync('dist/' + route, {recursive:true});
  copyFileSync('dist/index.html', 'dist/' + route + '/index.html');
}
cpSync('global', 'dist', {recursive:true});
const origin = 'https://draftcreative.com.br/';
const pages = ['', 'es/', 'pt-br/', 'servicos', 'projetos', 'investigative-journalism'];
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  pages.map(path => '  <url><loc>' + origin + path + '</loc></url>').join('\n') + '\n</urlset>\n');
for (const path of pages.slice(0,3)) {
  const html = readFileSync('dist/' + path + 'index.html','utf8');
  if (!html.includes('href="' + origin + path + '"') || html.includes('workers.dev')) throw Error('Invalid landing page: ' + path);
}
