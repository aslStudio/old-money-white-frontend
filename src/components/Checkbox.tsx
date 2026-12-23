import type { ReactNode } from 'react'
import s from './Checkbox.module.scss'

interface Props {
  checked: boolean
  onChange: (v: boolean) => void
  children: ReactNode
  invalid?: boolean
  className?: string
}

export function Checkbox({ checked, onChange, children, invalid, className }: Props) {
  return (
    <label className={[s.check, invalid && s.invalid, className].filter(Boolean).join(' ')}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <i />
      {children}
    </label>
  )
}
