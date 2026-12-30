import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildCV } from '../build.mjs';
import { renderHTML } from '../render.mjs';
import { findViolations } from '../lib/lint.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const NAME = 'Yousef-Alshuwayi-AI-Engineer.pdf';
const tool = (cmd, ...args) => spawnSync(cmd, args, { encoding: 'utf8' }).stdout || '';
const textOf = (pdf) => tool('pdftotext', '-layout', pdf, '-');

const EXPERIENCE = [
  'AI Systems Engineer | Noon Academy | Jun 2026 - Dec 2026',
  'Founder | Rusokh | Jan 2026 - Present',
  'Co-Founder, AI and Software Consulting | GHRS Ventures | Jan 2025 - Jul 2026',
  'Computer Science Instructor | Shaguf | Jan 2022 - Jan 2026',
  'Staff Manager, Riyadh Metro Launch | YAX | Nov 2023 - May 2025',
];
const EDUCATION = 'BSc Computer Science | Imam Muhammad ibn Saud Islamic University (IMSIU)';

const LINKS = [
  'tel:+966506007446',
  'mailto:yousefalshuwayi@gmail.com',
  'https://linkedin.com/in/yousefalshuwayi',
  'https://github.com/Yousef4Git',
  'https://youusef.com',
  'https://noonai.noon.edu.sa',
  'https://noonai.noon.edu.sa/mtde',
  'https://trainingat.noon.edu.sa',
  'https://rusokh.com',
  'https://www.credly.com/badges/29d10787-a7f7-4ef0-95dd-acb0e12e8da7',
  'https://www.credly.com/badges/2d8a0251-c153-4109-9181-cce562481783',
  'https://eu.credential.net/1c13a3e1-5f2d-4840-a944-afc2a1c5f720',
  'https://www.credly.com/badges/f8b63388-6689-450b-a8e3-a55681465472',
];
const norm = (u) => u.replace(/\/$/, '');

let dir, built, text;
before(async () => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cv-test-'));
  built = await buildCV({ out: dir });
  text = textOf(built.pdfPath);
});

test('fits one page', () => assert.equal(built.pages, 1));

test('sections come in order', () => {
  let at = -1;
  for (const s of ['Yousef Alshuwayi', 'AI Engineer', 'SUMMARY', 'EXPERIENCE', 'SKILLS', 'CERTIFICATIONS', 'EDUCATION']) {
    const i = text.indexOf(s, at + 1);
    assert.ok(i > at, `${s} missing or out of order`);
    at = i;
  }
});

test('experience and education headings stay whole on one line', () => {
  const lines = text.split('\n').map((l) => l.trim().replace(/\s+/g, ' '));
  for (const h of [...EXPERIENCE, EDUCATION]) {
    assert.ok(lines.includes(h), `no single line reads: ${h}`);
  }
});

test('PDF links are exactly the expected targets', () => {
  const found = tool('pdfinfo', '-url', built.pdfPath)
    .split('\n').map((l) => l.trim().split(/\s+/).pop()).filter((u) => /^(https?:|tel:|mailto:)/.test(u));
  assert.deepEqual([...new Set(found.map(norm))].sort(), LINKS.map(norm).sort());
});

test('PDF is tagged and titled', () => {
  const info = tool('pdfinfo', built.pdfPath);
  assert.match(info, /^Tagged:\s+yes$/m);
  assert.match(info, /^Title:\s+Yousef Alshuwayi, AI Engineer, CV$/m);
});

test('link labels point at their own URLs', () => {
  const cv = JSON.parse(fs.readFileSync(path.join(root, 'cv', 'data', 'cv.json'), 'utf8'));
  const html = renderHTML(cv, '');
  const pairs = {
    'LinkedIn': 'https://linkedin.com/in/yousefalshuwayi',
    'GitHub': 'https://github.com/Yousef4Git',
    'youusef.com': 'https://youusef.com',
    'MCIT × Noon generative AI learning platform': 'https://noonai.noon.edu.sa/',
    "edition for Palestine's Ministry of Telecommunications and Digital Economy": 'https://noonai.noon.edu.sa/mtde',
    'training portal': 'https://trainingat.noon.edu.sa/',
    'live learning platform': 'https://rusokh.com',
  };
  for (const [label, href] of Object.entries(pairs)) {
    const esc = label.replaceAll("'", '&#39;');
    const re = new RegExp(`<a href="${href.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}">(${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|${esc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})</a>`);
    assert.match(html, re, `${label} is not linked to ${href}`);
  }
});

test('copy is clean', () => {
  assert.doesNotMatch(text, /1,800\+/);
  assert.deepEqual(findViolations(text), []);
  assert.doesNotMatch(text, /bilingual|Arabic\/English|course platform/i);
});

test('only embedded Arial or Helvetica fonts', () => {
  const rows = tool('pdffonts', built.pdfPath).split('\n').slice(2).filter(Boolean);
  assert.ok(rows.length > 0);
  for (const r of rows) {
    assert.match(r, /Arial|Helvetica/i, r);
    assert.match(r, /\s+yes\s+(yes|no)\s+(yes|no)\s+\d+/, `not embedded: ${r}`);
  }
});

test('the committed PDF matches a fresh build', () => {
  const served = path.join(root, 'public', 'cv', NAME);
  assert.ok(fs.existsSync(served), 'public/cv PDF missing');
  assert.equal(textOf(served), text);
});

test('renderHTML escapes text in bullets and link labels', () => {
  const raw = 'A & <B> "C"';
  const html = renderHTML({
    name: 'N', title: 'T', contact: [],
    summary: 's', skills: [], certifications: [], education: [],
    experience: [{ title: 't', company: 'c', dates: 'd', bullets: [{ text: `x ${raw}`, links: [{ text: raw, href: 'https://e.com' }] }] }],
  }, '');
  assert.ok(html.includes('A &amp; &lt;B&gt; &quot;C&quot;'));
  assert.ok(!html.includes('<B>'));
});

test('renderHTML throws when a link text is not in its bullet', () => {
  assert.throws(() => renderHTML({
    name: 'N', title: 'T', contact: [], summary: 's', skills: [], certifications: [], education: [],
    experience: [{ title: 't', company: 'c', dates: 'd', bullets: [{ text: 'hello', links: [{ text: 'nope', href: 'https://e.com' }] }] }],
  }, ''), /nope/);
});

test('buildCV rejects a CV that spills to a second page', async () => {
  const cv = JSON.parse(fs.readFileSync(path.join(root, 'cv', 'data', 'cv.json'), 'utf8'));
  const filler = Array.from({ length: 40 }, (_, i) => ({ text: `Extra bullet number ${i} to force a second page.` }));
  cv.experience[0].bullets.push(...filler);
  const pdf = path.join(dir, NAME);
  const before = fs.readFileSync(pdf);
  await assert.rejects(buildCV({ out: dir, cv }), /\d+ pages/);
  assert.ok(before.equals(fs.readFileSync(pdf)), 'the good PDF was changed by a failed build');
});
