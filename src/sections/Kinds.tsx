import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KINDS } from '@/mocks/content'
import { useNav } from '@/hooks/useNav'
import { EASE } from '@/lib/motion'
import { ArrowButton } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import s from './Kinds.module.scss'

export function Kinds() {
  const [active, setActive] = useState(0)
  const go = useNav()
  const kind = KINDS[active]

  return (
    <section className={s.section} id="kinds">
      <div className={s.inner}>
        <Reveal className={s.pic} y={60}>
          <AnimatePresence initial={false}>
            <motion.img
              key={kind.image}
              src={kind.image}
              alt={kind.title}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: EASE }}
            />
          </AnimatePresence>
        </Reveal>

        <div>
          <Reveal y={24}>
            <div className={s.cap}>Узнайте свою соль</div>
            <h2 className={s.title}>
              Три вида — <em>три задачи</em> на кухне
            </h2>
          </Reveal>
          <div className={s.list}>
            {KINDS.map((k, i) => (
              <motion.div
                key={k.no}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
              >
                <Link
                  to={k.to}
                  className={[s.row, i === active && s.on].filter(Boolean).join(' ')}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <b>{k.no}</b>
                  <div>
                    <h3>{k.title}</h3>
                    <p>{k.text}</p>
                  </div>
                  <span className={s.go}>{k.cta} →</span>
                </Link>
              </motion.div>
            ))}
          </div>
          <Reveal className={s.note} y={20}>
            <span>Не знаете, какую выбрать? Нутрициолог ответит за 48 часов.</span>
            <ArrowButton onClick={() => go({ label: 'consult', section: 'consult' })}>Задать вопрос</ArrowButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
