export default defineNuxtConfig({
  routeRules: {
    '/': { prerender: true },          // SSG — 빌드 시 생성
    '/blog/**': { swr: 3600 },         // ISR — 1시간 캐시
    '/products/**': { swr: 600 },      // ISR — 10분 캐시
    '/dashboard': { ssr: true },       // SSR — 매 요청마다 생성 (기본값)
    '/admin/**': { ssr: false }        // CSR — 클라이언트에서만 렌더링
  }
})
