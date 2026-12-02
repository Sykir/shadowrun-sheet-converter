import { BookOpen, Check, Plus, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { ANARCHY2_CATALOG, CATALOG_SECTIONS } from '../data/catalog'
import { localizeSection, useI18n } from '../i18n/translations'
import type { CatalogItem } from '../types/shadowrun'
import { RuleRefBadge } from './RuleRefBadge'

interface CatalogPickerModalProps {
  isOpen: boolean
  onClose: () => void
  allowedSections?: CatalogItem['section'][]
  title?: string
  onPick: (item: CatalogItem) => void
}

export function CatalogPickerModal({
  isOpen,
  onClose,
  allowedSections,
  title,
  onPick,
}: CatalogPickerModalProps) {
  const { lang, t } = useI18n()
  const [query, setQuery] = useState('')
  const [section, setSection] = useState<CatalogItem['section'] | 'all'>('all')
  const [justAddedId, setJustAddedId] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSection(allowedSections && allowedSections.length === 1 ? allowedSections[0] : 'all')
    }
  }, [isOpen, allowedSections])

  const availableSections = useMemo(() => {
    if (!allowedSections || allowedSections.length === 0) return CATALOG_SECTIONS
    return CATALOG_SECTIONS.filter((s) => allowedSections.includes(s.id))
  }, [allowedSections])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ANARCHY2_CATALOG.filter((item) => {
      if (allowedSections && allowedSections.length > 0 && !allowedSections.includes(item.section)) {
        return false
      }
      if (section !== 'all' && item.section !== section) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        (item.nameEn && item.nameEn.toLowerCase().includes(q)) ||
        item.effect.toLowerCase().includes(q) ||
        (item.effectEn && item.effectEn.toLowerCase().includes(q)) ||
        item.sourceRef.toLowerCase().includes(q)
      )
    })
  }, [allowedSections, section, query])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSelect = (item: CatalogItem) => {
    onPick(item)
    setJustAddedId(item.id)
    setTimeout(() => setJustAddedId((cur) => (cur === item.id ? null : cur)), 1000)
  }

  return (
    <div
      onClick={onClose}
      className="animate-backdrop-in no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        className="animate-modal-in cyber-panel neon-cyan flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-cyan-500/40 bg-[#090b11] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-base font-bold tracking-tight text-zinc-100">
              {title || (lang === 'en' ? 'Rulebook Library' : 'Bibliothèque des livres de règles')}
            </h2>
            <span className="font-mono-num rounded-full bg-zinc-800 px-2 py-0.5 text-[11px] text-amber-400">
              {filtered.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="cyber-press rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search & Section Filter */}
        <div className="space-y-3 border-b border-zinc-800 bg-zinc-900/50 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-cyan-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('catSearchPlaceholder')}
              className="w-full rounded-xl border border-cyan-500/35 bg-zinc-950 py-2 pr-3 pl-9 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {availableSections.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSection('all')}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                  section === 'all'
                    ? 'bg-cyan-400 text-zinc-950'
                    : 'border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {t('catAll')}
              </button>
              {availableSections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSection(s.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    section === s.id
                      ? 'bg-cyan-400 text-zinc-950'
                      : 'border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {localizeSection(s.id, s.label, lang)}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Items list */}
        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          {filtered.map((item) => {
            const itemTitle = lang === 'en' && item.nameEn ? item.nameEn : item.name
            const effect = lang === 'en' && item.effectEn ? item.effectEn : item.effect
            const isAdded = justAddedId === item.id
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 sm:flex-row sm:items-center hover:border-cyan-500/40"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-zinc-100">{itemTitle}</span>
                    <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-bold text-amber-400">
                      {item.level > 0 ? `${t('catAsset')} ${item.level}` : t('catGear')}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-300">
                      {item.costNuyen.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥
                    </span>
                    {item.essenceCost ? (
                      <span className="font-mono text-[11px] text-rose-400">
                        ESS -{item.essenceCost}
                      </span>
                    ) : null}
                    {item.damage && (
                      <span className="font-mono text-[11px] text-amber-300">
                        {lang === 'en' ? 'DV' : 'VD'} {item.damage} {item.ranges || ''}
                      </span>
                    )}
                    {item.armorRating !== undefined && (
                      <span className="font-mono text-[11px] text-cyan-300">
                        {lang === 'en' ? 'Armor' : 'Armure'} {item.armorRating}
                      </span>
                    )}
                    <RuleRefBadge citation={item.sourceRef} />
                  </div>
                  <p className="text-xs text-zinc-400">{effect}</p>
                </div>

                <button
                  onClick={() => handleSelect(item)}
                  className={`cyber-press flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold ${
                    isAdded
                      ? 'bg-emerald-600 text-white'
                      : 'border border-amber-500/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500 hover:text-zinc-950'
                  }`}
                >
                  {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {isAdded
                    ? lang === 'en'
                      ? 'Added!'
                      : 'Ajouté !'
                    : t('btnAdd')}
                </button>
              </div>
            )
          })}

          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-zinc-500">
              {lang === 'en' ? 'No matching entry.' : 'Aucun élément trouvé.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
