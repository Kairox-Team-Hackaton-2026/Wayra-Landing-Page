import { useEffect, useState } from 'react'
import { brand } from '../../data/brand'
import { sectionIds } from '../../data/navigation'
import { useActiveSection } from '../../hooks/useActiveSection'
import { cn } from '../../lib/cn'
import { DEMO_ANCHOR } from '../../lib/constants'
import { useI18n } from '../../lib/i18n'
import { Button } from '../ui/Button'
import { LanguageSelect } from '../ui/LanguageSelect'

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden
    >
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" />
      ) : (
        <path d="M4 8h16M4 16h16" />
      )}
    </svg>
  )
}

export function Navbar() {
  const { content } = useI18n()
  const activeId = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const { items, cta } = content.nav
  const activeNavId =
    activeId === 'tesis' || activeId === 'asistente' || activeId === 'campo'
      ? 'producto'
      : activeId

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
      <nav
        aria-label={content.ui.mainNavLabel}
        className={cn(
          'pointer-events-auto mx-auto grid h-16 max-w-[1080px] grid-cols-[1fr_auto] items-center gap-3 rounded-nav border-[0.8px] border-black/5 pl-4 pr-2 shadow-sm backdrop-blur-2xl transition-colors lg:grid-cols-[1fr_auto_1fr]',
          scrolled ? 'bg-white/90' : 'bg-white/75',
        )}
      >
        <a
          href="#top"
          className="justify-self-start font-display text-base font-semibold tracking-heading text-black"
        >
          [ {brand.product} ]
        </a>

        <ul className="hidden items-center lg:flex">
          {items.map((item) => {
            const active = activeNavId === item.id
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={active ? 'true' : undefined}
                  className={cn(
                    'group relative block px-3.5 py-1.5 text-sm tracking-heading transition-colors xl:px-4',
                    active ? 'text-black' : 'text-black/60 hover:text-black focus-visible:text-black',
                  )}
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-1/2 -translate-y-1/2 translate-x-2 font-mono text-sm text-black/45 opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  >
                    [
                  </span>
                  {item.label}
                  <span
                    aria-hidden
                    className="absolute right-0 top-1/2 -translate-y-1/2 -translate-x-2 font-mono text-sm text-black/45 opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  >
                    ]
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center justify-self-end gap-1">
          <LanguageSelect />
          <Button
            href={DEMO_ANCHOR}
            variant="solid"
            className="hidden sm:inline-flex"
          >
            {cta}
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-btn text-black transition-colors hover:bg-black/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">
              {open ? content.ui.closeMenu : content.ui.openMenu}
            </span>
            <MenuIcon open={open} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="pointer-events-auto mx-auto mt-2 max-w-[1080px] overflow-hidden rounded-nav border-[0.8px] border-black/5 bg-white/95 p-3 shadow-lg backdrop-blur-2xl lg:hidden"
      >
        <ul className="flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={activeNavId === item.id ? 'true' : undefined}
                className={cn(
                  'block rounded-btn px-4 py-3 text-[15px] tracking-heading',
                  activeId === item.id
                    ? 'bg-black/[0.04] text-black'
                    : 'text-black/60',
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <Button
          href={DEMO_ANCHOR}
          variant="solid"
          className="mt-2 w-full sm:hidden"
          onClick={() => setOpen(false)}
        >
          {cta}
        </Button>
      </div>
    </header>
  )
}
