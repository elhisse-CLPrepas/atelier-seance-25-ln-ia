import './styles.css'
import productionInstructions from '../public/pilotage-demonstration/INSTRUCTIONS-PRODUCTION-S25.md?raw'
import productionPrompt from '../public/pilotage-demonstration/PROMPT-MAITRE-PRODUCTION-S25.md?raw'
import productionAgents from '../public/pilotage-demonstration/AGENTS.md?raw'
import { calendar, sections } from './content'
import { posters } from './posters'
import { rubricGuides } from './rubrics'
import type { Block, CalendarEntry, Section } from './types'
import interLicense from './fonts/OFL-Inter.txt?url'
import barlowLicense from './fonts/OFL-Barlow-Condensed.txt?url'

if (sections.length !== 11 || new Set(sections.map(section => section.id)).size !== 11) throw new Error('Le parcours doit comporter exactement onze rubriques distinctes')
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

function renderPosters(): string {
  return `<div class="poster-library" aria-labelledby="affiches-heading">
    <div class="library-heading"><p class="eyebrow">Identité visuelle LN-IA</p><h3 id="affiches-heading">Les affiches du Module 07</h3>
    <p>Sept visuels de référence, de la sélection des preuves à la finale. Cliquez sur une affiche pour l’agrandir.</p></div>
    <p class="poster-notice"><strong>Repère de calendrier.</strong> Certaines dates intégrées aux affiches proviennent d’une édition antérieure. Pour cet atelier, le calendrier du 18 au 28 décembre 2026 fait foi.</p>
    <div class="poster-grid">${posters.map(poster => `<article class="poster-card">
      <button type="button" class="poster-preview" data-poster="${poster.id}" aria-label="Agrandir : ${escapeHtml(poster.title)}">
        <img src="${publicPath(`images/module-07/${poster.id}.webp`)}" width="${poster.width}" height="${poster.height}" loading="lazy" decoding="async" alt="${escapeHtml(poster.title)} · affiche pédagogique LN-IA" />
        <span aria-hidden="true">Agrandir ↗</span>
      </button>
      <div class="poster-caption"><h4>${escapeHtml(poster.title)}</h4><p>${escapeHtml(poster.description)}</p>
      <a href="${publicPath(`images/module-07/${poster.id}.png`)}" download>Télécharger l’original PNG ↓</a></div>
    </article>`).join('')}</div>
  </div>`
}

function renderRealDemonstration(): string {
  const documents = [
    { name: 'INSTRUCTIONS-PRODUCTION-S25.md', title: 'Instructions de production', text: productionInstructions },
    { name: 'PROMPT-MAITRE-PRODUCTION-S25.md', title: 'Prompt maître de production', text: productionPrompt },
    { name: 'AGENTS.md', title: 'AGENTS · Suivi, contrôle et qualité', text: productionAgents },
  ]
  return `<div class="real-demo" aria-labelledby="demo-reelle-heading">
    <h3 id="demo-reelle-heading">Explorer le Challenge Automne réel</h3>
    <p>Dix preuves documentées, quatorze vues et les sources vérifiables des Modules 01 à 07. La PWA, sa correction avant/après et les productions Git/GitHub S23 sont présentes dans la démonstration.</p>
    <div class="demo-actions">
      <a class="button primary" href="${publicPath('demonstration-reelle/index.html')}" target="_blank" rel="noopener">Ouvrir la démonstration intégrée ↗</a>
      <a class="button secondary" href="https://elhisse-clprepas.github.io/demonstration-challenge-automne-s25/" target="_blank" rel="noopener" data-demo-pages>GitHub Pages de la démonstration ↗</a>
      <a href="https://github.com/elhisse-CLPrepas/demonstration-challenge-automne-s25" target="_blank" rel="noopener">Consulter le dépôt GitHub ↗</a>
    </div>
    <p>La vue ci-dessous est une copie locale versionnée de la démonstration 1.1.0. Pour une projection plus grande, ouvrez-la dans un nouvel onglet. Le lien GitHub Pages donne accès à la version autonome.</p>
    <iframe class="real-demo-frame" title="Démonstration réelle du Challenge Automne S25" src="${publicPath('demonstration-reelle/index.html')}" loading="lazy"></iframe>
    <p><a href="${publicPath('demonstration-reelle/synchronisation.json')}">Version, commit source et empreintes de la copie intégrée</a></p>
    <h3 id="pilotage-demonstration">Les trois fichiers de pilotage</h3>
    <p>Édition intégrée 1.1 : mandat réel validé, production, suivi et contrôle. Ouvrez chaque document pour le lire ou le copier ; les fichiers Markdown sont également téléchargeables.</p>
    <div class="accordions">${documents.map((doc, index) => `<details data-pilotage><summary>${escapeHtml(doc.title)}</summary><div>
      <pre class="pilotage-source" id="pilotage-source-${index}" tabindex="0"><code>${escapeHtml(doc.text)}</code></pre>
      <div class="prompt-actions"><button type="button" class="button secondary" data-copy="pilotage-source-${index}">Copier le document</button><span role="status" aria-live="polite"></span></div>
      <a href="${publicPath(`pilotage-demonstration/${doc.name}`)}" download>Télécharger ${escapeHtml(doc.name)} ↓</a>
    </div></details>`).join('')}</div>
  </div>`
}

