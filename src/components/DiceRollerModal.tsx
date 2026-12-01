import { Dices, Flame, RotateCcw, ShieldAlert, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { rollAnarchy2, rollSR6 } from '../engine/dice'
import type { DiceRollResult } from '../types/shadowrun'

export interface DiceRollPreset {
  mode: 'anarchy2' | 'sr6'
  label: string
  pool: number
  rr?: number
}

interface DiceRollerModalProps {
  isOpen: boolean
  onClose: () => void
  preset: DiceRollPreset | null
}

export function DiceRollerModal({ isOpen, onClose, preset }: DiceRollerModalProps) {
  const [mode, setMode] = useState<'anarchy2' | 'sr6'>('anarchy2')
  const [label, setLabel] = useState('Test')
  const [pool, setPool] = useState(8)
  const [riskDice, setRiskDice] = useState(2)
  const [rr, setRr] = useState(0)
  const [advantage, setAdvantage] = useState<'normal' | 'avantage' | 'desavantage'>('normal')
  const [ruleOfSix, setRuleOfSix] = useState(false)
  const [history, setHistory] = useState<DiceRollResult[]>([])

  useEffect(() => {
    if (preset) {
      setMode(preset.mode)
      setLabel(preset.label)
      setPool(Math.max(1, preset.pool))
      setRr(preset.rr ?? 0)
      setRiskDice(preset.mode === 'anarchy2' ? Math.min(2, Math.max(1, preset.pool)) : 0)
      setAdvantage('normal')
    }
  }, [preset])

  if (!isOpen) return null

  const handleRoll = () => {
    if (mode === 'anarchy2') {
      const res = rollAnarchy2({
        label: label.trim() || 'Test Anarchy 2.0',
        totalDice: pool,
        riskDice,
        rr,
        advantage,
      })
      setHistory((prev) => [res, ...prev].slice(0, 20))
    } else {
      const res = rollSR6({
        label: label.trim() || 'Test SR6',
        pool,
        ruleOfSix,
      })
      setHistory((prev) => [res, ...prev].slice(0, 20))
    }
  }

  const latest = history[0]

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col border-l border-zinc-800 bg-zinc-950 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Dices className="h-5 w-5 text-amber-400" />
            <h2 className="text-lg font-bold tracking-tight text-zinc-100">Lanceur de dés</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode switch */}
        <div className="grid grid-cols-2 gap-2 border-b border-zinc-800 bg-zinc-900/50 p-3">
          <button
            onClick={() => setMode('anarchy2')}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              mode === 'anarchy2'
                ? 'bg-amber-500 text-zinc-950 shadow'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Anarchy 2.0 (RD / RR)
          </button>
          <button
            onClick={() => setMode('sr6')}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              mode === 'sr6'
                ? 'bg-fuchsia-600 text-white shadow'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Shadowrun 6e (d6)
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-4 border-b border-zinc-800 p-5">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">Intitulé du jet</label>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                {mode === 'anarchy2' ? 'Réserve (RD)' : 'Réserve (dés)'}
              </label>
              <input
                type="number"
                min={1}
                max={40}
                value={pool}
                onChange={(e) => setPool(Math.max(1, Number(e.target.value) || 1))}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-center text-base font-bold text-zinc-100 focus:border-amber-400 focus:outline-none"
              />
            </div>

            {mode === 'anarchy2' && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-medium text-amber-400">
                    Dés de risque
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={pool}
                    value={riskDice}
                    onChange={(e) => setRiskDice(Math.max(0, Math.min(pool, Number(e.target.value) || 0)))}
                    className="w-full rounded-lg border border-amber-500/40 bg-zinc-900 px-3 py-2 text-center text-base font-bold text-amber-300 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-emerald-400">
                    RR (Réduction)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={rr}
                    onChange={(e) => setRr(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full rounded-lg border border-emerald-500/40 bg-zinc-900 px-3 py-2 text-center text-base font-bold text-emerald-300 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </>
            )}
          </div>

          {mode === 'anarchy2' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Dés de risque effectifs après RR :</span>
                <span className="font-bold text-amber-400">
                  {Math.max(0, riskDice - rr)} risque + {Math.max(0, pool - Math.max(0, riskDice - rr))} normaux
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['desavantage', 'normal', 'avantage'] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setAdvantage(opt)}
                    className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition ${
                      advantage === opt
                        ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    {opt === 'desavantage' ? 'Désavantage (6)' : opt === 'avantage' ? 'Avantage (4–6)' : 'Normal (5–6)'}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                checked={ruleOfSix}
                onChange={(e) => setRuleOfSix(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 accent-fuchsia-500"
              />
              Règle de 6 (les 6 explosent / relancés)
            </label>
          )}

          <button
            onClick={handleRoll}
            className={`flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold tracking-wide transition ${
              mode === 'anarchy2'
                ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                : 'bg-fuchsia-600 text-white hover:bg-fuchsia-500'
            }`}
          >
            <Dices className="h-4 w-4" />
            Lancer les dés
          </button>
        </div>

        {/* Results & History */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {latest ? (
            <div className="rounded-xl border border-zinc-700 bg-zinc-900/90 p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {latest.label}
                </span>
                <span className="text-xs text-zinc-500">
                  {latest.mode === 'anarchy2' ? 'Anarchy 2.0' : 'SR6'}
                </span>
              </div>

              {latest.mode === 'anarchy2' ? (
                <>
                  <div className="mb-3 flex items-baseline gap-4">
                    <div>
                      <span className="text-3xl font-black text-amber-400">{latest.successes}</span>
                      <span className="ml-1.5 text-xs uppercase text-zinc-400">succès</span>
                    </div>
                    {latest.complications > 0 && (
                      <div className="flex items-center gap-1 rounded-full bg-red-500/20 px-2.5 py-0.5 text-xs font-bold text-red-400">
                        <Flame className="h-3.5 w-3.5" />
                        {latest.complications} complication ({latest.complicationSeverity})
                      </div>
                    )}
                  </div>

                  {latest.riskRolls.length > 0 && (
                    <div className="mb-2">
                      <div className="mb-1 text-[11px] font-medium text-amber-400/90">
                        Dés de risque ({latest.effectiveRiskDice} — succès ×2, 1 = complication)
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {latest.riskRolls.map((r, idx) => (
                          <span
                            key={idx}
                            className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-black ${
                              r === 1
                                ? 'border-red-500 bg-red-500/25 text-red-300'
                                : r >= (latest.advantage === 'avantage' ? 4 : latest.advantage === 'desavantage' ? 6 : 5)
                                  ? 'border-amber-400 bg-amber-500/25 text-amber-300'
                                  : 'border-amber-500/30 bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {latest.normalRolls.length > 0 && (
                    <div>
                      <div className="mb-1 text-[11px] font-medium text-zinc-400">
                        Dés normaux ({latest.normalDice})
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {latest.normalRolls.map((r, idx) => (
                          <span
                            key={idx}
                            className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-bold ${
                              r >= (latest.advantage === 'avantage' ? 4 : latest.advantage === 'desavantage' ? 6 : 5)
                                ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-300'
                                : 'border-zinc-700 bg-zinc-800 text-zinc-400'
                            }`}
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="mb-3 flex items-baseline gap-4">
                    <div>
                      <span className="text-3xl font-black text-fuchsia-400">{latest.hits}</span>
                      <span className="ml-1.5 text-xs uppercase text-zinc-400">succès</span>
                    </div>
                    {latest.criticalGlitch ? (
                      <span className="flex items-center gap-1 rounded-full bg-red-600/30 px-2.5 py-0.5 text-xs font-bold text-red-300">
                        <ShieldAlert className="h-3.5 w-3.5" /> Échec critique !
                      </span>
                    ) : latest.glitch ? (
                      <span className="flex items-center gap-1 rounded-full bg-orange-500/20 px-2.5 py-0.5 text-xs font-bold text-orange-300">
                        <ShieldAlert className="h-3.5 w-3.5" /> Complication ({latest.ones}× 1)
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {latest.rolls.map((r, idx) => (
                      <span
                        key={idx}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-bold ${
                          r >= 5
                            ? 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-200'
                            : r === 1
                              ? 'border-red-500/50 bg-red-500/10 text-red-400'
                              : 'border-zinc-700 bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {r}
                      </span>
                    ))}
                    {latest.explodedRolls.map((r, idx) => (
                      <span
                        key={`ex_${idx}`}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg border border-dashed text-sm font-bold ${
                          r >= 5
                            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                            : 'border-zinc-600 bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-zinc-500">
              Cliquez sur une compétence de votre fiche ou lancez directement un jet ci-dessus.
            </p>
          )}

          {history.length > 1 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Historique
                </span>
                <button
                  onClick={() => setHistory([])}
                  className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300"
                >
                  <RotateCcw className="h-3 w-3" /> Vider
                </button>
              </div>
              {history.slice(1).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs"
                >
                  <span className="truncate font-medium text-zinc-300">{item.label}</span>
                  <span className="ml-2 shrink-0 font-bold text-amber-400">
                    {item.mode === 'anarchy2'
                      ? `${item.successes} succès${item.complications ? ` · ${item.complications} comp.` : ''}`
                      : `${item.hits} succès${item.criticalGlitch ? ' · ÉCHEC CRIT.' : item.glitch ? ' · Comp.' : ''}`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
