<template>
  <main>
    <h1>You're invited</h1>
    <p v-if="error">{{ error }}</p>
    <button v-else @click="redeem">Join with Discord</button>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()
const { public: cfg } = useRuntimeConfig()
const error = ref('')

async function redeem() {
  try {
    // Stages the code in a cookie on the auth service; the signup hook consumes it.
    await $fetch(`${cfg.authUrl}/api/invite/stage`, {
      method: 'POST',
      body: { code: route.params.code },
      credentials: 'include',
    })
  } catch {
    error.value = 'This invite is invalid, expired, or already used.'
    return
  }
  await authClient.signIn.social({ provider: 'discord', callbackURL: `${window.location.origin}/` })
}
</script>
