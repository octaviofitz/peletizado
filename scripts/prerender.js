/*
 * Copia el HTML ya renderizado de toda la página dentro de <div id="root">
 * en public/index.html. Así el contenido se ve apenas carga la página (antes
 * del JS) y lo pueden leer buscadores y herramientas de IA que no ejecutan
 * JavaScript. React reemplaza ese HTML al montar la app.
 *
 * El formulario de contacto (MUI) se deja como el mismo bloque vacío que
 * muestra React mientras lo carga, porque sus estilos se generan con JS.
 *
 * Correr cada vez que cambie algún texto, imagen o sección:
 *   npm run build && npx serve -s build -l 5055   (en otra terminal)
 *   node scripts/prerender-hero.js
 *   npm run build
 * Requiere Playwright (npm i -g playwright && npx playwright install chromium).
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const URL = process.env.PRERENDER_URL || 'http://localhost:5055';
const INDEX = path.join(__dirname, '..', 'public', 'index.html');
const START = '<!-- prerender:start -->';
const END = '<!-- prerender:end -->';
const CONTACTO_PLACEHOLDER = '<div id="contacto" style="min-height: 900px; background: var(--lima);"></div>';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForSelector('section.contacto');

  const html = await page.evaluate((placeholder) => {
    const root = document.getElementById('root').cloneNode(true);
    root.querySelector('section.contacto').outerHTML = placeholder;
    return root.innerHTML;
  }, CONTACTO_PLACEHOLDER);
  await browser.close();

  const shell = html.replace(/src="\/img\//g, 'src="%PUBLIC_URL%/img/');
  if (/src="\/static\//.test(shell)) {
    throw new Error('Hay imágenes importadas desde src/: movelas a public/img para precargarlas');
  }

  let index = fs.readFileSync(INDEX, 'utf8');
  const block = `${START}${shell}${END}`;
  if (index.includes(START)) {
    index = index.replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => block);
  } else {
    index = index.replace('<div id="root"></div>', () => `<div id="root">${block}</div>`);
  }
  fs.writeFileSync(INDEX, index);
  console.log('HTML precargado actualizado en public/index.html');
})();
