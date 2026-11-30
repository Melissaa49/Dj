// ─────────────────────────────────────────────────────────────
//  Moteur d'application des modifications de l'éditeur visuel.
//  Les modifications sont stockées dans content/site-edits.json
//  (texte, images, liens, styles, ordre des sections, blocs ajoutés)
//  puis appliquées par-dessus le site existant, sans base de données.
// ─────────────────────────────────────────────────────────────

export type EdStyle = Record<string, string>
export interface EdEdit { html?: string; src?: string; alt?: string; href?: string; style?: EdStyle; hidden?: boolean }
export type EdBlockType = 'heading' | 'paragraph' | 'image' | 'button' | 'text-image' | 'spacer'
export interface EdBlock { type: EdBlockType }
export interface EdPage { edits: Record<string, EdEdit>; blocks: Record<string, EdBlock>; order?: string[] }
export interface SiteEdits { version: 1; theme: Record<string, string>; pages: Record<string, EdPage>; updatedAt?: string }

export const emptyEdits = (): SiteEdits => ({ version: 1, theme: {}, pages: {} })
export const normalizePath = (p: string) => (p.split(/[?#]/)[0]!.replace(/\/+$/, '') || '/')
export const scopeKey = (id: string, page: string) => (id[0] === 'h' || id[0] === 'f' ? '*' : page)

export const blockLabels: Record<EdBlockType, string> = {
  heading: 'Titre',
  paragraph: 'Paragraphe',
  image: 'Image',
  button: 'Bouton',
  'text-image': 'Texte + image',
  spacer: 'Espace'
}

const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700"><rect width="100%" height="100%" fill="#1e1e1e"/><text x="50%" y="50%" fill="#dbb87e" font-family="Arial" font-size="34" text-anchor="middle">Déposez une image ici</text></svg>')

function blockInner(type: EdBlockType) {
  switch (type) {
    case 'heading': return '<h2>Nouveau titre</h2>'
    case 'paragraph': return '<p>Nouveau paragraphe. Double-cliquez pour écrire votre texte.</p>'
    case 'image': return `<img src="${PLACEHOLDER}" alt="" loading="lazy">`
    case 'button': return '<a class="btn" href="/reserver">Réserver une date</a>'
    case 'spacer': return '<div class="ed-spacer"></div>'
    case 'text-image': return `<div class="ed-split"><img src="${PLACEHOLDER}" alt="" loading="lazy"><div><h2>Nouveau titre</h2><p>Votre texte ici. Double-cliquez pour le modifier.</p><a class="btn" href="/reserver">En savoir plus</a></div></div>`
  }
}

// ── Indexation : chaque élément reçoit un identifiant stable data-ed ──
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'BR'])

function indexTree(el: Element, id: string) {
  el.setAttribute('data-ed', id)
  if (el instanceof SVGElement || el.tagName === 'SOURCE') return
  let i = 0
  for (const c of Array.from(el.children)) {
    if (SKIP.has(c.tagName) || c.hasAttribute('data-ed-block') || c.classList.contains('ed-ui')) continue
    indexTree(c, `${id}.${i++}`)
  }
}

export function getRoots() {
  const main = document.getElementById('contenu')
  if (!main) return null
  return {
    page: main.firstElementChild as HTMLElement | null,
    header: main.previousElementSibling as HTMLElement | null,
    footer: main.nextElementSibling as HTMLElement | null
  }
}

const originals = new WeakMap<Element, Element[]>()

export function indexRoots(path: string) {
  const r = getRoots()
  if (!r) return null
  if (r.page && !originals.has(r.page)) {
    const kids = Array.from(r.page.children).filter(c => !c.hasAttribute('data-ed-block'))
    originals.set(r.page, kids)
    r.page.dataset.edPath = path
    kids.forEach((c, i) => indexTree(c, 'p' + i))
  }
  if (r.header && !r.header.hasAttribute('data-ed') && r.header.tagName !== 'A') indexTree(r.header, 'h')
  if (r.footer && !r.footer.hasAttribute('data-ed')) indexTree(r.footer, 'f')
  return r
}

// ── Sauvegarde de l'état d'origine (pour pouvoir annuler en mode édition) ──
interface Snap { html: string; attrs: Record<string, string | null> }
const snaps = new WeakMap<Element, Snap>()
const touched: Element[] = []
const ATTRS = ['style', 'src', 'srcset', 'sizes', 'alt', 'href', 'class']

function snap(el: Element) {
  if (!snaps.has(el)) {
    const attrs: Record<string, string | null> = {}
    ATTRS.forEach(a => (attrs[a] = el.getAttribute(a)))
    snaps.set(el, { html: el.innerHTML, attrs })
  }
  if (!touched.includes(el)) touched.push(el)
}

function restore(el: Element) {
  const s = snaps.get(el)
  if (!s) return
  if (el.innerHTML !== s.html) el.innerHTML = s.html
  for (const [a, v] of Object.entries(s.attrs)) {
    if (v === null) el.removeAttribute(a)
    else if (el.getAttribute(a) !== v) el.setAttribute(a, v)
  }
}

function decode(html: string) {
  const t = document.createElement('textarea')
  t.innerHTML = html
  return t.value
}

function setHtml(el: HTMLElement, html: string) {
  // Texte simple : on modifie le nœud texte existant pour rester compatible avec Vue.
  if (!html.includes('<') && el.childNodes.length === 1 && el.firstChild!.nodeType === 3) {
    el.firstChild!.nodeValue = decode(html)
  } else {
    el.innerHTML = html
  }
}

function setSrc(el: HTMLElement, src: string) {
  if (el.tagName !== 'IMG' && el.tagName !== 'VIDEO') return
  const sources = el.tagName === 'VIDEO' ? el.querySelectorAll('source') : el.parentElement?.tagName === 'PICTURE' ? el.parentElement.querySelectorAll('source') : []
  sources.forEach((s) => { snap(s); s.removeAttribute('srcset'); s.removeAttribute('src') })
  el.removeAttribute('srcset')
  el.removeAttribute('sizes')
  el.setAttribute('src', src)
  if (el instanceof HTMLVideoElement) el.load()
}

function applyEdit(el: HTMLElement, e: EdEdit, editMode: boolean) {
  snap(el)
  if (e.html !== undefined) setHtml(el, e.html)
  if (e.src) setSrc(el, e.src)
  if (e.alt !== undefined && el.tagName === 'IMG') el.setAttribute('alt', e.alt)
  if (e.href !== undefined && el.tagName === 'A') el.setAttribute('href', e.href)
  if (e.style) {
    for (const [k, v] of Object.entries(e.style)) {
      if (!v) continue
      el.style.setProperty(k, v)
      if (k === 'color') el.style.setProperty('-webkit-text-fill-color', v)
    }
  }
  if (e.hidden) {
    if (editMode) el.classList.add('ed-hidden')
    else el.style.setProperty('display', 'none', 'important')
  }
}

// ── Thème global (variables CSS) ──
const themeKeys = new Set<string>()
function applyTheme(theme: Record<string, string>) {
  for (const [k, v] of Object.entries(theme || {})) {
    if (!k.startsWith('--') || !v) continue
    document.documentElement.style.setProperty(k, v)
    themeKeys.add(k)
  }
}
export function themeCss(theme: Record<string, string> = {}) {
  const rules = Object.entries(theme).filter(([k, v]) => k.startsWith('--') && v && !/[;{}<]/.test(v)).map(([k, v]) => `${k}:${v}`)
  return rules.length ? `:root{${rules.join(';')}}` : ''
}

// ── Structure : ordre des sections + blocs ajoutés ──
function buildBlock(id: string, type: EdBlockType) {
  const s = document.createElement('section')
  s.className = `ed-block ed-block-${type}`
  s.setAttribute('data-ed-block', id)
  s.setAttribute('data-ed-type', type)
  s.innerHTML = `<div class="container">${blockInner(type)}</div>`
  indexTree(s, id)
  return s
}

function applyStructure(root: HTMLElement, page: EdPage | undefined) {
  const map = new Map<string, Element>()
  ;(originals.get(root) || []).forEach((el, i) => map.set('p' + i, el))
  root.querySelectorAll(':scope > [data-ed-block]').forEach((b) => {
    if (!page?.blocks?.[b.getAttribute('data-ed-block')!]) b.remove()
  })
  for (const [id, b] of Object.entries(page?.blocks || {})) {
    let el = root.querySelector(`:scope > [data-ed-block="${id}"]`)
    if (!el || el.getAttribute('data-ed-type') !== b.type) { el?.remove(); el = buildBlock(id, b.type) }
    map.set(id, el)
  }
  const order = (page?.order || []).filter((k, i, a) => map.has(k) && a.indexOf(k) === i)
  for (const k of map.keys()) {
    if (order.includes(k)) continue
    if (k.startsWith('p')) {
      const i = Number(k.slice(1))
      order.splice(i > 0 ? order.indexOf('p' + (i - 1)) + 1 : 0, 0, k)
    } else order.push(k)
  }
  let cursor: Element | null = null
  for (const k of order) {
    const el = map.get(k)!
    const expected: Element | null = cursor ? cursor.nextElementSibling : root.firstElementChild
    if (expected !== el) root.insertBefore(el, cursor ? cursor.nextSibling : root.firstChild)
    cursor = el
  }
}

const depth = (id: string) => id.split('.').length

export function applyAll(data: SiteEdits | null | undefined, path: string, editMode = false) {
  if (!data) return
  path = normalizePath(path)
  const r = indexRoots(path)
  if (!r) return
  applyTheme(data.theme)
  const page = data.pages?.[path]
  const pageOk = r.page && r.page.dataset.edPath === path
  if (pageOk) applyStructure(r.page!, page)
  const all: Record<string, EdEdit> = { ...(data.pages?.['*']?.edits || {}), ...(pageOk ? page?.edits || {} : {}) }
  Object.keys(all).sort((a, b) => depth(a) - depth(b)).forEach((id) => {
    const el = document.querySelector(`[data-ed="${id}"]`)
    if (el instanceof HTMLElement) applyEdit(el, all[id]!, editMode)
  })
}

export function resetAll() {
  ;[...touched].reverse().forEach(restore)
  touched.length = 0
  const r = getRoots()
  if (r?.page) {
    r.page.querySelectorAll(':scope > [data-ed-block]').forEach(b => b.remove())
    ;(originals.get(r.page) || []).forEach(el => r.page!.appendChild(el))
  }
  themeKeys.forEach(k => document.documentElement.style.removeProperty(k))
  themeKeys.clear()
}

export function hasEditsFor(data: SiteEdits | null | undefined, path: string) {
  if (!data) return false
  const has = (p?: EdPage) => !!p && (Object.keys(p.edits || {}).length > 0 || Object.keys(p.blocks || {}).length > 0 || !!p.order?.length)
  return has(data.pages?.['*']) || has(data.pages?.[normalizePath(path)])
}
