import type { Transition, Variants } from 'framer-motion'

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const LUXURY_TRANSITION: Transition = {
  duration: 0.55,
  ease: LUXURY_EASE,
}

export const QUICK_TRANSITION: Transition = {
  duration: 0.24,
  ease: LUXURY_EASE,
}

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: LUXURY_EASE },
  },
}

export const subtleScaleVariant: Variants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: LUXURY_EASE },
  },
}

export const LUXURY_VIEWPORT = { once: true, amount: 0.16 } as const
