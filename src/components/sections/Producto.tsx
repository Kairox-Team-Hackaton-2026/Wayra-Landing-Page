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

export function Producto() {
  const { content } = useI18n()
  const { producto } = content

  return (
    <section
      id="producto"
      className="scroll-mt-28 overflow-x-clip px-4 pb-24 pt-20 text-white md:px-8 md:pb-36 md:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel tone="dark">{producto.label}</SectionLabel>

        <div className="mx-auto mt-14 flex max-w-3xl flex-col items-center text-center md:mt-20">
          <p className="flex items-center gap-2 text-[15px] text-white/55">
            <span className="h-1.5 w-1.5 rounded-full bg-glacier-400" aria-hidden />
            {producto.eyebrow}
          </p>
          <h2 className="mt-4 text-[2.25rem] font-medium leading-[1.12] tracking-[-0.04em] text-white md:text-[3.5rem] md:leading-[1.1]">
            {producto.titleParts.join(' ')}{' '}
            <span className="rounded-[0.2em] bg-glacier-700 px-[0.22em] py-[0.02em] text-white">
              {producto.titleHighlight}
            </span>
          </h2>
          <p className="mt-6 max-w-[34rem] text-[15px] leading-[1.6] text-white/55 md:text-[17px]">
            {producto.subtitle}
          </p>
        </div>

        <figure className="relative mx-auto mt-14 w-full max-w-6xl md:mt-20">
          <div className="mb-4 flex items-center justify-between px-1">
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-label text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-white/50" aria-hidden />
              {producto.videoTour}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-label text-white/45">
              {producto.videoSlot}
            </span>
          </div>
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
                aria-label={producto.videoSlot}
              />
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
