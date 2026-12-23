import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { PRODUCTS } from '@/mocks/products'
import type { Product } from '@/mocks/types'

export interface CartLine {
  key: string
  productId: string
  weight: string
  price: number
  qty: number
}

interface CartValue {
  lines: (CartLine & { product: Product })[]
  count: number
  total: number
  add: (product: Product, weight: string, qty?: number) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
}

const CartContext = createContext<CartValue | null>(null)
const STORAGE_KEY = 'arcticsalt-cart'

function load(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartLine[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(load)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = useCallback((product: Product, weight: string, qty = 1) => {
    const w = product.weights.find((x) => x.label === weight) ?? product.weights[0]
    const key = `${product.id}:${w.label}`
    setItems((prev) => {
      const found = prev.find((l) => l.key === key)
      if (found) return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { key, productId: product.id, weight: w.label, price: w.price, qty }]
    })
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) => (qty <= 0 ? prev.filter((l) => l.key !== key) : prev.map((l) => (l.key === key ? { ...l, qty } : l))))
  }, [])

  const remove = useCallback((key: string) => setItems((prev) => prev.filter((l) => l.key !== key)), [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<CartValue>(() => {
    const lines = items
      .map((l) => ({ ...l, product: PRODUCTS.find((p) => p.id === l.productId)! }))
      .filter((l) => l.product)
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      total: lines.reduce((s, l) => s + l.qty * l.price, 0),
      add,
      setQty,
      remove,
      clear,
    }
  }, [items, add, setQty, remove, clear])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
