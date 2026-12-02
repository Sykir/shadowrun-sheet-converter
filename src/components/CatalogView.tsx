import { BookOpen, Plus, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ANARCHY2_CATALOG, CATALOG_SECTIONS } from '../data/catalog'
import { SR6_CATALOG, SR6_CATALOG_SECTIONS } from '../data/catalogSR6'
import { localizeSection, useI18n } from '../i18n/translations'
import type {
  Anarchy2Character,
  CatalogItem,
  SR6CatalogItem,
  SR6CatalogSection,
  SR6Character,
} from '../types/shadowrun'
import { RuleRefBadge } from './RuleRefBadge'

interface CatalogViewProps {
  activeAnarchySheet: Anarchy2Character | null
  activeSR6Sheet: SR6Character | null
  onAddCatalogItem: (item: CatalogItem) => void
  onAddSR6CatalogItem: (item: SR6CatalogItem) => void
}

export function CatalogView({
  activeAnarchySheet,
  activeSR6Sheet,
  onAddCatalogItem,
  onAddSR6CatalogItem,
}: CatalogViewProps) {
  const { lang, t } = useI18n()
  const [libraryEdition, setLibraryEdition] = useState<'anarchy2' | 'sr6'>(
    activeSR6Sheet && !activeAnarchySheet ? 'sr6' : 'anarchy2',
  )
  const [sectionA2, setSectionA2] = useState<CatalogItem['section'] | 'all'>('all')
  const [sectionSR6, setSectionSR6] = useState<SR6CatalogSection | 'all'>('all')
  const [query, setQuery] = useState('')
  const [addedId, setAddedId] = useState<string | null>(null)

  const filteredA2 = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ANARCHY2_CATALOG.filter((item) => {
      if (sectionA2 !== 'all' && item.section !== sectionA2) return false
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
  }, [sectionA2, query])

  const filteredSR6 = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SR6_CATALOG.filter((item) => {
      if (sectionSR6 !== 'all' && item.section !== sectionSR6) return false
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
  }, [sectionSR6, query])

  const handleAddA2 = (item: CatalogItem) => {
    onAddCatalogItem(item)
    setAddedId(item.id)
    setTimeout(() => setAddedId((cur) => (cur === item.id ? null : cur)), 1400)
  }

  const handleAddSR6 = (item: SR6CatalogItem) => {
    onAddSR6CatalogItem(item)
    setAddedId(item.id)
    setTimeout(() => setAddedId((cur) => (cur === item.id ? null : cur)), 1400)
  }

  return (
    <div className="space-y-6">
      <div
        className={`cyber-panel cyber-chamfer relative flex flex-col justify-between gap-4 overflow-hidden p-5 md:flex-row md:items-center ${
          libraryEdition === 'anarchy2'
            ? 'border-amber-500/40 neon-amber'
            : 'border-fuchsia-500/40 neon-fuchsia'
        }`}
      >
        <div
          aria-hidden="true"
          className={`cyber-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent to-transparent ${
            libraryEdition === 'anarchy2' ? 'via-amber-400/10' : 'via-fuchsia-400/10'
          }`}
        />
        <div className="relative z-10">
          <h1
            className={`font-display flex items-center gap-2.5 text-2xl font-bold uppercase tracking-wide ${
              libraryEdition === 'anarchy2'
                ? 'neon-text-amber text-amber-400'
                : 'neon-text-fuchsia text-fuchsia-400'
            }`}
          >
            <BookOpen className="h-6 w-6" />
            {libraryEdition === 'anarchy2'
              ? lang === 'en'
                ? 'Anarchy 2.0 Library (SRAV2)'
                : 'Bibliothèque Anarchy 2.0 (SRAV2)'
              : lang === 'en'
                ? 'Shadowrun 6e Library (SR6)'
                : 'Bibliothèque Shadowrun 6e (SR6)'}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">{t('catSubtitle')}</p>
        </div>

        <div className="relative z-10 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          {/* Edition Switcher */}
          <div className="flex rounded-xl border border-zinc-800 bg-zinc-950 p-1">
            <button
              onClick={() => setLibraryEdition('anarchy2')}
              className={`cyber-press rounded-lg px-3 py-1.5 text-xs font-black transition-[background-color,color] duration-150 ${
                libraryEdition === 'anarchy2'
                  ? 'bg-amber-500 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              SRAV2 <span className="font-mono-num">({ANARCHY2_CATALOG.length})</span>
            </button>
            <button
              onClick={() => setLibraryEdition('sr6')}
              className={`cyber-press rounded-lg px-3 py-1.5 text-xs font-black transition-[background-color,color] duration-150 ${
                libraryEdition === 'sr6'
                  ? 'bg-fuchsia-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              SR6 <span className="font-mono-num">({SR6_CATALOG.length})</span>
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-cyan-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('catSearchPlaceholder')}
              className="w-full rounded-xl border border-cyan-500/35 bg-zinc-950/90 py-2 pr-3 pl-9 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category pills */}
      {libraryEdition === 'anarchy2' ? (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSectionA2('all')}
            className={`cyber-press rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${
              sectionA2 === 'all'
                ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/25'
                : 'border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-amber-500/40'
            }`}
          >
            {t('catAll')} <span className="font-mono-num">({ANARCHY2_CATALOG.length})</span>
          </button>
          {CATALOG_SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSectionA2(s.id)}
              className={`cyber-press rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${
                sectionA2 === s.id
                  ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/25'
                  : 'border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-amber-500/40'
              }`}
            >
              {localizeSection(s.id, s.label, lang)}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSectionSR6('all')}
            className={`cyber-press rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${
              sectionSR6 === 'all'
                ? 'bg-fuchsia-600 text-white shadow-md shadow-fuchsia-500/25'
                : 'border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-fuchsia-500/40'
            }`}
          >
            {t('catAll')} <span className="font-mono-num">({SR6_CATALOG.length})</span>
          </button>
          {SR6_CATALOG_SECTIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSectionSR6(s.id)}
              className={`cyber-press rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${
                sectionSR6 === s.id
                  ? 'bg-fuchsia-600 text-white shadow-md shadow-fuchsia-500/25'
                  : 'border border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-fuchsia-500/40'
              }`}
            >
              {lang === 'en' ? s.labelEn : s.labelFr}
            </button>
          ))}
        </div>
      )}

      {libraryEdition === 'anarchy2' && !activeAnarchySheet && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          {t('catTipNoSheet')}
        </div>
      )}
      {libraryEdition === 'sr6' && !activeSR6Sheet && (
        <div className="rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-3 text-xs text-fuchsia-200">
          {lang === 'en'
            ? 'Tip: open or select an SR6 sheet to enable one-click adding from the SR6 catalog.'
            : 'Astuce : ouvrez ou sélectionnez une fiche Shadowrun 6e (SR6) pour activer l’ajout direct.'}
        </div>
      )}

      {/* Grid */}
      {libraryEdition === 'anarchy2' ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredA2.map((item) => {
            const title = lang === 'en' && item.nameEn ? item.nameEn : item.name
            const effect = lang === 'en' && item.effectEn ? item.effectEn : item.effect
            return (
              <div
                key={item.id}
                className="cyber-panel cyber-card-lift flex flex-col justify-between rounded-xl p-4 hover:border-amber-500/45"
              >
                <div>
                  <div className="mb-1.5 flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-zinc-100">{title}</h3>
                    <span className="font-mono-num shrink-0 rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] font-semibold text-amber-400">
                      {item.level > 0 ? `${t('catAsset')} ${item.level}` : t('catGear')}
                    </span>
                  </div>

                  <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="font-mono-num font-semibold text-zinc-200">
                      {item.costNuyen.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥
                    </span>
                    {item.essenceCost ? (
                      <span className="font-mono-num text-rose-400">Essence -{item.essenceCost}</span>
                    ) : null}
                    {item.damage && (
                      <span className="font-mono-num text-amber-300">
                        {lang === 'en' ? 'DV' : 'VD'} {item.damage}
                      </span>
                    )}
                    {item.ranges && <span className="font-mono-num text-zinc-400">{item.ranges}</span>}
                    {item.armorRating !== undefined && (
                      <span className="font-mono-num text-cyan-300">
                        {lang === 'en' ? 'Armor' : 'Armure'} {item.armorRating}
                      </span>
                    )}
                    {item.spellType && <span className="text-violet-300">{item.spellType}</span>}
                  </div>

                  <p className="text-xs leading-relaxed text-zinc-300">{effect}</p>
                  <div className="mt-2.5">
                    <RuleRefBadge citation={item.sourceRef} />
                  </div>
                </div>

                {activeAnarchySheet && (
                  <button
                    onClick={() => handleAddA2(item)}
                    className={`cyber-press mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-[background-color,color,border-color] duration-150 ${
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
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSR6.map((item) => {
            const title = lang === 'en' && item.nameEn ? item.nameEn : item.name
            const effect = lang === 'en' && item.effectEn ? item.effectEn : item.effect
            return (
              <div
                key={item.id}
                className="cyber-panel cyber-card-lift flex flex-col justify-between rounded-xl p-4 hover:border-fuchsia-500/45"
              >
                <div>
                  <div className="mb-1.5 flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-zinc-100">{title}</h3>
                    {item.karmaCost !== undefined ? (
                      <span className="font-mono-num shrink-0 rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] font-semibold text-fuchsia-300">
                        {item.karmaCost} Karma
                      </span>
                    ) : item.availability ? (
                      <span className="font-mono-num shrink-0 rounded-md bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300">
                        Disp. {item.availability}
                      </span>
                    ) : null}
                  </div>

                  <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    {item.costNuyen !== undefined && (
                      <span className="font-mono-num font-semibold text-amber-300">
                        {item.costNuyen.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥
                      </span>
                    )}
                    {item.essenceCost !== undefined && (
                      <span className="font-mono-num text-rose-400">ESS -{item.essenceCost}</span>
                    )}
                    {item.damage && (
                      <span className="font-mono-num text-amber-300">
                        VD {item.damage} · SO {item.attackRatings}
                      </span>
                    )}
                    {item.defenseRating !== undefined && (
                      <span className="font-mono-num text-cyan-300">SD +{item.defenseRating}</span>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-zinc-300">{effect}</p>
                  <div className="mt-2.5">
                    <RuleRefBadge citation={item.sourceRef} />
                  </div>
                </div>

                {activeSR6Sheet && (
                  <button
                    onClick={() => handleAddSR6(item)}
                    className={`cyber-press mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-[background-color,color,border-color] duration-150 ${
                      addedId === item.id
                        ? 'bg-emerald-600 text-white'
                        : 'border border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-300 hover:bg-fuchsia-500 hover:text-white'
                    }`}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {addedId === item.id
                      ? `${t('catAddedTo')} ${activeSR6Sheet.name}`
                      : `${t('catAddTo')} ${activeSR6Sheet.name}`}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
