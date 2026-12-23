import { motion } from 'motion/react'
import seal from '@/assets/img/seal.png'
import { EASE, EASE_IO } from '@/lib/motion'
import s from './Ornament.module.scss'

/** Разделитель: две линии, расходящиеся от медальона */
export function Ornament({ small, className }: { small?: boolean; className?: string }) {
  const line = {
    hidden: { scaleX: 0 },
    shown: { scaleX: 1, transition: { duration: 1.2, ease: EASE_IO } },
  }
  return (
    <motion.div
      className={[s.orn, small && s.small, className].filter(Boolean).join(' ')}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.8 }}
      aria-hidden
    >
      <motion.i className={s.line} variants={line} />
      <motion.span
        className={s.medal}
        variants={{
          hidden: { opacity: 0, scale: 0.6, rotate: -40 },
          shown: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 1, ease: EASE, delay: 0.2 } },
        }}
      >
        <img src={seal} alt="" />
      </motion.span>
      <motion.i className={s.line} variants={line} />
    </motion.div>
  )
}
