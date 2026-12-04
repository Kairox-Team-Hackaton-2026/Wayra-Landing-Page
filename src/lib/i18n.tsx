import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { contents, DEFAULT_LOCALE, type Content } from '../data/locales'
import type { Locale } from '../types'
import { LOCALE_STORAGE_KEY } from './constants'

type I18nValue = {
  locale: Locale
  content: Content
  setLocale: (locale: Locale) => void
}

export const I18nContext = createContext<I18nValue>({
  locale: DEFAULT_LOCALE,
  content: contents[DEFAULT_LOCALE],
  setLocale: () => {},
})

function isLocale(value: string | null): value is Locale {
  return value === 'es' || value === 'en' || value === 'qu'
}

function readStoredLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    return isLocale(stored) ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

function setMeta(selector: string, value: string) {
  document.querySelector(selector)?.setAttribute('content', value)
}

function applyDocumentMeta({ meta }: Content) {
  document.documentElement.lang = meta.lang
  document.title = meta.title
  setMeta('meta[name="description"]', meta.description)
  setMeta('meta[property="og:title"]', meta.title)
  setMeta('meta[property="og:description"]', meta.description)
  setMeta('meta[property="og:locale"]', meta.ogLocale)
  setMeta('meta[name="twitter:title"]', meta.title)
  setMeta('meta[name="twitter:description"]', meta.description)
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale)
  const content = contents[locale]

  useEffect(() => {
    applyDocumentMeta(content)
  }, [content])

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      /* almacenamiento no disponible: el idioma solo dura la sesión */
    }
  }, [])

  const value = useMemo(
    () => ({ locale, content, setLocale }),
    [locale, content, setLocale],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}
