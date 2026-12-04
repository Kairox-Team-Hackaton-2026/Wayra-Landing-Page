import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { LOCALE_STORAGE_KEY } from '../../lib/constants'
import { I18nProvider } from '../../lib/i18n'
import { LanguageSelect } from './LanguageSelect'

function setup() {
  return render(
    <I18nProvider>
      <LanguageSelect />
    </I18nProvider>,
  )
}

describe('LanguageSelect', () => {
  beforeEach(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, 'es')
  })

  it('abre la lista y marca el idioma actual', async () => {
    const user = userEvent.setup()
    setup()

    await user.click(screen.getByRole('button', { name: /idioma/i }))

    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /español/i })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('cambia a inglés, actualiza <html lang> y persiste', async () => {
    const user = userEvent.setup()
    setup()

    await user.click(screen.getByRole('button', { name: /idioma/i }))
    await user.click(screen.getByRole('option', { name: /english/i }))

    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('en')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })

  it('se opera con teclado y Escape cierra', async () => {
    const user = userEvent.setup()
    setup()

    const trigger = screen.getByRole('button', { name: /idioma/i })
    trigger.focus()
    await user.keyboard('{ArrowDown}')
    expect(screen.getByRole('listbox')).toBeInTheDocument()

    await user.keyboard('{ArrowDown}{Enter}')
    expect(document.documentElement.lang).toBe('en')

    await user.keyboard('{ArrowDown}')
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
  })
})
