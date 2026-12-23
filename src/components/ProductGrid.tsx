import { AnimatePresence, motion } from 'motion/react'
import type { Product } from '@/mocks/types'
import { EASE } from '@/lib/motion'
import { ProductCard } from './ProductCard'
import s from './ProductGrid.module.scss'

export function ProductGrid({ products, emptyText = 'Ничего не нашлось' }: { products: Product[]; emptyText?: string }) {
  return (
    <motion.div className={s.grid} layout>
      <AnimatePresence mode="popLayout">
        {products.map((p, i) => (
          <motion.div
            key={p.id}
            className={s.item}
            layout
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.35 } }}
            transition={{ duration: 1, ease: EASE, delay: (i % 3) * 0.12, layout: { duration: 0.7, ease: EASE } }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </AnimatePresence>
      {products.length === 0 && <p className={s.empty}>{emptyText}</p>}
    </motion.div>
  )
}
