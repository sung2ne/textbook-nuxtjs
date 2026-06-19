export default defineEventHandler(async () => {
  return await usePrisma().post.findMany({
    include: { author: { select: { name: true } } },
    orderBy: { createdAt: 'desc' }
  })
})
