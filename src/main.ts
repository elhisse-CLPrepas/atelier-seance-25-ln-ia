import './styles.css'
import { calendar, sections } from './content'
import type { Block, CalendarEntry, Section } from './types'
import interLicense from './fonts/OFL-Inter.txt?url'
import barlowLicense from './fonts/OFL-Barlow-Condensed.txt?url'

const first = sections[0]
if (!first) throw new Error('Rubrique d’accueil absente')

const escapeHtml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;')

const publicPath = (path: string) => import.meta.env.BASE_URL + path.replace(/^\.?\//, '')
const candidateSheet = publicPath('module-07/01-SEANCES/S25/fiche-candidat.md')
const currentSession = calendar.find((entry) => entry.isCurrent) ?? calendar[0]

function href(path: string): string {
  if (path.startsWith('#') || /^https?:\/\//i.test(path)) return escapeHtml(path)
  return escapeHtml(publicPath(path))
}

function downloadAttribute(path: string): string {
  return !/^https?:\/\//i.test(path) && /\.(md|zip)$/i.test(path) ? ' download' : ''
}

function renderCalendar(entries: CalendarEntry[]): string {
  return `
    <div class="calendar-band">
      <div class="container">
        <div class="calendar-heading">
          <h2 id="calendar-heading">Calendrier du Module 07</h2>
          <a href="#preparation-s26">Préparer la suite <span aria-hidden="true">↗</span></a>
        </div>
        <ol class="calendar" aria-labelledby="calendar-heading">
          ${entries.map((entry) => `
            <li${entry.isCurrent ? ' aria-current="step"' : ''}>
              <div class="calendar-date"><strong>${escapeHtml(entry.code)}</strong><span>${escapeHtml(entry.date)}</span></div>
              <p>${escapeHtml(entry.title)}</p>
              <small>${escapeHtml(entry.summary)}</small>
            </li>`).join('')}
        </ol>
      </div>
    </div>`
}

function renderBlock(block: Block, id: string): string {
  const heading = block.title ? `<h3>${escapeHtml(block.title)}</h3>` : ''
  const itemHeading = block.title ? 'h4' : 'h3'

  switch (block.type) {
    case 'cards':
      return `<div class="block">${heading}<div class="cards">
        ${block.items.map((item) => `
          <article class="card">
            ${item.tag ? `<p class="card-tag">${escapeHtml(item.tag)}</p>` : ''}
            <${itemHeading}>${item.href ? `<a href="${href(item.href)}"${downloadAttribute(item.href)}>${escapeHtml(item.title)}</a>` : escapeHtml(item.title)}</${itemHeading}>
            <p>${escapeHtml(item.text)}</p>
          </article>`).join('')}
      </div></div>`
    case 'list': {
      const listTag = block.ordered ? 'ol' : 'ul'
      return `<div class="block prose">${heading}<${listTag}>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</${listTag}></div>`
    }
    case 'note':
      return `<aside class="block note">${heading}<p>${escapeHtml(block.text)}</p></aside>`
    case 'text':
      return `<div class="block prose">${heading}<p>${escapeHtml(block.text)}</p></div>`
    case 'steps':
      return `<div class="block">${heading}<ol class="steps">
        ${block.items.map((item) => `<li>
          <div>
            ${item.tag ? `<p class="card-tag">${escapeHtml(item.tag)}</p>` : ''}
            <${itemHeading}>${escapeHtml(item.title)}</${itemHeading}>
            <p>${escapeHtml(item.text)}</p>
          </div>
        </li>`).join('')}
      </ol></div>`
    case 'details':
      return `<div class="block">${heading}<div class="accordions">
        ${block.items.map((item) => `
          <details>
            <summary>${item.tag ? `<span class="card-tag">${escapeHtml(item.tag)}</span>` : ''}<span>${escapeHtml(item.title)}</span></summary>
            <div>
              <p>${escapeHtml(item.text)}</p>
              ${item.href ? `<a href="${href(item.href)}"${downloadAttribute(item.href)}>Ouvrir la ressource <span aria-hidden="true">↗</span></a>` : ''}
            </div>
          </details>`).join('')}
      </div></div>`
    case 'code':
      return `<div class="block prompt-panel">${heading}<pre id="${id}" tabindex="0"><code>${escapeHtml(block.text)}</code></pre>
        <div class="prompt-actions"><button type="button" class="button secondary" data-copy="${id}">Copier le prompt</button>
        <span role="status" aria-live="polite"></span></div>
      </div>`
    case 'checklist':
      return `<div class="block checklist" data-checklist>
        ${heading}<div class="checklist-summary">
          <progress value="0" max="${block.items.length}" aria-label="Progression de la checklist"></progress>
          <output aria-live="polite">0 sur ${block.items.length}</output>
        </div>
        <ul>${block.items.map((item) => `
          <li><label><input type="checkbox" value="${escapeHtml(item.id)}" /><span>${escapeHtml(item.text)}</span></label></li>`).join('')}</ul>
        <p class="checklist-status"></p>
      </div>`
    case 'table':
      return `<div class="block">${heading}
        <div class="table-scroll" role="region" tabindex="0" aria-label="${escapeHtml(block.title ?? 'Tableau de l’atelier')}">
          <table>
            <thead><tr>${block.headers.map((cell) => `<th scope="col">${escapeHtml(cell)}</th>`).join('')}</tr></thead>
            <tbody>${block.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      </div>`
    case 'links':
      return `<div class="block">${heading}<ul class="resource-links">
        ${block.items.map((item) => `
          <li><a href="${href(item.href)}"${downloadAttribute(item.href)}>
            <span><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.text)}</span></span>
            <span class="resource-icon" aria-hidden="true">${downloadAttribute(item.href) ? '↓' : '↗'}</span>
          </a></li>`).join('')}
      </ul></div>`
  }
}

