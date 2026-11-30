const TYPES: Record<string, string> = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/avif': 'avif' }

export default defineEventHandler(async (event) => {
  requireAdmin(event)
  const parts = await readMultipartFormData(event)
  const file = parts?.find(p => p.name === 'file')
  const ext = file?.type ? TYPES[file.type] : undefined
  if (!file || !ext) throw createError({ statusCode: 400, statusMessage: 'Format d’image non accepté (JPG, PNG, WebP, GIF, AVIF)' })
  if (file.data.length > 4_200_000) throw createError({ statusCode: 413, statusMessage: 'Image trop lourde (4 Mo max)' })
  const base = (file.filename || 'image').replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'image'
  const name = `${Date.now().toString(36)}-${base}.${ext}`
  await writeRepoFile(`public/uploads/${name}`, file.data, `image : ajout de ${name} depuis l’éditeur`)
  return { url: `/uploads/${name}` }
})
