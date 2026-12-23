import { AnimatePresence, motion } from 'motion/react'
import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import s from './Field.module.scss'

type Common = { label: string; error?: string; className?: string }
type InputProps = Common & { multiline?: false } & InputHTMLAttributes<HTMLInputElement>
type AreaProps = Common & { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>

export function Field(props: InputProps | AreaProps) {
  const { label, error, className } = props
  const control = props.multiline ? (
    (() => {
      const { label: _l, error: _e, className: _c, multiline: _m, ...rest } = props
      return <textarea className={s.input} {...rest} />
    })()
  ) : (
    (() => {
      const { label: _l, error: _e, className: _c, multiline: _m, ...rest } = props
      return <input className={s.input} {...rest} />
    })()
  )

  return (
    <label className={[s.field, error && s.invalid, className].filter(Boolean).join(' ')}>
      <span className={s.label}>{label}</span>
      {control}
      <AnimatePresence>
        {error && (
          <motion.span className={s.error} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  )
}
