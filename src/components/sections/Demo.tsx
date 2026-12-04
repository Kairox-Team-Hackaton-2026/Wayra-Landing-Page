import { useEffect, useState } from 'react'
import { getForecast, getHealth } from '../../lib/api'
import { useI18n } from '../../lib/i18n'
import type { ApiHealth, ForecastResponse } from '../../types'
import { Section } from '../layout/Section'
import { Badge } from '../ui/Badge'
import { SectionLabel } from '../ui/SectionLabel'

export function Demo() {
  const { content } = useI18n()
  const { demo, meta } = content
  const [health, setHealth] = useState<ApiHealth | null>(null)
  const [forecast, setForecast] = useState<ForecastResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setFailed(false)
      try {
        const [healthResult, forecastResult] = await Promise.all([
          getHealth(),
          getForecast({
            lat: -9.05,
            lon: -77.55,
            datetime: '2024-06-24T11:00:00Z',
          }),
        ])
        if (cancelled) return
        setHealth(healthResult)
        setForecast(forecastResult)
      } catch {
        if (!cancelled) setFailed(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Section id="demo" className="pb-8">
      <SectionLabel>{demo.label}</SectionLabel>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-medium tracking-heading text-black md:text-5xl">
            {demo.title}
          </h2>
          <p className="mt-3 max-w-xl text-black/60">{demo.subtitle}</p>
        </div>
        {health ? (
          <Badge tone={health.mode === 'live' ? 'accent' : 'pending'}>
            {demo.health[health.reason]}
          </Badge>
        ) : null}
      </div>

      <div className="mt-8 rounded-[1.75rem] border border-black/10 bg-white p-6 shadow-sm">
        {loading ? <p className="text-sm text-black/55">{demo.loading}</p> : null}
        {failed ? <p className="text-sm text-amber-700">{demo.error}</p> : null}
        {!loading && forecast ? (
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-label text-black/55">
                {demo.sourceLabel} · {forecast.source}
              </p>
              <p className="mt-3 font-display text-3xl font-medium tracking-heading text-black">
                {forecast.resolution_km} km
              </p>
              <p className="mt-2 text-sm text-black/60">
                {demo.generatedLabel}:{' '}
                {new Date(forecast.generated_at).toLocaleString(meta.intl)}
              </p>
            </div>
            <ul className="space-y-2">
              {forecast.cells.slice(0, 4).map((cell) => (
                <li
                  key={`${cell.lat}-${cell.lon}`}
                  className="flex items-center justify-between rounded-2xl border border-black/10 bg-ink-50 px-4 py-3 text-sm"
                >
                  <span className="text-black/60">
                    {cell.elevation_m.toLocaleString(meta.intl)} m
                  </span>
                  <span className="font-medium text-black">{cell.temp_c} °C</span>
                  <span className="text-glacier-700">{cell.wind_ms} m/s</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Section>
  )
}
