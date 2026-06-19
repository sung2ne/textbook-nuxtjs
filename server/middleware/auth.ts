import jwt from 'jsonwebtoken'

export default defineEventHandler((event) => {
  if (event.path.startsWith('/api/protected')) {
    const token = getCookie(event, 'auth_token')
    if (!token) throw createError({ statusCode: 401, statusMessage: '로그인이 필요합니다.' })
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET!) as { userId: number }
      event.context.userId = payload.userId
    } catch {
      throw createError({ statusCode: 401, statusMessage: '유효하지 않은 토큰입니다.' })
    }
  }
})
