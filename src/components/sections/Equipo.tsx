import { motion } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { teamMembers } from '../../data/team'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/cn'
import { useI18n } from '../../lib/i18n'
import { Section } from '../layout/Section'
import { Badge } from '../ui/Badge'
import { SectionLabel } from '../ui/SectionLabel'

const iconButtonClass =
  'flex h-8 w-8 items-center justify-center rounded-[10px] border border-black/10 bg-gradient-to-b from-white to-[#f1f5f9] text-black/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_1px_2px_rgba(0,0,0,0.05)] transition-all duration-150'

function MailIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11.5H3V9.75Zm6.5 0h3.83v1.57h.06c.53-1 1.84-2.07 3.78-2.07 4.04 0 4.78 2.66 4.78 6.12v5.88h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.29h-4V9.75Z" />
    </svg>
  )
}

type IconLinkProps = {
  href: string | null
  label: string
  children: ReactNode
}

function IconLink({ href, label, children }: IconLinkProps) {
  if (!href) {
    return (
      <span
        role="img"
        aria-label={label}
        className={cn(iconButtonClass, 'cursor-not-allowed opacity-45')}
      >
        {children}
      </span>
    )
  }

  const external = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={cn(
        iconButtonClass,
        'hover:border-black/15 hover:text-black hover:from-white hover:to-[#f8fafc] active:translate-y-px active:bg-[#f1f5f9] active:shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]',
      )}
    >
      {children}
    </a>
  )
}

export function Equipo() {
  const reduced = useReducedMotion()
  const { content } = useI18n()
  const { equipo, ui } = content

  return (
    <Section id="equipo">
      <SectionLabel>{equipo.label}</SectionLabel>
      <div className="mx-auto mt-8 max-w-3xl text-center">
        <h2 className="font-display text-4xl font-medium leading-[1.1] tracking-heading text-black md:text-6xl">
          {equipo.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-black/60 md:text-base">
          {equipo.subtitle}
        </p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member, index) => (
          <motion.li
            key={member.id}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="group relative flex flex-col items-center overflow-hidden rounded-nav border border-black/5 bg-white/50 p-6 shadow-sm backdrop-blur-sm transition-shadow duration-200 hover:shadow-lg"
          >
            <TeamAvatar
              src={member.photo}
              alt={`${equipo.photoAlt} ${member.name}`}
              initials={member.initials}
            />

            <h3 className="mt-5 text-center font-display text-[15px] font-normal tracking-heading text-black">
              {member.name}
            </h3>

            <div className="mt-1.5 flex min-h-5 justify-center">
              {member.role ? (
                <p className="text-center text-xs font-medium text-glacier-700">
                  {member.role}
                </p>
              ) : (
                <Badge tone="pending">{ui.pending}</Badge>
              )}
            </div>

            {member.bio ? (
              <p className="mt-3 text-center text-sm text-black/55">{member.bio}</p>
            ) : null}

            <div className="mt-4 flex items-center gap-2">
              <IconLink
                href={member.email ? `mailto:${member.email}` : null}
                label={`${equipo.emailLabel} ${member.name}`}
              >
                <MailIcon />
              </IconLink>
              <IconLink
                href={member.linkedin}
                label={`${equipo.linkedinLabel} ${member.name}`}
              >
                <LinkedinIcon />
              </IconLink>
            </div>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

type TeamAvatarProps = {
  src: string
  alt: string
  initials: string
}

const avatarBase =
  'mx-auto h-40 w-40 rounded-full object-cover transition-all duration-300 group-hover:scale-105'

function TeamAvatar({ src, alt, initials }: TeamAvatarProps) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="h-40 w-40 overflow-hidden rounded-full">
      {failed ? (
        <div
          role="img"
          aria-label={alt}
          className={cn(
            avatarBase,
            'flex items-center justify-center bg-ink-100 font-display text-3xl font-light text-ink-500 group-hover:bg-glacier-100 group-hover:text-glacier-700',
          )}
        >
          {initials}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          width={160}
          height={160}
          loading="lazy"
          className={cn(avatarBase, 'grayscale group-hover:grayscale-0')}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
