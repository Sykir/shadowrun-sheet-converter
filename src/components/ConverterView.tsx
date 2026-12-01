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
import type {
  Anarchy2Character,
  Metatype,
  SR6Character,
  SRACharacterInput,
} from '../types/shadowrun'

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
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-500/30 bg-zinc-900/70 p-5 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-2.5 text-2xl font-black tracking-tight text-amber-400">
            <ArrowRightLeft className="h-6 w-6" />
            Convertisseur vers Anarchy 2.0
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Basé sur le guide officiel <em>Anarchy &amp; Shadowrun 2.0</em> : conversion mécanique
            (Étapes 1–11) et calcul du budget de recréation PJ.
          </p>
        </div>

        <div className="flex rounded-xl border border-zinc-800 bg-zinc-950 p-1">
          <button
            onClick={() => setSourceMode('sr6')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              sourceMode === 'sr6'
                ? 'bg-fuchsia-600 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Depuis SR6
          </button>
          <button
            onClick={() => setSourceMode('sra')}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
              sourceMode === 'sra'
                ? 'bg-amber-500 text-zinc-950'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Depuis Anarchy 1.0 (SRA)
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT PANEL: Source selection or SRA form */}
        <div className="space-y-5 lg:col-span-5">
          {sourceMode === 'sr6' ? (
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-4">
              <h2 className="text-sm font-black uppercase tracking-wider text-fuchsia-400">
                1. Choisir une fiche SR6 source
              </h2>

              {sr6Sheets.length === 0 ? (
                <p className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-xs text-zinc-400">
                  Aucune fiche SR6 enregistrée. Créez une fiche SR6 depuis « Mes Runners » pour la
                  convertir ici.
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
                        {s.name} ({s.metatype} · {s.archetype})
                      </option>
                    ))}
                  </select>

                  {selectedSR6 && (
                    <div className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-zinc-200">{selectedSR6.name}</span>
                        <span className="text-zinc-400">
                          Karma {selectedSR6.karmaTotal} ·{' '}
                          {selectedSR6.nuyen.toLocaleString('fr-FR')} ¥
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-1.5 text-center">
                        {(['CON', 'AGI', 'REA', 'FOR', 'VOL', 'LOG', 'INT', 'CHA', 'ATOUT', 'MAG'] as const).map(
                          (k) => (
                            <div
                              key={k}
                              className="rounded border border-zinc-800 bg-zinc-900 py-1"
                            >
                              <div className="text-[10px] text-zinc-500">{k}</div>
                              <div className="font-bold text-fuchsia-300">
                                {selectedSR6.attributes[k]}
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        Compétences actives :{' '}
                        {selectedSR6.skills
                          .filter((s) => s.rating > 0)
                          .map(
                            (s) =>
                              `${s.name} ${s.rating}${s.specialization ? ` (${s.specialization})` : ''}`,
                          )
                          .join(', ') || 'Aucune'}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            /* SRA Input Form */
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5 space-y-4">
              <h2 className="text-sm font-black uppercase tracking-wider text-amber-400">
                1. Saisir le personnage Anarchy 1.0 (SRA)
              </h2>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <input
                  value={sraInput.name}
                  onChange={(e) => setSraInput({ ...sraInput, name: e.target.value })}
                  placeholder="Nom"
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
                      {m}
                    </option>
                  ))}
                </select>
                <input
                  value={sraInput.archetype}
                  onChange={(e) => setSraInput({ ...sraInput, archetype: e.target.value })}
                  placeholder="Archétype"
                  className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-2 text-zinc-200"
                />
                <label className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5">
                  <span className="text-zinc-400">Karma :</span>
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

              {/* SRA Attributes */}
              <div className="grid grid-cols-6 gap-1.5 text-center text-xs">
                {(['FOR', 'AGI', 'VOL', 'LOG', 'CHA', 'CHANCE'] as const).map((k) => (
                  <div key={k} className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5">
                    <div className="text-[10px] font-bold text-zinc-500">{k}</div>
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

              {/* SRA Skills */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-300">Compétences SRA</span>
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
                    className="flex items-center gap-1 text-xs text-amber-400 hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" /> Compétence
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
                      className="col-span-2 rounded border border-zinc-800 bg-zinc-950 py-1 text-center font-bold text-amber-300"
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
                      placeholder="Spés (virgule)"
                      className="col-span-4 rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-zinc-300"
                    />
                    <button
                      onClick={() =>
                        setSraInput({
                          ...sraInput,
                          skills: sraInput.skills.filter((_, i) => i !== idx),
                        })
                      }
                      className="col-span-1 flex justify-end text-zinc-600 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Armure & Cyberdeck SRA */}
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <label className="rounded-lg border border-zinc-800 bg-zinc-950 p-2">
                  <span className="block text-[10px] text-zinc-500">Cases d’armure SRA</span>
                  <input
                    type="number"
                    min={0}
                    max={18}
                    step={3}
                    value={sraInput.armorBoxes}
                    onChange={(e) =>
                      setSraInput({ ...sraInput, armorBoxes: Math.max(0, Number(e.target.value) || 0) })
                    }
                    className="mt-1 w-full bg-transparent font-bold text-cyan-300"
                  />
                </label>
                <label className="rounded-lg border border-zinc-800 bg-zinc-950 p-2">
                  <span className="block text-[10px] text-zinc-500">Cyberdeck FW / Cases</span>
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

          {/* Table de conversion des difficultés */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
            <h3 className="mb-2.5 text-xs font-black uppercase tracking-wider text-zinc-400">
              Table des difficultés (Guide p. 1)
            </h3>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-[10px] uppercase text-zinc-500">
                  <th className="py-1.5">Difficulté</th>
                  <th className="py-1.5 text-center">SR6</th>
                  <th className="py-1.5 text-center">SRA</th>
                  <th className="py-1.5 text-center text-amber-400">Anarchy 2.0</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {DIFFICULTY_TABLE.map((row) => (
                  <tr key={row.label}>
                    <td className="py-1 text-zinc-300">{row.label}</td>
                    <td className="py-1 text-center text-fuchsia-300">{row.sr6}</td>
                    <td className="py-1 text-center text-zinc-400">{row.sra}</td>
                    <td className="py-1 text-center font-bold text-amber-400">{row.anarchy2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT PANEL: Real-time preview + Recreation Budget + Logs */}
        <div className="space-y-5 lg:col-span-7">
          {result && derivedPreview ? (
            <>
              {/* Recreation Budget Card */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5">
                <div className="mb-2 flex items-center gap-2 text-emerald-300">
                  <Calculator className="h-4 w-4" />
                  <h2 className="text-sm font-black uppercase tracking-wider">
                    Option recommandée PJ : Budget de recréation Anarchy 2.0
                  </h2>
                </div>
                <p className="mb-3 text-xs text-zinc-300">
                  Bonus d’expérience : <strong className="text-emerald-300">{result.recreationBudget.formulaText}</strong>
                </p>
                <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                    <div className="text-[11px] text-zinc-400">Ganger (base 300k ¥)</div>
                    <div className="mt-0.5 text-base font-black text-emerald-300">
                      {result.recreationBudget.totalGanger.toLocaleString('fr-FR')} ¥
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-500/40 bg-zinc-950/90 p-3">
                    <div className="text-[11px] text-emerald-300">Runner (base 375k ¥)</div>
                    <div className="mt-0.5 text-base font-black text-emerald-300">
                      {result.recreationBudget.totalRunner.toLocaleString('fr-FR')} ¥
                    </div>
                  </div>
                  <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3">
                    <div className="text-[11px] text-zinc-400">Prime (base 450k ¥)</div>
                    <div className="mt-0.5 text-base font-black text-emerald-300">
                      {result.recreationBudget.totalPrime.toLocaleString('fr-FR')} ¥
                    </div>
                  </div>
                </div>
              </div>

              {/* Converted Sheet Preview */}
              <div className="rounded-2xl border border-amber-500/40 bg-zinc-900/80 p-5 space-y-4">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="flex items-center gap-2 text-lg font-black text-amber-400">
                      <span>Aperçu Anarchy 2.0</span>
                      <ArrowRight className="h-4 w-4" />
                      <span className="text-zinc-100">{result.character.name}</span>
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {result.character.metatype} · {result.character.archetype} · Points d’Anarchy :{' '}
                      <strong className="text-amber-300">{result.character.anarchyPointsMax}</strong> ·
                      Essence : <strong className="text-cyan-300">{derivedPreview.essence}</strong>
                    </p>
                  </div>

                  <button
                    onClick={() => onSaveConverted(result.character)}
                    className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-black text-zinc-950 shadow-lg hover:bg-amber-400"
                  >
                    <Save className="h-4 w-4" />
                    Enregistrer en fiche Anarchy 2.0
                  </button>
                </div>

                {/* Attributes */}
                <div className="grid grid-cols-5 gap-2 text-center">
                  {(['FOR', 'AGI', 'VOL', 'LOG', 'CHA'] as const).map((k) => (
                    <div
                      key={k}
                      className="rounded-xl border border-zinc-800 bg-zinc-950 py-2.5"
                    >
                      <div className="text-[10px] font-bold uppercase text-zinc-500">{k}</div>
                      <div className="text-xl font-black text-amber-400">
                        {result.character.attributes[k]}
                      </div>
                    </div>
                  ))}
                </div>

                {result.bonusSkillPointsFromEdgeOrLuck > 0 && (
                  <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>
                      <strong>+{result.bonusSkillPointsFromEdgeOrLuck} point(s) de compétence libre(s)</strong>{' '}
                      à répartir après enregistrement (compensation Atout/Chance &gt; 3).
                    </span>
                  </div>
                )}

                {/* Active skills preview */}
                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Compétences converties
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {result.character.skills
                      .filter((s) => s.rating > 0 || s.specializations.length > 0)
                      .map((s) => (
                        <span
                          key={s.id}
                          className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200"
                        >
                          <strong>{s.name}</strong>{' '}
                          <span className="font-black text-amber-400">{s.rating}</span>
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

                {/* Detailed step logs */}
                <div className="space-y-2.5 border-t border-zinc-800 pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Journal détaillé de la conversion
                  </h3>
                  {result.logs.map((entry, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 text-xs"
                    >
                      <div className="mb-1 flex items-center gap-2">
                        <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                          {entry.step}
                        </span>
                        <span className="font-bold text-zinc-200">{entry.title}</span>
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
