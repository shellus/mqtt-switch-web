import { readFileSync } from 'fs'
import { resolve } from 'path'
import yaml from 'js-yaml'

interface Device {
  id: string
  name: string
  icon?: string
}

export interface Config {
  auth: {
    password: string
    jwt_secret: string
  }
  mqtt: {
    broker: string
    username: string
    password: string
    base_topic: string
  }
  devices: Device[]
}

let cachedConfig: Config | null = null

export function getConfig(): Config {
  if (!cachedConfig) {
    const configPath = resolve(process.cwd(), 'config.yaml')
    const fileContent = readFileSync(configPath, 'utf-8')
    cachedConfig = yaml.load(fileContent) as Config
  }
  return cachedConfig
}
