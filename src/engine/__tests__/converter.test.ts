import { describe, expect, it } from 'vitest'
import { createDefaultAnarchy2Skills, createDefaultSR6Skills } from '../../data/rules'
import type { Anarchy2Character, SR6Character, SRACharacterInput } from '../../types/shadowrun'
import { computeAnarchy2Derived, computeAnarchySkillPool, computeSR6Derived } from '../calculations'
import {
  convertSR6ArmorToAnarchy2,
  convertSR6ContactRR,
  convertSR6ToAnarchy2,
  convertSRACyberdeck,
  convertSRAToAnarchy2,
  mapAttributeScale,
  resolveAnarchySkillFromCandidates,
} from '../converter'
import { rollAnarchy2, rollSR6 } from '../dice'

function makeBlankSR6(overrides: Partial<SR6Character> = {}): SR6Character {
  return {
    id: 'test-sr6',
    edition: 'sr6',
    updatedAt: new Date().toISOString(),
    name: 'Test Runner',
    metatype: 'Humain',
    archetype: 'Street Sam',
    awakenedType: 'mundane',
    karmaTotal: 0,
    karmaAvailable: 0,
    nuyen: 0,
    reputation: 0,
    heat: 0,
    attributes: {
      CON: 3,
      AGI: 3,
      REA: 3,
      FOR: 3,
      VOL: 3,
      LOG: 3,
      INT: 3,
      CHA: 3,
      ATOUT: 3,
      MAG: 0,
      RES: 0,
    },
    currentEdge: 3,
    physicalDamage: 0,
    stunDamage: 0,
    skills: createDefaultSR6Skills(),
    knowledgeSkills: [],
    languages: ['Français (N)'],
    qualities: [],
    weapons: [],
    armors: [],
    augmentations: [],
    spellsAndPowers: [],
    contacts: [],
    gear: [],
    notes: '',
    ...overrides,
  }
}

