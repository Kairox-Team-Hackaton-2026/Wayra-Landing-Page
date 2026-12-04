import { useId, useState, type KeyboardEvent } from 'react'
import type { FaqItem } from '../../types'
import { cn } from '../../lib/cn'

type AccordionProps = {
  items: FaqItem[]
  className?: string
}

export function Accordion({ items, className }: AccordionProps) {
  const baseId = useId()
  const [openId, setOpenId] = useState<string | null>(null)

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    const index = items.findIndex((item) => item.id === id)
    if (index < 0) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      const next = items[(index + 1) % items.length]
      document.getElementById(`${baseId}-trigger-${next?.id}`)?.focus()
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      const prev = items[(index - 1 + items.length) % items.length]
      document.getElementById(`${baseId}-trigger-${prev?.id}`)?.focus()
    }
    if (event.key === 'Home') {
      event.preventDefault()
      document.getElementById(`${baseId}-trigger-${items[0]?.id}`)?.focus()
    }
    if (event.key === 'End') {
      event.preventDefault()
      document
        .getElementById(`${baseId}-trigger-${items[items.length - 1]?.id}`)
        ?.focus()
    }
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {items.map((item) => {
        const expanded = openId === item.id
        const panelId = `${baseId}-panel-${item.id}`
        const triggerId = `${baseId}-trigger-${item.id}`

        return (
          <div
            key={item.id}
            className={cn(
              'rounded-2xl border border-black/5 bg-white px-6 py-5 shadow-sm transition-shadow duration-200',
              expanded && 'shadow-md',
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glacier-400"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpenId(expanded ? null : item.id)}
                onKeyDown={(event) => onKeyDown(event, item.id)}
              >
                <span className="text-[15px] font-normal leading-snug text-black md:text-base">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    'flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-black/10 text-black/40 transition-transform duration-200',
                    expanded && 'rotate-45',
                  )}
                >
                  <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3">
                    <path
                      d="M6 1v10M1 6h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              className={cn(
                'grid transition-[grid-template-rows] duration-200 ease-out',
                expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
            >
              <div className="overflow-hidden">
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!expanded}
                  className={cn(
                    'pt-4 text-sm leading-relaxed text-black/60 transition-opacity duration-200 md:text-[15px]',
                    expanded ? 'opacity-100' : 'opacity-0',
                  )}
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
