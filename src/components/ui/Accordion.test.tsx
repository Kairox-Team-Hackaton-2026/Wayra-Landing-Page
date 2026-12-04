import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { Accordion } from './Accordion'

const items = [
  {
    id: 'a',
    question: '¿De dónde sale la data?',
    answer: 'Desde Open-Meteo y relieve.',
  },
  {
    id: 'b',
    question: '¿Cuánto demora?',
    answer: 'Una fracción de segundo.',
  },
]

describe('Accordion', () => {
  it('expande y colapsa paneles con aria-expanded', async () => {
    const user = userEvent.setup()
    render(<Accordion items={items} />)

    const first = screen.getByRole('button', {
      name: '¿De dónde sale la data?',
    })
    expect(first).toHaveAttribute('aria-expanded', 'false')

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Desde Open-Meteo y relieve.')).toBeVisible()

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'false')

    const second = screen.getByRole('button', { name: '¿Cuánto demora?' })
    await user.click(second)
    expect(second).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Una fracción de segundo.')).toBeVisible()
  })
})