describe('Moteur de conversion officiel Anarchy 2.0 (document(6).pdf)', () => {
  it('respecte la table d’échelle d’attributs SR6/SRA → Anarchy 2.0', () => {
    expect(mapAttributeScale(1)).toBe(1)
    expect(mapAttributeScale(2)).toBe(2)
    expect(mapAttributeScale(3)).toBe(2)
    expect(mapAttributeScale(4)).toBe(3)
    expect(mapAttributeScale(5)).toBe(3)
    expect(mapAttributeScale(6)).toBe(4)
    expect(mapAttributeScale(7)).toBe(5)
    expect(mapAttributeScale(8)).toBe(5)
    expect(mapAttributeScale(9)).toBe(6)
    expect(mapAttributeScale(11)).toBe(6)
  })

  it('reproduit exactement l’exemple officiel Gabriel (guide p. 2)', () => {
    const gabriel = makeBlankSR6({
      name: 'Gabriel',
      metatype: 'Humain',
      awakenedType: 'mage',
      karmaTotal: 50,
      nuyen: 40_000,
      attributes: {
        FOR: 2,
        AGI: 1,
        REA: 4,
        CON: 3,
        VOL: 4,
        LOG: 3,
        INT: 3,
        CHA: 6,
        ATOUT: 3,
        MAG: 6,
        RES: 0,
      },
    })

    const res = convertSR6ToAnarchy2(gabriel)
    expect(res.character.attributes).toEqual({
      FOR: 2,
      AGI: 2,
      VOL: 3,
      LOG: 2,
      CHA: 4,
    })
    expect(res.character.anarchyPointsMax).toBe(4)
    // Budget recréation PJ : 500 * 50 + 40_000 / 2 = 45_000 ¥
    expect(res.recreationBudget.bonusNuyen).toBe(45_000)
    expect(res.recreationBudget.totalRunner).toBe(375_000 + 45_000)
  })

  it('reproduit exactement l’exemple officiel Ines (Armes à distance, guide p. 3)', () => {
    const res = resolveAnarchySkillFromCandidates([
      { name: 'Pistolets', score: 4 },
      { name: 'Mitraillettes', score: 4 },
      { name: 'Fusils', score: 6 },
      { name: 'Lance-grenades', score: 5 },
      { name: 'Armes lourdes', score: 3 },
    ])
    expect(res.rating).toBe(4)
    expect(res.specializations.map((s) => s.name)).toEqual(['Fusils', 'Lance-grenades'])
    expect(res.collapsedFromThree).toBe(false)
  })

  it('reproduit exactement l’exemple officiel Loïs (Combat rapproché, guide p. 4)', () => {
    const res = resolveAnarchySkillFromCandidates([
      { name: 'Mains nues', score: 0 },
      { name: 'Combat astral', score: 5, attributeOverride: 'VOL' },
      { name: 'Défense', score: 4 },
    ])
    expect(res.rating).toBe(3)
    expect(res.specializations.map((s) => s.name)).toEqual(['Combat astral', 'Défense'])
  })

  it('fusionne automatiquement 3+ spécialisations en +2 à la compétence (plafond 8)', () => {
    const res = resolveAnarchySkillFromCandidates([
      { name: 'Pistolets', score: 6 },
      { name: 'Mitraillettes', score: 5 },
      { name: 'Fusils', score: 5 },
    ])
    expect(res.collapsedFromThree).toBe(true)
    expect(res.rating).toBe(6)
    expect(res.specializations).toHaveLength(0)
  })

  it('convertit correctement les scores défensifs d’armure SR6 → Anarchy 2.0 (guide p. 6)', () => {
    expect(convertSR6ArmorToAnarchy2(0)).toBe(0)
    expect(convertSR6ArmorToAnarchy2(1)).toBe(1)
    expect(convertSR6ArmorToAnarchy2(2)).toBe(2)
    expect(convertSR6ArmorToAnarchy2(3)).toBe(3)
    expect(convertSR6ArmorToAnarchy2(4)).toBe(3)
    expect(convertSR6ArmorToAnarchy2(6)).toBe(4)
    expect(convertSR6ArmorToAnarchy2(8)).toBe(5)
    expect(convertSR6ArmorToAnarchy2(10)).toBe(6)
  })

  it('convertit les contacts SR6 selon Loyauté + Réseau et la règle Réseau ≥ 8 (guide p. 8)', () => {
    expect(convertSR6ContactRR(2, 2)).toEqual({ totalRR: 0, generalNetworkRR: 0, specRR: 0 })
    expect(convertSR6ContactRR(3, 2)).toEqual({ totalRR: 1, generalNetworkRR: 0, specRR: 1 })
    expect(convertSR6ContactRR(5, 3)).toEqual({ totalRR: 2, generalNetworkRR: 0, specRR: 2 })
    expect(convertSR6ContactRR(9, 3)).toEqual({ totalRR: 3, generalNetworkRR: 1, specRR: 2 })
  })

  it('convertit correctement l’exemple officiel de Cyberdeck SRA (guide p. 7)', () => {
    // FW 2 + Cyberjack FW +2 + 9 cases (3 au-delà de 6 -> +1 FW) = FW 5
    const deck = convertSRACyberdeck({
      firewall: 2,
      cyberjackFirewall: 2,
      conditionBoxes: 9,
      originalLogic: 5,
      matrixDamageBonus: 1,
    })
    expect(deck.firewall).toBe(5)
    expect(deck.attack).toBe(3) // floor(5/2) + 1
  })

  it('convertit un personnage SRA complet avec budget recréation 1 000¥ / Karma', () => {
    const sra: SRACharacterInput = {
      name: 'Ines',
      metatype: 'Elfe',
      archetype: 'Samouraï urbaine',
      karmaAccumulated: 35,
      attributes: { FOR: 4, AGI: 6, VOL: 3, LOG: 3, CHA: 4, CHANCE: 5 },
      skills: [
        { name: 'Armes à feu', rating: 4, specializations: ['shotgun'] },
        { name: 'Armes lourdes', rating: 3, specializations: ['lance-grenades'] },
      ],
      armorBoxes: 9,
      contacts: [
        { name: 'Fixer', description: 'Rue' },
        { name: 'Charcudoc', description: 'Médical' },
      ],
      ampsNotes: '',
      weaponsNotes: '',
      spellsNotes: '',
    }

    const res = convertSRAToAnarchy2(sra)
    expect(res.recreationBudget.bonusNuyen).toBe(35_000)
    expect(res.bonusSkillPointsFromEdgeOrLuck).toBe(2)
    expect(res.character.anarchyPointsMax).toBe(3)
    expect(res.character.armors[0]?.rating).toBe(3)
    const ranged = res.character.skills.find((s) => s.id === 'armes_distance')
    expect(ranged?.rating).toBe(4)
    expect(ranged?.specializations.map((s) => s.name)).toEqual(['Fusils', 'Lance-grenades'])
  })
})