function renderBlocks(section: Section): string {
  return section.blocks?.map((block, index) => renderBlock(block, `${section.id}-bloc-${index + 1}`)).join('') ?? ''
}

function renderSection(section: Section, index: number): string {
  return `
    <section class="lesson-section" id="${escapeHtml(section.id)}" aria-labelledby="titre-${escapeHtml(section.id)}">
      <div class="section-heading">
        <span class="section-number" aria-hidden="true">${String(index + 2).padStart(2, '0')}</span>
        <h2 id="titre-${escapeHtml(section.id)}">${escapeHtml(section.title)}</h2>
      </div>
      ${section.intro ? `<p class="section-intro">${escapeHtml(section.intro)}</p>` : ''}
      ${renderBlocks(section)}
    </section>`
}

function heroHeading(section: Section): string {
  const accent = / de (?:votre|sa) progression$/iu.exec(section.title)
  if (!accent) return escapeHtml(section.title)
  return `${escapeHtml(section.title.slice(0, accent.index))} <em>${escapeHtml(accent[0].trim())}</em>`
}

const header = document.querySelector<HTMLElement>('#site-header')
const main = document.querySelector<HTMLElement>('#contenu')
const footer = document.querySelector<HTMLElement>('#site-footer')
if (!header || !main || !footer) throw new Error('Structure de page incomplète')

header.innerHTML = `
  <div class="container header-inner">
    <a class="brand" href="#accueil" aria-label="LN-IA · Accueil de l’atelier">
      <img src="${publicPath('images/logo-ln-ia.webp')}" width="82" height="41" alt="LN-IA" />
      <span>Challenge 100 Jours</span>
    </a>
    <nav class="top-links" aria-label="Accès rapides">
      <a href="#livrables">Livrables</a>
      <a href="#atelier">Atelier</a>
      <a href="#ressources">Ressources</a>
    </nav>
    <button class="button secondary projection-button" type="button" aria-pressed="false" data-projection>Projection</button>
  </div>
  <div class="reading-progress" aria-hidden="true"></div>`

main.innerHTML = `
  <section class="hero" id="accueil" aria-labelledby="titre-accueil">
    <div class="container">
      <div class="hero-layout">
        <div>
          <p class="eyebrow">Relance Automne 2026 <span aria-hidden="true">/</span> Module 07 <span aria-hidden="true">/</span> S25</p>
          <h1 id="titre-accueil">${heroHeading(first)}</h1>
          ${first.intro ? `<p class="hero-lead">${escapeHtml(first.intro)}</p>` : ''}
          <div class="hero-actions">
            <a class="button primary" href="#atelier">Commencer l’atelier <span aria-hidden="true">↓</span></a>
            <a class="button secondary" href="${escapeHtml(candidateSheet)}" download>Fiche candidat <span aria-hidden="true">↓</span></a>
          </div>
          ${currentSession ? `<p class="hero-date">${escapeHtml(currentSession.date)}${currentSession.date.includes('2026') ? '' : ' 2026'}</p>` : ''}
        </div>
        <div class="hero-art">
          <img src="${publicPath('images/s25-hero.webp')}" width="1200" height="800" alt="" fetchpriority="high" decoding="async" />
        </div>
      </div>
      ${renderBlocks(first)}
    </div>
  </section>
  ${renderCalendar(calendar)}
  <div class="container workspace">
    <nav class="section-index" aria-label="Les onze rubriques de l’atelier">
      <div class="index-inner">
        <p>Parcours de l’atelier</p>
        <ol>
          ${sections.map((section, index) => `<li><a href="#${escapeHtml(section.id)}"><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${escapeHtml(section.nav)}</a></li>`).join('')}
        </ol>
        <button type="button" class="text-button" data-print>Imprimer le support <span aria-hidden="true">↗</span></button>
      </div>
    </nav>
    <div class="lesson-content">${sections.slice(1).map(renderSection).join('')}</div>
  </div>`

