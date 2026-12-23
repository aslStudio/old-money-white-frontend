import { AnimatePresence, MotionConfig } from 'motion/react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useUi } from '@/context/UiContext'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { Preloader } from '@/components/layout/Preloader'
import { PageTransition } from '@/components/layout/PageTransition'
import { Toast } from '@/components/layout/Toast'
import Home from '@/pages/Home'
import CatalogPage from '@/pages/CatalogPage'
import ProductPage from '@/pages/ProductPage'

export default function App() {
  const location = useLocation()
  const { scrollTo } = useUi()

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <Header />
      <MobileMenu />
      <AnimatePresence mode="wait" onExitComplete={() => scrollTo(0, true)}>
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/product/:slug" element={<ProductPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <Toast />
    </MotionConfig>
  )
}
