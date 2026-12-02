import type {
  Anarchy2Character,
  AnarchyAttributeKey,
  AnarchySkill,
  AnarchySpecialization,
  SR6Character,
} from '../types/shadowrun'

export interface SR6DerivedStats {
  essence: number
  physicalMonitorMax: number
  stunMonitorMax: number
  physicalPenalty: number
  stunPenalty: number
  totalWoundPenalty: number
  initiativeBase: number
  armorTotal: number
  defenseRating: number
  composure: number
  judgeIntentions: number
  memory: number
  liftCarry: number
}

export function computeSR6Derived(char: SR6Character): SR6DerivedStats {
  const essenceLost = char.augmentations.reduce((sum, a) => sum + (a.essenceCost || 0), 0)
  const essence = Math.max(0, Math.round((6 - essenceLost) * 1000) / 1000)

  const physicalMonitorMax = 8 + Math.ceil(char.attributes.CON / 2)
  const stunMonitorMax = 8 + Math.ceil(char.attributes.VOL / 2)

  const physicalPenalty = Math.floor(char.physicalDamage / 3)
  const stunPenalty = Math.floor(char.stunDamage / 3)
  const totalWoundPenalty = physicalPenalty + stunPenalty

  const initiativeBase = char.attributes.REA + char.attributes.INT
  const armorTotal = char.armors.reduce((max, a) => Math.max(max, a.defenseRating || 0), 0)
  const defenseRating = char.attributes.CON + armorTotal

  return {
    essence,
    physicalMonitorMax,
    stunMonitorMax,
    physicalPenalty,
    stunPenalty,
    totalWoundPenalty,
    initiativeBase,
    armorTotal,
    defenseRating,
    composure: char.attributes.VOL + char.attributes.CHA,
    judgeIntentions: char.attributes.VOL + char.attributes.INT,
    memory: char.attributes.LOG + char.attributes.INT,
    liftCarry: char.attributes.CON + char.attributes.VOL,
  }
}

export interface Anarchy2WoundThresholds {
  label: string
  armorRating?: number
  light: number
  severe: number
  incapacitating: number
}

export interface Anarchy2DerivedStats {
  essence: number
  totalAssetLevels: number
  totalAssetCost: number
  extraLightWounds: number
  extraSevereWounds: number
  maxLightWounds: number
  maxSevereWounds: number
  maxIncapacitatingWounds: number
  naturalArmorBonus: number
  matrixArmorBonus: number
  woundThresholds: Anarchy2WoundThresholds[]
}

export function computeAnarchy2Derived(char: Anarchy2Character): Anarchy2DerivedStats {
  const essenceLost = char.assets.reduce((sum, a) => sum + (a.essenceCost || 0), 0)
  const essence = Math.max(0, Math.round((6 - essenceLost) * 1000) / 1000)

  const totalAssetLevels = char.assets.reduce((sum, a) => sum + (a.level || 0), 0)
  const totalAssetCost = char.assets.reduce((sum, a) => sum + (a.costNuyen || 0), 0)

  const extraLightWounds = char.assets.reduce((sum, a) => sum + (a.extraLightWound || 0), 0)
  const extraSevereWounds = char.assets.reduce((sum, a) => sum + (a.extraSevereWound || 0), 0)
  const assetArmorBonus = char.assets.reduce((sum, a) => sum + (a.armorBonus || 0), 0)
  const trollArmor = char.metatype === 'Troll' ? 1 : 0
  const naturalArmorBonus = assetArmorBonus + trollArmor
  const matrixArmorBonus = char.assets.reduce((sum, a) => sum + (a.matrixArmorBonus || 0), 0)

  const forVal = char.attributes.FOR
  const volVal = char.attributes.VOL

  const woundThresholds: Anarchy2WoundThresholds[] = [
    {
      label: naturalArmorBonus > 0 ? `Sans armure (+${naturalArmorBonus} nat.)` : 'Sans armure',
      armorRating: naturalArmorBonus,
      light: forVal + naturalArmorBonus,
      severe: forVal + naturalArmorBonus + 3,
      incapacitating: forVal + naturalArmorBonus + 6,
    },
  ]

  for (const armor of char.armors) {
    const totalArm = (armor.rating || 0) + naturalArmorBonus
    woundThresholds.push({
      label: `${armor.name} (${armor.rating})`,
      armorRating: totalArm,
      light: forVal + totalArm,
      severe: forVal + totalArm + 3,
      incapacitating: forVal + totalArm + 6,
    })
  }

  woundThresholds.push({
    label: 'Mental',
    light: volVal,
    severe: volVal + 3,
    incapacitating: volVal + 6,
  })

  if (char.awakenedType === 'emerge' || matrixArmorBonus > 0) {
    woundThresholds.push({
      label: matrixArmorBonus > 0 ? `Matricielle (+${matrixArmorBonus})` : 'Matricielle',
      light: volVal + matrixArmorBonus,
      severe: volVal + matrixArmorBonus + 3,
      incapacitating: volVal + matrixArmorBonus + 6,
    })
  }

  return {
    essence,
    totalAssetLevels,
    totalAssetCost,
    extraLightWounds,
    extraSevereWounds,
    maxLightWounds: 2 + extraLightWounds,
    maxSevereWounds: 1 + extraSevereWounds,
    maxIncapacitatingWounds: 1,
    naturalArmorBonus,
    matrixArmorBonus,
    woundThresholds,
  }
}

function normalizeStr(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

export function computeAnarchySkillPool(
  char: Anarchy2Character,
  skill: AnarchySkill,
  spec?: AnarchySpecialization,
): { attribute: AnarchyAttributeKey; dicePool: number; rr: number; conditionalRR: number } {
  const attribute: AnarchyAttributeKey = spec?.attributeOverride || skill.defaultAttribute
  const attrVal = char.attributes[attribute] || 0
  const specBonus = spec ? (spec.bonus ?? 2) : 0
  const dicePool = attrVal + skill.rating + specBonus

  let rr = 0
  let conditionalRR = 0

  for (const asset of char.assets) {
    if (!asset.rrBonuses) continue
    for (const bonus of asset.rrBonuses) {
      let matches = false
      if (bonus.attribute && bonus.attribute === attribute && !bonus.skillId) {
        matches = true
      } else if (bonus.skillId && bonus.skillId === skill.id) {
        if (!bonus.specialization) {
          matches = true
        } else if (spec) {
          const bSpec = normalizeStr(bonus.specialization)
          const sSpec = normalizeStr(spec.name)
          if (sSpec.includes(bSpec) || bSpec.includes(sSpec)) {
            matches = true
          }
        }
      }
      if (matches) {
        if (bonus.conditional) {
          conditionalRR += bonus.value
        } else {
          rr += bonus.value
        }
      }
    }
  }

  return { attribute, dicePool, rr, conditionalRR }
}

export function computeAnarchyWeaponDamage(damage: string, force: number): string {
  const trimmed = damage.trim()
  const match = trimmed.match(/^F\s*\+\s*(\d+)$/i)
  if (match) {
    const bonus = parseInt(match[1], 10)
    return `${force + bonus} (${trimmed})`
  }
  if (/^F$/i.test(trimmed)) {
    return `${force} (F)`
  }
  return trimmed
}
