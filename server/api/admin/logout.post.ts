export default defineEventHandler((event) => {
  deleteCookie(event, 'nino_admin', { path: '/' })
  return { ok: true }
})