footer.innerHTML = `
  <div class="container footer-inner">
    <div><strong>Laboratoire Numérique IA</strong><p>Challenge 100 Jours · Module 07</p></div>
    <div class="footer-actions">
      <a href="#accueil">Retour en haut <span aria-hidden="true">↑</span></a>
      <details>
        <summary>Licences typographiques</summary>
        <div><a href="${escapeHtml(interLicense)}" download>Inter</a> · <a href="${escapeHtml(barlowLicense)}" download>Barlow Condensed</a></div>
      </details>
    </div>
  </div>`

const storageKey = 'ln-ia-challenge-automne-2026-s25-checks'
const checklistGroups = [...main.querySelectorAll<HTMLElement>('[data-checklist]')]
const checkboxes = [...main.querySelectorAll<HTMLInputElement>('[data-checklist] input')]
let savedChecks: unknown
try {
  savedChecks = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
} catch {
  savedChecks = []
}
const selectedChecks = new Set(Array.isArray(savedChecks) ? savedChecks : [])
checkboxes.forEach((checkbox) => { checkbox.checked = selectedChecks.has(checkbox.value) })

function refreshChecklist(): void {
  checklistGroups.forEach((group) => {
    const checkedCount = group.querySelectorAll('input:checked').length
    const progress = group.querySelector('progress')
    const output = group.querySelector('output')
    if (progress && output) {
      progress.value = checkedCount
      output.value = `${checkedCount} sur ${progress.max}`
    }
  })
}

main.addEventListener('change', (event) => {
  const input = event.target
  if (!(input instanceof HTMLInputElement) || !input.closest('[data-checklist]')) return
  const stored = checkboxes.filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value)
  try {
    localStorage.setItem(storageKey, JSON.stringify(stored))
  } catch {
    checklistGroups.forEach((group) => {
      const status = group.querySelector('.checklist-status')
      if (status) status.textContent = 'Les coches restent actives jusqu’à la fermeture de cette page.'
    })
  }
  refreshChecklist()
})
refreshChecklist()

main.addEventListener('click', async (event) => {
  const target = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-copy]') : null
  if (!target?.dataset.copy) return
  const code = document.getElementById(target.dataset.copy)?.querySelector('code')
  const status = target.parentElement?.querySelector('[role="status"]')
  if (!code || !status) return
  try {
    await navigator.clipboard.writeText(code.textContent ?? '')
    status.textContent = 'Prompt copié.'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(code)
    const selection = window.getSelection()
    selection?.removeAllRanges()
    selection?.addRange(range)
    status.textContent = 'Texte sélectionné. Utilisez Ctrl+C ou ⌘+C.'
  }
})

const projection = header.querySelector<HTMLButtonElement>('[data-projection]')
projection?.addEventListener('click', () => {
  const isActive = document.documentElement.classList.toggle('is-projection')
  projection.setAttribute('aria-pressed', String(isActive))
  projection.textContent = isActive ? 'Quitter la projection' : 'Projection'
})

main.querySelector('[data-print]')?.addEventListener('click', () => window.print())
let printDetails: HTMLDetailsElement[] = []
window.addEventListener('beforeprint', () => {
  printDetails = [...document.querySelectorAll<HTMLDetailsElement>('.lesson-content details:not([open])')]
  printDetails.forEach((details) => { details.open = true })
})
window.addEventListener('afterprint', () => {
  printDetails.forEach((details) => { details.open = false })
  printDetails = []
})

const navLinks = [...main.querySelectorAll<HTMLAnchorElement>('.section-index a')]
const landmarks = sections.map((section) => document.getElementById(section.id))
const progressBar = header.querySelector<HTMLElement>('.reading-progress')
let currentIndex = -1
let animation = 0

function syncNavigation(): void {
  animation = 0
  const headerHeight = header?.getBoundingClientRect().height ?? 0
  const threshold = headerHeight + 44
  let activeIndex = 0
  for (const [index, landmark] of landmarks.entries()) {
    if (landmark && landmark.getBoundingClientRect().top <= threshold) activeIndex = index
  }
  const scrollRange = document.documentElement.scrollHeight - window.innerHeight
  if (scrollRange > 0 && window.scrollY >= scrollRange - 2) activeIndex = navLinks.length - 1
  if (activeIndex !== currentIndex) {
    navLinks[currentIndex]?.removeAttribute('aria-current')
    navLinks[activeIndex]?.setAttribute('aria-current', 'location')
    currentIndex = activeIndex
  }
  if (progressBar) progressBar.style.transform = `scaleX(${scrollRange > 0 ? Math.min(1, window.scrollY / scrollRange) : 0})`
}

function scheduleNavigation(): void {
  if (!animation) animation = requestAnimationFrame(syncNavigation)
}

if (location.hash) {
  const initialTarget = document.getElementById(location.hash.slice(1))
  requestAnimationFrame(() => initialTarget?.scrollIntoView({ behavior: 'instant' }))
}
window.addEventListener('scroll', scheduleNavigation, { passive: true })
window.addEventListener('resize', scheduleNavigation)
scheduleNavigation()
