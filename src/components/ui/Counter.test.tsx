import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Counter } from './Counter'

vi.stubGlobal(
  'IntersectionObserver',
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
)

describe('Counter', () => {
  it('muestra la etiqueta de la métrica', () => {
    render(
      <Counter
        metric={{
          id: 'delta',
          label: 'Diferencia en pocos kilómetros',
          value: 30,
          prefix: '+',
          suffix: ' °C',
        }}
      />,
    )

    expect(
      screen.getByText('Diferencia en pocos kilómetros'),
    ).toBeInTheDocument()
  })

  it('muestra PENDIENTE cuando la métrica está pendiente', () => {
    render(
      <Counter
        metric={{
          id: 'score',
          label: 'Puntaje',
          value: 0,
          pending: true,
        }}
      />,
    )

    expect(screen.getByText('PENDIENTE')).toBeInTheDocument()
  })
})
