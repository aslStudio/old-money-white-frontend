import { motion } from 'motion/react'
import { SOCIALS } from '@/mocks/content'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { EASE } from '@/lib/motion'
import { SocialIcon } from '@/components/ui/Icons'
import { SectionHead } from '@/components/ui/SectionHead'
import s from './Socials.module.scss'

export function Socials() {
  const isMobile = useIsMobile()
  return (
    <section className={s.section} id="socials">
      <div className={s.inner}>
        <SectionHead
          cap="Соцсети"
          title={
            <>
              Будьте <em>на связи</em>
            </>
          }
          text="Показываем, как варится соль, делимся рецептами и первыми рассказываем о новых купажах."
        />
        <div className={s.grid}>
          {SOCIALS.map((soc, i) => (
            <motion.a
              key={soc.id}
              className={s.item}
              href={soc.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: EASE, delay: isMobile ? 0 : i * 0.12 }}
            >
              <span className={s.icon}>
                <SocialIcon id={soc.id} />
              </span>
              <h3>{soc.title}</h3>
              <p>{soc.text}</p>
              <small>{soc.handle} →</small>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
