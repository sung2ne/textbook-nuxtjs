import bcrypt from 'bcryptjs'

export default defineEventHandler(async (event) => {
  const { email, password, name } = await readBody(event)
  const hashed = await bcrypt.hash(password, 10)
  const user = await usePrisma().user.create({
    data: { email, password: hashed, name }
  })
  return { id: user.id, email: user.email }
})
