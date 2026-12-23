import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'

type Toast = { id: number; text: string }

interface UiValue {
  /** Прелоадер отыграл — можно запускать входную анимацию первого экрана */
  introDone: boolean
  finishIntro: () => void
  cartOpen: boolean
  setCartOpen: (v: boolean) => void
  menuOpen: boolean
  setMenuOpen: (v: boolean) => void
  scrollTo: (target: string | number, immediate?: boolean) => void
  toast: Toast | null
  notify: (text: string) => void
}

const UiContext = createContext<UiValue | null>(null)

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function UiProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState<Toast | null>(null)
  const lenisRef = useRef<Lenis | null>(null)

  // Плавный инерционный скролл
  useEffect(() => {
    if (reducedMotion()) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenisRef.current = lenis
    let id = 0
    const raf = (t: number) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Блокируем прокрутку страницы, пока открыт оверлей или идёт прелоадер
  const locked = cartOpen || menuOpen || !introDone
  useEffect(() => {
    const lenis = lenisRef.current
    if (locked) {
      lenis?.stop()
      document.documentElement.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.documentElement.style.overflow = ''
    }
  }, [locked])

  const scrollTo = useCallback((target: string | number, immediate = false) => {
    const header = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0
    const lenis = lenisRef.current
    if (typeof target === 'string') {
      const el = document.getElementById(target)
      if (!el) return
      if (lenis) lenis.scrollTo(el, { offset: -header + 1, immediate, duration: 1.6 })
      else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
    } else if (lenis) {
      lenis.scrollTo(target, { immediate, force: true })
    } else {
      window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
    }
  }, [])

  const timer = useRef<number | undefined>(undefined)
  const notify = useCallback((text: string) => {
    window.clearTimeout(timer.current)
    setToast({ id: Date.now(), text })
    timer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  const finishIntro = useCallback(() => setIntroDone(true), [])

  const value = useMemo(
    () => ({ introDone, finishIntro, cartOpen, setCartOpen, menuOpen, setMenuOpen, scrollTo, toast, notify }),
    [introDone, finishIntro, cartOpen, menuOpen, scrollTo, toast, notify],
  )

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>
}

export function useUi() {
  const ctx = useContext(UiContext)
  if (!ctx) throw new Error('useUi must be used inside UiProvider')
  return ctx
}