function renderSection(section: Section, index: number): string {
  const guide = rubricGuides[section.id]
  const previous = sections[index]
  const next = sections[index + 2]
  return `
    <section class="lesson-section" id="${escapeHtml(section.id)}" aria-labelledby="titre-${escapeHtml(section.id)}">
      <p class="rubric-label">Rubrique ${String(index + 2).padStart(2, '0')} / 11 · ${escapeHtml(section.nav)}</p>
      <div class="section-heading">
        <span class="section-number" aria-hidden="true">${String(index + 2).padStart(2, '0')}</span>
        <h2 id="titre-${escapeHtml(section.id)}">${escapeHtml(section.title)}</h2>
      </div>
      ${section.intro ? `<p class="section-intro">${escapeHtml(section.intro)}</p>` : ''}
      <dl class="rubric-contract"><div><dt>Votre action</dt><dd>${escapeHtml(guide.action)}</dd></div><div><dt>Résultat attendu</dt><dd>${escapeHtml(guide.outcome)}</dd></div></dl>
      ${renderBlocks(section)}
      ${section.id === 'demonstration' ? renderRealDemonstration() : ''}
      ${section.id === 'ressources' ? renderPosters() : ''}
      <nav class="rubric-pagination" aria-label="Navigation après ${escapeHtml(section.nav)}">
        ${previous ? `<a href="#${previous.id}">← ${escapeHtml(previous.nav)}</a>` : ''}
        ${next ? `<a href="#${next.id}">${escapeHtml(next.nav)} →</a>` : '<a href="#accueil">Revenir à l’accueil ↑</a>'}
      </nav>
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
      <span>LN-IA <small>Module 07 · Atelier S25</small></span>
    </a>
    <nav class="top-links" aria-label="Accès rapides">
      <a href="#demonstration">Démonstration</a>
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
          <p class="eyebrow">01 / 11 · Accueil <span aria-hidden="true">/</span> Module 07 <span aria-hidden="true">/</span> S25</p>
          <h1 id="titre-accueil">${heroHeading(first)}</h1>
          ${first.intro ? `<p class="hero-lead">${escapeHtml(first.intro)}</p>` : ''}
          <div class="hero-actions">
            <a class="button primary" href="#atelier">Commencer l’atelier <span aria-hidden="true">↓</span></a>
            <a class="button secondary" href="${escapeHtml(candidateSheet)}" download>Fiche candidat <span aria-hidden="true">↓</span></a>
          </div>
          ${currentSession ? `<p class="hero-date">${escapeHtml(currentSession.date)}${currentSession.date.includes('2026') ? '' : ' 2026'}</p>` : ''}
        </div>
        <figure class="hero-art official-poster">
          <button type="button" class="poster-preview" data-poster="s25" aria-label="Agrandir l’affiche officielle S25">
            <img src="${publicPath('images/module-07/s25.webp')}" width="800" height="1200" alt="Affiche LN-IA S25 : sélectionner les preuves qui démontrent la progression" fetchpriority="high" decoding="async" />
            <span aria-hidden="true">Explorer l’affiche S25 ↗</span>
          </button>
          <figcaption>Le fil conducteur : une production, une compétence, un résultat vérifiable.</figcaption>
        </figure>
      </div>
      <div class="session-brief" aria-label="Repères de la séance"><span><strong>11</strong> rubriques</span><span><strong>90–120 min</strong> d’atelier</span><span><strong>3</strong> livrables</span><span><strong>6–10</strong> preuves</span></div>
      <p class="human-rule">L’IA assiste. L’humain pilote, contrôle et décide.</p>
      ${renderBlocks(first)}
    </div>
  </section>
  ${renderCalendar(calendar)}
  <div class="container workspace">
    <nav class="section-index" aria-label="Les onze rubriques de l’atelier">
      <div class="index-inner">
        <p>Les 11 rubriques</p><small class="index-caption">Sélectionner · prouver · préparer</small>
        <ol>
          ${sections.map((section, index) => `<li><a href="#${escapeHtml(section.id)}"><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>${escapeHtml(section.nav)}</a></li>`).join('')}
        </ol>
        <button type="button" class="text-button" data-print>Imprimer le support <span aria-hidden="true">↗</span></button>
      </div>
    </nav>
    <div class="lesson-content">${sections.slice(1).map(renderSection).join('')}</div>
  </div>
  <dialog class="poster-dialog" aria-labelledby="poster-dialog-title">
    <div class="dialog-toolbar"><h2 id="poster-dialog-title">Affiche du Module 07</h2><button type="button" class="button secondary" data-close-poster>Fermer ×</button></div>
    <p>Visuel de référence. Le calendrier de décembre 2026 affiché sur le site fait foi.</p>
    <img alt="" />
    <a class="button secondary" data-poster-download download>Télécharger l’original PNG ↓</a>
  </dialog>`

const posterDialog = main.querySelector<HTMLDialogElement>('.poster-dialog')!
let posterTrigger: HTMLButtonElement | null = null
main.addEventListener('click', (event) => {
  const trigger = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-poster]') : null
  const poster = posters.find(item => item.id === trigger?.dataset.poster)
  if (!poster || !trigger) return
  posterTrigger = trigger
  posterDialog.querySelector('h2')!.textContent = poster.title
  const image = posterDialog.querySelector('img')!
  image.src = publicPath(`images/module-07/${poster.id}.png`)
  image.alt = `${poster.title} · affiche pédagogique LN-IA`
  posterDialog.querySelector<HTMLAnchorElement>('[data-poster-download]')!.href = image.src
  posterDialog.showModal()
})
posterDialog.querySelector('[data-close-poster]')?.addEventListener('click', () => posterDialog.close())
posterDialog.addEventListener('click', event => { if (event.target === posterDialog) posterDialog.close() })
posterDialog.addEventListener('close', () => posterTrigger?.focus())

footer.innerHTML = `
  <div class="container footer-inner">
    <div class="footer-brand"><img src="${publicPath('images/logo-ln-ia.webp')}" width="96" height="48" alt="Logo LN-IA" loading="lazy" /><strong>Laboratoire Numérique IA</strong><p>Challenge 100 Jours · Module 07</p></div>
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
    status.textContent = 'Texte copié.'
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
