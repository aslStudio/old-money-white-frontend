import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import pic from '@/assets/img/blend-scatter.jpg'
import { NEWSLETTER_PERKS } from '@/mocks/content'
import { subscribe } from '@/mocks/api'
import { isEmail } from '@/lib/validate'
import { EASE } from '@/lib/motion'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import s from './Newsletter.module.scss'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [invalid, setInvalid] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!isEmail(email)) return setInvalid(true)
    setStatus('sending')
    await subscribe(email)
    setStatus('done')
  }

  return (
    <section className={s.section} id="newsletter">
      <div className={s.inner}>
        <Reveal className={s.pic} y={60}>
          <img src={pic} alt="Россыпь соляного купажа" loading="lazy" />
        </Reveal>
        <Reveal y={30}>
          <div className={s.cap}>Рассылка раз в месяц</div>
          <h2 className={s.title}>
            Узнавайте <em>первыми</em>
          </h2>
          <ul className={s.list}>
            {NEWSLETTER_PERKS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <AnimatePresence mode="wait" initial={false}>
            {status === 'done' ? (
              <motion.p
                key="done"
                className={s.done}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                Спасибо! Первое письмо придёт в начале месяца.
              </motion.p>
            ) : (
              <motion.form key="form" className={s.row} onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }}>
                <label className={[s.input, invalid && s.invalid].filter(Boolean).join(' ')}>
                  <span className="visually-hidden">Ваш e-mail</span>
                  <input
                    type="email"
                    placeholder="Ваш e-mail"
                    value={email}
                    autoComplete="email"
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setInvalid(false)
                    }}
                  />
                </label>
                <Button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? '…' : 'Подписаться'}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
          <div className={s.agree}>Нажимая «Подписаться», вы соглашаетесь на обработку персональных данных</div>
        </Reveal>
      </div>
    </section>
  )
}
