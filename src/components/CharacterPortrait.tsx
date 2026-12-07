import { useState } from 'react'
import { CHARACTER_FALLBACK_IMAGES, type CharacterCategory } from '../data/characterMirror/index.ts'

export type PortraitSize = 'sm' | 'md' | 'lg' | 'card'

interface CharacterPortraitProps {
  src: string
  alt: string
  category: CharacterCategory
  className?: string
  size?: PortraitSize
}

export function CharacterPortrait({
  src,
  alt,
  category,
  className = '',
  size = 'card',
}: CharacterPortraitProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const fallbackSrc = CHARACTER_FALLBACK_IMAGES[category]
  const resolvedSrc = failedSrc === src ? fallbackSrc : src || fallbackSrc

  const sizeClasses =
    size === 'sm'
      ? 'w-20 sm:w-24 rounded-xl'
      : size === 'md'
        ? 'w-28 sm:w-36 rounded-2xl'
        : size === 'lg'
          ? 'w-44 sm:w-52 rounded-2xl'
          : 'w-full rounded-2xl'

  return (
    <div
      className={`aspect-[3/4] shrink-0 overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] ${sizeClasses} ${className}`}
    >
      <img
        src={resolvedSrc}
        alt={alt}
        decoding="async"
        onError={() => {
          if (resolvedSrc !== fallbackSrc) {
            setFailedSrc(src)
          }
        }}
        className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-[1.03]"
      />
    </div>
  )
}
