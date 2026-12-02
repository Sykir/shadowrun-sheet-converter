import {
  AlertTriangle,
  ArrowRight,
  ArrowRightLeft,
  Calculator,
  CheckCircle2,
  Plus,
  Save,
  Trash2,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { DIFFICULTY_TABLE, METATYPES } from '../data/rules'
import { computeAnarchy2Derived } from '../engine/calculations'
import { convertSR6ToAnarchy2, convertSRAToAnarchy2 } from '../engine/converter'
import { localizeAttr, localizeMetatype, localizeSkill, useI18n } from '../i18n/translations'
import type {
  Anarchy2Character,
  Metatype,
  SR6Character,
  SRACharacterInput,
} from '../types/shadowrun'
import { RuleRefBadge } from './RuleRefBadge'

interface ConverterViewProps {
  sr6Sheets: SR6Character[]
  initialSR6Id: string | null
  onSaveConverted: (char: Anarchy2Character) => void
}

const DEFAULT_SRA: SRACharacterInput = {
  name: 'Runner SRA',
  metatype: 'Humain',
  archetype: 'Decker / Street Sam',
  karmaAccumulated: 30,
  attributes: { FOR: 3, AGI: 5, VOL: 4, LOG: 5, CHA: 3, CHANCE: 4 },
  skills: [
    { name: 'Armes à feu', rating: 4, specializations: ['pistolets'] },
    { name: 'Hacking', rating: 5, specializations: ['piratage informatique'] },
    { name: 'Furtivité', rating: 4, specializations: ['discrétion'] },
  ],
  armorBoxes: 9,
  cyberdeck: {
    name: 'Cyberdeck SRA',
    firewall: 2,
    cyberjackFirewall: 1,
    conditionBoxes: 9,
    matrixDamageBonus: 0,
  },
  contacts: [
    { name: 'Fixer', description: 'Contact rue' },
    { name: 'Charcudoc', description: 'Clinique clandestine' },
  ],
  ampsNotes: '',
  weaponsNotes: '',
  spellsNotes: '',
}

export function ConverterView({
  sr6Sheets,
  initialSR6Id,
  onSaveConverted,
}: ConverterViewProps) {
  const { lang, t } = useI18n()
  const [sourceMode, setSourceMode] = useState<'sr6' | 'sra'>('sr6')
  const [selectedSR6Id, setSelectedSR6Id] = useState<string>(
    initialSR6Id || sr6Sheets[0]?.id || '',
  )
  const [sraInput, setSraInput] = useState<SRACharacterInput>(DEFAULT_SRA)

  const selectedSR6 = useMemo(
    () => sr6Sheets.find((s) => s.id === selectedSR6Id) || sr6Sheets[0] || null,
    [sr6Sheets, selectedSR6Id],
  )

  const result = useMemo(() => {
    if (sourceMode === 'sr6') {
      if (!selectedSR6) return null
      return convertSR6ToAnarchy2(selectedSR6)
    }
    return convertSRAToAnarchy2(sraInput)
  }, [sourceMode, selectedSR6, sraInput])

  const derivedPreview = useMemo(
    () => (result ? computeAnarchy2Derived(result.character) : null),
    [result],
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="cyber-panel cyber-chamfer neon-amber relative flex flex-col justify-between gap-4 overflow-hidden border-amber-500/40 p-5 md:flex-row md:items-center">
        <div
          aria-hidden="true"
          className="cyber-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-amber-400/10 to-transparent"
        />
        <div className="relative z-10">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h1 className="font-display neon-text-amber flex items-center gap-2.5 text-2xl font-bold uppercase tracking-wide text-amber-400">
              <ArrowRightLeft className="h-6 w-6" />
              {t('convTitle')}
            </h1>
            <RuleRefBadge citation="Guide Conv. A2 p. 1–11" />
          </div>
          <p className="mt-1 text-sm text-zinc-400">{t('convSubtitle')}</p>
        </div>

        <div className="relative z-10 flex rounded-xl border border-zinc-800 bg-zinc-950 p-1">
          <button
            onClick={() => setSourceMode('sr6')}
            className={`cyber-press rounded-lg px-4 py-2 text-xs font-bold transition-[background-color,color] duration-150 ${
              sourceMode === 'sr6'
                ? 'bg-fuchsia-600 text-white neon-fuchsia'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {t('convFromSR6')}
          </button>
          <button
            onClick={() => setSourceMode('sra')}
            className={`cyber-press rounded-lg px-4 py-2 text-xs font-bold transition-[background-color,color] duration-150 ${
              sourceMode === 'sra'
                ? 'bg-amber-500 text-zinc-950 neon-amber'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {t('convFromSRA')}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT PANEL */}
        <div className="space-y-5 lg:col-span-5">
          {sourceMode === 'sr6' ? (
            <div className="cyber-panel space-y-4 rounded-2xl border-fuchsia-500/30 p-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                {t('convStep1SR6')}
              </h2>

              {sr6Sheets.length === 0 ? (
                <p className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-xs text-zinc-400">
                  {t('convNoSR6')}
                </p>
              ) : (
                <>
                  <select
                    value={selectedSR6?.id || ''}
                    onChange={(e) => setSelectedSR6Id(e.target.value)}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-sm font-bold text-zinc-100 focus:border-fuchsia-400 focus:outline-none"
                  >
                    {sr6Sheets.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({localizeMetatype(s.metatype, lang)} · {s.archetype})
                      </option>
                    ))}
                  </select>

                  {selectedSR6 && (
                    <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-zinc-200">{selectedSR6.name}</span>
                        <span className="font-mono-num text-zinc-400">
                          Karma {selectedSR6.karmaTotal} ·{' '}
                          {selectedSR6.nuyen.toLocaleString(lang === 'en' ? 'en-US' : 'fr-FR')} ¥
                        </span>
                      </div>
                      <div className="font-mono-num grid grid-cols-5 gap-1.5 text-center">
                        {(
                          ['CON', 'AGI', 'REA', 'FOR', 'VOL', 'LOG', 'INT', 'CHA', 'ATOUT', 'MAG'] as const
                        ).map((k) => (
                          <div
                            key={k}
                            className="rounded border border-zinc-800 bg-zinc-900 py-1"
                          >
                            <div className="text-[10px] text-zinc-500">
                              {localizeAttr(k, lang)}
                            </div>
                            <div className="font-bold text-fuchsia-300">
                              {selectedSR6.attributes[k]}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {t('convActiveSkills')}:{' '}
                        {selectedSR6.skills
                          .filter((s) => s.rating > 0)
                          .map(
                            (s) =>
                              `${localizeSkill(s.id, s.name, lang)} ${s.rating}${
                                s.specialization ? ` (${s.specialization})` : ''
                              }`,
                          )
                          .join(', ') || '—'}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            <div className="cyber-panel space-y-4 rounded-2xl border-amber-500/30 p-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-amber-400">
                {t('convStep1SRA')}
              </h2>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <input
                  value={sraInput.name}
                  onChange={(e) => setSraInput({ ...sraInput, name: e.target.value })}
                  placeholder="Nom / Name"
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-2 font-bold text-zinc-100"
                />
                <select
                  value={sraInput.metatype}
                  onChange={(e) =>
                    setSraInput({ ...sraInput, metatype: e.target.value as Metatype })
                  }
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-2 text-zinc-100"
                >
                  {METATYPES.map((m) => (
                    <option key={m} value={m}>
                      {localizeMetatype(m, lang)}
                    </option>
                  ))}
                </select>
                <input
                  value={sraInput.archetype}
                  onChange={(e) => setSraInput({ ...sraInput, archetype: e.target.value })}
                  placeholder={t('archetype')}
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-2 text-zinc-200"
                />
                <label className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5">
                  <span className="text-zinc-400">Karma:</span>
                  <input
                    type="number"
                    min={0}
                    value={sraInput.karmaAccumulated}
                    onChange={(e) =>
                      setSraInput({
                        ...sraInput,
                        karmaAccumulated: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full bg-transparent text-right font-bold text-amber-300"
                  />
                </label>
              </div>

              <div className="font-mono-num grid grid-cols-6 gap-1.5 text-center text-xs">
                {(['FOR', 'AGI', 'VOL', 'LOG', 'CHA', 'CHANCE'] as const).map((k) => (
                  <div key={k} className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5">
                    <div className="text-[10px] font-bold text-zinc-500">
                      {k === 'CHANCE' ? (lang === 'en' ? 'EDG' : 'CHA*') : localizeAttr(k, lang).slice(0, 3).toUpperCase()}
                    </div>
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={sraInput.attributes[k]}
                      onChange={(e) =>
                        setSraInput({
                          ...sraInput,
                          attributes: {
                            ...sraInput.attributes,
                            [k]: Math.max(1, Number(e.target.value) || 1),
                          },
                        })
                      }
                      className="mt-0.5 w-full bg-transparent text-center font-black text-amber-400"
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-300">{t('skills')} SRA</span>
                  <button
                    onClick={() =>
                      setSraInput({
                        ...sraInput,
                        skills: [
                          ...sraInput.skills,
                          { name: 'Athlétisme', rating: 3, specializations: [] },
                        ],
                      })
                    }
                    className="cyber-press flex items-center gap-1 text-xs text-amber-400 hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" /> {t('btnAdd')}
                  </button>
                </div>
                {sraInput.skills.map((sk, idx) => (
                  <div key={idx} className="grid grid-cols-12 items-center gap-1.5 text-xs">
                    <input
                      value={sk.name}
                      onChange={(e) => {
                        const skills = [...sraInput.skills]
                        skills[idx] = { ...sk, name: e.target.value }
                        setSraInput({ ...sraInput, skills })
                      }}
                      className="col-span-5 rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-zinc-200"
                    />
                    <input
                      type="number"
                      min={1}
                      max={12}
                      value={sk.rating}
                      onChange={(e) => {
                        const skills = [...sraInput.skills]
                        skills[idx] = { ...sk, rating: Math.max(0, Number(e.target.value) || 0) }
                        setSraInput({ ...sraInput, skills })
                      }}
                      className="font-mono-num col-span-2 rounded border border-zinc-800 bg-zinc-950 py-1 text-center font-bold text-amber-300"
                    />
                    <input
                      value={sk.specializations.join(', ')}
                      onChange={(e) => {
                        const skills = [...sraInput.skills]
                        skills[idx] = {
                          ...sk,
                          specializations: e.target.value
                            .split(',')
                            .map((x) => x.trim())
                            .filter(Boolean),
                        }
                        setSraInput({ ...sraInput, skills })
                      }}
                      placeholder="Specs"
                      className="col-span-4 rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-zinc-300"
                    />
                    <button
                      onClick={() =>
                        setSraInput({
                          ...sraInput,
                          skills: sraInput.skills.filter((_, i) => i !== idx),
                        })
                      }
                      className="cyber-press col-span-1 flex justify-end text-zinc-600 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <label className="rounded-lg border border-zinc-800 bg-zinc-950 p-2">
                  <span className="block text-[10px] text-zinc-500">{t('convArmorBoxes')}</span>
                  <input
                    type="number"
                    min={0}
                    max={18}
                    step={3}
                    value={sraInput.armorBoxes}
                    onChange={(e) =>
                      setSraInput({
                        ...sraInput,
                        armorBoxes: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="mt-1 w-full bg-transparent font-bold text-cyan-300"
                  />
                </label>
                <label className="rounded-lg border border-zinc-800 bg-zinc-950 p-2">
                  <span className="block text-[10px] text-zinc-500">{t('convDeckLabel')}</span>
                  <div className="mt-1 flex gap-1.5">
                    <input
                      type="number"
                      min={0}
                      max={6}
                      value={sraInput.cyberdeck?.firewall ?? 0}
                      onChange={(e) =>
                        setSraInput({
                          ...sraInput,
                          cyberdeck: {
                            ...(sraInput.cyberdeck || DEFAULT_SRA.cyberdeck!),
                            firewall: Number(e.target.value) || 0,
                          },
                        })
                      }
                      className="w-1/2 rounded bg-zinc-900 px-1 text-center font-bold text-amber-300"
                    />
                    <input
                      type="number"
                      min={0}
                      max={18}
                      value={sraInput.cyberdeck?.conditionBoxes ?? 0}
                      onChange={(e) =>
                        setSraInput({
                          ...sraInput,
                          cyberdeck: {
                            ...(sraInput.cyberdeck || DEFAULT_SRA.cyberdeck!),
                            conditionBoxes: Number(e.target.value) || 0,
                          },
                        })
                      }
                      className="w-1/2 rounded bg-zinc-900 px-1 text-center font-bold text-zinc-200"
                    />
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Difficulty Table */}
          <div className="cyber-panel rounded-2xl p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-400">
                {t('convDiffTable')}
              </h3>
              <RuleRefBadge citation="Guide Conv. A2 p. 1" />
            </div>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-[10px] uppercase text-zinc-500">
                  <th className="py-1.5">{t('convDifficulty')}</th>
                  <th className="py-1.5 text-center">SR6</th>
                  <th className="py-1.5 text-center">SRA</th>
                  <th className="py-1.5 text-center text-amber-400">Anarchy 2.0</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {DIFFICULTY_TABLE.map((row) => (
                  <tr key={row.label}>
                    <td className="py-1 text-zinc-300">{row.label}</td>
                    <td className="font-mono-num py-1 text-center text-fuchsia-300">{row.sr6}</td>
                    <td className="font-mono-num py-1 text-center text-zinc-400">{row.sra}</td>
                    <td className="font-mono-num py-1 text-center font-bold text-amber-400">{row.anarchy2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-5 lg:col-span-7">
          {result && derivedPreview ? (
            <>
              {/* Recreation Budget Card */}
              <div className="cyber-panel rounded-2xl border-emerald-500/35 bg-emerald-950/15 p-5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <Calculator className="h-4 w-4" />
                    <h2 className="font-display text-sm font-bold uppercase tracking-wider">
                      {t('convRecBudgetTitle')}
                    </h2>
                  </div>
                  <RuleRefBadge citation="Guide Conv. A2 p. 1–2" />
                </div>
                <p className="mb-3 text-xs text-zinc-300">
                  {t('convExpBonus')}:{' '}
                  <strong className="font-mono-num text-emerald-300">{result.recreationBudget.formulaText}</strong>
                </p>
                <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                    <div className="text-[11px] text-zinc-400">Ganger (300k ¥)</div>
                    <div className="font-mono-num mt-0.5 text-base font-black text-emerald-300">
                      {result.recreationBudget.totalGanger.toLocaleString(
                        lang === 'en' ? 'en-US' : 'fr-FR',
                      )}{' '}
                      ¥
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-500/40 bg-zinc-950/90 p-3">
                    <div className="text-[11px] text-emerald-300">Runner (375k ¥)</div>
                    <div className="font-mono-num mt-0.5 text-base font-black text-emerald-300">
                      {result.recreationBudget.totalRunner.toLocaleString(
                        lang === 'en' ? 'en-US' : 'fr-FR',
                      )}{' '}
                      ¥
                    </div>
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                    <div className="text-[11px] text-zinc-400">Prime (450k ¥)</div>
                    <div className="font-mono-num mt-0.5 text-base font-black text-emerald-300">
                      {result.recreationBudget.totalPrime.toLocaleString(
                        lang === 'en' ? 'en-US' : 'fr-FR',
                      )}{' '}
                      ¥
                    </div>
                  </div>
                </div>
              </div>

              {/* Converted Sheet Preview */}
              <div className="cyber-panel space-y-4 rounded-2xl border-amber-500/35 p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-display flex items-center gap-2 text-lg font-bold text-amber-400">
                      <span>{t('convPreviewTitle')}</span>
                      <ArrowRight className="h-4 w-4" />
                      <span className="text-zinc-100">{result.character.name}</span>
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {localizeMetatype(result.character.metatype, lang)} ·{' '}
                      {result.character.archetype} · Anarchy:{' '}
                      <strong className="font-mono-num text-amber-300">{result.character.anarchyPointsMax}</strong>{' '}
                      · Essence: <strong className="font-mono-num text-cyan-300">{derivedPreview.essence}</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => onSaveConverted(result.character)}
                    className="cyber-press flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-black text-zinc-950 shadow-lg transition-[filter] duration-150 hover:brightness-110"
                  >
                    <Save className="h-4 w-4" />
                    {t('convSaveBtn')}
                  </button>
                </div>

                {/* Attributes */}
                <div className="font-mono-num grid grid-cols-5 gap-2 text-center">
                  {(['FOR', 'AGI', 'VOL', 'LOG', 'CHA'] as const).map((k) => (
                    <div
                      key={k}
                      className="rounded-xl border border-zinc-800 bg-zinc-950 py-2.5"
                    >
                      <div className="text-[10px] font-bold uppercase text-zinc-500">
                        {localizeAttr(k, lang)}
                      </div>
                      <div className="neon-text-amber text-xl font-black text-amber-400">
                        {result.character.attributes[k]}
                      </div>
                    </div>
                  ))}
                </div>

                {result.bonusSkillPointsFromEdgeOrLuck > 0 && (
                  <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>
                      <strong className="font-mono-num">+{result.bonusSkillPointsFromEdgeOrLuck}</strong>{' '}
                      {t('convBonusSkillsNotice')}
                    </span>
                  </div>
                )}

                {/* Active skills preview */}
                <div>
                  <h3 className="font-display mb-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {t('convConvertedSkills')}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {result.character.skills
                      .filter((s) => s.rating > 0 || s.specializations.length > 0)
                      .map((s) => (
                        <span
                          key={s.id}
                          className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200"
                        >
                          <strong>{localizeSkill(s.id, s.name, lang)}</strong>{' '}
                          <span className="font-mono-num font-black text-amber-400">{s.rating}</span>
                          {s.specializations.length > 0 && (
                            <span className="text-zinc-400">
                              {' '}
                              ({s.specializations.map((sp) => sp.name).join(', ')})
                            </span>
                          )}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Detailed step logs with rulebook citations */}
                <div className="space-y-2.5 border-t border-zinc-800 pt-4">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {t('convLogTitle')}
                  </h3>
                  {result.logs.map((entry, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/75 p-3 text-xs"
                    >
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                            {entry.step}
                          </span>
                          <span className="font-bold text-zinc-200">{entry.title}</span>
                        </div>
                        {entry.sourceRef && <RuleRefBadge citation={entry.sourceRef} />}
                      </div>
                      <ul className="space-y-0.5 pl-3 text-[11px] text-zinc-400">
                        {entry.details.map((d, i) => (
                          <li key={i} className="list-disc">
                            {d}
                          </li>
                        ))}
                      </ul>
                      {entry.warnings && entry.warnings.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {entry.warnings.map((w, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-1.5 text-[11px] text-amber-300"
                            >
                              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                              <span>{w}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
