export default defineEventHandler(event => ({ authed: isAdmin(event), github: githubEnabled() }))
