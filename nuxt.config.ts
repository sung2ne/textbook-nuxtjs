export default defineNuxtConfig({
  runtimeConfig: {
    jwtSecret: 'dev-secret',          // NUXT_JWT_SECRET으로 덮어씀
    databaseUrl: '',                   // NUXT_DATABASE_URL로 덮어씀
    public: {
      appName: '내 블로그'             // NUXT_PUBLIC_APP_NAME으로 덮어씀
    }
  }
})
