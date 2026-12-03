// Client-side only for now: the session cookie belongs to the auth service, so
// SSR would have to forward cookies. See "Open decisions" in the README.
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const { data } = await authClient.getSession()
  if (!data) return navigateTo({ path: '/login', query: { next: to.fullPath } })
})
