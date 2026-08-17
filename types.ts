export type SpreadKind = 'stats' | 'scale' | 'timeline' | 'compare' | 'flow' | 'cycle' | 'layers' | 'tree' | 'map' | 'anatomy'

export interface SpreadNode {
  l: string
  sub?: string
  focus?: boolean
}

export interface Spread {
  kind: SpreadKind
  title: string
  nodes: SpreadNode[]
  focal: number
}

export interface Item {
  id: number
  c: string        // category id
  t: string        // title
  s: string        // subtitle
  b: string        // body (locked items: empty string)
  facts: string[]  // 3 stat strings
  hook: string     // teaser line
  free: boolean
  v: Spread
  rel: number[]    // 3 related item ids
}

export interface Category {
  id: string
  label: string
  emoji: string
}

export interface Meta {
  slug: string
  title: string
  tagline: string
  accent: string
  monogram: string
  pricing: { day: number; currency: string; passMonthly: number; passCurrency: string }
  year: number
  source: string
}
