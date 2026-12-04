import { describe, expect, it } from 'vitest'
import { contents } from '.'

function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape)
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [
        key,
        shape(item),
      ]),
    )
  }
  return typeof value
}

describe('locales', () => {
  it('es, en y qu tienen la misma estructura de claves', () => {
    expect(shape(contents.en)).toEqual(shape(contents.es))
    expect(shape(contents.qu)).toEqual(shape(contents.es))
  })

  it('cada idioma declara su propio código', () => {
    expect(contents.es.meta.lang).toBe('es')
    expect(contents.en.meta.lang).toBe('en')
    expect(contents.qu.meta.lang).toBe('qu')
  })
})
