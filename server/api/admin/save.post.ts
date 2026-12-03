export default defineEventHandler(async (event) => {
  requireAdmin(event)
  try {
    const body = await readBody<{ data?: unknown; revision?: unknown }>(event)
    const data = sanitizeEdits(body?.data)
    const before = await readEditableEdits()
    const paths = [...new Set([...Object.keys(before.data.pages),...Object.keys(data.pages)])]
    const changed = paths.filter(p=>JSON.stringify(before.data.pages[p])!==JSON.stringify(data.pages[p]))
    if (JSON.stringify(before.data.theme)!==JSON.stringify(data.theme)) changed.push('Thème')
    const revision = await writeEdits(data, body?.revision)
    const activityRecorded = await recordAdminActivity('editor_publish',changed.length ? changed.join(', ') : 'Aucun changement de contenu détecté')
    return { ok: true, updatedAt: data.updatedAt, github: githubEnabled(), revision, activityRecorded }
  } catch (e:any) {
    await recordAdminActivity('editor_error','Erreur '+(Number(e?.statusCode)||500))
    throw e
  }
})
