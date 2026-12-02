import { BookOpen, Check, Plus, Search, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { SR6_CATALOG, SR6_CATALOG_SECTIONS } from '../data/catalogSR6'
import { useI18n } from '../i18n/translations'
import type { SR6CatalogItem, SR6CatalogSection } from '../types/shadowrun'
import { RuleRefBadge } from './RuleRefBadge'

interface SR6CatalogPickerModalProps {
  isOpen: boolean
  onClose: () => void
  allowedSections?: SR6CatalogSection[]
  title?: string
  onPick: (item: SR6CatalogItem) => void
}

export function SR6CatalogPickerModal({
  isOpen,
  onClose,
  allowedSections,
  title,
  onPick,
}: SR6CatalogPickerModalProps) {
  const { lang, t } = useI18n()
  const [query, setQuery] = useState('')
  const [section, setSection] = useState<SR6CatalogSection | 'all'>('all')
  const [justAddedId, setJustAddedId] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSection(allowedSections && allowedSections.length === 1 ? allowedSections[0] : 'all')
    }
  }, [isOpen, allowedSections])

  const availableSections = useMemo(() => {
    if (!allowedSections || allowedSections.length === 0) return SR6_CATALOG_SECTIONS
    return SR6_CATALOG_SECTIONS.filter((s) => allowedSections.includes(s.id))
  }, [allowedSections])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SR6_CATALOG.filter((item) => {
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

  const handleSelect = (item: SR6CatalogItem) => {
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
        className="animate-modal-in cyber-panel neon-fuchsia flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-fuchsia-500/40 bg-[#090b11] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="h-5 w-5 text-fuchsia-400" />
            <h2 className="font-display text-base font-bold tracking-tight text-zinc-100">
              {title || (lang === 'en' ? 'Shadowrun 6e Library' : 'Bibliothèque Shadowrun 6e (SR6)')}
            </h2>
            <span className="font-mono-num rounded-full bg-zinc-800 px-2 py-0.5 text-[11px] text-fuchsia-300">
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

        <div className="space-y-3 border-b border-zinc-800 bg-zinc-900/50 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-fuchsia-400" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('catSearchPlaceholder')}
              className="w-full rounded-xl border border-fuchsia-500/35 bg-zinc-950 py-2 pr-3 pl-9 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-fuchsia-400 focus:outline-none"
            />
          </div>

          {availableSections.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSection('all')}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                  section === 'all'
                    ? 'bg-fuchsia-500 text-white'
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
                      ? 'bg-fuchsia-500 text-white'
                      : 'border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {lang === 'en' ? s.labelEn : s.labelFr}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          {filtered.map((item) => {
            const itemTitle = lang === 'en' && item.nameEn ? item.nameEn : item.name
            const effect = lang === 'en' && item.effectEn ? item.effectEn : item.effect
            const isAdded = justAddedId === item.id
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 sm:flex-row sm:items-center hover:border-fuchsia-500/40"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-zinc-100">{itemTitle}</span>
                    {item.karmaCost !== undefined && (
                      <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-bold text-fuchsia-300">
                        {item.karmaCost} Karma
                      </span>
                    )}
                    {item.costNuyen !== undefined && (
                      <span className="font-mono text-[11px] text-amber-300">
                        {item.costNuyen.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥
                      </span>
                    )}
                    {item.availability && (
                      <span className="font-mono text-[10px] text-zinc-400">
                        Disp. {item.availability}
                      </span>
                    )}
                    {item.essenceCost !== undefined && (
                      <span className="font-mono text-[11px] text-rose-400">
                        ESS -{item.essenceCost}
                      </span>
                    )}
                    {item.damage && (
                      <span className="font-mono text-[11px] text-amber-300">
                        VD {item.damage} · SO {item.attackRatings}
                      </span>
                    )}
                    {item.defenseRating !== undefined && (
                      <span className="font-mono text-[11px] text-cyan-300">
                        SD +{item.defenseRating}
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
                      : 'border border-fuchsia-500/40 bg-fuchsia-500/15 text-fuchsia-300 hover:bg-fuchsia-500 hover:text-white'
                  }`}
                >
                  {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {isAdded ? (lang === 'en' ? 'Added!' : 'Ajouté !') : t('btnAdd')}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
