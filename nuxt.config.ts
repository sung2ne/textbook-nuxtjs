export default defineNuxtConfig({
  components: [
    { path: '~/components', pathPrefix: false },
    { path: '~/features/auth/components', prefix: 'Auth' }
  ]
})
