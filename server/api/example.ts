export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const secret = config.jwtSecret  // 서버 전용 값 접근 가능
  const apiBase = config.public.apiBase  // 공개 값
  return { apiBase }
})
