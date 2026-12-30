const esc = (s) => String(s)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const link = (text, href) => `<a href="${esc(href)}">${esc(text)}</a>`;

// Escapes a bullet and wraps each link phrase in an anchor. A phrase that is
// not in the bullet is a data error, so it throws instead of dropping the link.
function richText({ text, links = [] }) {
  let rest = text;
  let html = '';
  for (const l of links) {
    const i = rest.indexOf(l.text);
    if (i < 0) throw new Error(`Link text "${l.text}" not found in: ${text}`);
    html += esc(rest.slice(0, i)) + link(l.text, l.href);
    rest = rest.slice(i + l.text.length);
  }
  return html + esc(rest);
}

const section = (heading, body) => `<section><h2>${heading}</h2>${body}</section>`;

export function renderHTML(cv, css) {
  const contact = cv.contact.map((c) => (c.href ? link(c.text, c.href) : esc(c.text))).join(' | ');

  const experience = cv.experience.map((e) =>
    `<h3>${esc(`${e.title} | ${e.company} | ${e.dates}`)}</h3>`
    + `<ul>${e.bullets.map((b) => `<li>${richText(b)}</li>`).join('')}</ul>`).join('');

  const skills = `<ul class="skills">${cv.skills.map((s) =>
    `<li><strong>${esc(s.label)}:</strong> ${esc(s.items)}</li>`).join('')}</ul>`;

  const certs = `<ul class="certs">${cv.certifications.map((c) =>
    `<li>${c.href ? link(c.name, c.href) : esc(c.name)}, ${esc(c.rest)}</li>`).join('')}</ul>`;

  const education = cv.education.map((e) => `<h3>${esc(`${e.degree} | ${e.school}`)}</h3>`).join('');

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${esc(`${cv.name}, ${cv.title}, CV`)}</title>
<style>${css}</style></head>
<body>
<header>
<h1>${esc(cv.name)}</h1>
<p class="title">${esc(cv.title)}</p>
<p class="contact">${contact}</p>
</header>
<main>
${section('SUMMARY', `<p>${esc(cv.summary)}</p>`)}
${section('EXPERIENCE', experience)}
${section('CERTIFICATIONS', certs)}
${section('EDUCATION', education)}
${section('SKILLS', skills)}
</main>
</body></html>
`;
}
