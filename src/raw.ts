import type { Contact, Job, Profile, Project, WorkHistory } from './contract'

// The site as plain HTML, written into index.html at build time (vite.config.ts).
// Crawlers, link unfurlers and browsers without JavaScript read this. Browsers
// that run the app never paint it: index.html hides it before first paint and
// main.ts removes it. Same data, same order and same classes as the no-GPU
// fallback (ui/fallback.ts + ui/work.ts), as a string, so no DOM is needed.

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ENTITIES[c] ?? c)

const SEP = '<span class="c-sep" aria-hidden="true"> · </span>'
const list = (cls: string, items: string[]): string => (items.length ? `<ul class="${cls}">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '')
const out = (href: string, label: string) => `<a class="c-link" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`

function contact(c: Contact, cv: string): string {
  const mail = `<a class="c-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>`
  const pdf = `<a class="c-link" href="${esc(cv)}" download="Rashed-Parvez-CV.pdf">cv</a>`
  return `<p class="contact">${[out(c.github, 'github'), out(c.linkedin, 'linkedin'), mail, pdf].join(SEP)}</p>`
}

function project(p: Project, i: number): string {
  const meta = `${p.kind} · ${p.year}${p.stars > 0 ? ` · ★ ${p.stars}` : ''}`
  return (
    `<li style="--accent: ${esc(p.accent)}"><span class="fb-n">${String(i + 1).padStart(2, '0')}</span><div>` +
    `<a class="fb-name" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)}</a>` +
    `<p class="fb-kind">${esc(meta)}</p><p class="fb-line">${esc(p.line)}</p></div></li>`
  )
}

function job(j: Job): string {
  const highs = j.highlights?.length
    ? `<dl class="job-highs">${j.highlights.map((x) => `<div class="job-high"><dt>${esc(x.label)}</dt><dd>${esc(x.value)}</dd></div>`).join('')}</dl>`
    : ''
  const parts = (j.parts ?? []).map((p) => `<h4 class="job-part">${esc(p.title)}</h4>${list('job-points', p.points)}`).join('')
  return (
    `<li class="job"><div class="job-rail"><p class="job-range">${esc(j.from)} → ${esc(j.to)}</p></div><div class="job-body">` +
    `<h3 class="job-company">${esc(j.company)}</h3>` +
    `<p class="job-role"><span class="job-title">${esc(j.role)}</span><span> · ${esc(j.where)}</span></p>` +
    (j.note ? `<p class="job-note">${esc(j.note)}</p>` : '') +
    highs +
    list('job-points', j.points) +
    parts +
    `<ul class="tags" aria-label="stack">${j.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div></li>`
  )
}

const section = (label: string, cls: string, body: string) =>
  `<section class="w-sec ${cls}"><h3 class="w-label">${esc(label)}</h3><div class="w-sec-body">${body}</div></section>`

type Row = { name: string; line: string; url: string; stars?: number }
const rows = (items: Row[]) =>
  `<ul class="w-rows">${items
    .map(
      (p) =>
        `<li><a class="w-row" href="${esc(p.url)}" target="_blank" rel="noopener"><span class="w-row-name">${esc(p.name)}</span>` +
        `<span class="w-row-line">${esc(p.stars ? `${p.line} · ${p.stars}★` : p.line)}</span></a></li>`,
    )
    .join('')}</ul>`

/** `cv` is the CV's URL under the build's base path. */
export function renderRaw(projects: Project[], profile: Profile, work: WorkHistory, cv: string): string {
  const skills = `<dl class="w-skillgrid">${work.skills
    .map((g) => `<div class="w-skill"><dt>${esc(g.group)}</dt><dd>${list('w-chips', g.items)}</dd></div>`)
    .join('')}</dl>`
  const education = work.education.map((e) => `<p class="w-edu">${esc(e.degree)}</p><p class="w-meta">${esc(`${e.school} · ${e.years}`)}</p>`).join('')
  return [
    `<header class="fb-head"><h1 class="ident-name">${esc(profile.name)}</h1>`,
    `<p class="ident-role">${esc(profile.role)}</p><p class="ident-role">${esc(profile.place)}</p></header>`,
    `<div class="fb-hello"><p class="fb-hi">${esc(profile.hello)}</p>${profile.lines.map((t) => `<p class="fb-line">${esc(t)}</p>`).join('')}</div>`,
    contact(profile.contact, cv),
    `<p class="fb-note">the 3d harbor needs javascript and webgpu or webgl2. here is everything as text.</p>`,
    `<h2 class="fb-h">projects</h2><ol class="fb-list">${projects.map(project).join('')}</ol>`,
    `<section class="fb-work" aria-label="work history">`,
    `<header class="w-head"><h2 class="w-title">work history</h2></header>`,
    `<ol class="jobs" aria-label="roles, newest first">${work.jobs.map(job).join('')}</ol>`,
    work.openSource.length ? section('open source', 'w-sec--oss', rows(work.openSource)) : '',
    section('education', 'w-sec--edu', education),
    section('earlier work', 'w-sec--earlier', rows(work.earlier)),
    section('skills', 'w-sec--skills', skills),
    `</section>`,
  ].join('')
}
