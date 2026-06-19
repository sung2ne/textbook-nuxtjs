import bcrypt from 'bcryptjs'

export default defineEventHandler(async (event) => {
  const { email, password, name } = await readBody(event)

  const exists = await usePrisma().user.findUnique({ where: { email } })
  if (exists) {
    throw createError({ statusCode: 409, statusMessage: '이미 사용 중인 이메일입니다.' })
  }

  const hashed = await bcrypt.hash(password, 10)
  const user = await usePrisma().user.create({
    data: { email, password: hashed, name }
  })

  return { id: user.id, email: user.email, name: user.name }
})
