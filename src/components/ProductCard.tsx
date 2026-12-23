import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { useUi } from '@/context/UiContext'
import { formatPrice } from '@/mocks/products'
import type { Product } from '@/mocks/types'
import { EASE } from '@/lib/motion'
import s from './ProductCard.module.scss'

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { notify } = useUi()
  const [weight, setWeight] = useState(product.weights[0].label)
  const [added, setAdded] = useState(false)
  const price = product.weights.find((w) => w.label === weight)?.price ?? product.weights[0].price
  const to = `/product/${product.slug}`

  useEffect(() => {
    if (!added) return
    const t = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(t)
  }, [added])

  const onAdd = () => {
    add(product, weight)
    setAdded(true)
    notify(`«${product.title}», ${weight} — в корзине`)
  }

  return (
    <article className={s.card}>
      <Link to={to} className={s.media} aria-label={product.title}>
        <img className={s.photo} src={product.photo} alt={product.title} loading="lazy" />
        <img className={s.mac} src={product.macro} alt="" loading="lazy" />
        <span className={s.note}>{product.note}</span>
      </Link>
      <div className={s.body}>
        <div className={s.no}>
          <b>№ {product.no}</b>
          {product.categoryLabel}
        </div>
        <h3 className={s.title}>
          <Link to={to}>{product.title}</Link>
        </h3>
        <div className={s.row}>
          <div className={s.weights} role="radiogroup" aria-label="Фасовка">
            {product.weights.map((w) => (
              <button
                key={w.label}
                role="radio"
                aria-checked={w.label === weight}
                className={w.label === weight ? s.on : undefined}
                onClick={() => setWeight(w.label)}
              >
                {w.label}
              </button>
            ))}
          </div>
          <div className={s.price}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={price}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                {formatPrice(price)}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        <button className={[s.add, added && s.added].filter(Boolean).join(' ')} onClick={onAdd}>
          {added ? 'Добавлено ✓' : 'Добавить в корзину'}
        </button>
      </div>
    </article>
  )
}
