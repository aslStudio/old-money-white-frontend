import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useRef, useState } from 'react'
import { HISTORY } from '@/mocks/content'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { EASE } from '@/lib/motion'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './History.module.scss'

export function History() {
  const isMobile = useIsMobile()
  const timelineRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  // Десктоп: линия заполняется по мере прокрутки страницы. Мобильная: по горизонтальной ленте.
  const page = useScroll({ target: timelineRef, offset: ['start 85%', 'end 55%'] })
  const track = useScroll({ container: trackRef })
  const progress = isMobile ? track.scrollXProgress : page.scrollYProgress
  const scaleX = useTransform(progress, [0, 1], [isMobile ? 0.25 : 0.04, 1])

  const [reached, setReached] = useState(() => (window.innerWidth <= 900 ? 1 : 0))
  useMotionValueEvent(progress, 'change', (v) => {
    const n = isMobile ? Math.ceil(v * (HISTORY.length - 1)) + 1 : Math.floor(v * HISTORY.length + 0.35)
    setReached(Math.min(HISTORY.length, Math.max(isMobile ? 1 : 0, n)))
  })

  return (
    <section className={s.section} id="history">
      <div className={s.inner}>
        <SectionHead
          cap="Как рождается соль"
          title={
            <>
              Наша <em>история</em>
            </>
          }
          text="Состав, цвет и вкус соли зависят от акватории, погоды и глубины забора воды — поэтому каждая партия немного другая."
        />
        <div className={s.track} ref={trackRef} data-lenis-prevent-horizontal>
          <div className={s.timeline} ref={timelineRef}>
            <div className={s.rail}>
              <motion.i style={{ scaleX }} />
            </div>
            <div className={s.grid}>
              {HISTORY.map((step, i) => (
                <motion.article
                  key={step.year}
                  className={s.item}
                  initial={{ opacity: 0, y: 70 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 1, ease: EASE, delay: isMobile ? 0 : i * 0.14 }}
                >
                  <div className={[s.diamond, i < reached && s.reached].filter(Boolean).join(' ')} />
                  <div className={s.frame}>
                    <img src={step.image} alt={step.title} loading="lazy" />
                  </div>
                  <div className={s.year}>{step.year}</div>
                  <h3 className={s.title}>{step.title}</h3>
                  <p className={s.text}>{step.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
