import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { fadeUp } from '@/lib/motion'
import s from './SectionHead.module.scss'

interface Props {
  cap: string
  title: ReactNode
  text?: ReactNode
  align?: 'center' | 'left'
  as?: 'h1' | 'h2'
  /** Уменьшенный отступ снизу (когда под заголовком идут табы) */
  compact?: boolean
  className?: string
  titleClassName?: string
}

export function SectionHead({ cap, title, text, align = 'center', as = 'h2', compact, className, titleClassName }: Props) {
  const Title = as === 'h1' ? motion.h1 : motion.h2
  return (
    <motion.div
      className={[s.head, align === 'left' && s.left, compact && s.compact, className].filter(Boolean).join(' ')}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.div className={s.cap} variants={fadeUp} custom={0}>
        {cap}
      </motion.div>
      <Title className={[s.title, titleClassName].filter(Boolean).join(' ')} variants={fadeUp} custom={1}>
        {title}
      </Title>
      {text && (
        <motion.p className={s.text} variants={fadeUp} custom={2}>
          {text}
        </motion.p>
      )}
    </motion.div>
  )
}
