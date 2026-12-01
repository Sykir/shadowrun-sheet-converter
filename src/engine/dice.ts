import type { AnarchyRollResult, SR6RollResult } from '../types/shadowrun'

function rollD6(rng: () => number = Math.random): number {
  return Math.floor(rng() * 6) + 1
}

export function rollAnarchy2(params: {
  label: string
  totalDice: number
  riskDice: number
  rr: number
  advantage: 'normal' | 'avantage' | 'desavantage'
  rng?: () => number
}): AnarchyRollResult {
  const rng = params.rng ?? Math.random
  const totalDice = Math.max(1, params.totalDice)
  const riskDice = Math.max(0, Math.min(totalDice, params.riskDice))
  const rrApplied = Math.max(0, params.rr)
  const effectiveRiskDice = Math.max(0, riskDice - rrApplied)
  const normalDice = Math.max(0, totalDice - effectiveRiskDice)

  const normalRolls = Array.from({ length: normalDice }, () => rollD6(rng))
  const riskRolls = Array.from({ length: effectiveRiskDice }, () => rollD6(rng))

  const successMin =
    params.advantage === 'avantage' ? 4 : params.advantage === 'desavantage' ? 6 : 5
  const thresholdText =
    params.advantage === 'avantage'
      ? '4–6 (Avantage)'
      : params.advantage === 'desavantage'
        ? '6 uniquement (Désavantage)'
        : '5–6 (Normal)'

  // Dans Anarchy 2.0 : les dés de risque comptent double sur les succès (2 succès sur 5-6) et créent une complication sur 1
  const normalSuccesses = normalRolls.filter((r) => r >= successMin).length
  const riskSuccesses = riskRolls.filter((r) => r >= successMin).length * 2
  const successes = normalSuccesses + riskSuccesses

  const complications = riskRolls.filter((r) => r === 1).length
  let complicationSeverity: AnarchyRollResult['complicationSeverity'] = 'aucune'
  if (complications === 1) complicationSeverity = 'mineure'
  else if (complications === 2) complicationSeverity = 'critique'
  else if (complications >= 3) complicationSeverity = 'desastre'

  return {
    mode: 'anarchy2',
    timestamp: new Date().toISOString(),
    label: params.label,
    totalDice,
    riskDice,
    rrApplied,
    effectiveRiskDice,
    normalDice,
    advantage: params.advantage,
    thresholdText,
    normalRolls,
    riskRolls,
    successes,
    complications,
    complicationSeverity,
  }
}

export function rollSR6(params: {
  label: string
  pool: number
  ruleOfSix: boolean
  rng?: () => number
}): SR6RollResult {
  const rng = params.rng ?? Math.random
  const pool = Math.max(1, params.pool)
  const rolls = Array.from({ length: pool }, () => rollD6(rng))
  const explodedRolls: number[] = []

  if (params.ruleOfSix) {
    let sixes = rolls.filter((r) => r === 6).length
    while (sixes > 0) {
      let nextSixes = 0
      for (let i = 0; i < sixes; i++) {
        const v = rollD6(rng)
        explodedRolls.push(v)
        if (v === 6) nextSixes++
      }
      sixes = nextSixes
    }
  }

  const allRolls = [...rolls, ...explodedRolls]
  const hits = allRolls.filter((r) => r >= 5).length
  const ones = rolls.filter((r) => r === 1).length
  const glitch = ones > pool / 2
  const criticalGlitch = glitch && hits === 0

  return {
    mode: 'sr6',
    timestamp: new Date().toISOString(),
    label: params.label,
    pool,
    ruleOfSix: params.ruleOfSix,
    rolls,
    explodedRolls,
    hits,
    ones,
    glitch,
    criticalGlitch,
  }
}
