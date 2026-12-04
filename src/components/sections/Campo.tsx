import { useEffect } from 'react'
import { useI18n } from '../../lib/i18n'
import { SectionLabel } from '../ui/SectionLabel'

export function Campo() {
  const { content } = useI18n()
  const { campo } = content

  useEffect(() => {
    window.dispatchEvent(new Event('scroll'))
  }, [])

  return (
    <section
      id="campo"
      className="scroll-mt-28 overflow-x-clip px-4 pb-24 pt-20 text-white md:px-8 md:pb-40 md:pt-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel tone="dark">{campo.label}</SectionLabel>

        <div className="mx-auto mt-16 flex max-w-3xl flex-col items-center text-center md:mt-20">
          <p className="text-[15px] text-white/55">{campo.eyebrow}</p>
          <h2 className="mt-5 text-[2.6rem] font-medium leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl md:text-[4.5rem]">
            {campo.titleLead}{' '}
            <span className="text-white/40">{campo.titleDim}</span>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/60 md:text-[17px]">
            {campo.subtitle}
          </p>
        </div>

        <div className="relative mt-16 md:mt-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-10 bottom-24 opacity-80"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 72%)',
            }}
          />

          <ul className="relative grid justify-items-center gap-12 sm:grid-cols-3 sm:items-end sm:gap-6 lg:gap-10">
            {campo.cases.map((item, index) => (
              <li key={item.id} className="w-full max-w-[260px]">
                <div className="rounded-[2.4rem] border border-white/12 bg-[#141418] p-2 shadow-[0_40px_90px_-36px_rgba(0,0,0,0.85)]">
                  <div
                    className="relative aspect-[9/19.5] overflow-hidden rounded-[1.9rem] bg-[#0A0A0E]"
                    role="img"
                    aria-label={`${campo.imagePlaceholder}: ${item.title}`}
                  >
                    <span
                      aria-hidden
                      className="absolute left-1/2 top-2.5 h-4 w-16 -translate-x-1/2 rounded-full bg-black"
                    />
                  </div>
                </div>
                <p className="mt-6 text-center font-mono text-[11px] tracking-label text-white/35">
                  /{String(index + 1).padStart(2, '0')}
                </p>
                <p className="mt-2 text-center text-sm text-white/75">{item.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
