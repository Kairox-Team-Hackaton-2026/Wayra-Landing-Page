import type { LanguageOption, Locale } from '../../types'
import { en } from './en'
import { es, type Content } from './es'
import { qu } from './qu'

export type { Content }

export const DEFAULT_LOCALE: Locale = 'es'

export const contents: Record<Locale, Content> = { es, en, qu }

/** Los nombres de idioma se muestran en su propio idioma. */
export const languageOptions: LanguageOption[] = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
  { code: 'qu', label: 'Runasimi' },
]
