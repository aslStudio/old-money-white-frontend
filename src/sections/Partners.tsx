import { PARTNERS } from '@/mocks/content'
import { Button } from '@/components/ui/Button'
import { CountUp } from '@/components/ui/CountUp'
import { Ornament } from '@/components/ui/Ornament'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHead } from '@/components/ui/SectionHead'
import { useUi } from '@/context/UiContext'
import s from './Partners.module.scss'

export function Partners() {
  const { notify } = useUi()
  const loop = [...PARTNERS, ...PARTNERS]

  return (
    <section className={s.section} id="partners">
      <div className={s.inner}>
        <Ornament small className={s.orn} />
        <SectionHead
          cap="Партнёры"
          title={
            <>
              Нам <em>доверяют</em>
            </>
          }
          text="Рестораны, пекарни, фермерские магазины, Ozon и Яндекс Маркет."
        />
      </div>
      <Reveal className={s.marquee} y={30}>
        <div className={s.track}>
          {loop.map((p, i) => (
            <div className={s.tile} key={i} aria-hidden={i >= PARTNERS.length}>
              <img src={p.logo} alt={i < PARTNERS.length ? p.name : ''} loading="lazy" />
            </div>
          ))}
        </div>
      </Reveal>
      <div className={s.inner}>
        <Reveal className={s.bottom} y={20}>
          <div className={s.num}>
            <CountUp value={20} />+
          </div>
          <span>партнёров по всей России — от ресторанов до маркетплейсов</span>
          <Button variant="outline" onClick={() => notify('Демо: заявка партнёра будет отправлена менеджеру')}>
            Стать партнёром
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
