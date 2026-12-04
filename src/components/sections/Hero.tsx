import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { DEMO_ANCHOR, HERO_VIDEO_SRC } from '../../lib/constants'
import { useI18n } from '../../lib/i18n'
import { Button } from '../ui/Button'

export function Hero() {
  const reduced = useReducedMotion()
  const { content } = useI18n()
  const { hero } = content

  return (
    <section
      id="top"
      className="relative bg-white px-2 pb-14 pt-[5.5rem] sm:px-3 md:px-4 md:pb-20 md:pt-[6.75rem]"
      style={{
        backgroundImage:
          'linear-gradient(to bottom, transparent 72%, color-mix(in srgb, #0a0a0e calc(var(--dark) * 100%), #ffffff) 100%)',
      }}
    >
      <div className="relative mx-auto w-full overflow-hidden rounded-[1.5rem] border border-black/10 bg-white sm:rounded-[2rem] md:rounded-[2.25rem]">
        <div className="relative min-h-[calc(100svh-6.5rem)] w-full md:min-h-[80svh] xl:min-h-[calc(100svh-8.5rem)]">
          <video
            className="absolute inset-0 h-full w-full object-cover object-top"
            autoPlay={!reduced}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={hero.videoLabel}
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

          <div className="relative flex h-full min-h-[calc(100svh-6.5rem)] flex-col justify-center px-6 pb-28 pt-10 sm:px-8 md:min-h-[80svh] md:px-16 md:py-20 xl:min-h-[calc(100svh-8.5rem)] xl:px-20">
            <div className="max-w-3xl">
              <motion.h1
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="font-display text-3xl font-light leading-[1.08] tracking-display text-white md:text-5xl lg:text-[3.75rem]"
              >
                {hero.title}
              </motion.h1>

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="mt-6 max-w-xl text-sm font-normal leading-relaxed tracking-heading text-white/80 md:mt-8 md:text-base"
              >
                {hero.subtitle}
              </motion.p>

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14 }}
                className="mt-8"
              >
                <Button href={DEMO_ANCHOR} variant="explore">
                  {hero.primaryCta}
                </Button>
              </motion.div>
            </div>

            <div className="absolute inset-x-0 bottom-6 flex justify-center md:bottom-8">
              <div
                className="flex h-9 w-5 items-start justify-center rounded-full border border-white/40 p-1"
                role="img"
                aria-label={content.ui.scrollHint}
              >
                <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
