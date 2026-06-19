export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const post = await usePrisma().post.create({ data: body })
  return post
})
