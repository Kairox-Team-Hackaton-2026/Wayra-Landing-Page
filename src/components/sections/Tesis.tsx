import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'
import { SectionLabel } from '../ui/SectionLabel'

function Corner({ className }: { className: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      className={`absolute text-white/35 ${className}`}
      aria-hidden
    >
      <path d="M0.5 13.5 V0.5 H13.5" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function Tesis() {
  const reduced = useReducedMotion()
  const { content } = useI18n()
  const { tesis, producto } = content
  const steps = producto.tabs
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const current = steps[active]

  useEffect(() => {
    window.dispatchEvent(new Event('scroll'))
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const update = () => {
      if (reduced || window.innerWidth < 1024) return
      const rect = section.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(scrollable, 0))
      const next = scrollable > 0 ? passed / scrollable : 0
      setProgress(next)
      setActive(Math.min(steps.length - 1, Math.floor(next * steps.length)))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [reduced, steps.length])

  return (
    <section
      id="tesis"
      ref={sectionRef}
      className={cn('relative text-white', reduced ? 'px-4 py-20 md:px-8' : 'lg:h-[300svh]')}
    >
      <div
        className={cn(
          'mx-auto w-full max-w-6xl px-4 py-20 md:px-8',
          !reduced && 'lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center',
        )}
      >
        <div className="grid w-full items-stretch gap-12 lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-16">
        <div>
          <SectionLabel tone="dark">{tesis.label}</SectionLabel>
          <p className="mt-8 text-[15px] text-white/55">{tesis.eyebrow}</p>
          <h2 className="mt-4 max-w-xl text-[2rem] font-medium leading-[1.14] tracking-[-0.04em] text-white md:text-[2.75rem]">
            {tesis.titleLead} <span className="text-white/40">{tesis.titleDim}</span>
          </h2>

          <div className="relative mt-10 pl-5 lg:pl-6">
            <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
            <span
              aria-hidden
              className="absolute left-0 top-0 w-px origin-top bg-white transition-transform duration-300"
              style={{
                height: '100%',
                transform: `scaleY(${Math.max(0.08, progress || (active + 1) / steps.length)})`,
              }}
            />
            {steps.map((step, index) => {
              const selected = index === active
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setActive(index)
                    setProgress((index + 1) / steps.length)
                  }}
                  aria-current={selected ? 'true' : undefined}
                  className={cn(
                    'block w-full py-3 text-left transition-opacity duration-300 lg:py-4',
                    selected ? 'opacity-100' : 'opacity-40 hover:opacity-70',
                  )}
                >
                  <span className="flex items-center gap-3 text-[13px]">
                    <span className="font-mono text-[11px] uppercase tracking-label text-white/50">
                      {step.index}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 transition-colors duration-300',
                        selected ? 'bg-white text-black' : 'bg-white/10 text-white/70',
                      )}
                    >
                      {step.label}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'mt-3 block font-medium leading-[1.18] tracking-[-0.035em] transition-[font-size,color] duration-300',
                      selected ? 'text-[1.6rem] text-white md:text-[1.9rem]' : 'text-lg text-white/45',
                    )}
                  >
                    {step.title}
                  </span>
                  {selected ? (
                    <span className="mt-2 block max-w-md text-[15px] leading-relaxed text-white/55">
                      {step.description}
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>

        <figure className="relative flex h-full flex-col">
          <div className="mb-4 flex items-center justify-between px-1">
            <span className="font-mono text-[11px] uppercase tracking-label text-white/45">
              {current?.index} {current?.label}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-label text-white/45">
              {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
            </span>
          </div>
          <div className="relative flex flex-1 flex-col">
            <span className="pointer-events-none absolute inset-0" aria-hidden>
              <Corner className="-left-2.5 -top-2.5" />
              <Corner className="-right-2.5 -top-2.5 rotate-90" />
              <Corner className="-bottom-2.5 -left-2.5 -rotate-90" />
              <Corner className="-bottom-2.5 -right-2.5 rotate-180" />
            </span>
            <div className="flex flex-1 flex-col rounded-[20px] bg-white/[0.06] p-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_80px_-24px_rgba(0,0,0,0.7)] md:rounded-[32px] md:p-2">
              <div
                className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[14px] bg-[#0A0A0E] md:rounded-[24px] lg:aspect-auto lg:min-h-full"
                role="img"
                aria-label={producto.videoSlot}
              />
            </div>
          </div>
        </figure>
        </div>
      </div>
    </section>
  )
}
