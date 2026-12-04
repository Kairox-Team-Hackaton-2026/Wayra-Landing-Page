import { useRef } from 'react'
import { cn } from '../../lib/cn'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type SectionLabelProps = {
  children: string
  className?: string
  withLine?: boolean
  tone?: 'light' | 'dark'
  progress?: MotionValue<number>
}

/** Etiqueta mono (Geist Mono 11 px, tracking 0.08em) como en HolarQ. */
export function SectionLabel({
  children,
  className,
  withLine = true,
  tone = 'light',
  progress,
}: SectionLabelProps) {
  const dark = tone === 'dark'
  const reduced = useReducedMotion()
  const labelRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress: entryProgress } = useScroll({
    target: labelRef,
    offset: ['start 0.9', 'start 0.55'],
  })
  const sweepProgress = progress ?? entryProgress
  const lightPosition = useTransform(sweepProgress, (value) => `${(reduced ? 1 : value) * 100}%`)

  return (
    <div ref={labelRef} className={cn('flex items-center gap-4', className)}>
      <span
        className={cn(
          'font-mono text-[11px] font-normal uppercase tracking-label',
          dark ? 'text-white/70' : 'text-black/55',
        )}
      >
        {children}
      </span>
      {withLine ? (
        <span
          className={cn('relative h-px flex-1 overflow-hidden', dark ? 'bg-white/15' : 'bg-black/10')}
          aria-hidden
        >
          <motion.span
            className="absolute top-1/2 h-4 w-12 -translate-y-1/2 bg-gradient-to-r from-transparent via-glacier-300/70 to-transparent"
            style={{ left: lightPosition, x: '-50%', y: '-50%' }}
          >
            <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glacier-200 shadow-[0_0_8px_2px_rgba(160,231,245,0.8)]" />
          </motion.span>
        </span>
      ) : null}
    </div>
  )
}
