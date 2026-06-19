export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const page = Number(query.page ?? 1)
  const limit = Number(query.limit ?? 10)
  const skip = (page - 1) * limit

  const posts = await usePrisma().post.findMany({
    skip,
    take: limit,
    orderBy: { createdAt: 'desc' }
  })

  return { posts, page, limit }
})
