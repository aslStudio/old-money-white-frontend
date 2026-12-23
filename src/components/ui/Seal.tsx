import { useId } from 'react'
import seal from '@/assets/img/seal.png'
import { HERO } from '@/mocks/content'
import s from './Seal.module.scss'

/** Печать с бегущей по кругу надписью */
export function Seal({ size = 'md', className }: { size?: 'md' | 'sm'; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={[s.seal, size === 'sm' && s.sm, className].filter(Boolean).join(' ')}>
      <svg viewBox="0 0 120 120" aria-hidden>
        <defs>
          <path id={id} d="M60,60 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
        </defs>
        <text>
          <textPath href={`#${id}`}>{HERO.seal}</textPath>
        </text>
      </svg>
      <div className={s.emblem}>
        <img src={seal} alt="Единственная солеварня в России" />
      </div>
    </div>
  )
}
