import jwt from 'jsonwebtoken'

export default defineEventHandler((event) => {
  const token = getCookie(event, 'auth_token')
  if (!token) return

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number }
    event.context.userId = payload.userId
  } catch {
    // 만료되거나 유효하지 않은 토큰 — userId를 설정하지 않고 통과
  }
})
