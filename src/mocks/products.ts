import type { Category, Product, Weight } from './types'

import p01Jar from '@/assets/products/p01-jar.jpg'
import p01Macro from '@/assets/products/p01-macro.jpg'
import p02Jar from '@/assets/products/p02-jar.jpg'
import p02Macro from '@/assets/products/p02-macro.jpg'
import p03Jar from '@/assets/products/p03-jar.jpg'
import p03Macro from '@/assets/products/p03-macro.jpg'
import p04Jar from '@/assets/products/p04-jar.jpg'
import p04Macro from '@/assets/products/p04-macro.jpg'
import p05Jar from '@/assets/products/p05-jar.jpg'
import p05Macro from '@/assets/products/p05-macro.jpg'
import p06Jar from '@/assets/products/p06-jar.jpg'
import p06Macro from '@/assets/products/p06-macro.jpg'
import flower from '@/assets/img/hero-flower.jpg'
import scatter from '@/assets/img/salt-scatter.jpg'
import blendScatter from '@/assets/img/blend-scatter.jpg'
import setPhoto from '@/assets/history/h04.jpg'
import setPhoto2 from '@/assets/history/h02.jpg'

const PURE: Weight[] = [
  { label: '70 г', price: 990 },
  { label: '200 г', price: 1690 },
  { label: '400 г', price: 2790 },
]
const BLEND: Weight[] = [
  { label: '70 г', price: 990 },
  { label: '200 г', price: 1790 },
]

export const CATEGORY_TABS: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'blend', label: 'Купажи' },
  { id: 'pure', label: 'Чистая соль' },
  { id: 'flower', label: 'Соляной цветок' },
  { id: 'set', label: 'Наборы' },
]

export const PRODUCTS: Product[] = [
  {
    id: 'p01',
    slug: 'naturalnaya',
    no: '01',
    title: 'Натуральная морская соль',
    category: 'pure',
    categoryLabel: 'Чистая',
    note: 'мягкий вкус без горечи',
    description:
      'Вода Белого моря, медленно выпаренная на огне. Крупные хрупкие кристаллы с мягким, чуть сладковатым вкусом — для готовки, засолки и выпечки.',
    photo: p01Jar,
    macro: p01Macro,
    weights: PURE,
    composition: 'Морская соль Белого моря, выварочная. Без добавок.',
    pairing: 'Универсальная: супы, засолка, выпечка, овощи.',
  },
  {
    id: 'p02',
    slug: 'mozhzhevelnik',
    no: '02',
    title: 'С можжевельником',
    category: 'blend',
    categoryLabel: 'Купаж',
    note: 'хвойная нота · к дичи',
    description:
      'Купаж с карельским можжевельником: смолистый, тёплый аромат, который раскрывается на горячем мясе и дичи.',
    photo: p02Jar,
    macro: p02Macro,
    weights: BLEND,
    composition: 'Морская соль Белого моря, ягоды можжевельника.',
    pairing: 'Дичь, баранина, запечённые корнеплоды.',
  },
  {
    id: 'p03',
    slug: 'klyukva',
    no: '03',
    title: 'С клюквой',
    category: 'blend',
    categoryLabel: 'Купаж',
    note: 'лёгкая кислинка · к рыбе',
    description:
      'Северная клюква, высушенная при низкой температуре, придаёт соли яркий цвет и лёгкую кислинку.',
    photo: p03Jar,
    macro: p03Macro,
    weights: BLEND,
    composition: 'Морская соль Белого моря, сушёная клюква.',
    pairing: 'Рыба, гравлакс, салаты, сырная тарелка.',
  },
  {
    id: 'p04',
    slug: 'chernoplodka',
    no: '04',
    title: 'С черноплодной рябиной',
    category: 'blend',
    categoryLabel: 'Купаж',
    note: 'терпкая · к мясу',
    description: 'Терпкая черноплодная рябина и глубокий тёмный цвет. Подчёркивает вкус стейка и томлёного мяса.',
    photo: p04Jar,
    macro: p04Macro,
    weights: BLEND,
    composition: 'Морская соль Белого моря, сушёная черноплодная рябина.',
    pairing: 'Говядина, утка, грибы.',
  },
  {
    id: 'p05',
    slug: 'oblepiha',
    no: '05',
    title: 'С облепихой',
    category: 'blend',
    categoryLabel: 'Купаж',
    note: 'яркая · к салатам',
    description: 'Солнечная облепиха — фруктовая, яркая нота. Хороша в свежих салатах и на овощах гриль.',
    photo: p05Jar,
    macro: p05Macro,
    weights: BLEND,
    composition: 'Морская соль Белого моря, сушёная облепиха.',
    pairing: 'Салаты, овощи гриль, курица.',
  },
  {
    id: 'p06',
    slug: 'fukus',
    no: '06',
    title: 'С фукусом',
    category: 'blend',
    categoryLabel: 'Купаж',
    note: 'йодная · к морепродуктам',
    description: 'Беломорская водоросль фукус: йодистый, глубокий морской вкус. Создана для морепродуктов.',
    photo: p06Jar,
    macro: p06Macro,
    weights: BLEND,
    composition: 'Морская соль Белого моря, водоросль фукус.',
    pairing: 'Мидии, устрицы, белая рыба, паста.',
  },
  {
    id: 'p07',
    slug: 'solyanoy-cvetok',
    no: '07',
    title: 'Соляной цветок',
    category: 'flower',
    categoryLabel: 'Цветок',
    note: 'первый в России · к подаче',
    description:
      'Тончайшие кристаллы, которые собирают вручную с поверхности воды. Посыпают готовое блюдо перед подачей.',
    photo: flower,
    macro: scatter,
    weights: [
      { label: '50 г', price: 1290 },
      { label: '100 г', price: 2190 },
    ],
    composition: 'Соляной цветок (fleur de sel) Белого моря.',
    pairing: 'Стейки, шоколад, карамель, томаты.',
  },
  {
    id: 'p08',
    slug: 'nabor-pomorskiy',
    no: '08',
    title: 'Набор «Поморский»',
    category: 'set',
    categoryLabel: 'Набор',
    note: 'три купажа · в подарок',
    description: 'Три купажа в подарочной коробке с открыткой: можжевельник, клюква и фукус. Лучший подарок с Севера.',
    photo: setPhoto,
    macro: blendScatter,
    weights: [{ label: '3 × 70 г', price: 2890 }],
    composition: 'Соль с можжевельником, с клюквой, с фукусом — по 70 г.',
    pairing: 'В подарок гурману, шефу, путешественнику.',
  },
  {
    id: 'p09',
    slug: 'nabor-belomorskiy',
    no: '09',
    title: 'Набор «Беломорский»',
    category: 'set',
    categoryLabel: 'Набор',
    note: 'соль и цветок · в подарок',
    description: 'Натуральная соль и соляной цветок в деревянной шкатулке: всё, что сварило море.',
    photo: setPhoto2,
    macro: flower,
    weights: [{ label: '200 г + 50 г', price: 3490 }],
    composition: 'Натуральная морская соль 200 г, соляной цветок 50 г.',
    pairing: 'Для кухни, где соль выбирают так же тщательно, как вино.',
  },
]

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug)

export const formatPrice = (value: number) => `${value.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')} ₽`
