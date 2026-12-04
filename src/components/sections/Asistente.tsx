import { useEffect } from 'react'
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

function PointVisual({ id }: { id: string }) {
  const frame = 'mb-4 flex h-12 items-center'

  if (id === 'fundamento') {
    return (
      <div aria-hidden className={frame}>
        <svg viewBox="0 0 76 44" className="h-11 w-[76px] text-glacier-300/75" fill="none">
          <path d="M3 23c8-14 17-14 25 0s17 14 25 0 14-14 20-4" stroke="currentColor" />
          <path d="M3 29c8-14 17-14 25 0s17 14 25 0 14-14 20-4" stroke="currentColor" opacity=".58" />
          <path d="M7 16c7-10 14-10 21 0s14 10 21 0 14-10 21-3" stroke="currentColor" opacity=".38" />
          <circle cx="38" cy="22" r="2.5" fill="#a0e7f5" />
        </svg>
      </div>
    )
  }

  if (id === 'contexto') {
    return (
      <div aria-hidden className={frame}>
        <svg viewBox="0 0 92 44" className="h-11 w-[92px] text-glacier-300/80" fill="none">
          <path d="M3 36h86" stroke="currentColor" opacity=".25" />
          <path d="m4 34 15-3 13-13 10 7 14-18 12 14 10-5 10 10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="56" cy="7" r="2.5" fill="#a0e7f5" />
          <circle cx="56" cy="7" r="5.5" stroke="currentColor" opacity=".35" />
        </svg>
      </div>
    )
  }

  return (
    <div aria-hidden className={frame}>
      <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-wide text-glacier-200">
        <span>04:30</span>
        <span className="relative h-px w-14 bg-white/20">
          <span className="absolute left-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-glacier-300 shadow-[0_0_7px_2px_rgba(160,231,245,0.6)]" />
          <span className="absolute right-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-glacier-300" />
        </span>
        <span>07:00</span>
      </div>
    </div>
  )
}

export function Asistente() {
  const { content } = useI18n()
  const { asistente } = content
  const name = asistente.name.replace(/\.$/, '')

  useEffect(() => {
    window.dispatchEvent(new Event('scroll'))
  }, [])

  return (
    <section
      id="asistente"
      className="scroll-mt-28 overflow-x-clip px-4 pb-24 pt-20 text-white md:px-8 md:pb-40 md:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel tone="dark">{asistente.label}</SectionLabel>

        <div className="mx-auto mt-16 flex max-w-4xl flex-col items-center text-center md:mt-20">
          <p className="text-[15px] text-white/55">{asistente.eyebrow}</p>
          <h2 className="mt-5 flex items-end gap-[0.06em] text-[5.5rem] font-medium leading-[0.9] tracking-[-0.06em] text-white sm:text-[8rem] md:text-[11rem]">
            {name}
            <span
              aria-hidden
              className="mb-[0.12em] h-[0.16em] w-[0.16em] shrink-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,#d9f0f5,#4aadc4_45%,#245e72)] shadow-[0_0_0.45em_rgba(74,173,196,0.65)]"
            />
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/70 md:text-[17px]">
            {asistente.subtitle}
          </p>
        </div>

        <figure className="relative mx-auto mt-14 w-full max-w-5xl md:mt-16">
          <div className="relative">
            <span className="pointer-events-none absolute inset-0" aria-hidden>
              <Corner className="-left-2.5 -top-2.5" />
              <Corner className="-right-2.5 -top-2.5 rotate-90" />
              <Corner className="-bottom-2.5 -left-2.5 -rotate-90" />
              <Corner className="-bottom-2.5 -right-2.5 rotate-180" />
            </span>
            <div className="rounded-[20px] bg-white/[0.06] p-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_100px_-20px_rgba(0,0,0,0.7)] md:rounded-[32px] md:p-2">
              <div
                className="relative aspect-video w-full overflow-hidden rounded-[14px] bg-[#0A0A0E] md:rounded-[24px]"
                role="img"
                aria-label={asistente.mediaSlot}
              />
            </div>
          </div>
        </figure>

        <ul className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {asistente.points.map((point) => (
            <li
              key={point.id}
              className="relative isolate overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-br from-white/[0.055] via-white/[0.035] to-white/[0.02] p-5 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-[border-color,background-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-glacier-300/35 hover:bg-white/[0.055] hover:shadow-[0_18px_48px_-24px_rgba(30,130,160,0.24),inset_0_1px_0_rgba(255,255,255,0.14)] focus-within:border-glacier-300/35 motion-reduce:transform-none before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-[radial-gradient(ellipse_at_top_right,rgba(160,231,245,0.15),transparent_34%),radial-gradient(ellipse_at_bottom_left,rgba(160,231,245,0.12),transparent_32%),radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.08),transparent_28%)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] md:p-6"
            >
              <PointVisual id={point.id} />
              <h3 className="text-lg font-medium tracking-heading text-white md:text-xl">
                {point.title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/65">
                {point.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
