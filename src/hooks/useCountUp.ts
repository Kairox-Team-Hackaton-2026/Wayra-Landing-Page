import { useEffect, useState } from 'react'
import { useReducedMotion } from './useReducedMotion'

type Options = {
  end: number
  duration?: number
  enabled?: boolean
}

export function useCountUp({ end, duration = 1200, enabled = true }: Options) {
  const reduced = useReducedMotion()
  const [value, setValue] = useState(reduced || !enabled ? end : 0)

  useEffect(() => {
    if (!enabled) return
    if (reduced) {
      setValue(end)
      return
    }

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(end * eased))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [duration, enabled, end, reduced])

  return value
}
