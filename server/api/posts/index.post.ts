export default defineEventHandler(async (event) => {
  const userId = event.context.userId
  if (!userId) throw createError({ statusCode: 401 })

  const { title, content, imageUrl } = await readBody(event)

  return await usePrisma().post.create({
    data: { title, content, imageUrl, authorId: userId }
  })
})
