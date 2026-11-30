export default defineEventHandler(async (event) => {
  requireAdmin(event)
  const body = await readBody<{ data?: unknown }>(event)
  const data = sanitizeEdits(body?.data)
  await writeEdits(data)
  return { ok: true, updatedAt: data.updatedAt, github: githubEnabled() }
})
