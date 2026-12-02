import React, { useState } from 'react'
import {
  BookOpen,
  Dices,
  Download,
  Plus,
  Printer,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react'
import {
  ARCHETYPE_PROFILES,
  detectArchetypeProfile,
  getArchetypeMeta,
} from '../data/archetypes'
import {
  ANARCHY2_METATYPES,
  ANARCHY2_SKILL_TEMPLATES,
  METATYPES,
} from '../data/rules'
import {
  computeAnarchy2Derived,
  computeAnarchySkillPool,
  computeAnarchyWeaponDamage,
} from '../engine/calculations'
import { localizeAttr, localizeMetatype, localizeSkill, useI18n } from '../i18n/translations'
import { exportJsonFile } from '../store/storage'
import type {
  Anarchy2Character,
  AnarchyAsset,
  AnarchyAssetCategory,
  AnarchyAttributeKey,
  AnarchySpecialization,
  ArchetypeProfile,
  CatalogItem,
  Metatype,
} from '../types/shadowrun'
import { ArchetypeFocusPanel } from './ArchetypeFocusPanel'
import { CatalogPickerModal } from './CatalogPickerModal'
import type { DiceRollPreset } from './DiceRollerModal'
import { RuleRefBadge } from './RuleRefBadge'

interface Anarchy2SheetViewProps {
  character: Anarchy2Character
  onChange: (updated: Anarchy2Character) => void
  onOpenDice: (preset: DiceRollPreset) => void
  onOpenCatalog: () => void
}

const ATTR_KEYS: Array<{ key: AnarchyAttributeKey; label: string }> = [
  { key: 'FOR', label: 'Force' },
  { key: 'AGI', label: 'Agilité' },
  { key: 'VOL', label: 'Volonté' },
  { key: 'LOG', label: 'Logique' },
  { key: 'CHA', label: 'Charisme' },
]

const ASSET_CATEGORIES: Array<{ value: AnarchyAssetCategory; label: string }> = [
  { value: 'trait', label: 'Trait' },
  { value: 'eveille', label: 'Éveillé' },
  { value: 'emerge', label: 'Émergé' },
  { value: 'pouvoir', label: 'Pouvoir d’adepte' },
  { value: 'cyberware', label: 'Cyberware' },
  { value: 'bioware', label: 'Bioware' },
  { value: 'arme', label: 'Arme' },
  { value: 'armure', label: 'Armure' },
  { value: 'cyberdeck', label: 'Cyberdeck' },
  { value: 'vehicule', label: 'Véhicule' },
  { value: 'drone', label: 'Drone' },
  { value: 'focus', label: 'Focus' },
  { value: 'drogue', label: 'Drogue' },
  { value: 'equipement', label: 'Équipement' },
  { value: 'contact', label: 'Contact' },
]

export function Anarchy2SheetView({
  character,
  onChange,
  onOpenDice,
  onOpenCatalog,
}: Anarchy2SheetViewProps) {
  const { lang, t } = useI18n()
  const [newSpecSkillId, setNewSpecSkillId] = useState<string | null>(null)
  const [newSpecName, setNewSpecName] = useState('')
  const [newSpecAttr, setNewSpecAttr] = useState<AnarchyAttributeKey | ''>('')
  const [pickerState, setPickerState] = useState<{
    open: boolean
    sections?: CatalogItem['section'][]
    title?: string
  }>({ open: false })

  const derived = computeAnarchy2Derived(character)
  const metaCfg = ANARCHY2_METATYPES[character.metatype]
  const activeProfile = detectArchetypeProfile(character)
  const profileMeta = getArchetypeMeta(activeProfile)
  const orderedSkills = [...character.skills].sort((a, b) => {
    const aPrio = profileMeta.prioritySkillsA2.includes(a.id) ? 0 : 1
    const bPrio = profileMeta.prioritySkillsA2.includes(b.id) ? 0 : 1
    return aPrio - bPrio
  })

  const patch = (partial: Partial<Anarchy2Character>) => {
    onChange({
      ...character,
      ...partial,
      updatedAt: new Date().toISOString(),
    })
  }

  const handleMetatypeChange = (metatype: Metatype) => {
    const newMax = ANARCHY2_METATYPES[metatype].anarchyPoints
    patch({
      metatype,
      anarchyPointsMax: newMax,
      anarchyPointsCurrent: Math.min(character.anarchyPointsCurrent, newMax),
    })
  }

  const toggleOptionalSkill = (skillId: 'technomancie' | 'enchantement') => {
    const exists = character.skills.some((s) => s.id === skillId)
    if (exists) {
      patch({ skills: character.skills.filter((s) => s.id !== skillId) })
    } else {
      const tpl = ANARCHY2_SKILL_TEMPLATES.find((t) => t.id === skillId)!
      patch({
        skills: [
          ...character.skills,
          {
            id: tpl.id,
            name: tpl.name,
            defaultAttribute: tpl.defaultAttribute,
            rating: 0,
            specializations: [],
            optional: true,
          },
        ],
      })
    }
  }

  const updateSkillRating = (skillId: string, rating: number) => {
    patch({
      skills: character.skills.map((s) =>
        s.id === skillId ? { ...s, rating: Math.max(0, Math.min(8, rating)) } : s,
      ),
    })
  }

  const addSpecialization = (skillId: string) => {
    if (!newSpecName.trim()) return
    const spec: AnarchySpecialization = {
      id: `sp_${Date.now()}`,
      name: newSpecName.trim(),
      attributeOverride: newSpecAttr || undefined,
      bonus: 2,
    }
    patch({
      skills: character.skills.map((s) =>
        s.id === skillId ? { ...s, specializations: [...s.specializations, spec] } : s,
      ),
    })
    setNewSpecSkillId(null)
    setNewSpecName('')
    setNewSpecAttr('')
  }

  const removeSpecialization = (skillId: string, specId: string) => {
    patch({
      skills: character.skills.map((s) =>
        s.id === skillId
          ? { ...s, specializations: s.specializations.filter((sp) => sp.id !== specId) }
          : s,
      ),
    })
  }

  const updateList = (
    field: 'keywords' | 'dispositions' | 'cues' | 'gear' | 'knowledge',
    index: number,
    value: string,
  ) => {
    const arr = [...character[field]]
    arr[index] = value
    patch({ [field]: arr })
  }

  const addListItem = (
    field: 'keywords' | 'dispositions' | 'cues' | 'gear' | 'knowledge',
    placeholder = '',
  ) => {
    patch({ [field]: [...character[field], placeholder] })
  }

  const removeListItem = (
    field: 'keywords' | 'dispositions' | 'cues' | 'gear' | 'knowledge',
    index: number,
  ) => {
    patch({ [field]: character[field].filter((_, i) => i !== index) })
  }

  const addAsset = () => {
    const asset: AnarchyAsset = {
      id: `as_${Date.now()}`,
      name: 'Nouvel atout',
      category: 'equipement',
      level: 1,
      costNuyen: 5000,
      essenceCost: 0,
      description: '',
    }
    patch({ assets: [...character.assets, asset] })
  }

  const updateAsset = (id: string, partial: Partial<AnarchyAsset>) => {
    patch({
      assets: character.assets.map((a) => (a.id === id ? { ...a, ...partial } : a)),
    })
  }

  const removeAsset = (id: string) => {
    patch({ assets: character.assets.filter((a) => a.id !== id) })
  }

  const toggleWound = (kind: 'lightChecked' | 'severeChecked' | 'incapacitatingChecked', idx: number) => {
    const cur = character.wounds[kind]
    const next = idx + 1 === cur ? idx : idx + 1
    patch({ wounds: { ...character.wounds, [kind]: next } })
  }

  const handlePickFromLibrary = (item: CatalogItem) => {
    const displayName = lang === 'en' && item.nameEn ? item.nameEn : item.name
    const displayEffect = lang === 'en' && item.effectEn ? item.effectEn : item.effect

    if (item.section === 'sorts' || item.section === 'formes_complexes') {
      patch({
        spells: [
          ...character.spells,
          {
            id: `sp_${Date.now()}`,
            name: displayName,
            kind: item.section === 'formes_complexes' ? 'forme_complexe' : 'sort',
            type: item.spellType || 'Sort',
            threshold: item.spellThreshold || '0',
            effect: `${displayEffect} [${item.sourceRef}]`,
          },
        ],
      })
    } else if (item.section === 'armes' && item.damage) {
      const nextWeapons = [
        ...character.weapons,
        {
          id: `wpn_${Date.now()}`,
          name: displayName,
          category: 'Bibliothèque',
          damage: item.damage,
          ranges: item.ranges || '[OK/OK/Dés/–]',
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
      const nextAssets =
        item.level > 0
          ? [
              ...character.assets,
              {
                id: `as_${Date.now()}`,
                name: displayName,
                category: 'arme' as AnarchyAssetCategory,
                level: item.level,
                costNuyen: item.costNuyen,
                essenceCost: item.essenceCost || 0,
                description: displayEffect,
                sourceRef: item.sourceRef,
                rrBonuses: item.rrBonuses,
              },
            ]
          : character.assets
      patch({ weapons: nextWeapons, assets: nextAssets })
    } else if (item.section === 'armures' && item.armorRating !== undefined) {
      const nextArmors = [
        ...character.armors,
        {
          id: `arm_${Date.now()}`,
          name: displayName,
          rating: item.armorRating,
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
      const nextAssets =
        item.level > 0
          ? [
              ...character.assets,
              {
                id: `as_${Date.now()}`,
                name: displayName,
                category: 'armure' as AnarchyAssetCategory,
                level: item.level,
                costNuyen: item.costNuyen,
                essenceCost: 0,
                description: displayEffect,
                sourceRef: item.sourceRef,
                rrBonuses: item.rrBonuses,
              },
            ]
          : character.assets
      patch({ armors: nextArmors, assets: nextAssets })
    } else if (item.section === 'materiel' || item.section === 'medtech') {
      patch({
        gear: [...character.gear, `${displayName} (${item.sourceRef})`],
        assets:
          item.level > 0 || (item.rrBonuses && item.rrBonuses.length > 0)
            ? [
                ...character.assets,
                {
                  id: `as_${Date.now()}`,
                  name: displayName,
                  category: item.assetCategory,
                  level: item.level,
                  costNuyen: item.costNuyen,
                  essenceCost: 0,
                  description: displayEffect,
                  sourceRef: item.sourceRef,
                  rrBonuses: item.rrBonuses,
                },
              ]
            : character.assets,
      })
    } else {
      patch({
        assets: [
          ...character.assets,
          {
            id: `as_${Date.now()}`,
            name: displayName,
            category: item.assetCategory,
            level: item.level,
            costNuyen: item.costNuyen,
            essenceCost: item.essenceCost || 0,
            description: displayEffect,
            sourceRef: item.sourceRef,
            rrBonuses: item.rrBonuses,
            extraLightWound: item.extraLightWound,
            extraSevereWound: item.extraSevereWound,
            armorBonus: item.armorBonus,
            matrixArmorBonus: item.matrixArmorBonus,
          },
        ],
      })
    }
  }

  return (
    <div className="print-sheet space-y-6">
      {/* Header & Identity */}
      <div className="print-card cyber-panel cyber-chamfer neon-amber relative overflow-hidden border-amber-500/40 p-5">
        <div
          aria-hidden="true"
          className="cyber-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent"
        />
        <div className="relative z-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-amber-500 px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-zinc-950">
                Anarchy 2.0
              </span>
              <RuleRefBadge citation="SRA2 · Livre de base" />
              {character.sourceInfo && (
                <span className="rounded-md border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300">
                  {character.sourceInfo}
                </span>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                value={character.name}
                onChange={(e) => patch({ name: e.target.value })}
                placeholder="Runner"
                className="font-display neon-text-amber sm:col-span-2 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-xl font-bold uppercase tracking-wide text-amber-400 focus:border-amber-400 focus:outline-none"
              />
              <select
                value={character.metatype}
                onChange={(e) => handleMetatypeChange(e.target.value as Metatype)}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm font-semibold text-zinc-100 focus:border-amber-400 focus:outline-none"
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
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-200 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <label className="flex items-center gap-1.5">
                <span>{t('status')} :</span>
                <select
                  value={character.awakenedType}
                  onChange={(e) =>
                    patch({ awakenedType: e.target.value as Anarchy2Character['awakenedType'] })
                  }
                  className="rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-100"
                >
                  <option value="mundane">{t('a2StatusMundane')}</option>
                  <option value="eveille">{t('a2StatusAwakened')}</option>
                  <option value="emerge">{t('a2StatusEmerged')}</option>
                </select>
              </label>

              <label className="flex items-center gap-1.5">
                <span>{t('nuyen')} :</span>
                <input
                  type="number"
                  value={character.nuyen}
                  onChange={(e) => patch({ nuyen: Number(e.target.value) || 0 })}
                  className="font-mono-num w-28 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-right font-semibold text-amber-300"
                />
                <span>¥</span>
              </label>

              <span>
                {t('assetsCount')} :{' '}
                <strong className="font-mono-num text-zinc-200">
                  {derived.totalAssetLevels} {t('level').toLowerCase()}.
                </strong>{' '}
                (<span className="font-mono-num">{derived.totalAssetCost.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥</span>)
              </span>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              onClick={onOpenCatalog}
              className="cyber-press flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300 transition-[background-color,color] duration-150 hover:bg-amber-500 hover:text-zinc-950"
            >
              <BookOpen className="h-4 w-4" /> {t('btnCatalog')}
            </button>
            <button
              onClick={() =>
                exportJsonFile(character, `${character.name.replace(/\s+/g, '_')}_anarchy2.json`)
              }
              className="cyber-press flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-700"
            >
              <Download className="h-4 w-4" /> JSON
            </button>
            <button
              onClick={() => window.print()}
              className="cyber-press flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-700"
            >
              <Printer className="h-4 w-4" /> {t('btnPrintPdf')}
            </button>
          </div>
        </div>

        {/* Attributes Bar */}
        <div className="relative z-10 mt-5 grid grid-cols-3 gap-3 sm:grid-cols-7">
          {ATTR_KEYS.map(({ key }) => {
            const maxVal = metaCfg.maxAttributes[key]
            const val = character.attributes[key]
            return (
              <div
                key={key}
                className="flex flex-col items-center rounded-xl border border-zinc-800 bg-zinc-950/90 p-3"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  {localizeAttr(key, lang)}
                </span>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={val}
                  onChange={(e) =>
                    patch({
                      attributes: {
                        ...character.attributes,
                        [key]: Math.max(1, Math.min(8, Number(e.target.value) || 1)),
                      },
                    })
                  }
                  className={`font-mono-num mt-1 w-14 rounded-lg bg-transparent text-center text-2xl font-black focus:bg-zinc-900 focus:outline-none ${
                    val > maxVal ? 'text-rose-400' : 'neon-text-amber text-amber-400'
                  }`}
                />
                <span className="font-mono-num text-[10px] text-zinc-500">max {maxVal}</span>
              </div>
            )
          })}

          {/* Anarchy Points */}
          <div className="flex flex-col items-center rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              Anarchy
            </span>
            <div className="mt-1 flex items-center gap-1">
              <button
                onClick={() =>
                  patch({ anarchyPointsCurrent: Math.max(0, character.anarchyPointsCurrent - 1) })
                }
                className="cyber-press no-print h-6 w-6 rounded bg-zinc-900 text-xs font-bold text-zinc-300 transition-colors hover:bg-zinc-800"
              >
                -
              </button>
              <span className="font-mono-num w-8 text-center text-2xl font-black text-amber-400">
                {character.anarchyPointsCurrent}
              </span>
              <button
                onClick={() =>
                  patch({ anarchyPointsCurrent: character.anarchyPointsCurrent + 1 })
                }
                className="cyber-press no-print h-6 w-6 rounded bg-zinc-900 text-xs font-bold text-zinc-300 transition-colors hover:bg-zinc-800"
              >
                +
              </button>
            </div>
            <span className="font-mono-num text-[10px] text-amber-300/70">base {character.anarchyPointsMax}</span>
          </div>

          {/* Essence */}
          <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/90 p-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Essence
            </span>
            <span
              className={`font-mono-num mt-1 text-2xl font-black ${
                derived.essence <= 1 ? 'text-rose-400' : 'text-cyan-400'
              }`}
            >
              {derived.essence}
            </span>
            <span className="text-[10px] text-zinc-500">auto</span>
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
                  ? 'bg-cyan-400 text-zinc-950 shadow-sm shadow-cyan-500/30'
                  : 'border border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              {lang === 'en' ? p.labelEn : p.labelFr}
            </button>
          ))}
        </div>
      </div>

      {/* Specialized Archetype HUD */}
      <ArchetypeFocusPanel
        character={character}
        profile={activeProfile}
        onOpenDice={onOpenDice}
      />

      {/* Main 2-column grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (7 cols) */}
        <div className="space-y-6 lg:col-span-7">
          {/* Mots-clés */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                {t('a2Keywords')}
              </h2>
              <button
                onClick={() => addListItem('keywords', 'Nouveau mot-clé')}
                className="cyber-press no-print flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-amber-400"
              >
                <Plus className="h-3.5 w-3.5" /> Ajouter
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {character.keywords.map((kw, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1"
                >
                  <input
                    value={kw}
                    onChange={(e) => updateList('keywords', idx, e.target.value)}
                    className="w-36 bg-transparent text-xs font-medium text-zinc-200 focus:outline-none"
                  />
                  <button
                    onClick={() => removeListItem('keywords', idx)}
                    className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Compétences */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                  {t('a2SkillsTitle')}
                </h2>
                <RuleRefBadge citation="Guide Conv. A2 p. 2–6" />
              </div>
              <div className="no-print flex gap-2 text-xs">
                <button
                  onClick={() => toggleOptionalSkill('technomancie')}
                  className={`cyber-press rounded-md border px-2 py-1 transition-colors ${
                    character.skills.some((s) => s.id === 'technomancie')
                      ? 'border-cyan-500/50 bg-cyan-500/20 text-cyan-300'
                      : 'border-zinc-700 bg-zinc-950 text-zinc-400'
                  }`}
                >
                  + Technomancie
                </button>
                <button
                  onClick={() => toggleOptionalSkill('enchantement')}
                  className={`cyber-press rounded-md border px-2 py-1 transition-colors ${
                    character.skills.some((s) => s.id === 'enchantement')
                      ? 'border-violet-500/50 bg-violet-500/20 text-violet-300'
                      : 'border-zinc-700 bg-zinc-950 text-zinc-400'
                  }`}
                >
                  + Enchantement
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                    <th className="py-2 pr-2">Compétence / Spécialisation</th>
                    <th className="w-16 py-2 text-center">Niv</th>
                    <th className="w-12 py-2 text-center">Att</th>
                    <th className="w-12 py-2 text-center">RD</th>
                    <th className="w-12 py-2 text-center">RR</th>
                    <th className="no-print w-14 py-2 text-right">Jet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/70">
                  {orderedSkills.map((skill) => {
                    const base = computeAnarchySkillPool(character, skill)
                    const isPriority = profileMeta.prioritySkillsA2.includes(skill.id)
                    return (
                      <React.Fragment key={skill.id}>
                        <tr className={isPriority ? 'bg-amber-500/5 hover:bg-amber-500/10' : 'hover:bg-zinc-800/40'}>
                          <td className="py-1.5 pr-2 font-semibold text-zinc-100">
                            <div className="flex items-center gap-1.5">
                              {isPriority && (
                                <Star className="h-3 w-3 shrink-0 fill-amber-400 text-amber-400" />
                              )}
                              <span>{localizeSkill(skill.id, skill.name, lang)}</span>
                              <button
                                onClick={() => {
                                  setNewSpecSkillId(newSpecSkillId === skill.id ? null : skill.id)
                                  setNewSpecName('')
                                  setNewSpecAttr('')
                                }}
                                title="Ajouter une spécialisation"
                                className="cyber-press no-print rounded p-0.5 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-amber-400"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </td>
                          <td className="py-1.5 text-center">
                            <input
                              type="number"
                              min={0}
                              max={8}
                              value={skill.rating}
                              onChange={(e) => updateSkillRating(skill.id, Number(e.target.value) || 0)}
                              className="font-mono-num w-12 rounded border border-zinc-800 bg-zinc-950 py-0.5 text-center font-bold text-zinc-100 focus:border-amber-400 focus:outline-none"
                            />
                          </td>
                          <td className="py-1.5 text-center text-zinc-400">{base.attribute}</td>
                          <td className="font-mono-num py-1.5 text-center font-black text-amber-400">
                            {base.dicePool}
                          </td>
                          <td className="font-mono-num py-1.5 text-center font-bold text-emerald-400">
                            {base.rr > 0 ? base.rr : ''}
                            {base.conditionalRR > 0 ? ` (${base.conditionalRR})` : ''}
                          </td>
                          <td className="no-print py-1.5 text-right">
                            <button
                              onClick={() =>
                                onOpenDice({
                                  mode: 'anarchy2',
                                  label: skill.name,
                                  pool: base.dicePool,
                                  rr: base.rr,
                                })
                              }
                              className="cyber-press inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-1 text-[11px] font-semibold text-amber-300 transition-[background-color,color] duration-150 hover:bg-amber-500 hover:text-zinc-950"
                            >
                              <Dices className="h-3 w-3" />
                            </button>
                          </td>
                        </tr>

                        {skill.specializations.map((spec) => {
                          const sp = computeAnarchySkillPool(character, skill, spec)
                          return (
                            <tr key={spec.id} className="bg-zinc-950/40 hover:bg-zinc-800/30">
                              <td className="py-1 pl-5 pr-2 text-zinc-300">
                                <div className="flex items-center gap-1.5">
                                  <span>({spec.name} +{spec.bonus ?? 2})</span>
                                  <button
                                    onClick={() => removeSpecialization(skill.id, spec.id)}
                                    className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                </div>
                              </td>
                              <td className="py-1 text-center text-zinc-600">—</td>
                              <td className="py-1 text-center text-zinc-400">{sp.attribute}</td>
                              <td className="font-mono-num py-1 text-center font-bold text-amber-300">
                                {sp.dicePool}
                              </td>
                              <td className="font-mono-num py-1 text-center font-bold text-emerald-400">
                                {sp.rr > 0 ? sp.rr : ''}
                                {sp.conditionalRR > 0 ? ` (${sp.conditionalRR})` : ''}
                              </td>
                              <td className="no-print py-1 text-right">
                                <button
                                  onClick={() =>
                                    onOpenDice({
                                      mode: 'anarchy2',
                                      label: `${skill.name} (${spec.name})`,
                                      pool: sp.dicePool,
                                      rr: sp.rr,
                                    })
                                  }
                                  className="cyber-press inline-flex items-center gap-1 rounded bg-zinc-800/80 px-2 py-0.5 text-[11px] font-semibold text-amber-300 transition-[background-color,color] duration-150 hover:bg-amber-500 hover:text-zinc-950"
                                >
                                  <Dices className="h-3 w-3" />
                                </button>
                              </td>
                            </tr>
                          )
                        })}

                        {newSpecSkillId === skill.id && (
                          <tr className="no-print bg-zinc-900">
                            <td colSpan={6} className="p-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <input
                                  value={newSpecName}
                                  onChange={(e) => setNewSpecName(e.target.value)}
                                  placeholder="Nom de la spécialisation…"
                                  className="flex-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-100"
                                />
                                <select
                                  value={newSpecAttr}
                                  onChange={(e) =>
                                    setNewSpecAttr(e.target.value as AnarchyAttributeKey | '')
                                  }
                                  className="rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-xs text-zinc-200"
                                >
                                  <option value="">Att. défaut ({skill.defaultAttribute})</option>
                                  {ATTR_KEYS.map((ak) => (
                                    <option key={ak.key} value={ak.key}>
                                      {ak.key}
                                    </option>
                                  ))}
                                </select>
                                <button
                                  onClick={() => addSpecialization(skill.id)}
                                  className="cyber-press rounded bg-amber-500 px-2.5 py-1 text-xs font-bold text-zinc-950"
                                >
                                  Ajouter
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Armes */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                  {t('weapons')}
                </h2>
                <RuleRefBadge citation="SRA2 p. 142–152" />
              </div>
              <div className="no-print flex items-center gap-2">
                <button
                  onClick={() =>
                    setPickerState({
                      open: true,
                      sections: ['armes'],
                      title: lang === 'en' ? 'Weapons Library' : 'Bibliothèque d’armes',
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
                          id: `wpn_${Date.now()}`,
                          name: 'Nouvelle arme',
                          category: 'Pistolet',
                          damage: '5',
                          ranges: '[OK/OK/Dés/–]',
                        },
                      ],
                    })
                  }
                  className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-amber-400"
                >
                  <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              {character.weapons.map((w) => (
                <div
                  key={w.id}
                  className="grid grid-cols-12 items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/70 p-2 text-xs"
                >
                  <input
                    value={w.name}
                    onChange={(e) =>
                      patch({
                        weapons: character.weapons.map((x) =>
                          x.id === w.id ? { ...x, name: e.target.value } : x,
                        ),
                      })
                    }
                    className="col-span-5 bg-transparent font-semibold text-zinc-100 focus:outline-none"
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
                    title="VD (ex: 5, F+1)"
                    className="font-mono-num col-span-2 rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-center font-bold text-amber-300"
                  />
                  <span className="font-mono-num col-span-2 text-center text-[11px] text-zinc-400">
                    {computeAnarchyWeaponDamage(w.damage, character.attributes.FOR)}
                  </span>
                  <input
                    value={w.ranges}
                    onChange={(e) =>
                      patch({
                        weapons: character.weapons.map((x) =>
                          x.id === w.id ? { ...x, ranges: e.target.value } : x,
                        ),
                      })
                    }
                    className="font-mono-num col-span-2 bg-transparent text-center text-[11px] text-zinc-300 focus:outline-none"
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
              ))}
            </div>
          </div>

          {/* Armures & Blessures */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                  {t('a2ArmorsWounds')}
                </h2>
                <RuleRefBadge citation="SRA2 p. 148–149" />
              </div>
              <div className="no-print flex items-center gap-2">
                <button
                  onClick={() =>
                    setPickerState({
                      open: true,
                      sections: ['armures'],
                      title: lang === 'en' ? 'Armor Library' : 'Bibliothèque d’armures',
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
                        { id: `arm_${Date.now()}`, name: 'Protection légère', rating: 3 },
                      ],
                    })
                  }
                  className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-amber-400"
                >
                  <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                </button>
              </div>
            </div>

            {/* Armors editor */}
            {character.armors.length > 0 && (
              <div className="no-print mb-3 space-y-1.5">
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
                    <span className="text-zinc-500">Indice</span>
                    <input
                      type="number"
                      min={0}
                      max={6}
                      value={ar.rating}
                      onChange={(e) =>
                        patch({
                          armors: character.armors.map((x) =>
                            x.id === ar.id
                              ? { ...x, rating: Math.max(0, Math.min(6, Number(e.target.value) || 0)) }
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
                      className="cyber-press text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Thresholds table */}
            <table className="mb-4 w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-500">
                  <th className="py-1.5">Protection / Type</th>
                  <th className="w-16 py-1.5 text-center">Légère (L)</th>
                  <th className="w-16 py-1.5 text-center">Grave (G)</th>
                  <th className="w-16 py-1.5 text-center">Incap. (INC)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {derived.woundThresholds.map((wt, i) => (
                  <tr key={i}>
                    <td className="py-1.5 font-medium text-zinc-200">{wt.label}</td>
                    <td className="font-mono-num py-1.5 text-center font-bold text-amber-300">{wt.light}</td>
                    <td className="font-mono-num py-1.5 text-center font-bold text-orange-400">{wt.severe}</td>
                    <td className="font-mono-num py-1.5 text-center font-bold text-rose-400">
                      {wt.incapacitating}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Interactive Wound Boxes */}
            <div className="flex flex-wrap items-center gap-6 rounded-xl border border-zinc-800 bg-zinc-950 p-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-amber-300">Légères :</span>
                <div className="flex gap-1.5">
                  {Array.from({ length: derived.maxLightWounds }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => toggleWound('lightChecked', idx)}
                      className={`cyber-press font-mono-num h-7 w-7 rounded-md border-2 text-xs font-black transition-[background-color,border-color,color] duration-150 ${
                        idx < character.wounds.lightChecked
                          ? 'border-amber-400 bg-amber-500 text-zinc-950'
                          : 'border-zinc-700 bg-zinc-900 text-zinc-600 hover:border-amber-500/50'
                      }`}
                    >
                      L
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-orange-400">Grave :</span>
                <div className="flex gap-1.5">
                  {Array.from({ length: derived.maxSevereWounds }).map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => toggleWound('severeChecked', idx)}
                      className={`cyber-press font-mono-num h-7 w-7 rounded-md border-2 text-xs font-black transition-[background-color,border-color,color] duration-150 ${
                        idx < character.wounds.severeChecked
                          ? 'border-orange-400 bg-orange-500 text-zinc-950'
                          : 'border-zinc-700 bg-zinc-900 text-zinc-600 hover:border-orange-500/50'
                      }`}
                    >
                      G
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-rose-400">Incapacitante :</span>
                <button
                  onClick={() => toggleWound('incapacitatingChecked', 0)}
                  className={`cyber-press font-mono-num h-7 w-7 rounded-md border-2 text-xs font-black transition-[background-color,border-color,color] duration-150 ${
                    character.wounds.incapacitatingChecked > 0
                      ? 'border-rose-400 bg-rose-600 text-white'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-600 hover:border-rose-500/50'
                  }`}
                >
                  X
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols) */}
        <div className="space-y-6 lg:col-span-5">
          {/* Comportements & Répliques */}
          <div className="print-card cyber-panel space-y-4 rounded-2xl p-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                  Comportements
                </h2>
                <button
                  onClick={() => addListItem('dispositions', 'Nouveau comportement')}
                  className="cyber-press no-print flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-amber-400"
                >
                  <Plus className="h-3.5 w-3.5" /> Ajouter
                </button>
              </div>
              <div className="space-y-1.5">
                {character.dispositions.map((d, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-amber-500">•</span>
                    <input
                      value={d}
                      onChange={(e) => updateList('dispositions', idx, e.target.value)}
                      className="flex-1 rounded border border-transparent bg-transparent px-1 py-0.5 text-xs text-zinc-200 focus:border-zinc-700 focus:bg-zinc-950 focus:outline-none"
                    />
                    <button
                      onClick={() => removeListItem('dispositions', idx)}
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-3">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                  Répliques
                </h2>
                <button
                  onClick={() => addListItem('cues', '« Nouvelle réplique »')}
                  className="cyber-press no-print flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-amber-400"
                >
                  <Plus className="h-3.5 w-3.5" /> Ajouter
                </button>
              </div>
              <div className="space-y-1.5">
                {character.cues.map((c, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-amber-500">•</span>
                    <input
                      value={c}
                      onChange={(e) => updateList('cues', idx, e.target.value)}
                      className="flex-1 rounded border border-transparent bg-transparent px-1 py-0.5 text-xs italic text-zinc-300 focus:border-zinc-700 focus:bg-zinc-950 focus:outline-none"
                    />
                    <button
                      onClick={() => removeListItem('cues', idx)}
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sorts & Formes complexes */}
          {(character.awakenedType !== 'mundane' || character.spells.length > 0) && (
            <div className="print-card cyber-panel rounded-2xl border-violet-500/30 p-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-violet-300">
                  <Sparkles className="h-4 w-4" />
                  {character.awakenedType === 'emerge'
                    ? 'Formes complexes'
                    : 'Sorts & Formes complexes'}
                </h2>
                <button
                  onClick={() =>
                    patch({
                      spells: [
                        ...character.spells,
                        {
                          id: `sp_${Date.now()}`,
                          name: 'Nouveau sort',
                          kind: character.awakenedType === 'emerge' ? 'forme_complexe' : 'sort',
                          type: 'Combat (direct, I)',
                          threshold: '0',
                          effect: '',
                        },
                      ],
                    })
                  }
                  className="cyber-press no-print flex items-center gap-1 text-xs text-violet-300 transition-colors hover:text-violet-200"
                >
                  <Plus className="h-3.5 w-3.5" /> Ajouter
                </button>
              </div>
              <div className="space-y-2">
                {character.spells.map((sp) => (
                  <div
                    key={sp.id}
                    className="rounded-lg border border-zinc-800 bg-zinc-950/70 p-2.5 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        value={sp.name}
                        onChange={(e) =>
                          patch({
                            spells: character.spells.map((x) =>
                              x.id === sp.id ? { ...x, name: e.target.value } : x,
                            ),
                          })
                        }
                        className="flex-1 bg-transparent font-bold text-violet-200 focus:outline-none"
                      />
                      <input
                        value={sp.type}
                        onChange={(e) =>
                          patch({
                            spells: character.spells.map((x) =>
                              x.id === sp.id ? { ...x, type: e.target.value } : x,
                            ),
                          })
                        }
                        className="w-28 rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[11px] text-zinc-300"
                      />
                      <input
                        value={sp.threshold}
                        onChange={(e) =>
                          patch({
                            spells: character.spells.map((x) =>
                              x.id === sp.id ? { ...x, threshold: e.target.value } : x,
                            ),
                          })
                        }
                        placeholder="Seuil"
                        className="font-mono-num w-20 rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-center text-[11px] text-amber-300"
                      />
                      <button
                        onClick={() =>
                          patch({ spells: character.spells.filter((x) => x.id !== sp.id) })
                        }
                        className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <input
                      value={sp.effect}
                      onChange={(e) =>
                        patch({
                          spells: character.spells.map((x) =>
                            x.id === sp.id ? { ...x, effect: e.target.value } : x,
                          ),
                        })
                      }
                      placeholder="Effet du sort / forme complexe…"
                      className="mt-1.5 w-full bg-transparent text-[11px] text-zinc-400 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Atouts */}
          <div className="print-card cyber-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                {t('a2AssetsTitle')} <span className="font-mono-num">({character.assets.length})</span>
              </h2>
              <div className="no-print flex gap-2">
                <button
                  onClick={() =>
                    setPickerState({
                      open: true,
                      sections: [
                        'traits',
                        'cyberware',
                        'bioware',
                        'cyberdecks',
                        'pouvoirs_adepte',
                        'focus',
                        'esprits_mentors',
                        'vehicules_drones',
                        'drogues',
                      ],
                      title: lang === 'en' ? 'Amps, Cyberware & Traits Library' : 'Bibliothèque Atouts, Cyber & Traits',
                    })
                  }
                  className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                >
                  <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                </button>
                <button
                  onClick={addAsset}
                  className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-amber-400"
                >
                  <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                </button>
              </div>
            </div>
            <div className="space-y-2.5">
              {character.assets.map((asset) => (
                <div
                  key={asset.id}
                  className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <input
                      value={asset.name}
                      onChange={(e) => updateAsset(asset.id, { name: e.target.value })}
                      className="flex-1 bg-transparent font-bold text-zinc-100 focus:outline-none"
                    />
                    <select
                      value={asset.category}
                      onChange={(e) =>
                        updateAsset(asset.id, {
                          category: e.target.value as AnarchyAssetCategory,
                        })
                      }
                      className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[11px] text-zinc-300"
                    >
                      {ASSET_CATEGORIES.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => removeAsset(asset.id)}
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-[11px] text-zinc-400">
                    <label className="flex items-center gap-1">
                      Niv:
                      <input
                        type="number"
                        min={0}
                        max={30}
                        value={asset.level}
                        onChange={(e) => {
                          const lv = Math.max(0, Number(e.target.value) || 0)
                          updateAsset(asset.id, { level: lv, costNuyen: lv * 5000 })
                        }}
                        className="font-mono-num w-10 rounded border border-zinc-800 bg-zinc-900 px-1 text-center font-bold text-amber-300"
                      />
                    </label>
                    <label className="flex items-center gap-1">
                      ESS -:
                      <input
                        type="number"
                        inputMode="decimal"
                        step="any"
                        min={0}
                        max={6}
                        value={asset.essenceCost}
                        onChange={(e) =>
                          updateAsset(asset.id, { essenceCost: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="font-mono-num w-12 rounded border border-zinc-800 bg-zinc-900 px-1 text-center font-bold text-rose-300"
                      />
                    </label>
                    <span className="font-mono-num text-zinc-500">
                      {asset.costNuyen.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥
                    </span>
                    {asset.sourceRef && <RuleRefBadge citation={asset.sourceRef} />}
                  </div>

                  <textarea
                    rows={2}
                    value={asset.description}
                    onChange={(e) => updateAsset(asset.id, { description: e.target.value })}
                    placeholder="Effets, RR, détails…"
                    className="mt-2 w-full resize-none rounded border border-zinc-800/80 bg-zinc-900/50 p-1.5 text-[11px] text-zinc-300 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Équipements, Connaissances & Notes */}
          <div className="print-card cyber-panel space-y-4 rounded-2xl p-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                  {t('gear')}
                </h2>
                <div className="no-print flex items-center gap-2">
                  <button
                    onClick={() =>
                      setPickerState({
                        open: true,
                        sections: ['materiel', 'medtech', 'drogues'],
                        title: lang === 'en' ? 'Gear & Medtech Library' : 'Bibliothèque Équipements & Medtech',
                      })
                    }
                    className="cyber-press flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-300 transition-[background-color,color] duration-150 hover:bg-cyan-500 hover:text-zinc-950"
                  >
                    <BookOpen className="h-3 w-3" /> {lang === 'en' ? 'Library' : 'Bibliothèque'}
                  </button>
                  <button
                    onClick={() => addListItem('gear', 'Nouvel équipement')}
                    className="cyber-press flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-amber-400"
                  >
                    <Plus className="h-3.5 w-3.5" /> {t('btnFreeAdd')}
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {character.gear.map((g, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs"
                  >
                    <input
                      value={g}
                      onChange={(e) => updateList('gear', idx, e.target.value)}
                      className="w-36 bg-transparent text-zinc-300 focus:outline-none"
                    />
                    <button
                      onClick={() => removeListItem('gear', idx)}
                      className="cyber-press no-print text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-3">
              <label className="font-display mb-1.5 block text-sm font-bold uppercase tracking-wider text-amber-400">
                Notes
              </label>
              <textarea
                rows={3}
                value={character.notes}
                onChange={(e) => patch({ notes: e.target.value })}
                placeholder="Historique, contacts, notes de campagne…"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-xs text-zinc-300 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <CatalogPickerModal
        isOpen={pickerState.open}
        onClose={() => setPickerState({ open: false })}
        allowedSections={pickerState.sections}
        title={pickerState.title}
        onPick={handlePickFromLibrary}
      />
    </div>
  )
}

