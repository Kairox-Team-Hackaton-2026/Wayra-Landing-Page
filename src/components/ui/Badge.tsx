import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type BadgeProps = {
  children: ReactNode
  className?: string
  tone?: 'default' | 'accent' | 'pending'
}

export function Badge({
  children,
  className,
  tone = 'default',
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]',
        tone === 'default' && 'bg-ink-50 text-ink-600 ring-1 ring-black/10',
        tone === 'accent' &&
          'bg-glacier-50 text-glacier-800 ring-1 ring-glacier-200',
        tone === 'pending' &&
          'bg-amber-50 text-amber-800 ring-1 ring-amber-200',
        className,
      )}
    >
      {children}
    </span>
  )
}
