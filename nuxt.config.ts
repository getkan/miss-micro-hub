// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      authUrl: 'http://auth.localhost:8787', // NUXT_PUBLIC_AUTH_URL
      wheelUrl: 'http://wheel.localhost:3001', // NUXT_PUBLIC_WHEEL_URL
      bookfallUrl: 'http://bookfall.localhost:3002', // NUXT_PUBLIC_BOOKFALL_URL
      circularLetterUrl: 'http://circular-letter.localhost:3000', // NUXT_PUBLIC_CIRCULAR_LETTER_URL
    },
  },
})
