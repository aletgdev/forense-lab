import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  Flag,
  Fingerprint,
  FolderOpen,
  HardDrive,
  Link2,
  MemoryStick,
  Moon,
  Network,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sun,
  TriangleAlert,
  X,
} from 'lucide-react'
import { CATALOG, LEVEL_LABEL, TYPE_LABEL } from './catalog'
import type { CatalogItem, ItemType, Level } from './catalog'
import { getCardPath, getCatalogPage, mainChallenge, mainChallengePath } from './catalogRoutes'
import M57JeanChallenge from './M57JeanChallenge'

type Theme = 'light' | 'dark'

const themeStorageKey = 'forense-lab-theme'
const issueFormUrl = 'https://github.com/aletgdev/forense-lab/issues/new'
const backLinkClass =
  'mb-5 inline-flex items-center gap-2 rounded text-sm font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 in-[.catalog-dark]:text-teal-300'

function getReportUrl(item: CatalogItem) {
  const fields = new URLSearchParams({
    title: `Enlace roto: ${item.title}`,
    body: [
      `Ficha: ${item.title}`,
      `ID de la ficha: ${item.id}`,
      `Enlace: ${item.url}`,
      '',
      '### ¿Qué ocurre al abrir el enlace?',
      '',
      '### Enlace de reemplazo (si lo conoces)',
      '',
    ].join('\n'),
  })

  return `${issueFormUrl}?${fields}`
}

function readTheme(): Theme {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(themeStorageKey) === 'light'
      ? 'light'
      : 'dark'
  } catch {
    return 'dark'
  }
}

const typeIcons = {
  disco: HardDrive,
  memoria: MemoryStick,
  movil: Smartphone,
  red: Network,
  caso: FolderOpen,
} satisfies Record<ItemType, typeof HardDrive>

const levelStyles: Record<Level, string> = {
  principiante: 'bg-teal-50 text-teal-800 ring-teal-700/15 in-[.catalog-dark]:bg-teal-400/10 in-[.catalog-dark]:text-teal-200 in-[.catalog-dark]:ring-teal-400/25',
  intermedio: 'bg-amber-50 text-amber-900 ring-amber-700/15 in-[.catalog-dark]:bg-amber-400/10 in-[.catalog-dark]:text-amber-200 in-[.catalog-dark]:ring-amber-400/25',
  avanzado: 'bg-violet-50 text-violet-800 ring-violet-700/15 in-[.catalog-dark]:bg-violet-400/10 in-[.catalog-dark]:text-violet-200 in-[.catalog-dark]:ring-violet-400/25',
}

const selectClassName =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 in-[.catalog-dark]:border-slate-600 in-[.catalog-dark]:bg-slate-950 in-[.catalog-dark]:text-slate-100 in-[.catalog-dark]:focus-visible:outline-teal-300'

function normalizeSearch(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
}

const catalogIndex = CATALOG.map((item) => ({
  item,
  searchText: normalizeSearch(
    [
      item.title,
      item.source,
      item.description,
      item.format,
      item.tools,
      TYPE_LABEL[item.type],
      LEVEL_LABEL[item.level],
      ...item.practice,
    ].join(' '),
  ),
}))

