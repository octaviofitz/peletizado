/*
 * Copia el HTML del navbar, el hero y la sección Nosotros ya renderizados dentro de <div id="root">
 * en public/index.html, para que se vean apenas carga la página (antes del JS).
 * React reemplaza ese HTML al montar la app.
 *
 * Correr cuando cambie el navbar o el hero:
 *   npm run build && npx serve -s build -l 5055   (en otra terminal)
 *   node scripts/prerender-hero.js
 *   npm run build
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const URL = process.env.PRERENDER_URL || 'http://localhost:5055';
const INDEX = path.join(__dirname, '..', 'public', 'index.html');
const START = '<!-- prerender:start -->';
const END = '<!-- prerender:end -->';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(URL, { waitUntil: 'networkidle' });

  const html = await page.evaluate(() => {
    const root = document.getElementById('root');
    const navMobile = root.querySelector('.navMobile').outerHTML;
    const navDesktop = root.querySelector('.navDesktop').outerHTML;
    const header = root.querySelector('section.header').outerHTML;
    const solucion = root.querySelector('section.solucion').outerHTML;
    return `${navMobile}${navDesktop}<div class="body"><div>${header}${solucion}</div></div>`;
  });
  await browser.close();

  const shell = html.replace(/src="\/img\//g, 'src="%PUBLIC_URL%/img/');
  let index = fs.readFileSync(INDEX, 'utf8');
  const block = `${START}${shell}${END}`;

  if (index.includes(START)) {
    index = index.replace(new RegExp(`${START}[\\s\\S]*?${END}`), block);
  } else {
    index = index.replace('<div id="root"></div>', `<div id="root">${block}</div>`);
  }
  fs.writeFileSync(INDEX, index);
  console.log('HTML precargado actualizado en public/index.html');
})();
