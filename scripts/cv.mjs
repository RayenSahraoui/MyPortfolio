/* Writes public/cv-rayen-sahraoui-fr.pdf and -en.pdf from the site's own content.
   Run: node scripts/cv.mjs   (Node 22.18 or later, and Chrome; set CHROME_PATH if it is not found) */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { journey } from '../content/journey.ts'
import { profile, skills } from '../content/profile.ts'

const chrome = process.env.CHROME_PATH ?? { darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', win32: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' }[process.platform] ?? '/usr/bin/google-chrome'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const font = (name) => `data:font/woff2;base64,${readFileSync(new URL(`../node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`, import.meta.url)).toString('base64')}`

for (const lang of ['fr', 'en']) {
  const t = (x) => esc(typeof x === 'string' ? x : x[lang])
  const say = (fr, en) => (lang === 'fr' ? fr : en)
  const stop = (s) => `<div class="stop"><div class="row"><b>${t(s.title)}</b><span>${t(s.dates)}</span></div><p class="org">${esc([s.org, typeof s.place === 'string' ? s.place : s.place[lang]].filter(Boolean).join(', '))}</p>${s.points.length ? `<ul>${s.points.map((p) => `<li>${t(p)}</li>`).join('')}</ul>` : ''}</div>`
  const html = `<!DOCTYPE html><html lang="${lang}"><meta charset="utf-8"><title>CV ${profile.name}</title><style>
@font-face{font-family:F;src:url(${font('figtree')});font-weight:300 900}@font-face{font-family:G;src:url(${font('gabarito')});font-weight:400 900}
@page{size:A4;margin:11mm 15mm}*{box-sizing:border-box}body{margin:0;font:9.2pt/1.36 F;color:#1b2450}p,h1,h2,ul{margin:0}
h1{font:800 27pt/1 G;letter-spacing:-.02em}h2{font:800 12.5pt/1 G;color:#bf3a22;border-top:1.5pt solid #1b2450;padding-top:6pt;margin:10pt 0 6pt}
.job{font:700 13pt/1.3 G;margin-top:4pt}.links{margin:5pt 0 6pt}a{color:inherit}.row{display:flex;justify-content:space-between;gap:12pt}.row b{font:700 10.6pt/1.3 G}.row span{white-space:nowrap;color:#555d80}
.org{color:#555d80}.stop{margin-bottom:6pt;break-inside:avoid}ul{padding-left:12pt;margin-top:2pt}.sk{display:grid;grid-template-columns:34mm 1fr;gap:2pt 6pt}
</style><h1>${profile.name}</h1><p class="job">${profile.job}</p><p class="links">Paris, <a href="mailto:${profile.email}">${profile.email}</a>, <a href="${profile.linkedin}">LinkedIn</a>, <a href="${profile.github}">GitHub</a><br><b>${t(profile.availability)}</b></p>
<p>${t(profile.promise)} ${say("Ingénieur diplômé d'ESPRIT, j'ai travaillé dans la banque, la bourse, l'analyse financière et les services.", 'ESPRIT engineering graduate, with experience in banking, stock markets, financial analysis and services.')}</p>
<h2>${say('Expériences professionnelles', 'Work experience')}</h2>${journey.filter((s) => s.kind === 'work').map(stop).join('')}
<h2>${say('Formation', 'Education')}</h2>${journey.filter((s) => s.kind === 'study').map(stop).join('')}
<h2>${say('Compétences', 'Skills')}</h2><div class="sk">${skills.map((s) => `<b>${t(s.group)}</b><span>${s.items.map(t).join(', ')}</span>`).join('')}</div></html>`
  const dir = mkdtempSync(join(tmpdir(), 'cv-'))
  const page = join(dir, 'cv.html')
  writeFileSync(page, html)
  const out = new URL(`../public/cv-rayen-sahraoui-${lang}.pdf`, import.meta.url).pathname
  execFileSync(chrome, ['--headless', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, `file://${page}`], { stdio: 'ignore' })
  rmSync(dir, { recursive: true })
  console.log('Wrote', out)
}
