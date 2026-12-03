<template>
  <main>
    <h1>Profile</h1>
    <template v-if="session.data">
      <img v-if="session.data.user.image" :src="session.data.user.image" alt="" width="64" height="64" />
      <p>{{ session.data.user.name }}</p>
      <button @click="signOut">Sign out</button>
    </template>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const session = authClient.useSession()

async function signOut() {
  await authClient.signOut()
  await navigateTo('/login')
}
</script>
