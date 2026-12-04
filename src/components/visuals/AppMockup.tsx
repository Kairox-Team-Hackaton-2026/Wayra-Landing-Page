import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'

type AppMockupProps = {
  className?: string
}

/** Mockup HTML/CSS. La zona del mapa queda vacía a propósito para la imagen real. */
export function AppMockup({ className }: AppMockupProps) {
  const { content } = useI18n()
  const m = content.producto.mockup

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-sm',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-glacier-500" />
          <span className="text-xs font-medium text-ink-700">{m.route}</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-label text-black/55">
          {m.resolution}
        </span>
      </div>

      <div className="grid gap-0 md:grid-cols-[1fr_220px]">
        <div className="relative min-h-[280px] border-b border-black/10 md:border-b-0 md:border-r">
          <div className="absolute inset-0 grid place-items-center bg-ink-50">
            <div className="text-center">
              <p className="text-sm text-black/55">{m.mapPlaceholder}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-label text-black/45">
                {m.placeholderTag}
              </p>
            </div>
          </div>
          <svg
            className="pointer-events-none absolute inset-6 text-glacier-500/50"
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden
          >
            <path
              d="M20 160 C 80 140, 110 90, 160 100 S 250 150, 300 40"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            <circle cx="160" cy="100" r="5" fill="#2f91a8" />
            <circle cx="300" cy="40" r="4" fill="#050607" />
          </svg>
        </div>

        <div className="space-y-4 p-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-label text-black/55">
              {m.temperature}
            </p>
            <p className="mt-1 font-display text-3xl font-medium tracking-heading text-black">
              {m.temperatureValue}
            </p>
            <p className="text-xs text-black/55">{m.temperatureNote}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-label text-black/55">
              {m.wind}
            </p>
            <p className="mt-1 font-display text-2xl font-medium tracking-heading text-glacier-700">
              {m.windValue}
            </p>
            <p className="text-xs text-black/55">{m.windNote}</p>
          </div>
          <div className="rounded-2xl border border-glacier-200 bg-glacier-50 p-3">
            <p className="text-xs font-medium text-glacier-800">{m.window}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
