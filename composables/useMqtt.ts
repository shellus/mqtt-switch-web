import mqtt from 'mqtt'

interface MqttConfig {
  broker: string
  username: string
  password: string
  base_topic: string
}

interface DeviceState {
  [deviceId: string]: '0' | '1' | 'pending'
}

const client = ref<mqtt.MqttClient | null>(null)
const connected = ref(false)
const deviceStates = ref<DeviceState>({})
const mqttConfig = ref<MqttConfig | null>(null)

export function useMqtt() {
  const connect = (config: MqttConfig) => {
    if (client.value) return

    mqttConfig.value = config
    const { broker, username, password, base_topic } = config

    console.log('连接 MQTT:', broker)

    client.value = mqtt.connect(broker, {
      clientId: 'mqtt-switch-web_' + Math.random().toString(16).substr(2, 8),
      username,
      password,
      clean: true,
      reconnectPeriod: 1000
    })

    client.value.on('connect', () => {
      console.log('✅ MQTT 已连接')
      connected.value = true
      // 订阅所有设备状态
      client.value?.subscribe(`${base_topic}/+/state`, { qos: 1 })
    })

    client.value.on('error', (err) => {
      console.error('❌ MQTT 错误:', err)
    })

    client.value.on('close', () => {
      console.log('MQTT 连接关闭')
      connected.value = false
    })

    client.value.on('message', (topic, payload) => {
      const state = payload.toString() as '0' | '1'
      console.log('📩 收到状态:', topic, '=', state)

      // 解析主题: {base_topic}/{device_id}/state
      const parts = topic.split('/')
      if (parts.length === 3 && parts[2] === 'state') {
        const deviceId = parts[1]
        deviceStates.value[deviceId] = state
      }
    })
  }

  const disconnect = () => {
    if (client.value) {
      client.value.end()
      client.value = null
      connected.value = false
    }
  }

  const toggleDevice = (deviceId: string) => {
    if (!client.value || !connected.value || !mqttConfig.value) return

    const currentState = deviceStates.value[deviceId]
    const newState = currentState === '1' ? '0' : '1'

    console.log('🎮 切换设备:', deviceId, '->', newState === '1' ? 'ON' : 'OFF')

    // 设置 pending 状态
    deviceStates.value[deviceId] = 'pending'

    // 发布控制命令
    client.value.publish(`${mqttConfig.value.base_topic}/${deviceId}/set`, newState, { qos: 1 })
  }

  const getDeviceState = (deviceId: string) => {
    return computed(() => deviceStates.value[deviceId] || '0')
  }

  return {
    connected: readonly(connected),
    deviceStates: readonly(deviceStates),
    connect,
    disconnect,
    toggleDevice,
    getDeviceState
  }
}
