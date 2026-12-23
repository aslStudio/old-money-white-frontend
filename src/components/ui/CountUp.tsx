import { animate, useInView } from 'motion/react'
import { useEffect, useRef } from 'react'

/** Число, которое «набегает» при появлении */
export function CountUp({ value, start = true, duration = 1.8 }: { value: number; start?: boolean; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || !start) return
    const controls = animate(0, value, {
      duration,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => (el.textContent = String(Math.round(v))),
    })
    return () => controls.stop()
  }, [inView, start, value, duration])

  return <span ref={ref}>{start ? 0 : value}</span>
}
