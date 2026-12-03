<template>
  <main>
    <h1>Sign in</h1>
    <p>Existing members only. New here? Ask for an invite link in the bookclub Discord.</p>
    <button @click="signIn">Continue with Discord</button>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()
const { public: cfg } = useRuntimeConfig()

// Apps send users back with an absolute URL; only allow our own project origins.
function safeNext() {
  const next = typeof route.query.next === 'string' ? route.query.next : '/'
  if (next.startsWith('/') && !next.startsWith('//')) return `${window.location.origin}${next}`
  const allowed = [cfg.wheelUrl, cfg.bookfallUrl, cfg.circularLetterUrl].map((u) => new URL(u).origin)
  try {
    return allowed.includes(new URL(next).origin) ? next : `${window.location.origin}/`
  } catch {
    return `${window.location.origin}/`
  }
}

function signIn() {
  authClient.signIn.social({ provider: 'discord', callbackURL: safeNext() })
}
</script>
