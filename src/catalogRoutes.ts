import { CATALOG } from './catalog.ts'
import type { CatalogItem } from './catalog.ts'

export const mainChallenge = CATALOG.find((item) => item.id === 'm57-jean')
export const mainChallengePath = '/retos/m57-jean/'

export function getCardPath(id: string) {
  return `/fichas/${encodeURIComponent(id)}/`
}

export const catalogPaths = [
  ...CATALOG.map((item) => getCardPath(item.id)),
  ...(mainChallenge ? [mainChallengePath] : []),
]

type CatalogPage =
  | { kind: 'catalog' }
  | { kind: 'card'; item: CatalogItem }
  | { kind: 'challenge'; item: CatalogItem }
  | { kind: 'not-found' }

export function getCatalogPage(pathname: string): CatalogPage {
  const path = `${pathname.replace(/\/+$/, '')}/`

  if (path === '/') return { kind: 'catalog' }
  if (path === mainChallengePath && mainChallenge) {
    return { kind: 'challenge', item: mainChallenge }
  }

  const item = CATALOG.find((candidate) => getCardPath(candidate.id) === path)
  return item ? { kind: 'card', item } : { kind: 'not-found' }
}
