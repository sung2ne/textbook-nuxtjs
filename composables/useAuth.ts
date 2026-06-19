export function useAuth() {
  const authStore = useAuthStore()

  async function login(email: string, password: string) {
    const userData = await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email, password }
    })
    authStore.login(userData)
  }

  async function logout() {
    await $fetch('/api/auth/logout', { method: 'POST' })
    authStore.logout()
  }

  return { login, logout }
}
