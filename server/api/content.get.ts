export default defineEventHandler(async (event) => {
  setHeader(event, 'cache-control', 'no-store')
  const fresh = getQuery(event).fresh === '1' && isAdmin(event)
  return await readEdits(fresh)
})
