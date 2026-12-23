import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import logo from '@/assets/img/logo-dark.png'
import heroImg from '@/assets/img/hero-flower.jpg'
import { useUi } from '@/context/UiContext'
import { EASE, EASE_IO } from '@/lib/motion'
import { Seal } from '@/components/ui/Seal'
import s from './Preloader.module.scss'

const MIN_TIME = 1700

function preload(src: string) {
  return new Promise<void>((res) => {
    const img = new Image()
    img.onload = img.onerror = () => res()
    img.src = src
  })
}

/** Заставка при первом открытии: ждём шрифты и главное фото, затем поднимаем «занавес» */
export function Preloader() {
  const { finishIntro } = useUi()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const started = performance.now()
    Promise.all([document.fonts.ready, preload(heroImg)]).then(() => {
      const left = Math.max(0, MIN_TIME - (performance.now() - started))
      setTimeout(() => setVisible(false), left)
    })
  }, [])

  return (
    <AnimatePresence onExitComplete={finishIntro}>
      {visible && (
        <motion.div
          className={s.preloader}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1, ease: EASE_IO }}
        >
          <motion.div
            className={s.center}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE_IO }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: EASE }}
            >
              <Seal />
            </motion.div>
            <motion.img
              className={s.logo}
              src={logo}
              alt="Соль Русского Севера"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25, ease: EASE }}
            />
            <div className={s.bar}>
              <motion.i
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: MIN_TIME / 1000, ease: EASE_IO }}
              />
            </div>
            <motion.span
              className={s.cap}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              Белое море · с 2014 года
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
