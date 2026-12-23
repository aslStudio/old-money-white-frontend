import type { Transition, Variants } from 'motion/react'

export const EASE = [0.2, 0.8, 0.2, 1] as const
export const EASE_IO = [0.7, 0, 0.2, 1] as const

export const tr = (duration = 0.9, delay = 0, ease: Transition['ease'] = EASE): Transition => ({
  duration,
  delay,
  ease,
})

/** Появление снизу — общий паттерн для заголовков, текстов и карточек */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  shown: (i: number = 0) => ({ opacity: 1, y: 0, transition: tr(0.9, i * 0.12) }),
}
