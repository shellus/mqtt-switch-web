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

const { data: config } = await useFetch<Config>('/api/config')

const devices = computed(() => config.value?.devices || [])

onMounted(() => {
  if (config.value?.mqtt) {
    connect(config.value.mqtt)
  }
})
</script>

<template>
  <div class="container">
    <header class="header">
      <h1>MQTT 开关控制</h1>
      <div class="connection-status" :class="{ online: connected }">
        {{ connected ? '已连接' : '未连接' }}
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

.devices-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 1rem;
}
</style>
