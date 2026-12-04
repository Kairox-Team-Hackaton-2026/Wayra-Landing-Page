import { brand } from '../../data/brand'
import { useI18n } from '../../lib/i18n'
import { Container } from './Container'

const linkClass =
  'inline-flex text-sm font-normal text-black/60 transition-colors duration-200 hover:text-glacier-700'

export function Footer() {
  const { content } = useI18n()
  const { footer, nav } = content
  const productLinks = nav.items.filter((item) => item.id !== 'equipo' && item.id !== 'faq')
  const companyLinks = nav.items.filter((item) => item.id === 'equipo' || item.id === 'faq')

  return (
    <footer className="relative bg-white pb-6 pt-14 text-black md:pt-16">
      <Container>
        <div className="grid grid-cols-[1.4fr_0.7fr_0.7fr] gap-5 pb-10 sm:gap-10 sm:pb-12 lg:gap-16">
          <div className="max-w-sm pr-3 sm:pr-6">
            <a href="#inicio" className="text-lg font-semibold tracking-[-0.04em] text-black">
              [ {brand.product} ]
            </a>
            <p className="mt-4 max-w-xs text-sm leading-6 text-black/55">
              {footer.description}
            </p>
          </div>

          <div className="sm:border-l sm:border-black/[0.12] sm:pl-5 lg:pl-7">
            <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/45">
              {footer.productTitle}
            </h2>
            <ul className="space-y-3.5">
              {productLinks.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:border-l sm:border-black/[0.12] sm:pl-5 lg:pl-7">
            <h2 className="mb-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/45">
              {footer.companyTitle}
            </h2>
            <ul className="space-y-3.5">
              {companyLinks.map((item) => (
                <li key={item.id}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overflow-hidden border-t border-black/[0.1] pt-10">
          <p
            aria-hidden
            className="select-none text-center text-[12vw] font-bold leading-[0.82] tracking-[-0.07em] text-black/[0.085]"
          >
            [{brand.product}]
          </p>
          <div className="mt-12 flex items-center justify-between gap-3 border-t border-black/[0.08] pt-5 text-xs text-black/45">
            <p>© {new Date().getFullYear()} {brand.product}. {footer.madeBy}.</p>
            <p>{content.brand.meaning}</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
