import { motion } from 'motion/react'
import { useId } from 'react'
import s from './Tabs.module.scss'

interface Props<T extends string> {
  items: { id: T; label: string }[]
  value: T
  onChange: (v: T) => void
}

export function Tabs<T extends string>({ items, value, onChange }: Props<T>) {
  const id = useId()
  return (
    <div className={s.tabs} role="tablist">
      {items.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={t.id === value}
          className={[s.tab, t.id === value && s.on].filter(Boolean).join(' ')}
          onClick={() => onChange(t.id)}
        >
          {t.label}
          {t.id === value && (
            <motion.i className={s.bar} layoutId={`tab-${id}`} transition={{ type: 'spring', stiffness: 380, damping: 34 }} />
          )}
        </button>
      ))}
    </div>
  )
}
