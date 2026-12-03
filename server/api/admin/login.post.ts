import { timingSafeEqual } from 'node:crypto'

export default defineEventHandler(async (event) => {
  const { password } = await readBody<{ password?: string }>(event)
  const expected = useRuntimeConfig().adminPassword as string
  const a = Buffer.from(String(password || ''))
  const b = Buffer.from(expected || '')
  if (!expected || a.length !== b.length || !timingSafeEqual(a, b)) {
    await new Promise(r => setTimeout(r, 600))
    throw createError({ statusCode: 401, statusMessage: 'Mot de passe incorrect' })
  }
  setCookie(event, 'nino_admin', sessionToken(), { httpOnly: true, secure: !import.meta.dev, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 })
  const activityRecorded = await recordAdminActivity('login')
  return { ok: true, activityRecorded }
})
