import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'
import { SectionLabel } from '../ui/SectionLabel'
import { TerritoryMap } from '../visuals/TerritoryMap'

const DARK = '#0A0A0E'
const GLACIER = '#2f91a8'
const LATE = '#FF4444'

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function TimelineDot({
  index,
  total,
  progress,
  reduced,
  color,
  glow,
}: {
  index: number
  total: number
  progress: MotionValue<number>
  reduced: boolean
  color: string
  glow: string
}) {
  const opacity = useTransform(progress, (value) => {
    if (reduced) return 1
    const start = index / total
    const end = (index + 0.42) / total
    return clamp01((value - start) / (end - start))
  })
  const scale = useTransform(opacity, [0, 1], [0.6, 1])

  return (
    <motion.span
      aria-hidden
      className="absolute left-0 top-[1px] h-[11px] w-[11px] rounded-full md:top-0"
      style={{ opacity, scale, background: color, boxShadow: glow }}
    />
  )
}

function TimelineStep({
  index,
  total,
  progress,
  reduced,
  children,
}: {
  index: number
  total: number
  progress: MotionValue<number>
  reduced: boolean
  children: ReactNode
}) {
  const opacity = useTransform(progress, (value) => {
    if (reduced) return 1
    const start = Math.max(0, index / total - 0.08)
    const end = (index + 0.5) / total
    return 0.32 + 0.68 * clamp01((value - start) / (end - start))
  })

  return <motion.div style={{ opacity }}>{children}</motion.div>
}

function RevealWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
  reduced: boolean
}) {
  const opacity = useTransform(progress, (value) => {
    if (reduced) return 1
    const start = index / total
    const end = (index + 0.65) / total
    const t = Math.min(1, Math.max(0, (value - start) / (end - start)))
    return 0.14 + t * 0.86
  })

  return (
    <motion.span style={{ opacity }} className="inline-block whitespace-pre">
      {word}
      {index < total - 1 ? ' ' : ''}
    </motion.span>
  )
}

