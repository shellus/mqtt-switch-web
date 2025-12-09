<script setup lang="ts">
interface Device {
  id: string
  name: string
  icon?: string
}

interface Config {
  mqtt: {
    broker: string
    username: string
    password: string
    base_topic: string
  }
  devices: Device[]
}

const { connect, connected } = useMqtt()
const { isAuthenticated, initAuth, logout, authFetch } = useAuth()

const config = ref<Config | null>(null)
const devices = computed(() => config.value?.devices || [])
const showLogin = ref(false)

// 初始化认证状态
onMounted(async () => {
  initAuth()

  if (isAuthenticated.value) {
    await loadConfig()
  } else {
    showLogin.value = true
  }
})

// 加载配置
const loadConfig = async () => {
  try {
    config.value = await authFetch<Config>('/api/config')
    if (config.value?.mqtt) {
      connect(config.value.mqtt)
    }
  } catch {
    // Token 无效，显示登录
    logout()
    showLogin.value = true
  }
}

// 登录成功
const handleLoginSuccess = async () => {
  showLogin.value = false
  await loadConfig()
}

// 注销
const handleLogout = () => {
  logout()
  config.value = null
  showLogin.value = true
}
</script>

<template>
  <div class="container">
    <LoginModal v-if="showLogin" @success="handleLoginSuccess" />

    <template v-else>
      <header class="header">
        <h1>MQTT 开关控制</h1>
        <div class="header-right">
          <div class="connection-status" :class="{ online: connected }">
            {{ connected ? '已连接' : '未连接' }}
          </div>
          <button class="logout-btn" @click="handleLogout">注销</button>
        </div>
      </header>

      <main class="main">
        <div class="devices-grid">
          <SwitchCard
            v-for="device in devices"
            :key="device.id"
            :device-id="device.id"
            :name="device.name"
          />
        </div>
      </main>
    </template>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #1a1a1a;
  color: #fff;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.header h1 {
  font-size: 1.5rem;
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.connection-status {
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  background: #333;
  color: #999;
}

.connection-status.online {
  background: #1a472a;
  color: #4ade80;
}

.logout-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #444;
  border-radius: 20px;
  background: transparent;
  color: #999;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  border-color: #ef4444;
  color: #ef4444;
}

.devices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;
}
</style>
