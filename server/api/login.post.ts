import jwt from 'jsonwebtoken'
import { getConfig } from '../utils/config'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { password } = body || {}

  const config = getConfig()

  if (!password || password !== config.auth.password) {
    throw createError({
      statusCode: 401,
      message: '密码错误'
    })
  }

  // 签发 JWT，有效期 30 天
  const token = jwt.sign(
    { authorized: true },
    config.auth.jwt_secret,
    { expiresIn: '30d' }
  )

  return { token }
})
