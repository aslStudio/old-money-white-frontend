import { motion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import seal from '@/assets/img/seal.png'
import { EASE, EASE_IO } from '@/lib/motion'
import s from './PageTransition.module.scss'

let firstRender = true

/**
 * Переход между страницами: на выходе «занавес» поднимается снизу и закрывает экран,
 * на входе — уезжает вверх, открывая новую страницу.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  // На самом первом рендере анимацию входа берёт на себя прелоадер
  const [isFirst] = useState(() => firstRender)
  useEffect(() => {
    firstRender = false
  }, [])

  return (
    <>
      {/* Закрывающий занавес (играет при уходе со страницы) */}
      <motion.div
        className={s.curtain}
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{ clipPath: 'inset(100% 0 0 0)' }}
        exit={{ clipPath: 'inset(0% 0 0 0)' }}
        transition={{ duration: 0.75, ease: EASE_IO }}
        aria-hidden
      >
        <motion.img src={seal} alt="" initial={{ opacity: 0 }} exit={{ opacity: 0.85, rotate: 90 }} transition={{ duration: 0.75 }} />
      </motion.div>

      {/* Открывающий занавес (играет при входе на страницу) */}
      {!isFirst && (
        <motion.div
          className={s.curtain}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          animate={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: EASE_IO, delay: 0.1 }}
          aria-hidden
        >
          <motion.img src={seal} alt="" initial={{ rotate: 90 }} animate={{ opacity: 0, rotate: 140 }} transition={{ duration: 0.6 }} />
        </motion.div>
      )}

      <motion.main
        initial={isFirst ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: 0.3 } }}
        exit={{ opacity: 1, y: -30, transition: { duration: 0.75, ease: EASE_IO } }}
      >
        {children}
      </motion.main>
    </>
  )
}
