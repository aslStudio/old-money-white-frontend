import logo from '@/assets/img/logo-light.png'
import { useUi } from '@/context/UiContext'
import { useNav } from '@/hooks/useNav'
import { CONTACTS, FOOTER_BUYERS, FOOTER_MENU, SOCIALS } from '@/mocks/content'
import { SocialIcon } from '@/components/ui/Icons'
import s from './Footer.module.scss'

export function Footer() {
  const go = useNav()
  const { setCartOpen } = useUi()

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          <img src={logo} alt="Соль Русского Севера" />
          <a className={s.link} href="#/">Пользовательское соглашение</a>
          <br />
          <a className={s.link} href="#/">Политика конфиденциальности</a>
        </div>
        <div className={s.col}>
          <h4>Меню</h4>
          {FOOTER_MENU.map((item) => (
            <button key={item.label} className={s.link} onClick={() => go(item)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className={s.col}>
          <h4>Покупателям</h4>
          {FOOTER_BUYERS.map((label, i) => (
            <button key={label} className={s.link} onClick={() => i === 0 && setCartOpen(true)}>
              {label}
            </button>
          ))}
        </div>
        <div className={s.col}>
          <h4>Контакты</h4>
          <a className={s.phone} href={CONTACTS.phoneHref}>
            {CONTACTS.phone}
          </a>
          <span>
            <a className={s.link} href={`mailto:${CONTACTS.email}`}>
              {CONTACTS.email}
            </a>{' '}
            · {CONTACTS.hours}
          </span>
          <div className={s.socials}>
            {SOCIALS.map((soc) => (
              <a key={soc.id} href={soc.href} target="_blank" rel="noreferrer" aria-label={soc.title}>
                <SocialIcon id={soc.id} size={15} />
              </a>
            ))}
          </div>
        </div>
        <div className={s.copy}>
          <span>© 2026 Соль Русского Севера · Сделано в Карелии</span>
          <span>Чупа · Белое море</span>
        </div>
      </div>
    </footer>
  )
}
