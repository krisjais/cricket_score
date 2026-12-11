'use client'

import { cn } from '@/lib/utils'

export type LogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

interface LogoProps {
  size?: LogoSize
  className?: string
  imgClassName?: string
  showText?: boolean
  title?: string
  subtitle?: string
  variant?: 'light' | 'dark'
  lazy?: boolean
  priority?: boolean
  alt?: string
}

const SIZE_MAP: Record<LogoSize, string> = {
  xs: 'h-7',
  sm: 'h-8 sm:h-9',
  md: 'h-11',
  lg: 'h-16',
  xl: 'h-20',
  '2xl': 'h-24 xl:h-28',
}

export function NplLogo({
  size = 'md',
  className = '',
  imgClassName = '',
  showText = false,
  title = 'Rifah Premier League',
  subtitle = 'Cricket Tournament',
  variant = 'light',
  lazy = false,
  priority = false,
  alt,
}: LogoProps) {
  const resolvedAlt = alt ?? (showText ? '' : `${title} — RPL Season 9 Logo`)

  return (
    <div className={cn('inline-flex max-w-full min-w-0 items-center gap-2 sm:gap-2.5', className)}>
      <picture
        className={cn(
          'inline-flex shrink-0 items-center justify-center overflow-hidden',
          variant === 'dark'
            ? 'rounded-xl bg-white/95 px-2 py-1 shadow-[0_6px_16px_rgba(0,0,0,0.35)]'
            : 'rounded-lg bg-white px-1 py-0.5'
        )}
      >
        <source srcSet="/rpl-logo.avif" type="image/avif" />
        <source srcSet="/rpl-logo.webp" type="image/webp" />
        <img
          src="/rpl-logo.png"
          alt={resolvedAlt}
          width={846}
          height={307}
          decoding="async"
          loading={lazy ? 'lazy' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          className={cn(
            'w-auto max-w-full object-contain select-none pointer-events-none',
            SIZE_MAP[size],
            imgClassName
          )}
        />
      </picture>

      {showText && (
        <div className="flex min-w-0 flex-col text-left leading-tight">
          <span
            className={cn(
              'truncate font-bold tracking-tight text-[13px] sm:text-sm',
              variant === 'dark' ? 'text-white' : 'text-[#111827]'
            )}
          >
            {title}
          </span>
          <span
            className={cn(
              'mt-0.5 truncate text-[10.5px] sm:text-[11px] font-medium leading-none',
              variant === 'dark' ? 'text-gray-400' : 'text-gray-500'
            )}
          >
            {subtitle}
          </span>
        </div>
      )}
    </div>
  )
}

export const AplLogo = NplLogo
