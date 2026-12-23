import { AnimatePresence, motion } from 'motion/react'
import { useUi } from '@/context/UiContext'
import { EASE } from '@/lib/motion'
import s from './Toast.module.scss'

export function Toast() {
  const { toast } = useUi()
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className={s.toast}
          role="status"
          initial={{ opacity: 0, y: 30, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {toast.text}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
