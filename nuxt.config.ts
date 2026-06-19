export default defineNuxtConfig({
  // 개발 도구 활성화
  devtools: { enabled: true },

  // 전역 CSS 파일 등록
  css: ['~/assets/css/main.css'],

  // 런타임 환경 변수
  runtimeConfig: {
    // 서버에서만 접근 가능
    databaseUrl: process.env.DATABASE_URL,
    // 클라이언트에서도 접근 가능
    public: {
      apiBase: process.env.API_BASE ?? '/api',
    },
  },
})
