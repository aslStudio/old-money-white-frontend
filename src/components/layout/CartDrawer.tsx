import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useCart } from '@/context/CartContext'
import { useUi } from '@/context/UiContext'
import { formatPrice } from '@/mocks/products'
import { placeOrder } from '@/mocks/api'
import { EASE, EASE_IO } from '@/lib/motion'
import { Button, ButtonLink } from '@/components/ui/Button'
import { CloseIcon } from '@/components/ui/Icons'
import s from './CartDrawer.module.scss'

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUi()
  const { lines, total, setQty, remove, clear } = useCart()
  const [state, setState] = useState<'idle' | 'sending' | { number: string }>('idle')

  useEffect(() => {
    if (!cartOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setCartOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cartOpen, setCartOpen])

  const checkout = async () => {
    setState('sending')
    const res = await placeOrder(lines)
    clear()
    setState({ number: res.number })
  }

  return (
    <AnimatePresence onExitComplete={() => setState('idle')}>
      {cartOpen && (
        <>
          <motion.div
            key="overlay"
            className={s.overlay}
            onClick={() => setCartOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
          <motion.aside
            key="panel"
            className={s.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Корзина"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.8, ease: EASE_IO }}
            data-lenis-prevent
          >
            <div className={s.head}>
              <h2>Корзина</h2>
              <button className={s.close} onClick={() => setCartOpen(false)} aria-label="Закрыть корзину">
                <CloseIcon />
              </button>
            </div>

            <div className={s.body}>
              {typeof state === 'object' ? (
                <motion.div
                  className={s.empty}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <div className={s.done}>
                    <b>Спасибо за заказ!</b>
                    Заказ № {state.number} принят. Это демо — на почту ничего не придёт.
                  </div>
                </motion.div>
              ) : lines.length === 0 ? (
                <div className={s.empty}>
                  <p>Корзина пока пуста</p>
                  <ButtonLink to="/catalog" onClick={() => setCartOpen(false)}>
                    Перейти в каталог
                  </ButtonLink>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {lines.map((l, i) => (
                    <motion.div
                      key={l.key}
                      className={s.line}
                      initial={{ opacity: 0, x: 40 }}
                      animate={{ opacity: 1, x: 0, transition: { delay: 0.3 + i * 0.06, duration: 0.7, ease: EASE } }}
                      exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0, transition: { duration: 0.5, ease: EASE_IO } }}
                    >
                      <img className={s.thumb} src={l.product.photo} alt="" />
                      <div className={s.info}>
                        <small>№ {l.product.no} · {l.weight}</small>
                        <h3>{l.product.title}</h3>
                        <div className={s.qty}>
                          <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="Меньше">−</button>
                          <span>{l.qty}</span>
                          <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="Больше">+</button>
                        </div>
                      </div>
                      <div className={s.side}>
                        <span className={s.price}>{formatPrice(l.price * l.qty)}</span>
                        <button className={s.remove} onClick={() => remove(l.key)}>
                          Удалить
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {lines.length > 0 && typeof state !== 'object' && (
              <div className={s.foot}>
                <div className={s.total}>
                  Итого <b>{formatPrice(total)}</b>
                </div>
                <Button full onClick={checkout} disabled={state === 'sending'}>
                  {state === 'sending' ? 'Оформляем…' : 'Оформить заказ'}
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
