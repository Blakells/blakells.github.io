// Prints the built /resume/ page to dist/blake-bailey-resume.pdf, exports dist/blake-bailey-resume.txt, and checks the result.
// Served over HTTP, not opened as a file, so the page's root-relative stylesheets load.
import { writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { checkResumePdf, pdfText } from './lib/pdf-text.mjs';
import { serveDir } from './lib/serve.mjs';

const OUT = 'dist/blake-bailey-resume.pdf';
const TXT_OUT = 'dist/blake-bailey-resume.txt';

const server = await serveDir('dist');
const browser = await chromium.launch();
let plainText = '';
try {
  const page = await browser.newPage();
  await page.goto(`${server.url}/resume/`, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  // The print styles switch to the bundled fonts; wait for them so the PDF is not set in a fallback.
  await page.evaluate(async () => {
    await Promise.all([...document.fonts].map((face) => face.load()));
    await document.fonts.ready;
  });
  plainText = await page.evaluate(() => {
    const clean = (s) => (s ?? '').replace(/\s+/g, ' ').trim();
    const lines = [];
    const header = document.querySelector('.resume__header');
    if (header) {
      lines.push(clean(header.querySelector('h1')?.textContent));
      const headline = clean(header.querySelector('.resume__headline')?.textContent);
      if (headline) lines.push(headline);
      for (const c of header.querySelectorAll('.resume__contact')) lines.push(clean(c.textContent));
    }
    for (const sec of document.querySelectorAll('article.resume > section')) {
      const h2 = clean(sec.querySelector('h2')?.textContent);
      lines.push('', h2.toUpperCase(), '-'.repeat(h2.length));
      for (const child of sec.children) {
        if (child.tagName === 'H2') continue;
        if (child.tagName === 'P') {
          lines.push(clean(child.textContent));
        } else if (child.tagName === 'DL') {
          for (const row of child.querySelectorAll(':scope > div')) {
            lines.push(`${clean(row.querySelector('dt')?.textContent)}: ${clean(row.querySelector('dd')?.textContent)}`);
          }
        } else if (child.classList.contains('entry')) {
          const title = clean(child.querySelector('h3')?.textContent);
          const dates = clean(child.querySelector('.entry__dates')?.textContent);
          const org = clean(child.querySelector('.entry__org')?.textContent);
          const link = clean(child.querySelector('.entry__link')?.textContent);
          lines.push([title, dates].filter(Boolean).join(' | '));
          if (org || link) lines.push([org, link].filter(Boolean).join(' | '));
          for (const li of child.querySelectorAll('li')) lines.push(`- ${clean(li.textContent)}`);
        }
      }
    }
    return lines.join('\n').trim() + '\n';
  });
  await page.pdf({ path: OUT, preferCSSPageSize: true, printBackground: false });
} finally {
  await browser.close();
  await server.close();
}

const pdf = await pdfText(OUT);
const problems = checkResumePdf(pdf);
if (problems.length > 0) {
  console.error(`Resume PDF check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
await writeFile(TXT_OUT, plainText, 'utf8');
console.log(`Wrote ${OUT}: ${pdf.pages} page(s), and ${TXT_OUT}.`);
