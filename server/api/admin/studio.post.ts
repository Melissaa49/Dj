export default defineEventHandler(async event=>{
  requireAdmin(event)
  try {
    const body=await readBody(event)
    const data=validateStudio(body)
    const before=await readStudioSnapshot()
    const sections=(['events','stories','dates'] as const).filter(k=>JSON.stringify(before.data[k])!==JSON.stringify(data[k]))
    const labels={events:'Événements',stories:'Expériences',dates:'Disponibilités'}
    const revision=await saveStudio(data,body?.revision)
    const activityRecorded=await recordAdminActivity('studio_publish',sections.map(k=>labels[k]).join(', ')||'Aucun changement détecté')
    return {ok:true,revision,activityRecorded}
  } catch(e:any) {
    await recordAdminActivity('studio_error','Erreur '+(Number(e?.statusCode)||500))
    throw e
  }
})
