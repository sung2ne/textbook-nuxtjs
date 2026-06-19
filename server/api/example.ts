export default defineEventHandler(async (event) => {
  // 요청 메서드 확인
  const method = getMethod(event)

  // POST 본문 파싱 (JSON 자동 파싱)
  const body = await readBody(event)

  // 쿼리스트링 파싱 (?page=1&limit=10)
  const query = getQuery(event)

  return { method, body, query }
})
