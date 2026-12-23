import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUi } from '@/context/UiContext'
import type { NavTarget } from '@/mocks/content'

/** Переход по пункту меню: либо роут, либо якорная секция на главной */
export function useNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { scrollTo, menuOpen, setMenuOpen } = useUi()

  return useCallback(
    (target: NavTarget) => {
      setMenuOpen(false)
      if ('section' in target) {
        // Если открыто меню — ждём, пока снимется блокировка прокрутки
        if (pathname === '/') setTimeout(() => scrollTo(target.section), menuOpen ? 120 : 0)
        else navigate('/', { state: { section: target.section } })
      } else {
        navigate(target.to)
      }
    },
    [navigate, pathname, scrollTo, menuOpen, setMenuOpen],
  )
}
