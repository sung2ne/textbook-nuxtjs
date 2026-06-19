export default defineEventHandler(async (event) => {
  const userId = event.context.userId
  if (!userId) return null

  return await usePrisma().user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true }
  })
})
