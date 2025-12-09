import jwt from 'jsonwebtoken'
import { getConfig } from '../utils/config'

export default defineEventHandler((event) => {
  const config = getConfig()

  // 从 Authorization header 获取 token
  const authHeader = getHeader(event, 'authorization')
  const token = authHeader?.replace('Bearer ', '')

  if (!token) {
    throw createError({
      statusCode: 401,
      message: '未授权访问'
    })
  }

  try {
    jwt.verify(token, config.auth.jwt_secret)
  } catch {
    throw createError({
      statusCode: 401,
      message: 'Token 无效或已过期'
    })
  }

  // 返回配置（不包含 auth 部分）
  return {
    mqtt: config.mqtt,
    devices: config.devices
  }
})
