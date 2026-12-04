import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { BeforeAfterSlider } from './BeforeAfterSlider'

describe('BeforeAfterSlider', () => {
  it('responde a teclado ArrowRight', async () => {
    const user = userEvent.setup()
    render(<BeforeAfterSlider />)

    const slider = screen.getByRole('slider')
    const before = Number(slider.getAttribute('aria-valuenow'))
    slider.focus()
    await user.keyboard('{ArrowRight}')
    const after = Number(slider.getAttribute('aria-valuenow'))
    expect(after).toBeGreaterThan(before)
  })

  it('responde a Home y End', async () => {
    const user = userEvent.setup()
    render(<BeforeAfterSlider />)

    const slider = screen.getByRole('slider')
    slider.focus()
    await user.keyboard('{Home}')
    expect(slider).toHaveAttribute('aria-valuenow', '4')
    await user.keyboard('{End}')
    expect(slider).toHaveAttribute('aria-valuenow', '96')
  })
})
