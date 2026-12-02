import { BookOpen, Layers, RotateCcw, Search, Shield, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  SR6_REFERENCE_CATEGORIES,
  type SR6ReferenceCategoryId,
  SR6_REFERENCE_TABLES,
  TAROT_MAJOR_ARCANA,
  TAROT_SPREAD_POSITIONS,
  type TarotArcanaCard,
} from '../data/referenceSR6'
import { useI18n } from '../i18n/translations'
import { RuleRefBadge } from './RuleRefBadge'

interface DrawnTarotSlot {
  positionLabel: string
  positionDesc: string
  card: TarotArcanaCard
  reversed: boolean
  revealed: boolean
}

export function ReferenceView() {
  const { lang } = useI18n()
  const [activeTab, setActiveTab] = useState<SR6ReferenceCategoryId | 'tarot'>('combat')
  const [query, setQuery] = useState('')
  const [drawnSpread, setDrawnSpread] = useState<DrawnTarotSlot[]>([])

  const q = query.trim().toLowerCase()

  const filteredTables = useMemo(() => {
    const scope =
      activeTab === 'tarot'
        ? SR6_REFERENCE_TABLES
        : q
          ? SR6_REFERENCE_TABLES
          : SR6_REFERENCE_TABLES.filter((t) => t.category === activeTab)

    if (!q) return scope

    return scope
      .map((tbl) => {
        const titleMatches =
          tbl.titleFr.toLowerCase().includes(q) || tbl.sourceRef.toLowerCase().includes(q)
        const matchingRows = titleMatches
          ? tbl.rows
          : tbl.rows.filter((r) => r.some((cell) => cell.toLowerCase().includes(q)))
        return { ...tbl, rows: matchingRows }
      })
      .filter((tbl) => tbl.rows.length > 0)
  }, [activeTab, q])

  const filteredArcana = useMemo(() => {
    if (!q) return TAROT_MAJOR_ARCANA
    return TAROT_MAJOR_ARCANA.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.number.toLowerCase().includes(q) ||
        c.symbolism.toLowerCase().includes(q) ||
        c.upright.toLowerCase().includes(q) ||
        c.reversed.toLowerCase().includes(q),
    )
  }, [q])

  const drawCards = (count: 1 | 3) => {
    const pool = [...TAROT_MAJOR_ARCANA]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    const picked = pool.slice(0, count).map((card, idx) => {
      const pos =
        count === 1
          ? {
              labelFr: 'Lame du moment',
              descriptionFr: 'Présage immédiat et énergie dominante de la scène ou du run.',
            }
          : TAROT_SPREAD_POSITIONS[idx]
      return {
        positionLabel: pos.labelFr,
        positionDesc: pos.descriptionFr,
        card,
        reversed: Math.random() < 0.45,
        revealed: true,
      }
    })
    setDrawnSpread(picked)
  }

  const toggleCardReveal = (idx: number) => {
    setDrawnSpread((prev) =>
      prev.map((slot, i) => (i === idx ? { ...slot, revealed: !slot.revealed } : slot)),
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="codex-folio relative flex flex-col justify-between gap-4 rounded-[3px] border-t-2 border-t-[#22D3EE] p-5 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-semibold text-[#EDE8DC]">
            <Shield className="h-6 w-6 text-[#22D3EE]" />
            <span className="font-serif-codex">
              {lang === 'en' ? 'SR6 GM Screen & Tarot' : 'Aides de jeu SR6, Écran MJ & Tarot'}
            </span>
          </h1>
          <p className="mt-1 text-sm text-[#9A9589]">
            {lang === 'en'
              ? 'Official quick-reference tables from SR6 Core, Firing Squad, Hexagon Bazaar & Sixth World Tarot.'
              : 'Tables de référence rapides issues des Aides de jeu SR6 v1, Feu Nourri, Le Bazar de l’Hexagone et Le Guide du Tarot du Sixième Monde.'}
          </p>
        </div>

        <div className="relative z-10 w-full md:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#22D3EE]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search status, IC, action, tradition, arcana…'
                : 'Rechercher un état, CI, action d’Atout, tradition, arcane…'
            }
            className="w-full rounded-[3px] border border-[#3A404D] bg-[#080A0C] py-2 pr-3 pl-9 text-sm text-[#EDE8DC] placeholder:text-[#66625A] focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Switcher */}
      <div className="flex flex-wrap gap-2">
        {SR6_REFERENCE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`cyber-press rounded-[3px] px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${
              activeTab === cat.id
                ? 'bg-[#22D3EE] text-[#0B0C0E]'
                : 'border border-[#262A32] bg-[#121417] text-[#9A9589] hover:border-[#3A404D] hover:text-[#EDE8DC]'
            }`}
          >
            {lang === 'en' ? cat.labelEn : cat.labelFr}
          </button>
        ))}

        <button
          onClick={() => setActiveTab('tarot')}
          className={`cyber-press flex items-center gap-1.5 rounded-[3px] px-3.5 py-1.5 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${
            activeTab === 'tarot'
              ? 'bg-[#E5A024] text-[#0B0C0E]'
              : 'border border-[#E5A024]/40 bg-[#E5A024]/10 text-[#E5A024] hover:bg-[#E5A024]/20'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {lang === 'en' ? 'Sixth World Tarot (22)' : 'Tarot du Sixième Monde (22)'}
        </button>
      </div>

      {/* Tarot Interactive Widget + Arcana Index */}
      {activeTab === 'tarot' ? (
        <div className="space-y-6">
          <div className="codex-folio rounded-[3px] border-t-2 border-t-[#E5A024] p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif-codex flex items-center gap-2 text-xl font-semibold text-[#E5A024]">
                  <Layers className="h-5 w-5" />
                  Tirage du Tarot du Sixième Monde
                </h2>
                <p className="mt-1 text-xs text-[#9A9589]">
                  Tirage simple ou croix fondamentale (Racines/Branches de Nuyen : Soi matériel · Soi astral · Soi matriciel). Cliquez sur une lame pour la retourner.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => drawCards(1)}
                  className="cyber-press rounded-[3px] border border-[#E5A024]/60 bg-[#E5A024]/10 px-3.5 py-2 text-xs font-bold text-[#E5A024] transition-colors hover:bg-[#E5A024] hover:text-[#0B0C0E]"
                >
                  Tirer 1 carte
                </button>
                <button
                  onClick={() => drawCards(3)}
                  className="cyber-press rounded-[3px] bg-[#E5A024] px-3.5 py-2 text-xs font-bold text-[#0B0C0E] transition-colors hover:brightness-110"
                >
                  Tirage 3 cartes (Matériel · Astral · Matriciel)
                </button>
                {drawnSpread.length > 0 && (
                  <button
                    onClick={() => setDrawnSpread([])}
                    className="cyber-press flex items-center gap-1 rounded-[3px] border border-[#3A404D] bg-[#080A0C] px-3 py-2 text-xs text-[#9A9589] hover:text-[#EDE8DC]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Réinitialiser
                  </button>
                )}
              </div>
            </div>

            {drawnSpread.length > 0 && (
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {drawnSpread.map((slot, idx) => (
                  <button
                    key={`${slot.card.id}_${idx}`}
                    type="button"
                    onClick={() => toggleCardReveal(idx)}
                    className="cyber-card-lift flex flex-col rounded-[3px] border border-[#3A404D] bg-[#080A0C] p-4 text-left transition-colors hover:border-[#E5A024]"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono-num text-[11px] font-bold uppercase tracking-wider text-[#E5A024]">
                        {slot.positionLabel}
                      </span>
                      <span
                        className={`font-mono-num rounded-[2px] px-2 py-0.5 text-[10px] font-bold uppercase ${
                          slot.reversed
                            ? 'bg-[#E11D48]/15 text-[#FB7185]'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {slot.reversed ? 'À l’envers ↓' : 'À l’endroit ↑'}
                      </span>
                    </div>
                    <p className="mb-2 text-[11px] text-[#66625A]">{slot.positionDesc}</p>

                    {slot.revealed ? (
                      <div className="space-y-2 border-t border-[#262A32] pt-2.5">
                        <div className="flex items-baseline gap-2">
                          <span className="font-mono-num text-xs font-bold text-[#E5A024]">
                            {slot.card.number}
                          </span>
                          <h3 className="font-serif-codex text-lg font-semibold text-[#EDE8DC]">
                            {slot.card.name}
                          </h3>
                        </div>
                        <p className="text-xs leading-relaxed text-[#EDE8DC]/90">
                          <strong className="text-[#E5A024]">
                            {slot.reversed ? 'Interprétation (À l’envers) : ' : 'Interprétation (À l’endroit) : '}
                          </strong>
                          {slot.reversed ? slot.card.reversed : slot.card.upright}
                        </p>
                        <p className="text-[11px] leading-relaxed text-[#9A9589]">
                          {slot.card.symbolism}
                        </p>
                        <RuleRefBadge citation={slot.card.sourceRef} />
                      </div>
                    ) : (
                      <div className="flex h-32 items-center justify-center rounded-[3px] border border-dashed border-[#E5A024]/40 bg-[#121417] text-xs font-semibold text-[#E5A024]">
                        Cliquez pour révéler la lame…
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Complete 22 Arcana Grimoire */}
          <div>
            <h3 className="font-serif-codex mb-3 flex items-center gap-2 text-lg font-semibold text-[#EDE8DC]">
              <BookOpen className="h-4 w-4 text-[#E5A024]" />
              Les 22 Arcanes Majeurs du Tarot ({filteredArcana.length})
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredArcana.map((card) => (
                <div
                  key={card.id}
                  className="codex-folio cyber-card-lift flex flex-col justify-between rounded-[3px] p-4 hover:border-[#E5A024]/50"
                >
                  <div>
                    <div className="mb-2 flex items-baseline justify-between gap-2 border-b border-[#262A32] pb-2">
                      <h4 className="font-serif-codex text-base font-semibold text-[#EDE8DC]">
                        <span className="font-mono-num mr-2 text-xs text-[#E5A024]">{card.number}.</span>
                        {card.name}
                      </h4>
                      <RuleRefBadge citation={card.sourceRef} />
                    </div>
                    <p className="mb-2.5 text-xs leading-relaxed text-[#9A9589]">{card.symbolism}</p>
                  </div>
                  <div className="space-y-1.5 border-t border-[#262A32] pt-2 text-xs">
                    <p className="text-emerald-300/90">
                      <span className="font-semibold">À l’endroit :</span> {card.upright}
                    </p>
                    <p className="text-[#FB7185]/90">
                      <span className="font-semibold">À l’envers :</span> {card.reversed}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Category description banner */}
          {!q && (
            <p className="text-xs text-[#9A9589]">
              {SR6_REFERENCE_CATEGORIES.find((c) => c.id === activeTab)?.descriptionFr}
            </p>
          )}

          {filteredTables.length === 0 ? (
            <div className="codex-folio rounded-[3px] p-8 text-center text-sm text-[#9A9589]">
              Aucun résultat pour « {query} » dans les aides de jeu SR6.
            </div>
          ) : (
            filteredTables.map((table) => (
              <div key={table.id} className="codex-folio overflow-hidden rounded-[3px] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#262A32] pb-2.5">
                  <h2 className="font-serif-codex text-lg font-semibold text-[#EDE8DC]">
                    {table.titleFr}
                  </h2>
                  <RuleRefBadge citation={table.sourceRef} />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#262A32] font-mono text-[10px] uppercase tracking-wider text-[#9A9589]">
                        {table.columns.map((col, idx) => (
                          <th key={idx} className="px-2.5 py-2 font-semibold">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#262A32]">
                      {table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#171A1E]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-2.5 py-2 align-top leading-relaxed ${
                                cIdx === 0 ? 'font-semibold text-[#EDE8DC]' : 'text-[#9A9589]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
