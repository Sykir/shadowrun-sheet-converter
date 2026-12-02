import {
  ArrowRightLeft,
  BookOpen,
  Dices,
  Download,
  Plus,
  Printer,
  Star,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import {
  ARCHETYPE_PROFILES,
  detectArchetypeProfile,
  getArchetypeMeta,
} from '../data/archetypes'
import { METATYPES, SR6_SKILL_ATTRIBUTES, SR6_SKILL_TEMPLATES } from '../data/rules'
import { computeSR6Derived } from '../engine/calculations'
import { localizeAttr, localizeMetatype, localizeSkill, useI18n } from '../i18n/translations'
import { exportJsonFile } from '../store/storage'
import type {
  ArchetypeProfile,
  Metatype,
  SR6AttributeKey,
  SR6CatalogItem,
  SR6CatalogSection,
  SR6Character,
} from '../types/shadowrun'
import type { DiceRollPreset } from './DiceRollerModal'
import { RuleRefBadge } from './RuleRefBadge'
import { SR6CatalogPickerModal } from './SR6CatalogPickerModal'

interface SR6SheetViewProps {
  character: SR6Character
  onChange: (updated: SR6Character) => void
  onOpenDice: (preset: DiceRollPreset) => void
  onConvertToAnarchy2: (char: SR6Character) => void
}

const SR6_ATTRS: Array<{ key: SR6AttributeKey; label: string }> = [
  { key: 'CON', label: 'CON' },
  { key: 'AGI', label: 'AGI' },
  { key: 'REA', label: 'RÉA' },
  { key: 'FOR', label: 'FOR' },
  { key: 'VOL', label: 'VOL' },
  { key: 'LOG', label: 'LOG' },
  { key: 'INT', label: 'INT' },
  { key: 'CHA', label: 'CHA' },
  { key: 'ATOUT', label: 'ATOUT' },
  { key: 'MAG', label: 'MAG' },
  { key: 'RES', label: 'RÉS' },
]

export function SR6SheetView({
  character,
  onChange,
  onOpenDice,
  onConvertToAnarchy2,
}: SR6SheetViewProps) {
  const { lang, t } = useI18n()
  const [pickerState, setPickerState] = useState<{
    open: boolean
    sections?: SR6CatalogSection[]
    title?: string
  }>({ open: false })
  const derived = computeSR6Derived(character)
  const activeProfile = detectArchetypeProfile(character)
  const profileMeta = getArchetypeMeta(activeProfile)
  const orderedSkills = [...character.skills].sort((a, b) => {
    const aPrio = profileMeta.prioritySkillsSR6.includes(a.id) ? 0 : 1
    const bPrio = profileMeta.prioritySkillsSR6.includes(b.id) ? 0 : 1
    return aPrio - bPrio
  })

  const patch = (partial: Partial<SR6Character>) => {
    onChange({
      ...character,
      ...partial,
      updatedAt: new Date().toISOString(),
    })
  }

  const handlePickFromLibrary = (item: SR6CatalogItem) => {
    const displayName = lang === 'en' && item.nameEn ? item.nameEn : item.name
    const displayEffect = lang === 'en' && item.effectEn ? item.effectEn : item.effect

    if (item.section === 'armes') {
      patch({
        weapons: [
          ...character.weapons,
          {
            id: `w_${Date.now()}`,
            name: displayName,
            category: item.weaponCategory || 'Arme',
            damage: item.damage || '3P',
            attackRatings: item.attackRatings || '10/8/6/-/-',
            modes: item.modes,
            ammo: item.ammo,
            notes: `${displayEffect} [${item.sourceRef}]`,
          },
        ],
      })
    } else if (item.section === 'armures') {
      patch({
        armors: [
          ...character.armors,
          {
            id: `ar_${Date.now()}`,
            name: displayName,
            defenseRating: item.defenseRating ?? 2,
            notes: `${displayEffect} [${item.sourceRef}]`,
          },
        ],
      })
    } else if (item.section === 'augmentations') {
      patch({
        augmentations: [
          ...character.augmentations,
          {
            id: `aug_${Date.now()}`,
            name: displayName,
            type: item.augType || 'cyberware',
            essenceCost: item.essenceCost ?? 0.5,
            notes: `${displayEffect} [${item.sourceRef}]`,
          },
        ],
      })
    } else if (item.section === 'traits' || item.section === 'arts_martiaux') {
      patch({
        qualities: [
          ...character.qualities,
          {
            id: `q_${Date.now()}`,
            name: displayName,
            type: item.qualityType || 'avantage',
            description: `${displayEffect} [${item.sourceRef}]`,
          },
        ],
      })
    } else if (item.section === 'magie') {
      patch({
        spellsAndPowers: [
          ...character.spellsAndPowers,
          {
            id: `sp_${Date.now()}`,
            name: displayName,
            category: item.spellCategory || 'sort',
            notes: `${displayEffect} [${item.sourceRef}]`,
          },
        ],
      })
    } else {
      patch({
        gear: [...character.gear, `${displayName} — ${displayEffect} [${item.sourceRef}]`],
      })
    }
  }

  return (
    <div className="print-sheet space-y-6">
      {/* Header */}
      <div className="print-card cyber-panel cyber-chamfer neon-fuchsia relative overflow-hidden border-fuchsia-500/40 p-5">
        <div
          aria-hidden="true"
          className="cyber-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-fuchsia-400/10 to-transparent"
        />
        <div className="relative z-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-fuchsia-600 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-white">
                Shadowrun 6e
              </span>
              <RuleRefBadge citation="SR6 · Livre de base" />
              <span className="text-xs text-zinc-400">
                Init: <strong className="font-mono-num text-zinc-200">{derived.initiativeBase} + 1D6</strong> ·
                {lang === 'en' ? 'DR' : 'SD'}:{' '}
                <strong className="font-mono-num text-cyan-300">{derived.defenseRating}</strong> · Essence:{' '}
                <strong className="font-mono-num text-cyan-300">{derived.essence}</strong>
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                value={character.name}
                onChange={(e) => patch({ name: e.target.value })}
                placeholder="Runner"
                className="font-display neon-text-fuchsia sm:col-span-2 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xl font-bold uppercase tracking-wide text-fuchsia-400 focus:border-fuchsia-400 focus:outline-none"
              />
              <select
                value={character.metatype}
                onChange={(e) => patch({ metatype: e.target.value as Metatype })}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm font-semibold text-zinc-100"
              >
                {METATYPES.map((m) => (
                  <option key={m} value={m}>
                    {localizeMetatype(m, lang)}
                  </option>
                ))}
              </select>
              <input
                value={character.archetype}
                onChange={(e) => patch({ archetype: e.target.value })}
                placeholder={t('archetype')}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-200"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <label className="flex items-center gap-1.5">
                Éveil :
                <select
                  value={character.awakenedType}
                  onChange={(e) =>
                    patch({ awakenedType: e.target.value as SR6Character['awakenedType'] })
                  }
                  className="rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-zinc-100"
                >
                  <option value="mundane">Ordinaire</option>
                  <option value="mage">Magicien</option>
                  <option value="adept">Adepte</option>
                  <option value="mystic_adept">Adepte mystique</option>
                  <option value="technomancer">Technomancien</option>
                </select>
              </label>

              <label className="flex items-center gap-1.5">
                Karma total :
                <input
                  type="number"
                  value={character.karmaTotal}
                  onChange={(e) => patch({ karmaTotal: Math.max(0, Number(e.target.value) || 0) })}
                  className="font-mono-num w-16 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-center font-bold text-zinc-100"
                />
              </label>

              <label className="flex items-center gap-1.5">
                Nuyens :
                <input
                  type="number"
                  value={character.nuyen}
                  onChange={(e) => patch({ nuyen: Math.max(0, Number(e.target.value) || 0) })}
                  className="font-mono-num w-28 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-right font-bold text-amber-300"
                />
                ¥
              </label>

              <label className="flex items-center gap-1.5">
                Atout actuel :
                <input
                  type="number"
                  min={0}
                  max={7}
                  value={character.currentEdge}
                  onChange={(e) =>
                    patch({ currentEdge: Math.max(0, Math.min(7, Number(e.target.value) || 0)) })
                  }
                  className="font-mono-num w-14 rounded border border-fuchsia-500/40 bg-zinc-950 px-2 py-1 text-center font-bold text-fuchsia-300"
                />
              </label>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              onClick={() => onConvertToAnarchy2(character)}
              className="cyber-press neon-amber flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-xs font-black text-zinc-950 shadow transition-[filter] duration-150 hover:brightness-110"
            >
              <ArrowRightLeft className="h-4 w-4" />
              {t('sr6ConvertBtn')}
            </button>
            <button
              onClick={() =>
                exportJsonFile(character, `${character.name.replace(/\s+/g, '_')}_sr6.json`)
              }
              className="cyber-press flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-700"
            >
              <Download className="h-4 w-4" /> JSON
            </button>
            <button
              onClick={() => window.print()}
              className="cyber-press flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-700"
            >
              <Printer className="h-4 w-4" /> PDF
            </button>
          </div>
        </div>

        {/* Attributes */}
        <div className="relative z-10 mt-5 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-11">
          {SR6_ATTRS.map(({ key }) => (
            <div
              key={key}
              className="flex flex-col items-center rounded-xl border border-zinc-800 bg-zinc-950 p-2.5"
            >
              <span className="font-mono-num text-[11px] font-bold uppercase text-zinc-400">
                {localizeAttr(key, lang)}
              </span>
              <input
                type="number"
                min={key === 'MAG' || key === 'RES' ? 0 : 1}
                max={15}
                value={character.attributes[key]}
                onChange={(e) =>
                  patch({
                    attributes: {
                      ...character.attributes,
                      [key]: Math.max(
                        key === 'MAG' || key === 'RES' ? 0 : 1,
                        Number(e.target.value) || 0,
                      ),
                    },
                  })
                }
                className="font-mono-num mt-1 w-12 bg-transparent text-center text-xl font-black text-fuchsia-400 focus:bg-zinc-900 focus:outline-none"
              />
            </div>
          ))}
        </div>

        {/* Condition Monitors */}
        <div className="relative z-10 mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-bold text-rose-400">
                Moniteur Physique (<span className="font-mono-num">{character.physicalDamage}/{derived.physicalMonitorMax}</span>)
              </span>
              {derived.physicalPenalty > 0 && (
                <span className="font-mono-num font-bold text-rose-300">Malus -{derived.physicalPenalty} dés</span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: derived.physicalMonitorMax }).map((_, idx) => {
                const active = idx < character.physicalDamage
                const penaltyMark = (idx + 1) % 3 === 0 ? `-${(idx + 1) / 3}` : ''
                return (
                  <button
                    key={idx}
                    onClick={() =>
                      patch({
                        physicalDamage: idx + 1 === character.physicalDamage ? idx : idx + 1,
                      })
                    }
                    className={`cyber-press font-mono-num h-7 w-7 rounded border text-[10px] font-bold transition-[background-color,border-color,color] duration-150 ${
                      active
                        ? 'border-rose-400 bg-rose-600 text-white'
                        : 'border-zinc-700 bg-zinc-900 text-zinc-500 hover:border-rose-500/60'
                    }`}
                  >
                    {penaltyMark}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-3">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-bold text-cyan-400">
                Moniteur Étourdissant (<span className="font-mono-num">{character.stunDamage}/{derived.stunMonitorMax}</span>)
              </span>
              {derived.stunPenalty > 0 && (
                <span className="font-mono-num font-bold text-cyan-300">Malus -{derived.stunPenalty} dés</span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: derived.stunMonitorMax }).map((_, idx) => {
                const active = idx < character.stunDamage
                const penaltyMark = (idx + 1) % 3 === 0 ? `-${(idx + 1) / 3}` : ''
                return (
                  <button
                    key={idx}
                    onClick={() =>
                      patch({
                        stunDamage: idx + 1 === character.stunDamage ? idx : idx + 1,
                      })
                    }
                    className={`cyber-press font-mono-num h-7 w-7 rounded border text-[10px] font-bold transition-[background-color,border-color,color] duration-150 ${
                      active
                        ? 'border-cyan-400 bg-cyan-600 text-white'
                        : 'border-zinc-700 bg-zinc-900 text-zinc-500 hover:border-cyan-500/60'
                    }`}
                  >
                    {penaltyMark}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Archetype View Switcher */}
        <div className="no-print relative z-10 mt-4 flex flex-wrap items-center gap-1.5 border-t border-zinc-800/80 pt-3">
          <span className="font-mono-num mr-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            {lang === 'en' ? 'Sheet View:' : 'Vue archétype :'}
          </span>
          {ARCHETYPE_PROFILES.map((p) => (
            <button
              key={p.id}
              onClick={() => patch({ displayProfile: p.id as ArchetypeProfile })}
              className={`cyber-press rounded-full px-2.5 py-1 text-[11px] font-bold transition-[background-color,border-color,color] duration-150 ${
                activeProfile === p.id
                  ? 'bg-fuchsia-500 text-white shadow-sm shadow-fuchsia-500/30'
                  : 'border border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {lang === 'en' ? p.labelEn : p.labelFr}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-column content */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Skills (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          <div className="print-card cyber-panel rounded-2xl p-4">
            <h2 className="font-display mb-3 text-sm font-bold uppercase tracking-wider text-fuchsia-400">
              Compétences SR6
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                    <th className="py-2">Compétence</th>
                    <th className="w-14 py-2 text-center">Rang</th>
                    <th className="w-12 py-2 text-center">Att</th>
                    <th className="py-2">Spécialisation (+2) / Maîtrise (+3)</th>
                    <th className="w-12 py-2 text-center">Dés</th>
                    <th className="no-print w-12 py-2 text-right">Jet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/70">
                  {orderedSkills.map((sk) => {
                    const tpl = SR6_SKILL_TEMPLATES.find((t) => t.id === sk.id)
                    const linkedAttrs = tpl
                      ? [tpl.attribute, ...(tpl.secondaryAttributes || [])]
                      : [sk.attribute]
                    const otherAttrs = SR6_SKILL_ATTRIBUTES.filter(
                      (a) => !linkedAttrs.includes(a),
                    )
                    const officialSpecs = tpl?.specializations || []
                    const hasCustomSpec =
                      Boolean(sk.specialization) &&
                      !officialSpecs.includes(sk.specialization!)

                    const attrVal = character.attributes[sk.attribute] || 0
                    const pool = Math.max(
                      1,
                      attrVal + sk.rating - derived.totalWoundPenalty,
                    )
                    const hasSpec = Boolean(sk.specialization)
                    const isMastered = Boolean(sk.expertise)
                    const specBonus = isMastered ? 3 : hasSpec ? 2 : 0
                    const isPriority = profileMeta.prioritySkillsSR6.includes(sk.id)
                    return (
                      <tr
                        key={sk.id}
                        className={isPriority ? 'bg-fuchsia-500/5 hover:bg-fuchsia-500/10' : 'hover:bg-zinc-800/30'}
                      >
                        <td className="py-1.5 font-semibold text-zinc-100">
                          <div className="flex items-center gap-1.5">
                            {isPriority && (
                              <Star className="h-3 w-3 shrink-0 fill-fuchsia-400 text-fuchsia-400" />
                            )}
                            <span>{localizeSkill(sk.id, sk.name, lang)}</span>
                          </div>
                        </td>
                        <td className="py-1.5 text-center">
                          <input
                            type="number"
                            min={0}
                            max={12}
                            value={sk.rating}
                            onChange={(e) =>
                              patch({
                                skills: character.skills.map((x) =>
                                  x.id === sk.id
                                    ? { ...x, rating: Math.max(0, Math.min(12, Number(e.target.value) || 0)) }
                                    : x,
                                ),
                              })
                            }
                            className="font-mono-num w-12 rounded border border-zinc-800 bg-zinc-950 py-0.5 text-center font-bold text-zinc-100"
                          />
                        </td>
                        <td className="py-1.5 text-center">
                          <select
                            aria-label={`${sk.name} — ${lang === 'en' ? 'Linked attribute' : 'Attribut lié'}`}
                            value={sk.attribute}
                            onChange={(e) =>
                              patch({
                                skills: character.skills.map((x) =>
                                  x.id === sk.id
                                    ? {
                                        ...x,
                                        attribute: e.target.value as Exclude<SR6AttributeKey, 'ATOUT'>,
                                      }
                                    : x,
                                ),
                              })
                            }
                            className={`font-mono-num rounded border px-1 py-0.5 text-[11px] font-bold focus:outline-none ${
                              linkedAttrs.length > 1
                                ? 'border-cyan-500/40 bg-zinc-950 text-cyan-300'
                                : 'border-zinc-800 bg-zinc-950 text-zinc-300'
                            }`}
                            title={
                              linkedAttrs.length > 1
                                ? `${lang === 'en' ? 'Associated attributes' : 'Attributs associés'} : ${linkedAttrs.join(' / ')}`
                                : undefined
                            }
                          >
                            <optgroup label={lang === 'en' ? 'Associated' : 'Associés'}>
                              {linkedAttrs.map((a) => (
                                <option key={a} value={a}>
                                  {localizeAttr(a, lang)}
                                  {tpl && a === tpl.attribute ? '' : ' *'}
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label={lang === 'en' ? 'Other' : 'Autres'}>
                              {otherAttrs.map((a) => (
                                <option key={a} value={a}>
                                  {localizeAttr(a, lang)}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        </td>
                        <td className="py-1.5">
                          <div className="flex items-center gap-2">
                            <select
                              aria-label={`${sk.name} — Spécialisation`}
                              value={sk.specialization || ''}
                              onChange={(e) => {
                                const nextSpec = e.target.value
                                patch({
                                  skills: character.skills.map((x) =>
                                    x.id === sk.id
                                      ? {
                                          ...x,
                                          specialization: nextSpec,
                                          expertise: nextSpec ? Boolean(x.expertise) : false,
                                        }
                                      : x,
                                  ),
                                })
                              }}
                              className="min-w-0 flex-1 rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 text-[11px] text-zinc-200 focus:border-cyan-400 focus:outline-none"
                            >
                              <option value="">—</option>
                              {officialSpecs.map((sp) => (
                                <option key={sp} value={sp}>
                                  {sp}
                                </option>
                              ))}
                              {hasCustomSpec && (
                                <option value={sk.specialization}>{sk.specialization}</option>
                              )}
                            </select>
                            <label
                              className={`flex shrink-0 items-center gap-1 text-[11px] ${
                                hasSpec ? 'cursor-pointer text-amber-300' : 'cursor-not-allowed text-zinc-600'
                              }`}
                              title={
                                lang === 'en'
                                  ? 'Mastering (+3 dice instead of +2)'
                                  : 'Maîtrise (+3 dés au lieu de +2)'
                              }
                            >
                              <input
                                type="checkbox"
                                checked={isMastered}
                                disabled={!hasSpec}
                                onChange={(e) =>
                                  patch({
                                    skills: character.skills.map((x) =>
                                      x.id === sk.id ? { ...x, expertise: e.target.checked } : x,
                                    ),
                                  })
                                }
                                className="h-3.5 w-3.5 accent-amber-400"
                              />
                              <span className="font-mono-num">
                                {lang === 'en' ? 'Master' : 'Maîtr.'}
                              </span>
                            </label>
                          </div>
                        </td>
                        <td className="font-mono-num py-1.5 text-center font-black text-fuchsia-400">
                          {pool}
                          {specBonus > 0 && (
                            <span
                              className={`ml-0.5 text-[10px] font-bold ${
                                isMastered ? 'text-amber-300' : 'text-cyan-300'
                              }`}
                            >
                              +{specBonus}
                            </span>
                          )}
                        </td>
                        <td className="no-print py-1.5 text-right">
                          <button
                            onClick={() =>
                              onOpenDice({
                                mode: 'sr6',
                                label: `${sk.name}${
                                  sk.specialization
                                    ? ` (${sk.specialization}${isMastered ? ' · Maîtrise +3' : ' · Spé +2'})`
                                    : ''
                                }`,
                                pool: pool + specBonus,
                              })
                            }
                            title={
                              specBonus > 0
                                ? `${pool} + ${specBonus} = ${pool + specBonus} ${lang === 'en' ? 'dice' : 'dés'}`
                                : undefined
                            }
                            className="cyber-press inline-flex items-center rounded bg-zinc-800 px-2 py-1 text-fuchsia-300 transition-[background-color,color] duration-150 hover:bg-fuchsia-600 hover:text-white"
                          >
                            <Dices className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Weapons & Armors */}
          <div className="print-card cyber-panel space-y-4 rounded-2xl p-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                  {t('weapons')}
                </h2>
                <div className="no-print flex items-center gap-2">
                  <button
                    onClick={() =>
                      setPickerState({
                        open: true,
                        sections: ['armes', 'mods_armes', 'munitions'],
                        title: lang === 'en' ? 'Weapons, Mods & Ammo Library' : 'Bibliothèque d’armes, mods & munitions',
                      })
                    }
                    className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                  >
                    <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                  </button>
                  <button
                    onClick={() =>
                      patch({
                        weapons: [
                          ...character.weapons,
                          {
                            id: `w_${Date.now()}`,
                            name: 'Nouvelle arme',
                            category: 'Pistolet',
                            damage: '3P',
                            attackRatings: '10/8/-/-/-',
                          },
                        ],
                      })
                    }
                    className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-fuchsia-400"
                  >
                    <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                {character.weapons.map((w) => (
                  <div
                    key={w.id}
                    className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-xs"
                  >
                    <div className="grid grid-cols-12 items-center gap-2">
                      <input
                        value={w.name}
                        onChange={(e) =>
                          patch({
                            weapons: character.weapons.map((x) =>
                              x.id === w.id ? { ...x, name: e.target.value } : x,
                            ),
                          })
                        }
                        className="col-span-5 bg-transparent font-semibold text-zinc-100"
                      />
                      <input
                        value={w.damage}
                        onChange={(e) =>
                          patch({
                            weapons: character.weapons.map((x) =>
                              x.id === w.id ? { ...x, damage: e.target.value } : x,
                            ),
                          })
                        }
                        className="font-mono-num col-span-2 rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-center font-bold text-amber-300"
                      />
                      <input
                        value={w.attackRatings}
                        onChange={(e) =>
                          patch({
                            weapons: character.weapons.map((x) =>
                              x.id === w.id ? { ...x, attackRatings: e.target.value } : x,
                            ),
                          })
                        }
                        className="font-mono-num col-span-4 bg-transparent text-center text-[11px] text-zinc-300"
                      />
                      <button
                        onClick={() =>
                          patch({ weapons: character.weapons.filter((x) => x.id !== w.id) })
                        }
                        className="cyber-press no-print col-span-1 flex justify-end text-zinc-600 transition-colors hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {(w.modes || w.ammo) && (
                      <div className="font-mono-num mt-1 flex flex-wrap gap-2 text-[10px] text-zinc-400">
                        {w.modes && <span>Modes : {w.modes}</span>}
                        {w.ammo && <span>Munitions : {w.ammo}</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-3">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                  Armures (Score Défensif)
                </h2>
                <div className="no-print flex items-center gap-2">
                  <button
                    onClick={() =>
                      setPickerState({
                        open: true,
                        sections: ['armures'],
                        title: lang === 'en' ? 'SR6 Armor Library' : 'Bibliothèque d’armures SR6',
                      })
                    }
                    className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                  >
                    <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                  </button>
                  <button
                    onClick={() =>
                      patch({
                        armors: [
                          ...character.armors,
                          { id: `ar_${Date.now()}`, name: 'Veste pare-balles', defenseRating: 4 },
                        ],
                      })
                    }
                    className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-fuchsia-400"
                  >
                    <Plus className="h-3.5 w-3.5" /> Ajouter
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                {character.armors.map((ar) => (
                  <div key={ar.id} className="flex items-center gap-2 text-xs">
                    <input
                      value={ar.name}
                      onChange={(e) =>
                        patch({
                          armors: character.armors.map((x) =>
                            x.id === ar.id ? { ...x, name: e.target.value } : x,
                          ),
                        })
                      }
                      className="flex-1 rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-zinc-200"
                    />
                    <span className="text-zinc-500">SD +</span>
                    <input
                      type="number"
                      min={0}
                      max={15}
                      value={ar.defenseRating}
                      onChange={(e) =>
                        patch({
                          armors: character.armors.map((x) =>
                            x.id === ar.id
                              ? { ...x, defenseRating: Math.max(0, Number(e.target.value) || 0) }
                              : x,
                          ),
                        })
                      }
                      className="font-mono-num w-14 rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-center font-bold text-cyan-300"
                    />
                    <button
                      onClick={() =>
                        patch({ armors: character.armors.filter((x) => x.id !== ar.id) })
                      }
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols) */}
        <div className="space-y-6 lg:col-span-5">
          {/* Augmentations */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                {t('sr6Augmentations')} (<span className="font-mono-num">Essence : {derived.essence}</span>)
              </h2>
              <div className="no-print flex items-center gap-2">
                <button
                  onClick={() =>
                    setPickerState({
                      open: true,
                      sections: ['augmentations'],
                      title: lang === 'en' ? 'SR6 Augmentations Library' : 'Bibliothèque Cyberware & Bioware SR6',
                    })
                  }
                  className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                >
                  <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                </button>
                <button
                  onClick={() =>
                    patch({
                      augmentations: [
                        ...character.augmentations,
                        {
                          id: `aug_${Date.now()}`,
                          name: 'Nouvel implant',
                          type: 'cyberware',
                          essenceCost: 0.5,
                        },
                      ],
                    })
                  }
                  className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-fuchsia-400"
                >
                  <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {character.augmentations.map((aug) => (
                <div
                  key={aug.id}
                  className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-xs"
                >
                  <input
                    value={aug.name}
                    onChange={(e) =>
                      patch({
                        augmentations: character.augmentations.map((x) =>
                          x.id === aug.id ? { ...x, name: e.target.value } : x,
                        ),
                      })
                    }
                    className="flex-1 bg-transparent font-medium text-zinc-200"
                  />
                  <select
                    value={aug.type}
                    onChange={(e) =>
                      patch({
                        augmentations: character.augmentations.map((x) =>
                          x.id === aug.id
                            ? { ...x, type: e.target.value as 'cyberware' | 'bioware' }
                            : x,
                        ),
                      })
                    }
                    className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[11px] text-zinc-300"
                  >
                    <option value="cyberware">Cyber</option>
                    <option value="bioware">Bio</option>
                  </select>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    min={0}
                    max={6}
                    value={aug.essenceCost}
                    onChange={(e) =>
                      patch({
                        augmentations: character.augmentations.map((x) =>
                          x.id === aug.id
                            ? { ...x, essenceCost: Math.max(0, Number(e.target.value) || 0) }
                            : x,
                        ),
                      })
                    }
                    className="font-mono-num w-14 rounded border border-zinc-800 bg-zinc-900 px-1 py-0.5 text-center font-bold text-rose-300"
                  />
                  <button
                    onClick={() =>
                      patch({
                        augmentations: character.augmentations.filter((x) => x.id !== aug.id),
                      })
                    }
                    className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Traits / Qualities */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                {t('sr6Qualities')}
              </h2>
              <div className="no-print flex items-center gap-2">
                <button
                  onClick={() =>
                    setPickerState({
                      open: true,
                      sections: ['traits', 'arts_martiaux'],
                      title: lang === 'en' ? 'SR6 Qualities & Martial Arts' : 'Traits & Arts martiaux SR6',
                    })
                  }
                  className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                >
                  <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                </button>
                <button
                  onClick={() =>
                    patch({
                      qualities: [
                        ...character.qualities,
                        { id: `q_${Date.now()}`, name: 'Nouveau trait', type: 'avantage', description: '' },
                      ],
                    })
                  }
                  className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-fuchsia-400"
                >
                  <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {character.qualities.map((q) => (
                <div key={q.id} className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-xs">
                  <div className="flex items-center gap-2">
                    <select
                      value={q.type}
                      onChange={(e) =>
                        patch({
                          qualities: character.qualities.map((x) =>
                            x.id === q.id
                              ? { ...x, type: e.target.value as 'avantage' | 'defaut' }
                              : x,
                          ),
                        })
                      }
                      className={`rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[11px] font-bold ${
                        q.type === 'avantage' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      <option value="avantage">Avantage</option>
                      <option value="defaut">Défaut</option>
                    </select>
                    <input
                      value={q.name}
                      onChange={(e) =>
                        patch({
                          qualities: character.qualities.map((x) =>
                            x.id === q.id ? { ...x, name: e.target.value } : x,
                          ),
                        })
                      }
                      className="flex-1 bg-transparent font-semibold text-zinc-100"
                    />
                    <button
                      onClick={() =>
                        patch({ qualities: character.qualities.filter((x) => x.id !== q.id) })
                      }
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    value={q.description}
                    onChange={(e) =>
                      patch({
                        qualities: character.qualities.map((x) =>
                          x.id === q.id ? { ...x, description: e.target.value } : x,
                        ),
                      })
                    }
                    placeholder="Description…"
                    className="mt-1 w-full bg-transparent text-[11px] text-zinc-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Contacts */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                Contacts (Réseau / Loyauté)
              </h2>
              <button
                onClick={() =>
                  patch({
                    contacts: [
                      ...character.contacts,
                      { id: `ct_${Date.now()}`, name: 'Nouveau contact', archetype: 'La rue', connection: 3, loyalty: 2 },
                    ],
                  })
                }
                className="cyber-press no-print flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-fuchsia-400"
              >
                <Plus className="h-3.5 w-3.5" /> Ajouter
              </button>
            </div>
            <div className="space-y-2">
              {character.contacts.map((ct) => (
                <div
                  key={ct.id}
                  className="grid grid-cols-12 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-xs"
                >
                  <input
                    value={ct.name}
                    onChange={(e) =>
                      patch({
                        contacts: character.contacts.map((x) =>
                          x.id === ct.id ? { ...x, name: e.target.value } : x,
                        ),
                      })
                    }
                    className="col-span-4 bg-transparent font-semibold text-zinc-100"
                  />
                  <input
                    value={ct.archetype}
                    onChange={(e) =>
                      patch({
                        contacts: character.contacts.map((x) =>
                          x.id === ct.id ? { ...x, archetype: e.target.value } : x,
                        ),
                      })
                    }
                    placeholder="Domaine"
                    className="col-span-3 bg-transparent text-[11px] text-zinc-400"
                  />
                  <div className="col-span-2 flex items-center gap-1">
                    <span className="text-[10px] text-zinc-500">R</span>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={ct.connection}
                      onChange={(e) =>
                        patch({
                          contacts: character.contacts.map((x) =>
                            x.id === ct.id
                              ? { ...x, connection: Math.max(1, Number(e.target.value) || 1) }
                              : x,
                          ),
                        })
                      }
                      className="font-mono-num w-10 rounded border border-zinc-800 bg-zinc-900 text-center font-bold text-amber-300"
                    />
                  </div>
                  <div className="col-span-2 flex items-center gap-1">
                    <span className="text-[10px] text-zinc-500">L</span>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={ct.loyalty}
                      onChange={(e) =>
                        patch({
                          contacts: character.contacts.map((x) =>
                            x.id === ct.id
                              ? { ...x, loyalty: Math.max(1, Number(e.target.value) || 1) }
                              : x,
                          ),
                        })
                      }
                      className="font-mono-num w-10 rounded border border-zinc-800 bg-zinc-900 text-center font-bold text-emerald-300"
                    />
                  </div>
                  <button
                    onClick={() =>
                      patch({ contacts: character.contacts.filter((x) => x.id !== ct.id) })
                    }
                    className="cyber-press no-print col-span-1 flex justify-end text-zinc-600 transition-colors hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Sorts / Pouvoirs, Équipement & Notes */}
          <div className="print-card cyber-panel space-y-4 rounded-2xl p-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                  Sorts / Pouvoirs / Formes complexes
                </h2>
                <div className="no-print flex items-center gap-2">
                  <button
                    onClick={() =>
                      setPickerState({
                        open: true,
                        sections: ['magie'],
                        title: lang === 'en' ? 'SR6 Magic & Resonance Library' : 'Bibliothèque Magie & Résonance',
                      })
                    }
                    className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                  >
                    <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                  </button>
                  <button
                    onClick={() =>
                      patch({
                        spellsAndPowers: [
                          ...character.spellsAndPowers,
                          { id: `sp_${Date.now()}`, name: 'Nouveau sort/pouvoir', category: 'sort' },
                        ],
                      })
                    }
                    className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-fuchsia-400"
                  >
                    <Plus className="h-3.5 w-3.5" /> Ajouter
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                {character.spellsAndPowers.map((sp) => (
                  <div key={sp.id} className="flex items-center gap-2 text-xs">
                    <select
                      value={sp.category}
                      onChange={(e) =>
                        patch({
                          spellsAndPowers: character.spellsAndPowers.map((x) =>
                            x.id === sp.id
                              ? {
                                  ...x,
                                  category: e.target.value as 'sort' | 'pouvoir_adepte' | 'forme_complexe',
                                }
                              : x,
                          ),
                        })
                      }
                      className="rounded border border-zinc-800 bg-zinc-950 px-1.5 py-1 text-[11px] text-violet-300"
                    >
                      <option value="sort">Sort</option>
                      <option value="pouvoir_adepte">Pouvoir</option>
                      <option value="forme_complexe">Forme comp.</option>
                    </select>
                    <input
                      value={sp.name}
                      onChange={(e) =>
                        patch({
                          spellsAndPowers: character.spellsAndPowers.map((x) =>
                            x.id === sp.id ? { ...x, name: e.target.value } : x,
                          ),
                        })
                      }
                      className="flex-1 rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-zinc-200"
                    />
                    <button
                      onClick={() =>
                        patch({
                          spellsAndPowers: character.spellsAndPowers.filter((x) => x.id !== sp.id),
                        })
                      }
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-3">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                  {lang === 'en' ? 'Gear, Mods & Drones' : 'Équipement, Mods & Matériel'}
                </h2>
                <div className="no-print flex items-center gap-2">
                  <button
                    onClick={() =>
                      setPickerState({
                        open: true,
                        sections: ['mods_armes', 'munitions', 'matrice', 'rigging', 'equipement'],
                        title: lang === 'en' ? 'Gear, Matrix & Rigging Library' : 'Bibliothèque Équipement, Matrice & Véhicules',
                      })
                    }
                    className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                  >
                    <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                  </button>
                  <button
                    onClick={() => patch({ gear: [...character.gear, 'Nouvel équipement'] })}
                    className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-fuchsia-400"
                  >
                    <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                  </button>
                </div>
              </div>
              <div className="space-y-1.5">
                {character.gear.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    <input
                      value={item}
                      onChange={(e) =>
                        patch({
                          gear: character.gear.map((g, i) => (i === idx ? e.target.value : g)),
                        })
                      }
                      className="flex-1 rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-zinc-200"
                    />
                    <button
                      onClick={() =>
                        patch({ gear: character.gear.filter((_, i) => i !== idx) })
                      }
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-3">
              <label className="font-display mb-1.5 block text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                Notes
              </label>
              <textarea
                rows={3}
                value={character.notes}
                onChange={(e) => patch({ notes: e.target.value })}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-zinc-300 focus:border-fuchsia-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Archetype View Switcher */}
        <div className="no-print mt-4 flex flex-wrap items-center gap-1.5 border-t border-zinc-800/80 pt-3">
          <span className="font-mono-num mr-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
            {lang === 'en' ? 'Sheet View:' : 'Vue archétype :'}
          </span>
          {ARCHETYPE_PROFILES.map((p) => (
            <button
              key={p.id}
              onClick={() => patch({ displayProfile: p.id as ArchetypeProfile })}
              className={`cyber-press rounded-full px-2.5 py-1 text-[11px] font-bold transition-[background-color,border-color,color] duration-150 ${
                activeProfile === p.id
                  ? 'bg-fuchsia-500 text-white shadow-sm shadow-fuchsia-500/30'
                  : 'border border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {lang === 'en' ? p.labelEn : p.labelFr}
            </button>
          ))}
        </div>
      </div>

      <SR6CatalogPickerModal
        isOpen={pickerState.open}
        onClose={() => setPickerState({ open: false })}
        allowedSections={pickerState.sections}
        title={pickerState.title}
        onPick={handlePickFromLibrary}
      />
    </div>
  )
}
