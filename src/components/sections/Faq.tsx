import { useI18n } from '../../lib/i18n'
import { Accordion } from '../ui/Accordion'

export function Faq() {
  const { content } = useI18n()
  const { faq } = content

  return (
    <section id="faq" className="scroll-mt-28 bg-ink-50 px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-sm font-medium text-glacier-700">{faq.label}</p>
        <h2 className="mt-4 text-center text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-black md:text-[3.5rem]">
          {faq.title}
        </h2>
        <div className="mt-10 md:mt-14">
          <Accordion items={faq.items} />
        </div>
      </div>
    </section>
  )
}
