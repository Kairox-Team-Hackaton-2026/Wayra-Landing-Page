import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { languageOptions } from '../../data/locales'
import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'
import type { Locale } from '../../types'

type LanguageSelectProps = {
  className?: string
}

function GlobeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function LanguageSelect({ className }: LanguageSelectProps) {
  const { locale, setLocale, content } = useI18n()
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const listId = useId()

  const currentIndex = Math.max(
    0,
    languageOptions.findIndex((option) => option.code === locale),
  )

  const openList = useCallback(() => {
    setActiveIndex(currentIndex)
    setOpen(true)
  }, [currentIndex])

  const closeList = useCallback((returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }, [])

  const choose = useCallback(
    (code: Locale) => {
      setLocale(code)
      closeList(true)
    },
    [closeList, setLocale],
  )

  useEffect(() => {
    if (!open) return
    listRef.current?.focus()

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      openList()
    }
  }

  const onListKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const last = languageOptions.length - 1

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        setActiveIndex((index) => (index >= last ? 0 : index + 1))
        break
      case 'ArrowUp':
        event.preventDefault()
        setActiveIndex((index) => (index <= 0 ? last : index - 1))
        break
      case 'Home':
        event.preventDefault()
        setActiveIndex(0)
        break
      case 'End':
        event.preventDefault()
        setActiveIndex(last)
        break
      case 'Enter':
      case ' ': {
        event.preventDefault()
        const option = languageOptions[activeIndex]
        if (option) choose(option.code)
        break
      }
      case 'Escape':
        event.preventDefault()
        closeList(true)
        break
      case 'Tab':
        setOpen(false)
        break
      default:
    }
  }

  const activeOption = languageOptions[activeIndex]

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={content.ui.changeLanguage}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? closeList(false) : openList())}
        onKeyDown={onTriggerKeyDown}
        className={cn(
          'flex h-9 w-9 items-center justify-center rounded-full text-black/60 transition-colors hover:bg-black/5 hover:text-black',
          open && 'bg-black/5 text-black',
        )}
      >
        <GlobeIcon />
      </button>

      {open ? (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-label={content.ui.changeLanguage}
          aria-activedescendant={
            activeOption ? `${listId}-${activeOption.code}` : undefined
          }
          onKeyDown={onListKeyDown}
          className="absolute right-0 top-full z-10 mt-2 min-w-[140px] origin-top-right animate-pop-in overflow-hidden rounded-btn border border-black/10 bg-white py-1 shadow-lg outline-none"
        >
          {languageOptions.map((option, index) => {
            const selected = option.code === locale
            return (
              <li
                key={option.code}
                id={`${listId}-${option.code}`}
                role="option"
                aria-selected={selected}
                onClick={() => choose(option.code)}
                onMouseEnter={() => setActiveIndex(index)}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-sm tracking-[-0.03em] text-black/80 transition-colors',
                  index === activeIndex && 'bg-black/[0.04]',
                )}
              >
                {option.label}
                {selected ? (
                  <span className="text-glacier-600">
                    <CheckIcon />
                  </span>
                ) : null}
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
