export interface Card {
  title: string
  text: string
  tag?: string
  href?: string
}

export interface CalendarEntry {
  code: string
  date: string
  title: string
  summary: string
  isCurrent?: boolean
}

export type Block = { title?: string } & (
  | { type: 'cards' | 'steps' | 'details'; items: Card[] }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'note' | 'text' | 'code'; text: string }
  | { type: 'checklist'; items: { id: string; text: string }[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'links'; items: (Card & { href: string })[] }
)

export interface Section {
  id: string
  nav: string
  title: string
  intro?: string
  blocks?: Block[]
}
