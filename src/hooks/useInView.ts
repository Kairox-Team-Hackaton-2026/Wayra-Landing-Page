import { useEffect, useRef, useState } from 'react'

type Options = IntersectionObserverInit & { once?: boolean }

export function useInView<T extends Element>(options: Options = {}) {
  const { once = true, root = null, rootMargin = '0px', threshold = 0.2 } =
    options
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { root, rootMargin, threshold },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [once, root, rootMargin, threshold])

  return { ref, inView }
}
