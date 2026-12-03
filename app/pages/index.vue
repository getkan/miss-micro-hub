<template>
  <main>
    <h1>Projects</h1>
    <ul>
      <li v-for="p in projects" :key="p.name">
        <a :href="p.url">{{ p.name }}</a> — {{ p.blurb }}
      </li>
    </ul>
  </main>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { public: cfg } = useRuntimeConfig()
const projects = [
  { name: 'Wheel', url: cfg.wheelUrl, blurb: 'Spin to pick' },
  { name: 'Book Fall', url: cfg.bookfallUrl, blurb: 'Book club picks' },
  { name: 'Circular Letter', url: cfg.circularLetterUrl, blurb: 'Letters between members' },
]
</script>
