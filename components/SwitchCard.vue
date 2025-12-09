<script setup lang="ts">
interface Props {
  deviceId: string
  name: string
}

const props = defineProps<Props>()

const { toggleDevice, getDeviceState, connected } = useMqtt()
const state = getDeviceState(props.deviceId)

const isOn = computed(() => state.value === '1')
const isPending = computed(() => state.value === 'pending')

const handleClick = () => {
  if (!isPending.value && connected.value) {
    toggleDevice(props.deviceId)
  }
}
</script>

<template>
  <div
    class="switch-card"
    :class="{
      'switch-on': isOn,
      'switch-off': !isOn && !isPending,
      'switch-pending': isPending
    }"
    @click="handleClick"
  >
    <div class="switch-icon">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
        <line x1="12" y1="2" x2="12" y2="12" />
      </svg>
    </div>
    <div class="switch-name">{{ name }}</div>
    <div class="switch-status">
      <span v-if="isPending">切换中...</span>
      <span v-else-if="isOn">开启</span>
      <span v-else>关闭</span>
    </div>
    <div v-if="isPending" class="switch-progress" />
  </div>
</template>

<style scoped>
.switch-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  border-radius: 12px;
  background: #2a2a2a;
  cursor: pointer;
  transition: all 0.2s ease;
  overflow: hidden;
  min-width: 120px;
}

.switch-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.switch-on {
  background: linear-gradient(135deg, #1a472a 0%, #2d5a3d 100%);
  border: 1px solid #4ade80;
}

.switch-on .switch-icon {
  color: #4ade80;
}

.switch-off {
  background: #2a2a2a;
  border: 1px solid #444;
}

.switch-off .switch-icon {
  color: #666;
}

.switch-pending {
  background: #2a2a2a;
  border: 1px solid #3b82f6;
}

.switch-pending .switch-icon {
  color: #3b82f6;
  animation: pulse 1s infinite;
}

.switch-icon {
  margin-bottom: 0.5rem;
}

.switch-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: #fff;
  margin-bottom: 0.25rem;
}

.switch-status {
  font-size: 0.75rem;
  color: #999;
}

.switch-on .switch-status {
  color: #4ade80;
}

.switch-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: #3b82f6;
  animation: progress 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

@keyframes progress {
  0% { width: 0; }
  50% { width: 100%; }
  100% { width: 0; }
}
</style>
