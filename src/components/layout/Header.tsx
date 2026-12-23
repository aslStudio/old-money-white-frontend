import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '@/assets/img/logo-dark.png'
import { useCart } from '@/context/CartContext'
import { useUi } from '@/context/UiContext'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { useNav } from '@/hooks/useNav'
import { NAV } from '@/mocks/content'
import s from './Header.module.scss'

export function Header() {
  const { count } = useCart()
  const { setCartOpen, menuOpen, setMenuOpen } = useUi()
  const isMobile = useIsMobile()
  const go = useNav()
  const { pathname, search } = useLocation()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [raised, setRaised] = useState(false)

  // Прячем шапку при прокрутке вниз и возвращаем при прокрутке вверх
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setRaised(y > 10)
    setHidden(y > 240 && y > prev && !menuOpen)
  })

  const isActive = (to: string) => to === `${pathname}${search}`

  const badge = (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={count}
        className={s.badge}
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.4, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 22 }}
      >
        {count}
      </motion.span>
    </AnimatePresence>
  )

  return (
    <header className={[s.header, hidden && s.hidden, raised && s.raised].filter(Boolean).join(' ')}>
      <div className={s.inner}>
        {isMobile ? (
          <button
            className={[s.burger, menuOpen && s.burgerOpen].filter(Boolean).join(' ')}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        ) : (
          <nav className={s.nav}>
            {NAV.map((item) => (
              <button
                key={item.label}
                className={[s.navLink, 'to' in item && isActive(item.to) && s.active].filter(Boolean).join(' ')}
                onClick={() => go(item)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        <Link className={s.logo} to="/" onClick={() => setMenuOpen(false)} aria-label="На главную">
          <img src={logo} alt="Соль Русского Севера" />
        </Link>

        <div className={s.right}>
          {!isMobile && (
            <Link className={s.navLink} to="/catalog?search=1">
              Поиск
            </Link>
          )}
          <button
            className={s.cart}
            onClick={() => {
              setMenuOpen(false)
              setCartOpen(true)
            }}
            aria-label={`Корзина, товаров: ${count}`}
          >
            <span className={s.cartLabel}>Корзина</span>
            {badge}
          </button>
        </div>
      </div>
    </header>
  )
}
