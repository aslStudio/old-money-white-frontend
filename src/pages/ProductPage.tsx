import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { formatPrice, getProduct, PRODUCTS } from '@/mocks/products'
import { useCart } from '@/context/CartContext'
import { useUi } from '@/context/UiContext'
import { EASE, EASE_IO } from '@/lib/motion'
import { Button } from '@/components/ui/Button'
import { SectionHead } from '@/components/ui/SectionHead'
import { ProductGrid } from '@/components/ProductGrid'
import s from './ProductPage.module.scss'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  if (!product) return <Navigate to="/catalog" replace />
  return <ProductView key={product.id} slug={slug} />
}

function ProductView({ slug }: { slug: string }) {
  const product = getProduct(slug)!
  const { add } = useCart()
  const { notify, setCartOpen } = useUi()
  const [weight, setWeight] = useState(product.weights[0].label)
  const [qty, setQty] = useState(1)
  const [image, setImage] = useState(0)
  const [open, setOpen] = useState<number | null>(0)
  const images = [product.photo, product.macro]
  const price = product.weights.find((w) => w.label === weight)!.price

  useEffect(() => {
    document.title = `${product.title} — Соль Русского Севера`
    return () => {
      document.title = 'Соль Русского Севера'
    }
  }, [product.title])

  const related = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3)

  const details = [
    { title: 'Состав', text: product.composition },
    { title: 'С чем сочетать', text: product.pairing },
    {
      title: 'Хранение и доставка',
      text: 'Хранить в сухом месте в закрытой банке. Срок годности не ограничен. Доставка по России СДЭК и Почтой — от 2 дней.',
    },
  ]

  const up = (i: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: EASE, delay: 0.45 + i * 0.08 },
  })

  return (
    <div className={s.page}>
      <div className={s.inner}>
        <motion.nav className={s.crumbs} {...up(0)}>
          <Link to="/">Главная</Link>
          <span>/</span>
          <Link to="/catalog">Каталог</Link>
          <span>/</span>
          <span>{product.title}</span>
        </motion.nav>

        <div className={s.layout}>
          <div className={s.gallery}>
            <div className={s.thumbs}>
              {images.map((src, i) => (
                <button
                  key={src}
                  className={i === image ? s.on : undefined}
                  onClick={() => setImage(i)}
                  aria-label={`Фото ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
            <motion.div
              className={s.main}
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.3, ease: EASE_IO, delay: 0.35 }}
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={images[image]}
                  src={images[image]}
                  alt={product.title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: EASE }}
                />
              </AnimatePresence>
            </motion.div>
          </div>

          <div className={s.info}>
            <motion.div className={s.no} {...up(1)}>
              <b>№ {product.no}</b>
              {product.categoryLabel}
            </motion.div>
            <motion.h1 className={s.title} {...up(2)}>
              {product.title}
            </motion.h1>
            <motion.div className={s.note} {...up(3)}>
              {product.note}
            </motion.div>
            <motion.p className={s.desc} {...up(4)}>
              {product.description}
            </motion.p>

            <motion.div {...up(5)}>
              <div className={s.label}>Фасовка</div>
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

              <div className={s.buy}>
                <div className={s.price}>
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={price * qty}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      {formatPrice(price * qty)}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className={s.qty}>
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Меньше">
                    −
                  </button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} aria-label="Больше">
                    +
                  </button>
                </div>
                <Button
                  className={s.add}
                  onClick={() => {
                    add(product, weight, qty)
                    notify(`«${product.title}», ${weight} × ${qty} — в корзине`)
                    setTimeout(() => setCartOpen(true), 500)
                  }}
                >
                  В корзину
                </Button>
              </div>
            </motion.div>

            <motion.div className={s.acc} {...up(6)}>
              {details.map((d, i) => (
                <div className={s.accItem} key={d.title}>
                  <button
                    className={[s.accHead, open === i && s.open].filter(Boolean).join(' ')}
                    onClick={() => setOpen(open === i ? null : i)}
                    aria-expanded={open === i}
                  >
                    {d.title}
                    <i />
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div
                        className={s.accBody}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE_IO }}
                      >
                        <p>{d.text}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      <section className={s.related}>
        <div className={s.inner}>
          <SectionHead
            cap="К этой соли"
            title={
              <>
                Вам также <em>понравится</em>
              </>
            }
          />
          <ProductGrid products={related} />
        </div>
      </section>
    </div>
  )
}
