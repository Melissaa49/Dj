// ─────────────────────────────────────────────────────────────
//  Côté aperçu (iframe ?edit=1) : sélection, édition du texte au
//  double-clic, dépôt d'images. Communique avec /admin/editeur.
// ─────────────────────────────────────────────────────────────
import { applyAll, resetAll, normalizePath, getRoots, blockLabels, type SiteEdits, type EdBlockType } from './editor-apply'

const INLINE = new Set(['B', 'STRONG', 'EM', 'I', 'U', 'BR', 'SPAN', 'A', 'SMALL', 'SUP', 'SUB', 'MARK'])
const LABELS: Record<string, string> = {
  H1: 'Titre principal', H2: 'Titre', H3: 'Sous-titre', H4: 'Sous-titre', H5: 'Sous-titre', H6: 'Sous-titre',
  P: 'Paragraphe', A: 'Lien / bouton', BUTTON: 'Bouton', IMG: 'Image', VIDEO: 'Vidéo', SECTION: 'Section',
  LI: 'Élément de liste', SPAN: 'Texte', HEADER: 'En-tête', FOOTER: 'Pied de page', NAV: 'Menu', FIGURE: 'Visuel', UL: 'Liste'
}
export const THEME_VARS = ['--bg', '--bg-2', '--surface', '--gold', '--text', '--muted', '--cream', '--font-display', '--font-body']

export function toHex(c: string) {
  const m = c.match(/rgba?\(([^)]+)\)/)
  if (!m) return /^#[0-9a-f]{3,8}$/i.test(c.trim()) ? c.trim() : ''
  const [r, g, b, a] = m[1]!.split(/[ ,/]+/).filter(Boolean).map(Number)
  if (a === 0) return ''
  return '#' + [r, g, b].map(v => Math.round(v ?? 0).toString(16).padStart(2, '0')).join('')
}

function isText(el: Element) {
  if (['IMG', 'VIDEO', 'SVG', 'svg', 'INPUT', 'TEXTAREA', 'SELECT', 'IFRAME'].includes(el.tagName)) return false
  return !!el.textContent?.trim() && Array.from(el.children).every(c => INLINE.has(c.tagName))
}

function cleanHtml(el: Element) {
  const c = el.cloneNode(true) as Element
  c.querySelectorAll('script,style,iframe,object,embed').forEach(n => n.remove())
  c.querySelectorAll('*').forEach((n) => {
    Array.from(n.attributes).forEach((a) => {
      if (a.name.startsWith('data-ed') || a.name === 'contenteditable' || a.name === 'spellcheck' || a.name.startsWith('on')) n.removeAttribute(a.name)
    })
    n.classList.remove('ed-hover', 'ed-selected', 'ed-hidden')
    if (n.getAttribute('class') === '') n.removeAttribute('class')
  })
  return c.innerHTML.replace(/&nbsp;/g, ' ').trim()
}

function sectionLabel(el: HTMLElement, i: number) {
  const type = el.getAttribute('data-ed-type') as EdBlockType | null
  const h = el.querySelector('h1,h2,h3')?.textContent?.trim().replace(/\s+/g, ' ')
  if (type) return `${blockLabels[type]}${h ? ' · ' + h.slice(0, 32) : ''}`
  return h ? h.slice(0, 40) : `Section ${i + 1}`
}

