export type Locale = 'es' | 'en' | 'qu'

export type LanguageOption = {
  code: Locale
  label: string
}

export type NavItem = {
  id: string
  label: string
  href: string
}

export type MetricItem = {
  id: string
  label: string
  value: string | number
  suffix?: string
  prefix?: string
  pending?: boolean
}

export type ProductStep = {
  id: string
  number: string
  title: string
  description: string
}

export type ThesisCard = {
  id: string
  title: string
  resolution: string
  points: string[]
  tone: 'muted' | 'accent'
}

export type ResultId = 'score' | 'inference' | 'range'

export type ResultMetric = {
  id: ResultId
  label: string
  hint: string
}

export type ChatMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export type CampoCase = {
  id: string
  title: string
  description: string
  highlight?: boolean
}

export type TeamMember = {
  id: string
  name: string
  initials: string
  photo: string
  /** null = pendiente de definir */
  role: string | null
  /** null = pendiente de definir */
  bio: string | null
  /** null = pendiente de definir */
  email: string | null
  /** null = pendiente de definir */
  linkedin: string | null
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type StoryBeat = {
  id: string
  title: string
  description: string
  accent?: boolean
}

export type FeatureTab = {
  id: string
  index: string
  label: string
  title: string
  description: string
  bullets: string[]
}

export type FooterLinkId = 'github' | 'demo' | 'video'

export type FooterLink = {
  id: FooterLinkId
  label: string
}

export type ForecastRequest = {
  lat: number
  lon: number
  datetime: string
}

export type ForecastCell = {
  lat: number
  lon: number
  elevation_m: number
  temp_c: number
  wind_ms: number
}

export type ForecastResponse = {
  resolution_km: number
  generated_at: string
  bbox: [number, number, number, number]
  cells: ForecastCell[]
  source: 'api' | 'mock'
}

export type ApiHealthReason = 'connected' | 'noUrl' | 'unreachable'

export type ApiHealth = {
  ok: boolean
  mode: 'live' | 'mock'
  reason: ApiHealthReason
}
