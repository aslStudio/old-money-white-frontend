import { AnimatePresence, motion } from 'motion/react'
import { useState, type FormEvent } from 'react'
import expert from '@/assets/img/expert.jpg'
import { sendConsultRequest } from '@/mocks/api'
import { isEmail } from '@/lib/validate'
import { EASE } from '@/lib/motion'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Field } from '@/components/Field'
import { Checkbox } from '@/components/Checkbox'
import s from './Consult.module.scss'

type Errors = Partial<Record<'name' | 'email' | 'question' | 'consent', string>>

const EMPTY = { name: '', email: '', phone: '', question: '' }

export function Consult() {
  const [form, setForm] = useState(EMPTY)
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')

  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (!form.name.trim()) next.name = 'Укажите имя'
    if (!isEmail(form.email)) next.email = 'Проверьте e-mail'
    if (!form.question.trim()) next.question = 'Напишите вопрос'
    if (!consent) next.consent = 'Нужно согласие'
    setErrors(next)
    if (Object.keys(next).length) return
    setStatus('sending')
    await sendConsultRequest(form)
    setStatus('done')
  }

  return (
    <section className={`${s.section} theme-dark`} id="consult">
      <div className={s.inner}>
        <Reveal y={60}>
          <div className={s.pic}>
            <img src={expert} alt="Эксперт Соли Русского Севера" loading="lazy" />
          </div>
          <div className={s.ex}>
            <b>Эксперт Соли Русского Севера</b>
            <span>нутрициолог</span>
          </div>
        </Reveal>

        <div>
          <Reveal y={24}>
            <div className={s.cap}>Консультация</div>
            <h2 className={s.title}>
              Не знаете, какую соль <em>выбрать?</em>
            </h2>
            <p className={s.lead}>Опишите вопрос о соли и питании — эксперт ответит лично.</p>
            <div className={s.badge}>Ответ в течение 48 часов</div>
          </Reveal>

          <AnimatePresence mode="wait" initial={false}>
            {status === 'done' ? (
              <motion.div
                key="done"
                className={s.success}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <b>Спасибо, {form.name.trim()}!</b>
                <p>Вопрос отправлен. Эксперт ответит на {form.email} в течение 48 часов.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setForm(EMPTY)
                    setConsent(false)
                    setStatus('idle')
                  }}
                >
                  Задать ещё вопрос
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className={s.form}
                onSubmit={submit}
                noValidate
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 }}
              >
                <Field label="Ваше имя" placeholder="Анна" value={form.name} onChange={set('name')} error={errors.name} autoComplete="name" />
                <Field
                  label="E-mail"
                  placeholder="name@mail.ru"
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  error={errors.email}
                  autoComplete="email"
                />
                <Field
                  className={s.wide}
                  label="Телефон · необязательно"
                  placeholder="+7"
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                />
                <Field
                  multiline
                  className={s.wide}
                  label="Ваш вопрос"
                  placeholder="Какую соль выбрать для засолки рыбы?"
                  value={form.question}
                  onChange={set('question')}
                  error={errors.question}
                />
                <Checkbox
                  className={s.consent}
                  checked={consent}
                  invalid={!!errors.consent}
                  onChange={(v) => {
                    setConsent(v)
                    setErrors((er) => ({ ...er, consent: undefined }))
                  }}
                >
                  Согласен на обработку персональных данных
                </Checkbox>
                <div>
                  <Button type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Отправляем…' : 'Отправить вопрос'}
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
