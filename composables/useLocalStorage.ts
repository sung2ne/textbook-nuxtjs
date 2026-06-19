import { onMounted, ref } from 'vue'

export function useLocalStorage(key: string) {
  const value = ref<string | null>(null)

  onMounted(() => {
    value.value = localStorage.getItem(key)
  })

  return value
}
