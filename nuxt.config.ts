export default defineNuxtConfig({
  app: {
    head: {
      titleTemplate: '%s | 실전 Nuxt.js',
      meta: [
        { name: 'author', content: '작성자' },
        { property: 'og:site_name', content: '실전 Nuxt.js' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' }
      ]
    }
  }
})
