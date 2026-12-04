import { lazy, Suspense } from 'react'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { Manifiesto } from './components/sections/Manifiesto'
import { I18nProvider, useI18n } from './lib/i18n'

const Producto = lazy(() =>
  import('./components/sections/Producto').then((m) => ({ default: m.Producto })),
)
const Tesis = lazy(() =>
  import('./components/sections/Tesis').then((m) => ({ default: m.Tesis })),
)
const Asistente = lazy(() =>
  import('./components/sections/Asistente').then((m) => ({ default: m.Asistente })),
)
const Campo = lazy(() =>
  import('./components/sections/Campo').then((m) => ({ default: m.Campo })),
)
const Equipo = lazy(() =>
  import('./components/sections/Equipo').then((m) => ({ default: m.Equipo })),
)
const Faq = lazy(() =>
  import('./components/sections/Faq').then((m) => ({ default: m.Faq })),
)
function SectionFallback() {
  const { content } = useI18n()
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 text-sm text-black/55" aria-hidden>
      {content.ui.loadingSection}
    </div>
  )
}

function Shell() {
  const { content } = useI18n()

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-btn focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        {content.ui.skipLink}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Manifiesto />
        <Suspense fallback={<SectionFallback />}>
          <Producto />
          <Tesis />
          <Asistente />
          <Campo />
          <Equipo />
          <Faq />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <ErrorBoundary>
        <Shell />
      </ErrorBoundary>
    </I18nProvider>
  )
}
