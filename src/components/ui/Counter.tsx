import { useCountUp } from '../../hooks/useCountUp'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'
import type { MetricItem } from '../../types'

type CounterProps = {
  metric: MetricItem
  className?: string
  tone?: 'light' | 'dark'
}

export function Counter({ metric, className, tone = 'light' }: CounterProps) {
  const { content } = useI18n()
  const { ref, inView } = useInView<HTMLDivElement>()
  const numeric = typeof metric.value === 'number' ? metric.value : null
  const counted = useCountUp({
    end: numeric ?? 0,
    enabled: inView && numeric !== null,
  })

  const shown = numeric !== null ? counted : metric.value
  const display = `${metric.prefix ?? ''}${shown}${metric.suffix ?? ''}`

  return (
    <div
      ref={ref}
      className={cn(
        'rounded-3xl border p-6',
        tone === 'dark'
          ? 'border-white/10 bg-white/[0.04]'
          : 'border-black/10 bg-white shadow-sm',
        className,
      )}
    >
      <p
        className={cn(
          'font-display text-3xl font-medium tracking-heading md:text-4xl',
          tone === 'dark' ? 'text-white' : 'text-black',
        )}
      >
        {metric.pending ? (
          <span className="text-amber-700">{content.ui.pending}</span>
        ) : (
          display
        )}
      </p>
      <p className={cn('mt-3 text-sm', tone === 'dark' ? 'text-white/50' : 'text-black/60')}>
        {metric.label}
      </p>
    </div>
  )
}
