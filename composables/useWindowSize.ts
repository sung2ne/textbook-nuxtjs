export function useWindowSize() {
  const width = ref(0)
  const height = ref(0)

  onMounted(() => {
    // onMounted는 클라이언트에서만 실행됩니다.
    width.value = window.innerWidth
    height.value = window.innerHeight
  })

  return { width, height }
}
