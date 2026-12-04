import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { cn } from '../../lib/cn'

type Variant = 'solid' | 'explore' | 'glass' | 'outline'

type SharedProps = {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type ButtonProps = ButtonAsButton | ButtonAsLink

/** Medidas tomadas de los botones de HolarQ: 14 px / 20 px de radio, texto 16 px con tracking -0.03em. */
const variants: Record<Variant, string> = {
  solid:
    'h-12 rounded-btn bg-black px-6 text-base text-white hover:bg-ink-800',
  explore:
    'group h-[52px] gap-5 rounded-nav bg-black pl-6 pr-1.5 text-base text-white hover:bg-ink-800',
  glass:
    'h-[52px] rounded-nav border border-white/30 bg-white/10 px-6 text-base text-white backdrop-blur-md hover:bg-white/20',
  outline:
    'h-12 rounded-btn border border-black/10 bg-white px-5 text-base text-black hover:border-black/25',
}

function ChevronTile() {
  return (
    <span
      aria-hidden
      className="flex h-10 w-12 items-center justify-center rounded-btn bg-white text-black transition-transform group-hover:translate-x-0.5"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="m9 6 6 6-6 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export function Button(props: ButtonProps) {
  const { variant = 'solid', children, className, href, ...rest } = props

  const classes = cn(
    'inline-flex items-center justify-center whitespace-nowrap font-normal tracking-[-0.03em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glacier-400',
    variants[variant],
    className,
  )

  const content = (
    <>
      <span>{children}</span>
      {variant === 'explore' ? <ChevronTile /> : null}
    </>
  )

  if (href) {
    const linkProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a href={href} className={classes} {...linkProps}>
        {content}
      </a>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
