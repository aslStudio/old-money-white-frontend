import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUi } from '@/context/UiContext'
import { Hero } from '@/sections/Hero'
import { Catalog } from '@/sections/Catalog'
import { History } from '@/sections/History'
import { Kinds } from '@/sections/Kinds'
import { Consult } from '@/sections/Consult'
import { Partners } from '@/sections/Partners'
import { Socials } from '@/sections/Socials'
import { Newsletter } from '@/sections/Newsletter'

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const { scrollTo, introDone } = useUi()

  // Пришли с другой страницы по якорю: дожидаемся занавеса и плавно едем к секции
  useEffect(() => {
    const section = (location.state as { section?: string } | null)?.section
    if (!section || !introDone) return
    const t = setTimeout(() => {
      scrollTo(section)
      navigate('.', { replace: true, state: null })
    }, 900)
    return () => clearTimeout(t)
  }, [location.state, introDone, scrollTo, navigate])

  return (
    <>
      <Hero />
      <Catalog />
      <History />
      <Kinds />
      <Consult />
      <Partners />
      <Socials />
      <Newsletter />
    </>
  )
}
