import {
  useCallback,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react'
import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'

type BeforeAfterSliderProps = {
  className?: string
}

export function BeforeAfterSlider({ className }: BeforeAfterSliderProps) {
  const { content } = useI18n()
  const { slider } = content.tesis
  const id = useId()
  const trackRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(52)

  const updateFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(96, Math.max(4, next)))
  }, [])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    updateFromClientX(event.clientX)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    updateFromClientX(event.clientX)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setPosition((value) => Math.max(4, value - 3))
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setPosition((value) => Math.min(96, value + 3))
    }
    if (event.key === 'Home') {
      event.preventDefault()
      setPosition(4)
    }
    if (event.key === 'End') {
      event.preventDefault()
      setPosition(96)
    }
  }

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-label text-black/55">
        <span>{slider.beforeLabel}</span>
        <span>{slider.afterLabel}</span>
      </div>

      <div
        ref={trackRef}
        className="relative aspect-[16/10] touch-none overflow-hidden rounded-3xl border border-black/10 bg-ink-50"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        role="slider"
        tabIndex={0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-labelledby={`${id}-label`}
        onKeyDown={onKeyDown}
      >
        <span id={`${id}-label`} className="sr-only">
          {slider.ariaLabel}
        </span>

        {/* Zonas vacías para las imágenes reales */}
        <div className="absolute inset-0 bg-gradient-to-br from-ink-100 via-ink-50 to-white">
          <div className="absolute inset-0 grid place-items-center">
            <p className="text-sm text-black/55">{slider.beforePlaceholder}</p>
          </div>
          <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,rgba(0,0,0,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:18%_18%]" />
        </div>

        <div
          className="absolute inset-0 bg-gradient-to-br from-glacier-100 via-white to-glacier-50"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <div className="absolute inset-0 grid place-items-center">
            <p className="text-sm text-glacier-800/80">{slider.afterPlaceholder}</p>
          </div>
          <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(to_right,rgba(39,116,140,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(39,116,140,0.2)_1px,transparent_1px)] [background-size:6%_6%]" />
        </div>

        <div
          className="absolute inset-y-0 z-10 w-0.5 bg-black/70"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-black shadow-sm">
            <span aria-hidden className="text-xs">
              ↔
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
