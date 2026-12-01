export default defineEventHandler(async (event) => {
  requireAdmin(event)
  const body = await readBody<{ data?: unknown; revision?: unknown }>(event)
  const data = sanitizeEdits(body?.data)
  const revision = await writeEdits(data, body?.revision)
  return { ok: true, updatedAt: data.updatedAt, github: githubEnabled(), revision }
})
