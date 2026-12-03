export default defineEventHandler(async event => {
  requireAdmin(event)
  setHeader(event,'Cache-Control','private, no-store')
  try { return await readAdminActivity() }
  catch { throw createError({statusCode:503,statusMessage:'Historique temporairement indisponible'}) }
})
