const TOKEN_KEY = 'mqtt_switch_token'

const token = ref<string | null>(null)
const isAuthenticated = computed(() => !!token.value)

export function useAuth() {
  // 初始化时从 localStorage 读取
  const initAuth = () => {
    if (import.meta.client) {
      token.value = localStorage.getItem(TOKEN_KEY)
    }
  }

  const login = async (password: string): Promise<boolean> => {
    try {
      const response = await $fetch<{ token: string }>('/api/login', {
        method: 'POST',
        body: { password }
      })

      token.value = response.token
      if (import.meta.client) {
        localStorage.setItem(TOKEN_KEY, response.token)
      }
      return true
    } catch {
      return false
    }
  }

  const logout = () => {
    token.value = null
    if (import.meta.client) {
      localStorage.removeItem(TOKEN_KEY)
    }
  }

  const getToken = () => token.value

  // 带认证的 fetch
  const authFetch = async <T>(url: string, options?: RequestInit): Promise<T> => {
    if (!token.value) {
      throw new Error('未登录')
    }

    const response = await $fetch<T>(url, {
      ...options,
      headers: {
        ...options?.headers,
        Authorization: `Bearer ${token.value}`
      }
    })

    return response
  }

  return {
    isAuthenticated,
    token: readonly(token),
    initAuth,
    login,
    logout,
    getToken,
    authFetch
  }
}
