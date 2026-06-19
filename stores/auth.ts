import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<{ id: number; name: string } | null>(null)
  const isLoggedIn = computed(() => user.value !== null)

  function login(userData: { id: number; name: string }) {
    user.value = userData
  }

  function logout() {
    user.value = null
  }

  return { user, isLoggedIn, login, logout }
})
