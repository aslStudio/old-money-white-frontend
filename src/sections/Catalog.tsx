import { useMemo, useState } from 'react'
import { CATEGORY_TABS, PRODUCTS } from '@/mocks/products'
import type { Category } from '@/mocks/types'
import { ArrowLink } from '@/components/ui/Button'
import { Ornament } from '@/components/ui/Ornament'
import { SectionHead } from '@/components/ui/SectionHead'
import { ProductGrid } from '@/components/ProductGrid'
import { Tabs } from '@/components/Tabs'
import { Reveal } from '@/components/ui/Reveal'
import s from './Catalog.module.scss'

export function Catalog() {
  const [cat, setCat] = useState<Category | 'all'>('all')
  const list = useMemo(() => {
    const filtered = cat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat)
    return filtered.slice(0, 6)
  }, [cat])

  return (
    <section className={s.section} id="catalog">
      <Ornament className={s.orn} />
      <div className={s.inner}>
        <div className={s.head}>
          <SectionHead
            cap="Коллекция"
            compact
            titleClassName={s.title}
            title={
              <>
                Соль, какой её <em>сварило море</em>
              </>
            }
          />
          <Reveal delay={0.2} y={20}>
            <Tabs items={CATEGORY_TABS} value={cat} onChange={setCat} />
          </Reveal>
        </div>
        <div className={s.limitMobile}>
          <ProductGrid products={list} />
        </div>
        <div className={s.more}>
          <ArrowLink to="/catalog">Смотреть всю коллекцию</ArrowLink>
        </div>
      </div>
    </section>
  )
}
