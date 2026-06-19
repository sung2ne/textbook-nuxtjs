export function usePosts() {
  const { data: posts, pending, error } = useFetch('/api/posts')
  return { posts, pending, error }
}
