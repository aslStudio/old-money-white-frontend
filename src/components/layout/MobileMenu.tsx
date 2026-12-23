import { AnimatePresence, motion } from 'motion/react'
import { useUi } from '@/context/UiContext'
import { useNav } from '@/hooks/useNav'
import { CONTACTS, NAV } from '@/mocks/content'
import { EASE, EASE_IO } from '@/lib/motion'
import s from './MobileMenu.module.scss'

export function MobileMenu() {
  const { menuOpen } = useUi()
  const go = useNav()
  const items = [...NAV, { label: 'Поиск', to: '/catalog?search=1' }]

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className={s.menu}
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.6, ease: EASE_IO, delay: 0.15 } }}
          transition={{ duration: 0.8, ease: EASE_IO }}
          data-lenis-prevent
        >
          <nav className={s.list}>
            {items.map((item, i) => (
              <div className={s.item} key={item.label}>
                <motion.button
                  className={s.link}
                  onClick={() => go(item)}
                  initial={{ y: '110%' }}
                  animate={{ y: 0, transition: { duration: 0.9, ease: EASE, delay: 0.25 + i * 0.07 } }}
                  exit={{ y: '110%', transition: { duration: 0.4, ease: EASE_IO } }}
                >
                  <b>{String(i + 1).padStart(2, '0')}</b>
                  {item.label}
                </motion.button>
              </div>
            ))}
          </nav>
          <motion.div
            className={s.foot}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.7, duration: 0.8, ease: EASE } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <a className={s.phone} href={CONTACTS.phoneHref}>
              {CONTACTS.phone}
            </a>
            <span>
              {CONTACTS.email} · {CONTACTS.hours}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