export function startRuntime() {
  const host = (window.parent as any)?.__ninoEditor
  if (!host || (window as any).__ninoRuntime) return

  const css = document.createElement('style')
  css.className = 'ed-ui'
  css.textContent = `
    .ed-hover{outline:1px dashed rgba(219,184,126,.9)!important;outline-offset:-1px;cursor:pointer}
    .ed-selected{outline:2px solid #dbb87e!important;outline-offset:-2px}
    .ed-hidden{opacity:.22!important}
    [contenteditable="true"]{outline:2px solid #fff!important;cursor:text!important;-webkit-user-select:text;user-select:text}
    .ed-drop{outline:3px dashed #dbb87e!important;outline-offset:-3px}
    .reveal{opacity:1!important;transform:none!important}`
  document.head.appendChild(css)

  const path = normalizePath(location.pathname)
  const rootStyle = getComputedStyle(document.documentElement)
  const themeDefaults = Object.fromEntries(THEME_VARS.map(v => [v, rootStyle.getPropertyValue(v).trim()]))
  let selectedId: string | null = null
  let editing: HTMLElement | null = null
  const byId = (id: string) => document.querySelector<HTMLElement>(`[data-ed="${id}"]`)

  function info(el: HTMLElement) {
    const cs = getComputedStyle(el)
    const id = el.dataset.ed!
    const imgInside = el.tagName !== 'IMG' ? el.querySelector<HTMLElement>(':scope > img, :scope > picture > img') : null
    return {
      id,
      tag: el.tagName,
      label: el.hasAttribute('data-ed-block') ? 'Section ajoutée' : !id.includes('.') && id[0] === 'p' ? 'Section' : LABELS[el.tagName] || 'Bloc',
      text: isText(el),
      image: el.tagName === 'IMG',
      video: el.tagName === 'VIDEO',
      link: el.tagName === 'A',
      section: id[0] === 'p' ? !id.includes('.') : id.startsWith('b_') && !id.includes('.'),
      block: id.startsWith('b_') && !id.includes('.'),
      imageChild: imgInside?.dataset.ed || '',
      src: el.getAttribute('src') || el.querySelector('source')?.getAttribute('src') || '',
      alt: el.getAttribute('alt') || '',
      href: el.getAttribute('href') || '',
      style: {
        color: toHex(cs.color),
        'background-color': toHex(cs.backgroundColor),
        'font-size': Math.round(parseFloat(cs.fontSize)),
        'font-weight': cs.fontWeight,
        'text-align': cs.textAlign,
        'text-transform': cs.textTransform,
        'padding-top': Math.round(parseFloat(cs.paddingTop)),
        'padding-bottom': Math.round(parseFloat(cs.paddingBottom)),
        'margin-top': Math.round(parseFloat(cs.marginTop)),
        'margin-bottom': Math.round(parseFloat(cs.marginBottom)),
        'border-radius': Math.round(parseFloat(cs.borderTopLeftRadius))
      }
    }
  }

  function sections() {
    const page = getRoots()?.page
    if (!page) return []
    return Array.from(page.children)
      .filter((el): el is HTMLElement => el instanceof HTMLElement && !!el.dataset.ed)
      .map((el, i) => ({ key: el.dataset.ed!, label: sectionLabel(el, i), hidden: el.classList.contains('ed-hidden'), block: el.hasAttribute('data-ed-block') }))
  }

  function emit() {
    document.querySelectorAll('.ed-selected').forEach(n => n.classList.remove('ed-selected'))
    const el = selectedId ? byId(selectedId) : null
    if (!el) return host.select(null)
    el.classList.add('ed-selected')
    host.select(info(el))
  }

  function finishEditing() {
    const el = editing
    if (!el) return
    editing = null
    el.removeAttribute('contenteditable')
    host.textEdited(el.dataset.ed, cleanHtml(el))
  }

  function startEditing(el: HTMLElement) {
    if (editing === el) return
    finishEditing()
    editing = el
    el.setAttribute('contenteditable', 'true')
    el.focus()
    el.addEventListener('blur', finishEditing, { once: true })
  }

  const api = {
    render(data: SiteEdits) {
      if (editing) { editing.removeEventListener('blur', finishEditing); editing.removeAttribute('contenteditable'); editing = null }
      resetAll()
      applyAll(data, path, true)
      emit()
      host.sections(sections())
    },
    select(id: string | null, scroll = true) {
      selectedId = id
      emit()
      if (id && scroll) byId(id)?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    },
    edit(id: string) {
      const el = byId(id)
      if (el && isText(el)) startEditing(el)
    },
    heroImage() {
      const img = document.querySelector<HTMLElement>('#contenu .journal-hero__image img[data-ed]')
      return img ? info(img) : null
    },
    heroText() {
      const root = document.querySelector('#contenu .journal-intro')
      return root ? Array.from(root.querySelectorAll<HTMLElement>('.journal-label,h1,.journal-tagline,.lead')).filter(el => el.dataset.ed).map(el => ({ id: el.dataset.ed!, label: el.tagName === 'H1' ? 'Titre' : el.classList.contains('journal-label') ? 'Petit titre' : el.classList.contains('journal-tagline') ? 'Sous-titre' : 'Texte de présentation' })) : []
    },
    themeDefaults: () => themeDefaults
  }
  ;(window as any).__ninoRuntime = api

  let hovered: Element | null = null
  document.addEventListener('mouseover', (e) => {
    const el = (e.target as Element).closest?.('[data-ed]')
    if (el === hovered) return
    hovered?.classList.remove('ed-hover')
    hovered = el
    el?.classList.add('ed-hover')
  })

  document.addEventListener('click', (e) => {
    const t = e.target as Element
    if (editing && editing.contains(t)) return
    e.preventDefault()
    e.stopPropagation()
    const el = t.closest?.<HTMLElement>('[data-ed]')
    if (el) api.select(el.dataset.ed!, false)
  }, true)

  document.addEventListener('dblclick', (e) => {
    let el = (e.target as Element).closest?.<HTMLElement>('[data-ed]') || null
    while (el && !isText(el)) el = el.parentElement?.closest<HTMLElement>('[data-ed]') || null
    if (!el) return
    e.preventDefault()
    selectedId = el.dataset.ed!
    emit()
    startEditing(el)
  }, true)

  document.addEventListener('keydown', (e) => {
    if (!editing) return
    if (e.key === 'Escape') editing.blur()
    if (e.key === 'Enter') {
      e.preventDefault()
      if (e.shiftKey || editing.tagName === 'P' || editing.tagName === 'LI') document.execCommand('insertLineBreak')
      else editing.blur()
    }
  }, true)

  document.addEventListener('paste', (e) => {
    if (!editing) return
    e.preventDefault()
    document.execCommand('insertText', false, e.clipboardData?.getData('text/plain') || '')
  }, true)

  document.addEventListener('submit', e => e.preventDefault(), true)

  let dropTarget: Element | null = null
  const findImage = (t: Element) => {
    const el = t.closest?.('[data-ed]')
    if (!el) return null
    return el.tagName === 'IMG' ? el : el.querySelector('img[data-ed]')
  }
  document.addEventListener('dragover', (e) => {
    if (!e.dataTransfer?.types.includes('Files')) return
    e.preventDefault()
    const img = findImage(e.target as Element)
    if (img !== dropTarget) { dropTarget?.classList.remove('ed-drop'); dropTarget = img; img?.classList.add('ed-drop') }
  })
  document.addEventListener('drop', (e) => {
    e.preventDefault()
    dropTarget?.classList.remove('ed-drop')
    const file = e.dataTransfer?.files?.[0]
    const img = findImage(e.target as Element) as HTMLElement | null
    dropTarget = null
    if (file && img?.dataset.ed && file.type.startsWith('image/')) host.imageDropped(img.dataset.ed, file)
  })

  host.ready(api)
}
