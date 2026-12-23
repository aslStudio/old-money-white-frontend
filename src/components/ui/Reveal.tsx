import { motion, type HTMLMotionProps } from 'motion/react'
import { EASE } from '@/lib/motion'

interface RevealProps extends HTMLMotionProps<'div'> {
  delay?: number
  y?: number
  amount?: number
}

/** Появление блока при входе во вьюпорт */
export function Reveal({ delay = 0, y = 40, amount = 0.25, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
