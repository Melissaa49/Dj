export default defineEventHandler(async (event) => {
  const wasAdmin = isAdmin(event)
  deleteCookie(event, 'nino_admin', { path: '/' })
  const activityRecorded = wasAdmin ? await recordAdminActivity('logout') : false
  return { ok: true, activityRecorded }
})
