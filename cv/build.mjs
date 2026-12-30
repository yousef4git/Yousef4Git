import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { renderHTML } from './render.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const NAME = 'Yousef-Alshuwayi-AI-Engineer.pdf';
const PUBLIC_CV = path.join(HERE, '..', 'public', 'cv');

const read = (...p) => fs.readFileSync(path.join(HERE, ...p), 'utf8');

function pdfInfo(pdfPath) {
  const run = (cmd, ...args) => spawnSync(cmd, args, { encoding: 'utf8' }).stdout || '';
  const pages = Number(run('pdfinfo', pdfPath).match(/Pages:\s+(\d+)/)?.[1] ?? 0);
  return { pages, text: run('pdftotext', '-layout', pdfPath, '-') };
}

// Renders the CV to out/<NAME>. The PDF is only published to `out` when it
// fits on one page, so a failed build never leaves a two-page file behind.
export async function buildCV({ out = PUBLIC_CV, cv = JSON.parse(read('data', 'cv.json')) } = {}) {
  const html = renderHTML(cv, read('template', 'cv.css'));
  const work = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TMPDIR || '/tmp'), 'cv-build-'));
  const tmpPdf = path.join(work, NAME);
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.pdf({ path: tmpPdf, format: 'A4', printBackground: true, tagged: true, preferCSSPageSize: true });
  } finally {
    await browser.close();
  }
  const { pages, text } = pdfInfo(tmpPdf);
  if (pages !== 1) {
    fs.rmSync(work, { recursive: true, force: true });
    throw new Error(`The CV is ${pages} pages; it must fit on 1 page`);
  }
  fs.mkdirSync(out, { recursive: true });
  const pdfPath = path.join(out, NAME);
  fs.copyFileSync(tmpPdf, pdfPath);
  fs.rmSync(work, { recursive: true, force: true });
  return { pdfPath, pages, text };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { pdfPath, pages } = await buildCV();
  console.log(`built ${path.relative(process.cwd(), pdfPath)} (${pages} page)`);
}