export function Manifiesto() {
  const reduced = useReducedMotion()
  const { content } = useI18n()
  const { manifiesto } = content
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const timelineRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.9', 'end 0.45'],
  })
  const labelProgress = useTransform(scrollYProgress, (value) => (reduced ? 1 : value))
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.95', 'start 0.22'],
  })
  const clipX = useTransform(timelineProgress, (value) => {
    const hidden = (1 - (reduced ? 1 : value)) * 100
    return `inset(0 ${hidden}% 0 0)`
  })
  const clipY = useTransform(timelineProgress, (value) => {
    const hidden = (1 - (reduced ? 1 : value)) * 100
    return `inset(0 0 ${hidden}% 0)`
  })

  const words = `${manifiesto.lead} ${manifiesto.highlight} ${manifiesto.closing}`.split(' ')
  const cueIndex = Math.max(0, manifiesto.beats.findIndex((beat) => beat.accent) - 1)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const update = () => {
      const rect = section.getBoundingClientRect()
      const campo = document.getElementById('campo')
      const asistente = document.getElementById('asistente')
      const tesis = document.getElementById('tesis')
      const producto = document.getElementById('producto')
      const edge = campo ?? asistente ?? tesis ?? producto
      const bottom = edge ? edge.getBoundingClientRect().bottom : rect.bottom
      const vh = window.innerHeight
      const enter = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (vh * 0.4)))
      const leave = Math.min(1, Math.max(0, (bottom - vh * 0.2) / (vh * 0.55)))
      const amount = Math.min(enter, leave)
      document.documentElement.style.setProperty('--dark', amount.toFixed(3))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.documentElement.style.setProperty('--dark', '0')
    }
  }, [])

  return (
    <section
      id="manifiesto"
      ref={sectionRef}
      className="scroll-mt-28 overflow-x-clip px-4 pb-16 pt-32 text-white md:px-8 md:pb-28 md:pt-48"
    >
      <div className="mx-auto max-w-6xl">
        <SectionLabel tone="dark" progress={labelProgress}>
          {manifiesto.label}
        </SectionLabel>

        <div className="mt-14 grid items-center gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-14">
          <p
            ref={textRef}
            className="text-[2.15rem] font-light leading-[1.08] tracking-[-0.045em] sm:text-[2.6rem] lg:text-[2.7rem] xl:text-[3.15rem]"
          >
          <span className="sr-only">
            {manifiesto.lead} {manifiesto.highlight} {manifiesto.closing}
          </span>
          <span aria-hidden>
            {words.map((word, index) => (
              <RevealWord
                key={`${word}-${index}`}
                word={word}
                index={index}
                total={words.length}
                progress={scrollYProgress}
                reduced={reduced}
              />
            ))}
            </span>
          </p>
          <TerritoryMap label={manifiesto.mapLabel} count={manifiesto.mapCount} />
        </div>

        <ol
          ref={timelineRef}
          className="relative mt-24 grid gap-10 md:mt-32 md:grid-cols-4 md:gap-8"
        >
          <span
            aria-hidden
            className="absolute bottom-2 left-[5px] top-2 w-px bg-white/10 md:bottom-auto md:left-0 md:right-8 md:top-[5px] md:h-px md:w-auto"
          />
          <motion.span
            aria-hidden
            style={{ clipPath: clipY }}
            className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-white/70 from-0% via-white/70 via-[66%] to-[#FF4444] md:hidden"
          />
          <motion.span
            aria-hidden
            style={{ clipPath: clipX }}
            className="absolute left-0 right-8 top-[5px] hidden h-px bg-gradient-to-r from-white/70 from-0% via-white/70 via-[66%] to-[#FF4444] md:block"
          />

          {manifiesto.beats.map((beat, index) => {
            const late = beat.accent === true
            const dot = late ? LATE : index === 0 ? GLACIER : '#ffffff'
            const glow = late
              ? '0 0 0 4px rgba(255,68,68,0.15), 0 0 14px rgba(255,68,68,0.6)'
              : index === 0
                ? '0 0 0 4px rgba(47,145,168,0.18), 0 0 14px rgba(47,145,168,0.55)'
                : 'none'

            return (
              <li key={beat.id} className="relative pl-8 md:pl-0 md:pt-10">
                <span
                  aria-hidden
                  className="absolute left-0 top-[1px] h-[11px] w-[11px] rounded-full ring-1 ring-inset ring-white/25 md:top-0"
                  style={{ background: DARK }}
                />
                <TimelineDot
                  index={index}
                  total={manifiesto.beats.length}
                  progress={timelineProgress}
                  reduced={reduced}
                  color={dot}
                  glow={glow}
                />
                <TimelineStep
                  index={index}
                  total={manifiesto.beats.length}
                  progress={timelineProgress}
                  reduced={reduced}
                >
                  <div
                    className={cn(
                      late &&
                        'md:-mt-2 md:rounded-2xl md:border md:border-[#FF4444]/20 md:bg-[#FF4444]/[0.045] md:px-4 md:pb-4 md:pt-3',
                    )}
                  >
                  <p
                    aria-hidden
                    className={cn(
                      'mb-3 font-mono text-[11px] tracking-[0.16em]',
                      late ? 'text-[#FF8A8A]/70' : 'text-white/40',
                    )}
                  >
                    {String(index + 1).padStart(2, '0')}
                    <span className="ml-2 inline-block h-px w-7 bg-current align-middle opacity-50" />
                  </p>
                  <p
                    className={cn(
                      'text-[19px] leading-snug tracking-[-0.02em] md:text-[21px]',
                      late ? 'text-[#FF8A8A]' : 'text-white',
                    )}
                  >
                    {beat.title}
                  </p>
                  <p
                    className={cn(
                      'mt-2 max-w-[28ch] text-[15px] leading-relaxed tracking-[-0.01em]',
                      late ? 'text-[#FFB0B0]/85' : 'text-white/70',
                    )}
                  >
                    {beat.description}
                  </p>
                  {index === cueIndex ? (
                    <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-glacier-500/15 py-1 pl-2.5 pr-3 text-[13px] text-glacier-300">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-glacier-400" />
                      {manifiesto.cue}
                    </span>
                  ) : null}
                  </div>
                </TimelineStep>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
