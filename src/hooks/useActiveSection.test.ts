import { renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useActiveSection } from './useActiveSection'

vi.stubGlobal(
  'IntersectionObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

describe('useActiveSection', () => {
  it('inicia con la primera sección', () => {
    document.body.innerHTML =
      '<section id="manifiesto"></section><section id="producto"></section>'

    const { result } = renderHook(() =>
      useActiveSection(['manifiesto', 'producto']),
    )

    expect(result.current).toBe('manifiesto')
  })
})
