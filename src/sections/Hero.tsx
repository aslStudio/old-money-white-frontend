import { motion, useScroll, useTransform, type Variants } from 'motion/react'
import { useRef } from 'react'
import heroImg from '@/assets/img/hero-flower.jpg'
import scatter from '@/assets/img/salt-scatter.jpg'
import { useUi } from '@/context/UiContext'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { useNav } from '@/hooks/useNav'
import { HERO } from '@/mocks/content'
import { EASE, EASE_IO } from '@/lib/motion'
import { ArrowButton, ButtonLink } from '@/components/ui/Button'
import { CountUp } from '@/components/ui/CountUp'
import { Seal } from '@/components/ui/Seal'
import s from './Hero.module.scss'

const DUST = [
  { left: '8%', d: '0s', x: '-30px' },
  { left: '22%', d: '2.5s', x: '20px' },
  { left: '38%', d: '5s', x: '-10px' },
  { left: '52%', d: '1.2s', x: '30px' },
  { left: '66%', d: '7s', x: '-20px' },
  { left: '30%', d: '9s', x: '10px' },
  { left: '80%', d: '3.6s', x: '-40px' },
  { left: '14%', d: '6s', x: '25px' },
]

export function Hero() {
  const { introDone } = useUi()
  const isMobile = useIsMobile()
  const go = useNav()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const picY = useTransform(scrollYProgress, [0, 1], ['0px', '90px'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0px', '-60px'])

  const state = introDone ? 'shown' : 'hidden'
  // Повторный заход на главную — ждём, пока уедет занавес перехода
  const base = 0.15

  const reveal: Variants = {
    hidden: { clipPath: 'inset(100% 0 0 0)' },
    shown: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 1.5, ease: EASE_IO, delay: base } },
  }
  const zoom: Variants = {
    hidden: { scale: 1.3 },
    shown: { scale: 1, transition: { duration: 2.6, ease: EASE, delay: base } },
  }
  const frame: Variants = {
    hidden: { opacity: 0, scale: 1.06 },
    shown: { opacity: 1, scale: 1, transition: { duration: 1.4, ease: EASE, delay: base + 0.9 } },
  }
  const line: Variants = {
    hidden: { y: '105%' },
    shown: (i: number) => ({ y: 0, transition: { duration: 1.2, ease: EASE, delay: base + 0.45 + i * 0.14 } }),
  }
  const up: Variants = {
    hidden: { opacity: 0, y: 24 },
    shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 1, ease: EASE, delay: base + 0.7 + i * 0.12 } }),
  }

  return (
    <section className={s.hero} ref={ref} aria-label="Соль Русского Севера">
      <div className={s.media}>
        <motion.div className={s.pic} variants={reveal} initial="hidden" animate={state}>
          <motion.div className={s.parallax} style={{ y: picY }}>
            <motion.div className={s.zoom} variants={zoom} initial="hidden" animate={state}>
              <img className={s.img} src={heroImg} alt="Кристаллы соляного цветка Белого моря" fetchPriority="high" />
            </motion.div>
          </motion.div>
          <div className={s.glow} />
          <div className={s.dust} aria-hidden>
            {DUST.map((d, i) => (
              <i key={i} style={{ left: d.left, ['--d' as string]: d.d, ['--x' as string]: d.x }} />
            ))}
          </div>
        </motion.div>
        <motion.div className={s.frame} variants={frame} initial="hidden" animate={state} />

        <motion.div
          className={s.oval}
          initial={{ opacity: 0, x: -30 }}
          animate={introDone ? { opacity: 1, x: 0 } : undefined}
          transition={{ duration: 1.2, ease: EASE, delay: base + 1.1 }}
        >
          <div className={s.bob}>
            <img src={scatter} alt="Россыпь морской соли" />
          </div>
        </motion.div>
        <motion.div
          className={s.seal}
          initial={{ opacity: 0, y: 24, rotate: -20 }}
          animate={introDone ? { opacity: 1, y: 0, rotate: 0 } : undefined}
          transition={{ duration: 1.2, ease: EASE, delay: base + 1.3 }}
        >
          <Seal size={isMobile ? 'sm' : 'md'} />
        </motion.div>
      </div>

      <div className={s.container}>
        <motion.div className={s.text} style={{ y: textY }} initial="hidden" animate={state}>
          <motion.div className={s.label} variants={up} custom={0}>
            {HERO.label}
          </motion.div>
          <h1 className={s.title}>
            {HERO.lines.map((l, i) => (
              <span className={s.line} key={l}>
                <motion.span variants={line} custom={i}>
                  {l}
                </motion.span>
              </span>
            ))}
            <span className={s.line}>
              <motion.span variants={line} custom={HERO.lines.length}>
                <em>{HERO.accent}</em>
              </motion.span>
            </span>
          </h1>
          <motion.p className={s.lead} variants={up} custom={2}>
            {HERO.text}
          </motion.p>
          <motion.div className={s.cta} variants={up} custom={3}>
            <ButtonLink to="/catalog">Перейти в каталог</ButtonLink>
            <ArrowButton onClick={() => go({ label: 'kinds', section: 'kinds' })}>Подобрать соль</ArrowButton>
          </motion.div>
        </motion.div>

        <motion.div className={s.facts} initial="hidden" animate={state} variants={up} custom={4}>
          {HERO.facts.map((f) => (
            <div key={f.label}>
              <b>{typeof f.value === 'number' ? <CountUp value={f.value} start={introDone} /> : f.value}</b>
              <span>{f.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