describe('Calculs de fiches & Lanceur de dés', () => {
  it('calcule les seuils de blessures, Essence et RR agrégées en Anarchy 2.0', () => {
    const skills = createDefaultAnarchy2Skills()
    const arms = skills.find((s) => s.id === 'armes_distance')!
    arms.rating = 3
    arms.specializations = [{ id: 's1', name: 'Pistolets', bonus: 2 }]

    const char: Anarchy2Character = {
      id: 'a2-test',
      edition: 'anarchy2',
      updatedAt: new Date().toISOString(),
      name: 'Noonchi',
      metatype: 'Elfe',
      archetype: 'Adepte sociale',
      awakenedType: 'eveille',
      nuyen: 0,
      keywords: [],
      cues: [],
      dispositions: [],
      attributes: { FOR: 2, AGI: 3, VOL: 3, LOG: 3, CHA: 4 },
      anarchyPointsMax: 3,
      anarchyPointsCurrent: 3,
      skills,
      knowledge: [],
      weapons: [],
      armors: [{ id: 'ar1', name: 'Blouson renforcé', rating: 2 }],
      wounds: { lightChecked: 0, severeChecked: 0, incapacitatingChecked: 0 },
      assets: [
        {
          id: 'as1',
          name: 'Mémoire cyber Delta',
          category: 'cyberware',
          level: 2,
          costNuyen: 10000,
          essenceCost: 0.5,
          description: '',
        },
        {
          id: 'as2',
          name: 'Ares Predator IV',
          category: 'arme',
          level: 2,
          costNuyen: 12500,
          essenceCost: 0,
          description: '',
          rrBonuses: [{ skillId: 'armes_distance', specialization: 'Pistolets', value: 1 }],
        },
      ],
      spells: [],
      gear: [],
      notes: '',
    }

    const derived = computeAnarchy2Derived(char)
    expect(derived.essence).toBe(5.5)
    expect(derived.woundThresholds[0]).toMatchObject({ light: 2, severe: 5, incapacitating: 8 })
    expect(derived.woundThresholds[1]).toMatchObject({ light: 4, severe: 7, incapacitating: 10 })
    expect(derived.woundThresholds[2]).toMatchObject({ label: 'Mental', light: 3, severe: 6, incapacitating: 9 })

    const pool = computeAnarchySkillPool(char, arms, arms.specializations[0])
    expect(pool.dicePool).toBe(8) // AGI 3 + 3 + 2
    expect(pool.rr).toBe(1)
  })

  it('calcule les stats dérivées SR6 (moniteurs, SD, Essence)', () => {
    const sr6 = makeBlankSR6({
      attributes: {
        CON: 5,
        AGI: 4,
        REA: 4,
        FOR: 4,
        VOL: 3,
        LOG: 3,
        INT: 4,
        CHA: 2,
        ATOUT: 4,
        MAG: 0,
        RES: 0,
      },
      armors: [{ id: 'a1', name: 'Veste pare-balles', defenseRating: 4 }],
      augmentations: [
        { id: 'c1', name: 'Réflexes câblés', type: 'cyberware', essenceCost: 1.5 },
        { id: 'c2', name: 'Datajack Deltaware', type: 'cyberware', essenceCost: 0.125 },
        { id: 'c3', name: 'Biomoniteur', type: 'bioware', essenceCost: 0.25 },
      ],
      physicalDamage: 4,
    })
    const derived = computeSR6Derived(sr6)
    expect(derived.essence).toBe(4.125)
    expect(derived.physicalMonitorMax).toBe(11) // 8 + ceil(5/2)
    expect(derived.stunMonitorMax).toBe(10) // 8 + ceil(3/2)
    expect(derived.defenseRating).toBe(9) // CON 5 + Armure 4
    expect(derived.physicalPenalty).toBe(1)
  })

  it('applique correctement la RR et les dés de risque dans le lanceur Anarchy 2.0', () => {
    // rng retourne 0.9 (-> 6) puis 0.0 (-> 1)
    let i = 0
    const seq = [0.9, 0.9, 0.0, 0.9]
    const rng = () => seq[i++ % seq.length]

    const roll = rollAnarchy2({
      label: 'Tir Pistolet',
      totalDice: 4,
      riskDice: 3,
      rr: 1, // -> 2 dés de risque effectifs, 2 dés normaux
      advantage: 'normal',
      rng,
    })
    expect(roll.effectiveRiskDice).toBe(2)
    expect(roll.normalDice).toBe(2)
    expect(roll.normalRolls).toEqual([6, 6]) // 2 succès
    expect(roll.riskRolls).toEqual([1, 6]) // 1 complication + 2 succès (dé de risque double)
    expect(roll.successes).toBe(4)
    expect(roll.complications).toBe(1)
    expect(roll.complicationSeverity).toBe('mineure')
  })

  it('détecte les complications et succès dans le lanceur SR6', () => {
    let i = 0
    const seq = [0.0, 0.0, 0.0, 0.9] // [1, 1, 1, 6]
    const rng = () => seq[i++ % seq.length]
    const roll = rollSR6({ label: 'Test SR6', pool: 4, ruleOfSix: false, rng })
    expect(roll.hits).toBe(1)
    expect(roll.ones).toBe(3)
    expect(roll.glitch).toBe(true)
    expect(roll.criticalGlitch).toBe(false)
  })
})
