import { useEffect, useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CATEGORY_TABS, PRODUCTS } from '@/mocks/products'
import type { Category } from '@/mocks/types'
import { useUi } from '@/context/UiContext'
import { SectionHead } from '@/components/ui/SectionHead'
import { Reveal } from '@/components/ui/Reveal'
import { ProductGrid } from '@/components/ProductGrid'
import { Tabs } from '@/components/Tabs'
import s from './CatalogPage.module.scss'

const plural = (n: number) => {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return 'позиция'
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'позиции'
  return 'позиций'
}

export default function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const { introDone } = useUi()
  const cat = (params.get('cat') as Category | null) ?? 'all'
  const query = params.get('q') ?? ''
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (params.get('search') && introDone) {
      const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 1000)
      return () => clearTimeout(t)
    }
  }, [params, introDone])

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params)
    next.delete('search')
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => cat === 'all' || p.category === cat).filter(
      (p) => !q || `${p.title} ${p.note} ${p.description}`.toLowerCase().includes(q),
    )
  }, [cat, query])

  return (
    <div className={s.page}>
      <div className={s.inner}>
        <Reveal className={s.crumbs} y={10}>
          <Link to="/">Главная</Link>
          <span>/</span>
          <span>Каталог</span>
        </Reveal>
        <SectionHead
          as="h1"
          cap="Коллекция"
          compact
          titleClassName={s.title}
          title={
            <>
              Каталог <em>соли</em>
            </>
          }
          text="Вся соль сварена вручную в Чупе на берегу Белого моря. Выберите вкус, фасовку — и мы бережно упакуем заказ."
        />
        <Reveal className={s.controls} y={20} delay={0.2}>
          <Tabs items={CATEGORY_TABS} value={cat} onChange={(v) => update({ cat: v === 'all' ? null : v })} />
          <label className={s.search}>
            <span className="visually-hidden">Поиск по каталогу</span>
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => update({ q: e.target.value || null })}
              placeholder="Найти соль: клюква, к рыбе…"
            />
          </label>
          <span className={s.count}>
            {list.length} {plural(list.length)}
          </span>
        </Reveal>
        <ProductGrid products={list} emptyText="Такой соли пока нет — попробуйте другой запрос" />
      </div>
    </div>
  )
}
