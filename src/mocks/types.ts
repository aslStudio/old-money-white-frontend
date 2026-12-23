export type Category = 'pure' | 'blend' | 'flower' | 'set'

export interface Weight {
  label: string
  price: number
}

export interface Product {
  id: string
  slug: string
  no: string
  title: string
  category: Category
  categoryLabel: string
  /** Короткая подпись на фото при наведении */
  note: string
  description: string
  photo: string
  macro: string
  weights: Weight[]
  composition: string
  pairing: string
}

export interface HistoryStep {
  year: string
  title: string
  text: string
  image: string
}

export interface SaltKind {
  no: string
  title: string
  text: string
  cta: string
  image: string
  to: string
}

export interface Partner {
  name: string
  logo: string
}

export type SocialId = 'vk' | 'tg' | 'pin'

export interface Social {
  id: SocialId
  title: string
  text: string
  handle: string
  href: string
}
