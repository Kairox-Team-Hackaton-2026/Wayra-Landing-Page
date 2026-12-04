import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'
import type { ChatMessage } from '../../types'

type ChatMockupProps = {
  messages: ChatMessage[]
  className?: string
}

export function ChatMockup({ messages, className }: ChatMockupProps) {
  const { content } = useI18n()
  const { chat } = content.asistente

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-sm',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
        <div>
          <p className="text-sm font-medium text-black">{chat.title}</p>
          <p className="text-xs text-black/55">{chat.subtitle}</p>
        </div>
        <span className="h-2 w-2 animate-pulse-dot rounded-full bg-glacier-500" />
      </div>

      <div className="space-y-3 p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              'max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
              message.role === 'user'
                ? 'ml-auto bg-black text-white'
                : 'bg-ink-50 text-ink-800 ring-1 ring-black/5',
            )}
          >
            {message.content}
          </div>
        ))}
      </div>

      <div className="border-t border-black/10 p-3">
        <div className="flex items-center gap-2 rounded-full border border-black/10 bg-ink-50 px-3 py-2">
          <span className="flex-1 text-sm text-black/55">{chat.placeholder}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
              <path
                d="M2 7h10M8 3l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  )
}
