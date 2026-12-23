import type { HistoryStep, Partner, SaltKind, Social } from './types'

import h01 from '@/assets/history/h01.jpg'
import h02 from '@/assets/history/h02.jpg'
import h03 from '@/assets/history/h03.jpg'
import h04 from '@/assets/history/h04.jpg'
import scatter from '@/assets/img/salt-scatter.jpg'
import flower from '@/assets/img/hero-flower.jpg'
import blend from '@/assets/img/blend-scatter.jpg'

const partnerLogos = import.meta.glob<string>('@/assets/partners/*.png', {
  eager: true,
  import: 'default',
})

export const HERO = {
  label: 'Белое море · Чупа · с 2014 года',
  lines: ['Соль, сваренная', 'по технологии'],
  accent: 'XVI века',
  text: 'Выпариваем воду Белого моря вручную, медленно и на огне — без консервантов, антислёживателей и отбеливателей.',
  facts: [
    { value: 67, label: 'микроэлементов' },
    { value: 'XVI', label: 'век технологии' },
    { value: 0, label: 'добавок и отбеливателей' },
  ],
  seal: 'ЕДИНСТВЕННАЯ СОЛЕВАРНЯ В РОССИИ · ',
} as const

export const HISTORY: HistoryStep[] = [
  {
    year: '2014',
    title: 'Возрождаем промысел',
    text: 'Небольшая команда возвращает на Белое море поморский солеваренный промысел.',
    image: h01,
  },
  {
    year: 'XVI век',
    title: 'Выварка по-поморски',
    text: 'Воду медленно выпариваем на огне — так же, как варили соль поморы.',
    image: h02,
  },
  {
    year: 'с РАН',
    title: 'Изучаем состав',
    text: 'Вместе с биологической станцией РАН: в нашей соли 67 микроэлементов.',
    image: h03,
  },
  {
    year: 'сегодня',
    title: 'На вашем столе',
    text: 'Новая солеварня в Чупе, десять купажей и первый в России соляной цветок.',
    image: h04,
  },
]

export const KINDS: SaltKind[] = [
  {
    no: '01',
    title: 'Чистая морская соль',
    text: 'Универсальная: для готовки, засолки и выпечки. Мягкий вкус без горечи.',
    cta: 'Купить',
    image: scatter,
    to: '/product/naturalnaya',
  },
  {
    no: '02',
    title: 'Соляной цветок',
    text: 'Нежные кристаллы с поверхности воды. Посыпать готовое блюдо перед подачей.',
    cta: 'Купить',
    image: flower,
    to: '/product/solyanoy-cvetok',
  },
  {
    no: '03',
    title: 'Соляные купажи',
    text: 'С клюквой, брусникой, можжевельником, фукусом — к рыбе, дичи и салатам.',
    cta: 'Смотреть купажи',
    image: blend,
    to: '/catalog?cat=blend',
  },
]

export const PARTNERS: Partner[] = Object.keys(partnerLogos)
  .sort()
  .map((key, i) => ({ name: `Партнёр ${i + 1}`, logo: partnerLogos[key] }))

export const SOCIALS: Social[] = [
  {
    id: 'vk',
    title: 'ВКонтакте',
    text: 'Новости солеварни, акции и розыгрыши',
    handle: 'vk.com/russian_arcticsalt',
    href: 'https://vk.com/russian_arcticsalt',
  },
  {
    id: 'tg',
    title: 'Telegram',
    text: 'Рецепты, закулисье и новинки первыми',
    handle: 't.me/russian_arcticsalt',
    href: 'https://t.me/russian_arcticsalt',
  },
  {
    id: 'pin',
    title: 'Pinterest',
    text: 'Подборки сервировок и идей для подарков',
    handle: 'pin.it/4BIATwU',
    href: 'https://pin.it/4BIATwU',
  },
]

export const NEWSLETTER_PERKS = [
  'Новые купажи и сезонные наборы — раньше всех',
  'Рецепты от шеф-поваров ресторанов-партнёров',
  'Приглашения на фестивали и дегустации',
]

export const CONTACTS = {
  phone: '+7 (499) 994-99-83',
  phoneHref: 'tel:+74999949983',
  email: 'info@arcticsalt.ru',
  hours: 'с 9 до 17',
}

export type NavTarget = { label: string; to: string } | { label: string; section: string }

export const NAV: NavTarget[] = [
  { label: 'Каталог', to: '/catalog' },
  { label: 'Подарки', to: '/catalog?cat=set' },
  { label: 'Новости', section: 'socials' },
  { label: 'О нас', section: 'history' },
]

export const FOOTER_MENU: NavTarget[] = [
  { label: 'Главная', to: '/' },
  { label: 'Каталог', to: '/catalog' },
  { label: 'Подарочные наборы', to: '/catalog?cat=set' },
  { label: 'Новости', section: 'socials' },
  { label: 'О нас', section: 'history' },
]

export const FOOTER_BUYERS = ['Корзина', 'Доставка и оплата', 'Юридическим лицам', 'Возврат товаров']
