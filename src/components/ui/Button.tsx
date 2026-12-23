import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import s from './Button.module.scss'

type Variant = 'solid' | 'outline'

const cls = (variant: Variant, full?: boolean, extra?: string) =>
  [variant === 'solid' ? s.btn : s.outline, full && s.full, extra].filter(Boolean).join(' ')

export function Button({
  variant = 'solid',
  full,
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; full?: boolean }) {
  return <button type="button" className={cls(variant, full, className)} {...rest} />
}

export function ButtonLink({
  variant = 'solid',
  full,
  className,
  ...rest
}: LinkProps & { variant?: Variant; full?: boolean }) {
  return <Link className={cls(variant, full, className)} {...rest} />
}

interface ArrowProps {
  children: ReactNode
  arrow?: boolean
  className?: string
}

/** Текстовая ссылка с подчёркиванием и стрелкой */
export function ArrowLink({ children, arrow = true, className, ...rest }: ArrowProps & LinkProps) {
  return (
    <Link className={[s.link, className].filter(Boolean).join(' ')} {...rest}>
      {children}
      {arrow && <span className={s.arrow}>→</span>}
    </Link>
  )
}

export function ArrowButton({
  children,
  arrow = true,
  className,
  ...rest
}: ArrowProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={[s.link, className].filter(Boolean).join(' ')} {...rest}>
      {children}
      {arrow && <span className={s.arrow}>→</span>}
    </button>
  )
}
