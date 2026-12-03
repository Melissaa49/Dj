import { randomUUID } from 'node:crypto'

type Action = 'login' | 'logout' | 'editor_publish' | 'studio_publish' | 'editor_error' | 'studio_error'
type Activity = { id: string; at: string; action: Action; detail?: string }
const branch = 'audit/admin-activity'
const path = 'private-audit/activity.json'
const retention = 90 * 24 * 60 * 60 * 1000

function settings() {
  const c = useRuntimeConfig()
  if (!c.githubToken || !c.githubRepo) throw Error('Activity storage unavailable')
  return { url: 'https://api.github.com/repos/' + c.githubRepo + '/contents/' + path,
    headers: { Authorization: 'Bearer ' + c.githubToken, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'nino-activity' } }
}
async function snapshot() {
  const s = settings()
  const file = await $fetch<{sha:string;content:string;encoding:string}>(s.url, { headers:s.headers, query:{ref:branch}, retry:0 })
  if (!file.sha || file.encoding !== 'base64') throw Error('Invalid activity snapshot')
  const rows: unknown = JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'))
  if (!Array.isArray(rows)) throw Error('Invalid activity log')
  return { rows: rows as Activity[], sha:file.sha }
}
export async function readAdminActivity() {
  const { rows } = await snapshot()
  return rows.filter(r => Date.parse(r.at) >= Date.now()-retention).sort((a,b)=>b.at.localeCompare(a.at))
}
export async function recordAdminActivity(action: Action, detail?: string): Promise<boolean> {
  const entry: Activity = { id:randomUUID(), at:new Date().toISOString(), action, ...(detail ? {detail:detail.slice(0,300)} : {}) }
  try {
    const s = settings()
    for (let attempt=0;attempt<4;attempt++) {
      const { rows, sha } = await snapshot()
      if (rows.some(r=>r.id===entry.id)) return true
      const next = [entry,...rows.filter(r=>Date.parse(r.at)>=Date.now()-retention)].slice(0,1000)
      try {
        await $fetch(s.url,{method:'PUT',headers:s.headers,retry:0,body:{branch,sha,message:'audit: administration activity',content:Buffer.from(JSON.stringify(next,null,2)+'\n').toString('base64')}})
        return true
      } catch(e:any) {
        if (![409,422].includes(e?.response?.status) || attempt===3) throw e
      }
    }
  } catch {
    // Audit failures must not undo a successful publication or prevent logout.
    console.warn('Administration activity not recorded:',action)
  }
  return false
}
