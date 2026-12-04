import { API_URL } from './constants'
import type {
  ApiHealth,
  ForecastRequest,
  ForecastResponse,
} from '../types'

const MOCK_RESPONSE: ForecastResponse = {
  resolution_km: 3,
  generated_at: '2024-06-24T11:00:00.000Z',
  bbox: [-77.8, -9.6, -77.2, -8.8],
  cells: [
    { lat: -9.1, lon: -77.6, elevation_m: 3200, temp_c: 4.2, wind_ms: 6.1 },
    { lat: -9.05, lon: -77.55, elevation_m: 4800, temp_c: -6.8, wind_ms: 11.4 },
    { lat: -9.0, lon: -77.5, elevation_m: 5600, temp_c: -11.2, wind_ms: 14.0 },
    { lat: -9.15, lon: -77.65, elevation_m: 1800, temp_c: 12.5, wind_ms: 3.2 },
  ],
  source: 'mock',
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 4000)

  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...init,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(init?.headers ?? {}),
      },
    })

    if (!response.ok) {
      throw new Error(`API ${response.status}`)
    }

    return (await response.json()) as T
  } finally {
    window.clearTimeout(timeout)
  }
}

export async function getHealth(): Promise<ApiHealth> {
  if (!API_URL) {
    return { ok: true, mode: 'mock', reason: 'noUrl' }
  }

  try {
    await fetchJson<{ status: string }>('/health')
    return { ok: true, mode: 'live', reason: 'connected' }
  } catch {
    return { ok: true, mode: 'mock', reason: 'unreachable' }
  }
}

/**
 * Contrato FastAPI esperado:
 * POST /forecast
 * body: ForecastRequest { lat, lon, datetime }
 * response: ForecastResponse { resolution_km, generated_at, bbox, cells, source }
 */
export async function getForecast(
  request: ForecastRequest,
): Promise<ForecastResponse> {
  if (!API_URL) {
    return { ...MOCK_RESPONSE, source: 'mock' }
  }

  try {
    const data = await fetchJson<ForecastResponse>('/forecast', {
      method: 'POST',
      body: JSON.stringify(request),
    })
    return { ...data, source: 'api' }
  } catch {
    return { ...MOCK_RESPONSE, source: 'mock' }
  }
}
