import { BookOpen, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ANARCHY2_CATALOG, CATALOG_SECTIONS } from '../data/catalog'
import { localizeSection, useI18n } from '../i18n/translations'
import type { Anarchy2Character, CatalogItem } from '../types/shadowrun'
import { RuleRefBadge } from './RuleRefBadge'

interface CatalogViewProps {
  activeAnarchySheet: Anarchy2Character | null
  onAddCatalogItem: (item: CatalogItem) => void
}

export function CatalogView({ activeAnarchySheet, onAddCatalogItem }: CatalogViewProps) {
  const { lang, t } = useI18n()
  const [section, setSection] = useState<CatalogItem['section'] | 'all'>('all')
  const [query, setQuery] = useState('')
  const [addedId, setAddedId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ANARCHY2_CATALOG.filter((item) => {
      if (section !== 'all' && item.section !== section) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        (item.nameEn && item.nameEn.toLowerCase().includes(q)) ||
        item.effect.toLowerCase().includes(q) ||
        (item.effectEn && item.effectEn.toLowerCase().includes(q)) ||
        item.sourceRef.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
      )
    })
  }, [section, query])

  const handleAdd = (item: CatalogItem) => {
    onAddCatalogItem(item)
    setAddedId(item.id)
    setTimeout(() => setAddedId((cur) => (cur === item.id ? null : cur)), 1400)
  }

  return (
    <div className="space-y-6">
      <div className="neon-fuchsia flex flex-col justify-between gap-4 rounded-2xl border border-fuchsia-500/35 bg-zinc-900/75 p-5 md:flex-row md:items-center">
        <div>
          <h1 className="neon-text-amber flex items-center gap-2.5 text-2xl font-black tracking-tight text-amber-400">
            <BookOpen className="h-6 w-6" />
            {t('catTitle')}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">{t('catSubtitle')}</p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-cyan-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('catSearchPlaceholder')}
            className="w-full rounded-xl border border-cyan-500/35 bg-zinc-950/90 py-2.5 pr-3 pl-9 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSection('all')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
            section === 'all'
              ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/25'
              : 'border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-amber-500/40'
          }`}
        >
          {t('catAll')} ({ANARCHY2_CATALOG.length})
        </button>
        {CATALOG_SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSection(s.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              section === s.id
                ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/25'
                : 'border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-amber-500/40'
            }`}
          >
            {localizeSection(s.id, s.label, lang)}
          </button>
        ))}
      </div>

      {!activeAnarchySheet && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {t('catTipNoSheet')}
        </div>
      )}

      {/* Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const title = lang === 'en' && item.nameEn ? item.nameEn : item.name
          const effect = lang === 'en' && item.effectEn ? item.effectEn : item.effect
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/75 p-4 transition hover:-translate-y-0.5 hover:border-cyan-500/45 hover:shadow-[0_0_18px_rgba(34,211,238,0.12)]"
            >
              <div>
                <div className="mb-1.5 flex items-start justify-between gap-2">
                  <h3 className="font-bold text-zinc-100">{title}</h3>
                  <span className="shrink-0 rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] font-semibold text-amber-400">
                    {item.level > 0 ? `${t('catAsset')} ${item.level}` : t('catGear')}
                  </span>
                </div>

                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-semibold text-zinc-200">
                    {item.costNuyen.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥
                  </span>
                  {item.essenceCost ? (
                    <span className="text-rose-400">Essence -{item.essenceCost}</span>
                  ) : null}
                  {item.damage && (
                    <span className="text-amber-300">
                      {lang === 'en' ? 'DV' : 'VD'} {item.damage}
                    </span>
                  )}
                  {item.ranges && <span className="font-mono text-zinc-400">{item.ranges}</span>}
                  {item.armorRating !== undefined && (
                    <span className="text-cyan-300">
                      {lang === 'en' ? 'Armor' : 'Armure'} {item.armorRating}
                    </span>
                  )}
                  {item.spellType && <span className="text-violet-300">{item.spellType}</span>}
                  {item.spellThreshold && (
                    <span className="text-zinc-400">
                      {t('a2Threshold')}: {item.spellThreshold}
                    </span>
                  )}
                </div>

                <p className="text-xs leading-relaxed text-zinc-300">{effect}</p>

                <div className="mt-2.5">
                  <RuleRefBadge citation={item.sourceRef} />
                </div>
              </div>

              {activeAnarchySheet && (
                <button
                  onClick={() => handleAdd(item)}
                  className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition ${
                    addedId === item.id
                      ? 'bg-emerald-600 text-white'
                      : 'border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500 hover:text-zinc-950'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                  {addedId === item.id
                    ? `${t('catAddedTo')} ${activeAnarchySheet.name}`
                    : `${t('catAddTo')} ${activeAnarchySheet.name}`}
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
