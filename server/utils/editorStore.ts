// Stockage de l'éditeur visuel, sans base de données :
// - avec NUXT_GITHUB_TOKEN + NUXT_GITHUB_REPO : lecture/écriture dans le dépôt GitHub (commit)
// - sinon (développement) : lecture/écriture des fichiers locaux
import { createHmac, timingSafeEqual } from 'node:crypto'
import { promises as fs } from 'node:fs'
import { dirname, join } from 'node:path'
import type { H3Event } from 'h3'

export const EDITS_FILE = 'content/site-edits.json'
const empty = () => ({ version: 1, theme: {}, pages: {} })

function gh() {
  const c = useRuntimeConfig()
  return c.githubToken && c.githubRepo ? { token: c.githubToken as string, repo: c.githubRepo as string, branch: (c.githubBranch as string) || 'main' } : null
}
export const githubEnabled = () => !!gh()

const headers = (token: string, raw = false) => ({
  Authorization: `Bearer ${token}`,
  Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'nino-editor'
})
const apiUrl = (repo: string, path: string) => `https://api.github.com/repos/${repo}/contents/${path}`

async function ghMeta(path: string): Promise<{ sha: string; content?: string } | null> {
  const g = gh()!
  try {
    return await $fetch(apiUrl(g.repo, path), { headers: headers(g.token), query: { ref: g.branch } })
  } catch (e: any) {
    if (e?.response?.status === 404) return null
    throw e
  }
}

export async function readRepoFile(path: string): Promise<Buffer | null> {
  const g = gh()
  try {
    if (g) {
      const ab = await $fetch<ArrayBuffer>(apiUrl(g.repo, path), { headers: headers(g.token, true), query: { ref: g.branch }, responseType: 'arrayBuffer' })
      return Buffer.from(ab)
    }
    return await fs.readFile(join(process.cwd(), path))
  } catch {
    return null
  }
}

export async function writeRepoFile(path: string, data: Buffer, message: string) {
  const g = gh()
  if (g) {
    const cur = await ghMeta(path)
    await $fetch(apiUrl(g.repo, path), {
      method: 'PUT',
      headers: headers(g.token),
      body: { message, content: data.toString('base64'), branch: g.branch, ...(cur?.sha ? { sha: cur.sha } : {}) }
    })
    return
  }
  const full = join(process.cwd(), path)
  await fs.mkdir(dirname(full), { recursive: true })
  await fs.writeFile(full, data)
}

let cache: { at: number; data: any } | null = null

export async function readEdits(fresh = false) {
  if (!fresh && cache && Date.now() - cache.at < 15_000) return cache.data
  let data: any = null
  const buf = await readRepoFile(EDITS_FILE)
  if (buf) {
    try { data = JSON.parse(buf.toString('utf8')) } catch { data = null }
  }
  if (!data) {
    const bundled = await useStorage('assets:content').getItem('site-edits.json')
    data = typeof bundled === 'string' ? JSON.parse(bundled) : bundled || empty()
  }
  cache = { at: Date.now(), data }
  return data
}

export async function writeEdits(data: any) {
  await writeRepoFile(EDITS_FILE, Buffer.from(JSON.stringify(data, null, 2) + '\n'), 'contenu : mise à jour depuis l’éditeur visuel')
  cache = { at: Date.now(), data }
}

// ── Nettoyage de sécurité ──
const cleanStr = (s: unknown) => typeof s === 'string'
  ? s.replace(/<\s*(script|iframe|object|embed|style)[\s\S]*?(<\/\s*\1\s*>|$)/gi, '').replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/javascript:/gi, '').slice(0, 20_000)
  : undefined

export function sanitizeEdits(input: any) {
  if (!input || typeof input !== 'object' || typeof input.pages !== 'object') throw createError({ statusCode: 400, statusMessage: 'Contenu invalide' })
  const out: any = { version: 1, theme: {}, pages: {}, updatedAt: new Date().toISOString() }
  for (const [k, v] of Object.entries(input.theme || {})) {
    if (/^--[\w-]+$/.test(k) && typeof v === 'string' && !/[;{}<>]/.test(v)) out.theme[k] = v.slice(0, 200)
  }
  for (const [path, page] of Object.entries<any>(input.pages)) {
    if (!/^(\*|\/[\w\-/]*)$/.test(path)) continue
    const p: any = { edits: {}, blocks: {} }
    for (const [id, e] of Object.entries<any>(page?.edits || {})) {
      if (!/^[\w.]+$/.test(id) || !e || typeof e !== 'object') continue
      const ed: any = {}
      if (e.html !== undefined) ed.html = cleanStr(e.html)
      for (const key of ['src', 'alt', 'href'] as const) if (typeof e[key] === 'string') ed[key] = cleanStr(e[key])
      if (e.hidden) ed.hidden = true
      if (e.style && typeof e.style === 'object') {
        ed.style = {}
        for (const [sk, sv] of Object.entries(e.style)) {
          if (/^[a-z-]+$/.test(sk) && typeof sv === 'string' && sv && !/[;{}<>]|url\(|expression/i.test(sv)) ed.style[sk] = sv.slice(0, 120)
        }
        if (!Object.keys(ed.style).length) delete ed.style
      }
      if (Object.keys(ed).length) p.edits[id] = ed
    }
    for (const [id, b] of Object.entries<any>(page?.blocks || {})) {
      if (/^b_\w+$/.test(id) && ['heading', 'paragraph', 'image', 'button', 'text-image', 'spacer'].includes(b?.type)) p.blocks[id] = { type: b.type }
    }
    if (Array.isArray(page?.order)) p.order = page.order.filter((k: unknown) => typeof k === 'string' && /^(p\d+|b_\w+)$/.test(k))
    out.pages[path] = p
  }
  if (JSON.stringify(out).length > 1_000_000) throw createError({ statusCode: 413, statusMessage: 'Contenu trop volumineux' })
  return out
}

// ── Authentification simple par mot de passe ──
export function sessionToken() {
  const p = useRuntimeConfig().adminPassword as string
  return p ? createHmac('sha256', p).update('nino-editor-v1').digest('hex') : ''
}

export function isAdmin(event: H3Event) {
  const expected = sessionToken()
  if (!expected) return import.meta.dev
  const t = getCookie(event, 'nino_admin') || ''
  return t.length === expected.length && timingSafeEqual(Buffer.from(t), Buffer.from(expected))
}

export function requireAdmin(event: H3Event) {
  if (!isAdmin(event)) throw createError({ statusCode: 401, statusMessage: 'Non autorisé' })
}
