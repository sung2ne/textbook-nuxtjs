import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_SIZE = 5 * 1024 * 1024 // 5MB

export default defineEventHandler(async (event) => {
  const userId = event.context.userId
  if (!userId) throw createError({ statusCode: 401 })

  const form = await readMultipartFormData(event)
  const file = form?.find(f => f.name === 'image')

  if (!file) throw createError({ statusCode: 400, statusMessage: '파일이 없습니다.' })
  if (!ALLOWED_TYPES.includes(file.type ?? '')) {
    throw createError({ statusCode: 400, statusMessage: '허용되지 않는 파일 형식입니다.' })
  }
  if (file.data.length > MAX_SIZE) {
    throw createError({ statusCode: 400, statusMessage: '파일 크기는 5MB를 초과할 수 없습니다.' })
  }

  const uploadDir = join(process.cwd(), 'public/uploads')
  await mkdir(uploadDir, { recursive: true })

  const ext = (file.filename ?? 'image').split('.').pop()
  const filename = `${Date.now()}-${userId}.${ext}`
  await writeFile(join(uploadDir, filename), file.data)

  return { url: `/uploads/${filename}` }
})