function CatalogCard({ item, standalone = false }: { item: CatalogItem; standalone?: boolean }) {
  const TypeIcon = typeIcons[item.type]
  const Heading = standalone ? 'h1' : 'h2'

  return (
    <article
      id={`ficha-${item.id}`}
      aria-labelledby={`titulo-ficha-${item.id}`}
      className="flex h-full scroll-mt-6 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-slate-300 target:border-teal-600 in-[.catalog-dark]:border-slate-800 in-[.catalog-dark]:bg-slate-900 in-[.catalog-dark]:shadow-black/20 in-[.catalog-dark]:hover:border-slate-600 in-[.catalog-dark]:target:border-teal-300"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-3.5 in-[.catalog-dark]:border-slate-800 in-[.catalog-dark]:bg-slate-950/45">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 in-[.catalog-dark]:text-slate-200">
          <TypeIcon aria-hidden="true" className="size-[1.125rem] shrink-0 text-teal-700 in-[.catalog-dark]:text-teal-300" />
          {TYPE_LABEL[item.type]}
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${levelStyles[item.level]}`}
        >
          {LEVEL_LABEL[item.level]}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1.5 text-sm font-medium text-teal-800 in-[.catalog-dark]:text-teal-300">{item.source}</p>
        <Heading id={`titulo-ficha-${item.id}`} className={`font-semibold leading-snug tracking-tight ${standalone ? 'text-3xl' : 'text-xl'}`}>
          {item.title}
        </Heading>
        <p className="mt-3 text-sm leading-6 text-slate-600 in-[.catalog-dark]:text-slate-300">{item.description}</p>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-slate-100 py-3 text-sm in-[.catalog-dark]:border-slate-800">
          <div>
            <dt className="text-xs font-medium text-slate-600 in-[.catalog-dark]:text-slate-400">Formato</dt>
            <dd className="mt-0.5 font-medium text-slate-800 in-[.catalog-dark]:text-slate-200">{item.format}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-slate-600 in-[.catalog-dark]:text-slate-400">Tamaño</dt>
            <dd className="mt-0.5 font-medium text-slate-800 in-[.catalog-dark]:text-slate-200">{item.size}</dd>
          </div>
        </dl>

        <ul aria-label="Temas de práctica" className="mt-4 flex flex-wrap gap-1.5">
          {item.practice.map((topic) => (
            <li key={topic} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-700 in-[.catalog-dark]:bg-slate-800 in-[.catalog-dark]:text-slate-200">
              {topic}
            </li>
          ))}
        </ul>

        <p className="mt-3 text-xs leading-5 text-slate-600 in-[.catalog-dark]:text-slate-300">
          <span className="font-semibold text-slate-800 in-[.catalog-dark]:text-slate-100">Herramientas</span> {item.tools}
        </p>

        {item.warning && (
          <p className="mt-4 flex gap-2 rounded-lg bg-amber-50 px-3 py-2.5 text-xs leading-5 text-amber-950 in-[.catalog-dark]:bg-amber-400/10 in-[.catalog-dark]:text-amber-200">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>{item.warning}</span>
          </p>
        )}

        <div className="mt-auto pt-5">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver descarga de ${item.title} (abre en otra pestaña)`}
            className="inline-flex w-full items-center justify-between gap-3 rounded-lg bg-teal-800 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 in-[.catalog-dark]:bg-teal-300 in-[.catalog-dark]:text-slate-950 in-[.catalog-dark]:hover:bg-teal-200 in-[.catalog-dark]:focus-visible:outline-teal-300"
          >
            Ver descarga
            <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
          </a>
          {item.id === mainChallenge?.id && (
            <a
              href={mainChallengePath}
              className="mt-3 inline-flex w-full items-center gap-2 rounded-lg border border-teal-600/30 px-3.5 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 in-[.catalog-dark]:text-teal-300 in-[.catalog-dark]:hover:bg-teal-400/10"
            >
              <BookOpen aria-hidden="true" className="size-4" />
              Abrir el reto guiado
            </a>
          )}
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-teal-800 in-[.catalog-dark]:text-teal-300">
            {!standalone && (
              <a
                href={getCardPath(item.id)}
                className="inline-flex items-center gap-1.5 rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Link2 aria-hidden="true" className="size-4" />
                Ver ficha
              </a>
            )}
            <a
              href={getReportUrl(item)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Reportar un enlace roto de ${item.title} en GitHub`}
              className="inline-flex items-center gap-1.5 rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <Flag aria-hidden="true" className="size-4" />
              Reportar enlace
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [theme, setTheme] = useState(readTheme)
  const [query, setQuery] = useState('')
  const [type, setType] = useState<ItemType | ''>('')
  const [level, setLevel] = useState<Level | ''>('')
  const page = getCatalogPage(typeof window !== 'undefined' ? window.location.pathname : '/')
  const pageTitle = page.kind === 'card' ? page.item.title
    : page.kind === 'challenge' ? 'Reto M57-Jean'
    : page.kind === 'not-found' ? 'Página no encontrada'
    : null

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | Forense Lab` : 'Forense Lab'
  }, [pageTitle])

  const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean)
  const items = catalogIndex
    .filter(({ item, searchText }) => (
      (!type || item.type === type) &&
      (!level || item.level === level) &&
      terms.every((term) => searchText.includes(term))
    ))
    .map(({ item }) => item)
  const hasFilters = Boolean(query || type || level)
  const isDark = theme === 'dark'
  const ThemeIcon = isDark ? Sun : Moon

  function toggleTheme() {
    const nextTheme = isDark ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme)
    } catch {
      // The theme still works for the current page when storage is unavailable.
    }
  }

  function resetFilters() {
    setQuery('')
    setType('')
    setLevel('')
  }

  return (
    <div className={`min-h-screen antialiased ${isDark ? 'catalog-dark scheme-dark bg-slate-950 text-slate-100' : 'scheme-light bg-slate-50 text-slate-950'}`}>
      <header className="border-b border-teal-800/15 bg-linear-to-br from-white via-slate-50 to-teal-50 in-[.catalog-dark]:border-teal-500/35 in-[.catalog-dark]:from-slate-950 in-[.catalog-dark]:via-slate-900 in-[.catalog-dark]:to-teal-950">
        <div className={`mx-auto max-w-7xl px-5 sm:px-8 ${page.kind === "catalog" ? "py-10 sm:py-14" : "py-5"}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a href="/" className="inline-flex items-center gap-2.5 rounded text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2">
              <span className="grid size-9 place-items-center rounded-lg bg-teal-100 text-teal-800 in-[.catalog-dark]:bg-teal-400/15 in-[.catalog-dark]:text-teal-300">
                <Fingerprint aria-hidden="true" className="size-5" />
              </span>
              Forense Lab
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 in-[.catalog-dark]:border-slate-600 in-[.catalog-dark]:bg-slate-900 in-[.catalog-dark]:text-slate-100 in-[.catalog-dark]:hover:bg-slate-800 in-[.catalog-dark]:focus-visible:outline-teal-300"
            >
              <ThemeIcon aria-hidden="true" className="size-4" />
              {isDark ? 'Modo claro' : 'Modo oscuro'}
            </button>
          </div>
          {page.kind === 'catalog' && (
            <>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
                Catálogo de imágenes forenses
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 in-[.catalog-dark]:text-slate-300">
                Encuentra imágenes de disco, memoria, móvil y red para practicar análisis forense.
              </p>
            </>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-10">
        {page.kind === 'catalog' && (
          <>
            {mainChallenge && (
              <section aria-labelledby="reto-principal" className="mb-6 rounded-xl border border-teal-200 bg-teal-50/70 p-5 sm:p-6 in-[.catalog-dark]:border-teal-400/30 in-[.catalog-dark]:bg-teal-400/5">
                <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 in-[.catalog-dark]:text-teal-300">
                  <BookOpen aria-hidden="true" className="size-4" />
                  Reto principal
                </p>
                <h2 id="reto-principal" className="text-2xl font-semibold tracking-tight">
                  M57-Jean: la hoja de cálculo de Jean
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700 in-[.catalog-dark]:text-slate-200">
                  <strong>Objetivo.</strong> Reconstruye el recorrido de una hoja de cálculo y documenta qué pruebas vinculan el archivo con un correo.
                </p>
                <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  <div>
                    <dt className="text-slate-600 in-[.catalog-dark]:text-slate-400">Nivel</dt>
                    <dd className="font-semibold">{LEVEL_LABEL[mainChallenge.level]}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-600 in-[.catalog-dark]:text-slate-400">Tamaño de descarga</dt>
                    <dd className="font-semibold">{mainChallenge.size}</dd>
                  </div>
                </dl>
                <a
                  href={mainChallengePath}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-teal-800 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 in-[.catalog-dark]:bg-teal-300 in-[.catalog-dark]:text-slate-950 in-[.catalog-dark]:hover:bg-teal-200 in-[.catalog-dark]:focus-visible:outline-teal-300"
                >
                  Abrir el reto guiado
                </a>
              </section>
            )}

            <section aria-label="Búsqueda y filtros" className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 in-[.catalog-dark]:border-slate-800 in-[.catalog-dark]:bg-slate-900">
              <div className="grid items-end gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
                <label htmlFor="catalog-search" className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Buscar fichas</span>
                  <span className="relative block">
                    <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500 in-[.catalog-dark]:text-slate-400" />
                    <input
                      id="catalog-search"
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Ej. Autopsy, memoria, NIST"
                      className={`${selectClassName} pl-9 placeholder:text-slate-500 in-[.catalog-dark]:placeholder:text-slate-400`}
                    />
                  </span>
                </label>

                <label htmlFor="catalog-type" className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Tipo</span>
                  <select id="catalog-type" value={type} onChange={(event) => setType(event.target.value as ItemType | '')} className={selectClassName}>
                    <option value="">Todos los tipos</option>
                    {Object.entries(TYPE_LABEL).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </label>

                <label htmlFor="catalog-level" className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Nivel</span>
                  <select id="catalog-level" value={level} onChange={(event) => setLevel(event.target.value as Level | '')} className={selectClassName}>
                    <option value="">Todos los niveles</option>
                    {Object.entries(LEVEL_LABEL).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </label>
              </div>
            </section>

            <div className="flex min-h-16 flex-wrap items-center justify-between gap-2 py-3">
              <p role="status" className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 in-[.catalog-dark]:text-slate-300">
                <SlidersHorizontal aria-hidden="true" className="size-4 text-slate-500 in-[.catalog-dark]:text-slate-400" />
                {items.length} de {CATALOG.length} fichas
              </p>
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-semibold text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 in-[.catalog-dark]:text-teal-300 in-[.catalog-dark]:hover:bg-teal-400/10 in-[.catalog-dark]:focus-visible:outline-teal-300"
                >
                  <X aria-hidden="true" className="size-4" />
                  Limpiar filtros
                </button>
              )}
            </div>

            {items.length > 0 ? (
              <section aria-label="Fichas del catálogo" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {items.map((item) => <CatalogCard key={item.id} item={item} />)}
              </section>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center in-[.catalog-dark]:border-slate-700 in-[.catalog-dark]:bg-slate-900">
                <FolderOpen aria-hidden="true" className="mx-auto mb-4 size-8 text-teal-700 in-[.catalog-dark]:text-teal-300" />
                <h2 className="text-lg font-semibold">No hay fichas que coincidan</h2>
                <p className="mt-1 text-sm text-slate-600 in-[.catalog-dark]:text-slate-300">Prueba con otros términos o cambia los filtros.</p>
              </div>
            )}
          </>
        )}

        {page.kind === 'card' && (
          <section aria-label="Ficha de práctica" className="mx-auto max-w-3xl">
            <a href="/" className={backLinkClass}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              Volver al catálogo
            </a>
            <CatalogCard item={page.item} standalone />
          </section>
        )}

        {page.kind === 'challenge' && (
          <article className="mx-auto max-w-3xl">
            <a href={getCardPath(page.item.id)} className={backLinkClass}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              Volver a la ficha de M57-Jean
            </a>
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 in-[.catalog-dark]:border-slate-800 in-[.catalog-dark]:bg-slate-900">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                M57-Jean: la hoja de cálculo de Jean
              </h1>
              <p className="mt-3 text-sm text-slate-700 in-[.catalog-dark]:text-slate-200">
                {LEVEL_LABEL[page.item.level]} · {page.item.size}
              </p>
              <a
                href={page.item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded text-sm font-semibold text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 in-[.catalog-dark]:text-teal-300"
              >
                Ver descarga en {page.item.source}
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
              <M57JeanChallenge />
            </div>
          </article>
        )}

        {page.kind === 'not-found' && (
          <section className="mx-auto max-w-3xl">
            <h1 className="mb-4 text-3xl font-semibold">Página no encontrada</h1>
            <a href="/" className={backLinkClass}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              Volver al catálogo
            </a>
          </section>
        )}
      </main>
      <footer className="border-t border-slate-200 bg-white in-[.catalog-dark]:border-slate-800 in-[.catalog-dark]:bg-slate-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 text-sm sm:px-8">
          <span className="font-semibold">Forense Lab</span>

          <nav aria-label="Enlaces del pie de página" className="flex flex-wrap gap-x-5 gap-y-2">
            <a
              href="https://github.com/aletgdev/forense-lab"
              className="text-teal-800 hover:underline in-[.catalog-dark]:text-teal-300"
            >
              Código fuente
            </a>
            <a
              href="https://github.com/aletgdev/forense-lab/issues/new"
              className="text-teal-800 hover:underline in-[.catalog-dark]:text-teal-300"
            >
              Reportar un problema
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
