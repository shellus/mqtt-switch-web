<script setup lang="ts">
const emit = defineEmits<{
  success: []
}>()

const { login } = useAuth()

const password = ref('')
const error = ref('')
const loading = ref(false)

const handleSubmit = async () => {
  if (!password.value.trim()) {
    error.value = '请输入密码'
    return
  }

  loading.value = true
  error.value = ''

  const success = await login(password.value)

  loading.value = false

  if (success) {
    emit('success')
  } else {
    error.value = '密码错误'
    password.value = ''
  }
}
</script>

<template>
  <div class="modal-overlay">
    <div class="modal">
      <h2>登录</h2>
      <p class="hint">请输入密码以访问控制面板</p>

      <form @submit.prevent="handleSubmit" autocomplete="on">
        <!-- 隐藏的用户名字段，让浏览器识别为登录表单 -->
        <input
          type="text"
          name="username"
          autocomplete="username"
          value=""
          style="display: none;"
        />
        <input
          v-model="password"
          type="password"
          name="password"
          placeholder="密码"
          autocomplete="current-password"
          :disabled="loading"
          autofocus
        />

        <p v-if="error" class="error">{{ error }}</p>

        <button type="submit" :disabled="loading">
          {{ loading ? '登录中...' : '登录' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #2a2a2a;
  border-radius: 12px;
  padding: 2rem;
  width: 100%;
  max-width: 320px;
  border: 1px solid #444;
}

h2 {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
}

.hint {
  margin: 0 0 1.5rem;
  font-size: 0.85rem;
  color: #999;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

input {
  padding: 0.75rem 1rem;
  border: 1px solid #444;
  border-radius: 8px;
  background: #1a1a1a;
  color: #fff;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

input:focus {
  border-color: #3b82f6;
}

input:disabled {
  opacity: 0.6;
}

.error {
  margin: 0;
  color: #ef4444;
  font-size: 0.85rem;
}

button {
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 8px;
  background: #3b82f6;
  color: #fff;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

button:hover:not(:disabled) {
  background: #2563eb;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
