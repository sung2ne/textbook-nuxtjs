import { describe, it, expect } from 'vitest'
import { useCounter } from '~/composables/useCounter'

describe('useCounter', () => {
  it('초기값이 0이다', () => {
    const { count } = useCounter()
    expect(count.value).toBe(0)
  })

  it('increment 시 1 증가한다', () => {
    const { count, increment } = useCounter()
    increment()
    expect(count.value).toBe(1)
  })
})
