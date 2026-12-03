<template>
  <div>
    <NuxtRouteAnnouncer />
    <header>
      <NuxtLink to="/">Miss Micro's Bookclub</NuxtLink>
      <NuxtLink v-if="session.data" to="/profile">Profile</NuxtLink>
    </header>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
const session = authClient.useSession()
</script>
