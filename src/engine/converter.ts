import {
  ANARCHY2_CREATION_BUDGETS,
  ANARCHY2_METATYPES,
  ANARCHY2_SKILL_TEMPLATES,
} from '../data/rules'
import type {
  Anarchy2Character,
  AnarchyArmor,
  AnarchyAsset,
  AnarchyAttributeKey,
  AnarchySkill,
  AnarchySpecialization,
  AnarchySpell,
  AnarchyWeapon,
  ConversionLogEntry,
  ConversionResult,
  SR6Character,
  SRACharacterInput,
} from '../types/shadowrun'

function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`
}

function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

/** Table d'échelle officielle SR6 / SRA -> Anarchy 2.0 (guide p. 2) */
export function mapAttributeScale(val: number): number {
  if (val <= 1) return 1
  if (val <= 3) return 2
  if (val <= 5) return 3
  if (val === 6) return 4
  if (val <= 8) return 5
  return 6
}

/** Table d'équivalence Score Défensif SR6 -> Armure Anarchy 2.0 (guide p. 6) */
export function convertSR6ArmorToAnarchy2(defenseRating: number): number {
  if (defenseRating <= 0) return 0
  if (defenseRating === 1) return 1
  if (defenseRating === 2) return 2
  if (defenseRating <= 4) return 3
  if (defenseRating <= 6) return 4
  if (defenseRating <= 8) return 5
  return 6
}

/** Table d'équivalence Cases d'armure SRA -> Armure Anarchy 2.0 (guide p. 6) */
export function convertSRAArmorToAnarchy2(boxes: number): number {
  if (boxes <= 0) return 0
  if (boxes <= 3) return 1
  if (boxes <= 6) return 2
  if (boxes <= 9) return 3
  if (boxes <= 12) return 4
  return 5
}

/** Étape 11 : Contacts SR6 -> RR Réseau Anarchy 2.0 (guide p. 8) */
export function convertSR6ContactRR(connection: number, loyalty: number): {
  totalRR: number
  generalNetworkRR: number
  specRR: number
} {
  const sum = connection + loyalty
  let totalRR = 0
  if (sum >= 12) totalRR = 3
  else if (sum >= 8) totalRR = 2
  else if (sum >= 5) totalRR = 1

  if (totalRR === 0) {
    return { totalRR: 0, generalNetworkRR: 0, specRR: 0 }
  }
  if (connection >= 8) {
    return {
      totalRR,
      generalNetworkRR: 1,
      specRR: Math.max(0, totalRR - 1),
    }
  }
  return { totalRR, generalNetworkRR: 0, specRR: totalRR }
}

/** Étape 7 : Cyberdeck SRA -> Anarchy 2.0 (guide p. 7) */
export function convertSRACyberdeck(params: {
  firewall: number
  cyberjackFirewall: number
  conditionBoxes: number
  originalLogic: number
  matrixDamageBonus: number
}): {
  firewall: number
  attack: number
  extraLightWounds: number
  extraSevereWounds: number
} {
  const rawFW = params.firewall + params.cyberjackFirewall
  const extraBoxes = Math.max(0, params.conditionBoxes - 6)
  const fwNeeded = Math.max(0, 5 - rawFW)
  const fwFromBoxes = Math.min(fwNeeded, Math.floor(extraBoxes / 3))
  const firewall = Math.min(5, rawFW + fwFromBoxes)

  const remainingBoxes = extraBoxes - fwFromBoxes * 3
  let extraSevereWounds = 0
  let extraLightWounds = 0
  if (firewall === 5 && remainingBoxes >= 3) {
    extraSevereWounds = Math.floor(remainingBoxes / 6)
    extraLightWounds = Math.floor((remainingBoxes % 6) / 3)
  }

  const attack = Math.floor(params.originalLogic / 2) + (params.matrixDamageBonus || 0)
  return { firewall, attack, extraLightWounds, extraSevereWounds }
}

interface SpecCandidate {
  name: string
  score: number
  attributeOverride?: AnarchyAttributeKey
}

/**
 * Applique l'algorithme officiel de l'Étape 2 (guide p. 2-3) pour calculer
 * l'indice de compétence et les spécialisations retenues.
 */
export function resolveAnarchySkillFromCandidates(
  candidates: SpecCandidate[],
): { rating: number; specializations: AnarchySpecialization[]; collapsedFromThree: boolean } {
  const positive = candidates.filter((c) => c.score > 0)
  if (positive.length === 0) {
    return { rating: 0, specializations: [], collapsedFromThree: false }
  }

  const maxScore = Math.max(...positive.map((c) => c.score))
  let rating = Math.min(8, Math.max(0, maxScore - 2))

  // Spécialisations retenues : celles dont l'indice visé est plus proche de (rating + 2) que de (rating),
  // c'est-à-dire score >= rating + 1 (ce qui inclut toujours la spécialisation d'indice maxScore).
  const selected = positive.filter((c) => c.score >= rating + 1)

  if (selected.length >= 3) {
    rating = Math.min(8, rating + 2)
    return { rating, specializations: [], collapsedFromThree: true }
  }

  const specializations: AnarchySpecialization[] = selected.map((c) => ({
    id: uid('spec'),
    name: c.name,
    attributeOverride: c.attributeOverride,
    bonus: 2,
  }))

  return { rating, specializations, collapsedFromThree: false }
}

function getSR6SkillScore(
  sr6: SR6Character,
  skillId: string,
  specKeywords?: string[],
): number {
  const sk = sr6.skills.find((s) => s.id === skillId)
  if (!sk || sk.rating <= 0) return 0
  if (!specKeywords || specKeywords.length === 0) return sk.rating

  const charSpecs = [
    sk.specialization,
    typeof sk.expertise === 'string' ? sk.expertise : undefined,
  ]
    .filter((v): v is string => Boolean(v && v.trim()))
    .map(norm)

  const hasMatch = charSpecs.some((cs) =>
    specKeywords.some((kw) => cs.includes(norm(kw)) || norm(kw).includes(cs)),
  )
  return hasMatch ? sk.rating + 2 : sk.rating
}

function getSRASkillScore(
  sra: SRACharacterInput,
  skillKeywords: string[],
  specKeywords?: string[],
): number {
  let best = 0
  for (const sk of sra.skills) {
    if (sk.rating <= 0) continue
    const nName = norm(sk.name)
    const nameMatch = skillKeywords.some((kw) => nName.includes(norm(kw)))
    if (!nameMatch) continue

    let score = sk.rating
    if (specKeywords && specKeywords.length > 0 && sk.specializations.length > 0) {
      const hasSpec = sk.specializations.some((sp) =>
        specKeywords.some((kw) => norm(sp).includes(norm(kw)) || norm(kw).includes(norm(sp))),
      )
      if (hasSpec) score = sk.rating + 2
    }
    best = Math.max(best, score)
  }
  return best
}

const ATTR_FALLBACK_SKILL: Record<AnarchyAttributeKey, string> = {
  FOR: 'athletisme',
  AGI: 'combat_rapproche',
  VOL: 'sorcellerie',
  LOG: 'perception',
  CHA: 'influence',
}

/**
 * Conversion complète SR6 -> Shadowrun : Anarchy 2.0 (guide officiel document(6).pdf)
 */
export function convertSR6ToAnarchy2(sr6: SR6Character): ConversionResult {
  const logs: ConversionLogEntry[] = []
  const metaCfg = ANARCHY2_METATYPES[sr6.metatype]

  // --- Budget de recréation PJ (guide p. 2) ---
  const bonusNuyen = sr6.karmaTotal * 500 + Math.floor(sr6.nuyen / 2)
  const recreationBudget = {
    baseGanger: ANARCHY2_CREATION_BUDGETS.ganger.nuyen,
    baseRunner: ANARCHY2_CREATION_BUDGETS.runner.nuyen,
    basePrime: ANARCHY2_CREATION_BUDGETS.prime.nuyen,
    bonusNuyen,
    totalGanger: ANARCHY2_CREATION_BUDGETS.ganger.nuyen + bonusNuyen,
    totalRunner: ANARCHY2_CREATION_BUDGETS.runner.nuyen + bonusNuyen,
    totalPrime: ANARCHY2_CREATION_BUDGETS.prime.nuyen + bonusNuyen,
    formulaText: `500 ¥ × ${sr6.karmaTotal} Karma + 50 % × ${sr6.nuyen.toLocaleString('fr-FR')} ¥ = +${bonusNuyen.toLocaleString('fr-FR')} ¥`,
  }

  // --- ÉTAPE 1 : ATTRIBUTS ---
  const a = sr6.attributes
  const attrDetails: string[] = []
  const attrWarnings: string[] = []

  const adjFOR = a.FOR + (a.CON - a.FOR >= 2 ? 1 : 0)
  const adjAGI = a.AGI + (a.REA - a.AGI >= 2 ? 1 : 0)
  const adjVOL = a.VOL + (a.MAG > a.VOL ? Math.floor((a.MAG - a.VOL) / 2) : 0)
  let adjLOG = a.LOG + (a.INT - a.LOG >= 2 ? 1 : 0)
  if (a.RES > adjLOG) {
    adjLOG += Math.floor((a.RES - adjLOG) / 2)
  }
  const adjCHA = a.CHA

  const rawAnarchy: Record<AnarchyAttributeKey, number> = {
    FOR: mapAttributeScale(adjFOR),
    AGI: mapAttributeScale(adjAGI),
    VOL: mapAttributeScale(adjVOL),
    LOG: mapAttributeScale(adjLOG),
    CHA: mapAttributeScale(adjCHA),
  }

  attrDetails.push(
    `FOR ${a.FOR} (CON ${a.CON}) → ajusté ${adjFOR} → Anarchy ${rawAnarchy.FOR}`,
    `AGI ${a.AGI} (RÉA ${a.REA}) → ajusté ${adjAGI} → Anarchy ${rawAnarchy.AGI}`,
    `VOL ${a.VOL} (MAG ${a.MAG}) → ajusté ${adjVOL} → Anarchy ${rawAnarchy.VOL}`,
    `LOG ${a.LOG} (INT ${a.INT}, RÉS ${a.RES}) → ajusté ${adjLOG} → Anarchy ${rawAnarchy.LOG}`,
    `CHA ${a.CHA} → Anarchy ${rawAnarchy.CHA}`,
  )

  const overflowSkillBonuses: Record<string, number> = {}
  const finalAttrs: Record<AnarchyAttributeKey, number> = { ...rawAnarchy }
  for (const key of ['FOR', 'AGI', 'VOL', 'LOG', 'CHA'] as AnarchyAttributeKey[]) {
    const maxAllowed = metaCfg.maxAttributes[key]
    if (finalAttrs[key] > maxAllowed) {
      const overflow = finalAttrs[key] - maxAllowed
      finalAttrs[key] = maxAllowed
      const targetSkill = ATTR_FALLBACK_SKILL[key]
      overflowSkillBonuses[targetSkill] = (overflowSkillBonuses[targetSkill] || 0) + overflow
      attrWarnings.push(
        `${key} plafonné au maximum ${sr6.metatype} (${maxAllowed}) : +${overflow} reporté sur la compétence associée.`,
      )
    }
  }

  logs.push({
    step: 'Étape 1',
    title: 'Attributs & Points d’Anarchy',
    sourceRef: 'Guide Conv. A2 p. 2',
    details: [
      ...attrDetails,
      `Points d’Anarchy (${sr6.metatype}) : ${metaCfg.anarchyPoints}`,
    ],
    warnings: attrWarnings.length ? attrWarnings : undefined,
  })

  // --- ÉTAPE 2 : COMPÉTENCES ---
  const skillDetails: string[] = []
  const extraKnowledgeFromSkills: string[] = []

  const hasEnchant = (sr6.skills.find((s) => s.id === 'enchantement')?.rating ?? 0) > 0
  const hasTechno =
    sr6.awakenedType === 'technomancer' ||
    (sr6.skills.find((s) => s.id === 'technomancie')?.rating ?? 0) > 0 ||
    a.RES > 0

  const specCandidatesBySkill: Record<string, SpecCandidate[]> = {
    armes_distance: [
      { name: 'Armes de jet', score: getSR6SkillScore(sr6, 'athletisme', ['lancer']) },
      { name: 'Armes de trait', score: getSR6SkillScore(sr6, 'athletisme', ['archerie']) },
      {
        name: 'Pistolets',
        score: Math.max(
          getSR6SkillScore(sr6, 'armes_a_feu', ['pistolet', 'pistolets', 'taser']),
        ),
      },
      {
        name: 'Mitraillettes',
        score: getSR6SkillScore(sr6, 'armes_a_feu', ['mitraillette', 'mitraillettes', 'taser']),
      },
      {
        name: 'Fusils',
        score: getSR6SkillScore(sr6, 'armes_a_feu', ['fusil', 'fusils', 'shotgun']),
      },
      { name: 'Lance-grenades', score: getSR6SkillScore(sr6, 'armes_exotiques', ['lanceur']) },
      {
        name: 'Armes lourdes',
        score: getSR6SkillScore(sr6, 'armes_a_feu', ['canon', 'mitrailleuse', 'lourde']),
      },
      {
        name: 'Armes montées',
        score: getSR6SkillScore(sr6, 'armes_a_feu', ['montee', 'vehicule']),
      },
    ],
    athletisme: [
      { name: 'Course', score: getSR6SkillScore(sr6, 'athletisme', ['sprint', 'course']) },
      { name: 'Escalade', score: getSR6SkillScore(sr6, 'athletisme', ['escalade']) },
      { name: 'Natation', score: getSR6SkillScore(sr6, 'athletisme', ['natation']) },
      {
        name: 'Parkour',
        score: getSR6SkillScore(sr6, 'athletisme', ['saut', 'gymnastique']),
        attributeOverride: 'AGI',
      },
      { name: 'Défense à distance', score: a.INT, attributeOverride: 'AGI' },
    ],
    combat_rapproche: [
      { name: 'Mains nues', score: getSR6SkillScore(sr6, 'combat_rapproche', ['mains nues']) },
      { name: 'Lames', score: getSR6SkillScore(sr6, 'combat_rapproche', ['tranchante', 'lame']) },
      {
        name: 'Armes contondantes',
        score: getSR6SkillScore(sr6, 'combat_rapproche', ['contondante']),
      },
      {
        name: 'Combat astral',
        score: getSR6SkillScore(sr6, 'astral', ['combat astral']),
        attributeOverride: 'VOL',
      },
      { name: 'Défense', score: a.INT },
    ],
    conjuration: [
      { name: 'Esprits (au choix)', score: getSR6SkillScore(sr6, 'conjuration', ['invocation']) },
      { name: 'Bannissement', score: getSR6SkillScore(sr6, 'conjuration', ['bannissement']) },
    ],
    electronique: [
      {
        name: 'Appareils personnels',
        score: getSR6SkillScore(sr6, 'electronique', ['informatique', 'logiciel']),
      },
    ],
    furtivite: [
      {
        name: 'Discrétion physique',
        score: getSR6SkillScore(sr6, 'furtivite', ['discretion', 'camouflage']),
      },
      { name: 'Discrétion astrale', score: getSR6SkillScore(sr6, 'astral') },
      { name: 'Escamotage', score: getSR6SkillScore(sr6, 'furtivite', ['escamotage']) },
      { name: 'Crochetage', score: getSR6SkillScore(sr6, 'ingenierie', ['crochetage']) },
    ],
    influence: [
      { name: 'Bluff', score: getSR6SkillScore(sr6, 'escroquerie', ['comedie', 'bluff']) },
      { name: 'Étiquette', score: getSR6SkillScore(sr6, 'influence', ['etiquette']) },
      { name: 'Imposture', score: getSR6SkillScore(sr6, 'escroquerie', ['imposture']) },
      { name: 'Négociation', score: getSR6SkillScore(sr6, 'influence', ['negociation']) },
      { name: 'Intimidation', score: getSR6SkillScore(sr6, 'influence', ['intimidation']) },
    ],
    ingenierie: [
      {
        name: 'Armes contrôlées à distance',
        score: getSR6SkillScore(sr6, 'ingenierie', ['armes de vehicule']),
      },
      {
        name: 'C&R appareils électroniques',
        score: getSR6SkillScore(sr6, 'electronique', ['materiel electronique']),
      },
      {
        name: 'C&R véhicules',
        score: getSR6SkillScore(sr6, 'ingenierie', [
          'mecanique aeronautique',
          'mecanique automobile',
          'mecanique nautique',
        ]),
      },
      {
        name: 'C&R drones',
        score: getSR6SkillScore(sr6, 'ingenierie', [
          'mecanique aeronautique',
          'mecanique automobile',
          'mecanique nautique',
        ]),
      },
      {
        name: 'C&R engins mécaniques',
        score: getSR6SkillScore(sr6, 'ingenierie', ['mecanique industrielle']),
      },
      {
        name: 'C&R implants cybernétiques',
        score: getSR6SkillScore(sr6, 'biotech', ['cybertechnologie']),
      },
      { name: 'Explosifs', score: getSR6SkillScore(sr6, 'ingenierie', ['demolition']) },
      {
        name: 'Guerre électronique',
        score: getSR6SkillScore(sr6, 'piratage', ['guerre electronique']),
      },
    ],
    perception: [
      {
        name: 'Physique',
        score: Math.max(
          getSR6SkillScore(sr6, 'perception', ['visuel', 'auditif', 'olfactif', 'tactile']),
          getSR6SkillScore(sr6, 'plein_air', ['pistage']),
        ),
      },
      { name: 'Sociale', score: a.INT },
      {
        name: 'Astrale',
        score: getSR6SkillScore(sr6, 'astral', ['perception astrale', 'signature']),
      },
      { name: 'Matricielle', score: a.INT },
    ],
    pilotage: [
      { name: 'Voitures', score: getSR6SkillScore(sr6, 'pilotage', ['vehicules terrestres']) },
      {
        name: 'Véhicules aquatiques',
        score: getSR6SkillScore(sr6, 'pilotage', ['vehicules aquatiques']),
      },
      {
        name: 'Véhicules volants',
        score: getSR6SkillScore(sr6, 'pilotage', ['vehicules aeriens']),
      },
    ],
    piratage: [
      { name: 'Backdoor', score: getSR6SkillScore(sr6, 'piratage', ['hacking']) },
      {
        name: 'Cybercombat',
        score: getSR6SkillScore(sr6, 'piratage', ['cybercombat']),
        attributeOverride: 'VOL',
      },
    ],
    sorcellerie: [
      {
        name: 'Sorts (au choix)',
        score: getSR6SkillScore(sr6, 'sorcellerie', ['lancement de sorts']),
      },
      { name: 'Contresort', score: getSR6SkillScore(sr6, 'sorcellerie', ['contresort']) },
    ],
    survie: [
      { name: 'Survie en milieu hostile', score: getSR6SkillScore(sr6, 'plein_air', ['survie']) },
      { name: 'Orientation', score: getSR6SkillScore(sr6, 'plein_air', ['orientation']) },
      { name: 'Premiers soins', score: getSR6SkillScore(sr6, 'biotech', ['premiers soins']) },
      { name: 'Sang-froid', score: a.CHA, attributeOverride: 'VOL' },
    ],
    technomancie: [
      { name: 'Formes complexes', score: getSR6SkillScore(sr6, 'electronique') },
      { name: 'Compilation', score: getSR6SkillScore(sr6, 'technomancie', ['compilation']) },
      { name: 'Décompilation', score: getSR6SkillScore(sr6, 'technomancie', ['decompilation']) },
    ],
    enchantement: [
      { name: 'Alchimie', score: getSR6SkillScore(sr6, 'enchantement', ['alchimie']) },
      { name: 'Dissipation', score: getSR6SkillScore(sr6, 'enchantement', ['desenchantement']) },
    ],
  }

  // Connaissances issues de spécialisations SR6 spécifiques (guide p. 4-6)
  for (const sk of sr6.skills) {
    const expStr = typeof sk.expertise === 'string' ? sk.expertise : ''
    const sp = norm(`${sk.specialization || ''} ${expStr}`)
    if (sk.id === 'influence' && (sp.includes('enseignement') || sp.includes('leadership'))) {
      extraKnowledgeFromSkills.push(sk.specialization || expStr || 'Leadership')
    }
    if (sk.id === 'ingenierie' && sp.includes('armurerie')) {
      extraKnowledgeFromSkills.push('Armurerie')
    }
    if (sk.id === 'sorcellerie' && sp.includes('rituel')) {
      extraKnowledgeFromSkills.push('Magie rituelle')
    }
    if (sk.id === 'biotech' && sp.includes('medecine')) {
      extraKnowledgeFromSkills.push('Médecine')
    }
  }

  const anarchySkills: AnarchySkill[] = ANARCHY2_SKILL_TEMPLATES.filter((t) => {
    if (!t.optional) return true
    if (t.id === 'technomancie') return hasTechno
    if (t.id === 'enchantement') return hasEnchant
    return false
  }).map((tpl) => {
    if (tpl.id === 'reseau') {
      const rating = Math.min(8, Math.max(1, a.CHA - 2))
      skillDetails.push(`Réseau : max(1, CHA SR6 (${a.CHA}) - 2) = ${rating}`)
      return {
        id: tpl.id,
        name: tpl.name,
        defaultAttribute: tpl.defaultAttribute,
        rating,
        specializations: [],
      }
    }

    const candidates = specCandidatesBySkill[tpl.id] || []
    const res = resolveAnarchySkillFromCandidates(candidates)
    const overflow = overflowSkillBonuses[tpl.id] || 0
    const finalRating = Math.min(8, res.rating + overflow)

    if (finalRating > 0 || res.specializations.length > 0) {
      const specTxt = res.specializations.map((s) => s.name).join(', ')
      const collapseNote = res.collapsedFromThree ? ' (≥3 spés fusionnées en +2)' : ''
      skillDetails.push(
        `${tpl.name} : ${finalRating}${specTxt ? ` [${specTxt}]` : ''}${collapseNote}`,
      )
    }

    return {
      id: tpl.id,
      name: tpl.name,
      defaultAttribute: tpl.defaultAttribute,
      rating: finalRating,
      specializations: res.specializations,
      optional: tpl.optional,
    }
  })

  const bonusSkillPointsFromEdgeOrLuck = Math.max(0, a.ATOUT - 3)
  if (bonusSkillPointsFromEdgeOrLuck > 0) {
    skillDetails.push(
      `Bonus d’Atout SR6 (${a.ATOUT} > 3) : +${bonusSkillPointsFromEdgeOrLuck} point(s) de compétence libre(s) à répartir.`,
    )
  }

  logs.push({
    step: 'Étape 2',
    title: 'Compétences & Spécialisations',
    sourceRef: 'Guide Conv. A2 p. 2–6',
    details: skillDetails,
  })

  // --- ÉTAPE 3 & 4 : MOTS-CLÉS, CONNAISSANCES, TRAITS ---
  const keywords = [
    sr6.metatype,
    'Origine / Quartier (à préciser)',
    sr6.archetype || 'Shadowrunner',
    'Train de vie (à préciser)',
    sr6.knowledgeSkills[0] || 'Mot-clé au choix',
  ]
  const dispositions: string[] = []
  const assets: AnarchyAsset[] = []

  // Traits innés de métatype
  for (const innate of metaCfg.innateTraits) {
    if (sr6.metatype !== 'Humain') {
      assets.push({
        id: uid('asset'),
        name: `${innate} (${sr6.metatype})`,
        category: 'trait',
        level: 0,
        costNuyen: 0,
        essenceCost: 0,
        description: `Trait inné de métatype ${sr6.metatype}.`,
      })
    }
  }

  for (const q of sr6.qualities) {
    if (q.type === 'defaut') {
      dispositions.push(`${q.name}${q.description ? ` : ${q.description}` : ''}`)
    } else {
      assets.push({
        id: uid('asset'),
        name: q.name,
        category: 'trait',
        level: 2,
        costNuyen: 10000,
        essenceCost: 0,
        description: q.description || 'Trait converti depuis SR6 (ajuster RR ou effet narratif).',
      })
    }
  }

  // Éveillé / Émergé
  let awakenedType: Anarchy2Character['awakenedType'] = 'mundane'
  if (sr6.awakenedType === 'technomancer' || a.RES > 0) {
    awakenedType = 'emerge'
    assets.push({
      id: uid('asset'),
      name: 'Émergé (Technomancien)',
      category: 'emerge',
      level: 7,
      costNuyen: 35000,
      essenceCost: 0,
      description:
        'Accès RA & RV hot-sim, Persona incarné (FW = Volonté, Attaque = Charisme), tissage de formes complexes et compilation de sprites.',
    })
  } else if (sr6.awakenedType !== 'mundane' || a.MAG > 0) {
    awakenedType = 'eveille'
    const label =
      sr6.awakenedType === 'adept'
        ? 'Éveillé (Adepte)'
        : sr6.awakenedType === 'mystic_adept'
          ? 'Éveillé (Adepte mystique)'
          : 'Éveillé (Magicien)'
    assets.push({
      id: uid('asset'),
      name: label,
      category: 'eveille',
      level: sr6.awakenedType === 'adept' ? 1 : 4,
      costNuyen: sr6.awakenedType === 'adept' ? 5000 : 20000,
      essenceCost: 0,
      description: 'Capacités magiques conservées dans Anarchy 2.0 (ajuster les options d’éveil).',
    })
  }

  logs.push({
    step: 'Étapes 3–4',
    title: 'Mots-clés, Connaissances & Traits',
    sourceRef: 'Guide Conv. A2 p. 6',
    details: [
      `5 mots-clés générés à partir du métatype et du rôle.`,
      `${sr6.qualities.filter((q) => q.type === 'avantage').length} avantage(s) proposé(s) en atouts, ${sr6.qualities.filter((q) => q.type === 'defaut').length} défaut(s) converti(s) en comportements.`,
    ],
  })

  // --- ÉTAPE 5 : ARMES & ARMURES ---
  const weapons: AnarchyWeapon[] = [
    { id: uid('wpn'), name: 'Mains nues', category: 'Contact', damage: 'F', ranges: '[OK/–/–/–]' },
    ...sr6.weapons.map((w) => ({
      id: uid('wpn'),
      name: w.name,
      category: w.category || 'Arme',
      damage: w.damage.replace(/[PE]$/i, ''),
      ranges: '[OK/OK/Dés/–]',
      notes: w.notes || `Convertie depuis SR6 (VD ${w.damage}, SO ${w.attackRatings}) — vérifier table p. 142.`,
    })),
  ]

  const armors: AnarchyArmor[] = sr6.armors.map((ar) => {
    const rating = convertSR6ArmorToAnarchy2(ar.defenseRating)
    return {
      id: uid('arm'),
      name: ar.name,
      rating,
      notes: ar.notes || `Score défensif SR6 +${ar.defenseRating} → Armure ${rating}`,
    }
  })

  logs.push({
    step: 'Étape 5',
    title: 'Armes & Armures',
    sourceRef: 'Guide Conv. A2 p. 6 · SRA2 p. 142, 148',
    details: [
      `${sr6.weapons.length} arme(s) reprise(s) (ajuster VD/portée via le catalogue Anarchy 2.0 si besoin).`,
      ...sr6.armors.map(
        (ar) => `${ar.name} (SD +${ar.defenseRating}) → Armure ${convertSR6ArmorToAnarchy2(ar.defenseRating)}`,
      ),
    ],
  })

  // --- ÉTAPE 6 : AUGMENTATIONS ---
  for (const aug of sr6.augmentations) {
    const essCost = aug.type === 'bioware' ? 0.5 : 1
    assets.push({
      id: uid('asset'),
      name: aug.name,
      category: aug.type,
      level: aug.rating ? Math.max(1, aug.rating * 2) : 2,
      costNuyen: (aug.rating ? Math.max(1, aug.rating * 2) : 2) * 5000,
      essenceCost: essCost,
      description: aug.notes || `Converti depuis SR6 (${aug.type}, Essence SR6 : -${aug.essenceCost}).`,
    })
  }

  // --- ÉTAPE 9 : SORTS & POUVOIRS ---
  const spells: AnarchySpell[] = []
  for (const sp of sr6.spellsAndPowers) {
    if (sp.category === 'pouvoir_adepte') {
      assets.push({
        id: uid('asset'),
        name: sp.name,
        category: 'pouvoir',
        level: 2,
        costNuyen: 10000,
        essenceCost: 0,
        description: sp.notes || 'Pouvoir d’adepte converti depuis SR6.',
      })
    } else {
      spells.push({
        id: uid('spell'),
        name: sp.name,
        kind: sp.category === 'forme_complexe' ? 'forme_complexe' : 'sort',
        type: sp.category === 'forme_complexe' ? 'M' : 'Sort',
        threshold: sp.category === 'forme_complexe' ? 'Firewall' : 'Variable',
        effect: sp.notes || 'Converti depuis SR6 — vérifier la version Anarchy 2.0 dans le catalogue.',
      })
    }
  }

  // --- ÉTAPE 11 : CONTACTS ---
  const contactDetails: string[] = []
  for (const ct of sr6.contacts) {
    const rrInfo = convertSR6ContactRR(ct.connection, ct.loyalty)
    const rrBonuses = []
    if (rrInfo.generalNetworkRR > 0) {
      rrBonuses.push({ skillId: 'reseau', value: rrInfo.generalNetworkRR })
    }
    if (rrInfo.specRR > 0) {
      rrBonuses.push({
        skillId: 'reseau',
        specialization: ct.archetype || 'La rue',
        value: rrInfo.specRR,
      })
    }
    const level = rrInfo.generalNetworkRR * 5 + rrInfo.specRR * 2
    assets.push({
      id: uid('asset'),
      name: `${ct.name} (${ct.archetype || 'Contact'})`,
      category: 'contact',
      level,
      costNuyen: level * 5000,
      essenceCost: 0,
      description: [
        `SR6 Réseau ${ct.connection} / Loyauté ${ct.loyalty}.`,
        rrInfo.generalNetworkRR > 0 ? `RR ${rrInfo.generalNetworkRR} Réseau (général).` : '',
        rrInfo.specRR > 0 ? `RR ${rrInfo.specRR} Réseau (${ct.archetype || 'spécialisation'}).` : '',
        ct.notes || '',
      ]
        .filter(Boolean)
        .join(' '),
      rrBonuses: rrBonuses.length ? rrBonuses : undefined,
    })
    contactDetails.push(
      `${ct.name} (R${ct.connection}/L${ct.loyalty}) → RR total ${rrInfo.totalRR}${
        rrInfo.generalNetworkRR ? ` (1 général + ${rrInfo.specRR} spé)` : ''
      }`,
    )
  }

  logs.push({
    step: 'Étapes 6–11',
    title: 'Augmentations, Sorts, Équipement & Contacts',
    sourceRef: 'Guide Conv. A2 p. 6–8',
    details: [
      `${sr6.augmentations.length} augmentation(s) convertie(s) en atouts (Essence recalculée selon Anarchy 2.0).`,
      `${spells.length} sort(s)/forme(s) complexe(s) repris.`,
      ...(contactDetails.length ? contactDetails : ['Aucun contact à convertir.']),
    ],
  })

  const character: Anarchy2Character = {
    id: uid('a2'),
    edition: 'anarchy2',
    updatedAt: new Date().toISOString(),
    name: sr6.name || 'Runner converti',
    metatype: sr6.metatype,
    archetype: sr6.archetype,
    awakenedType,
    nuyen: Math.floor(sr6.nuyen / 2),
    keywords,
    dispositions:
      dispositions.length > 0
        ? dispositions
        : ['Comportement 1 (à définir)', 'Comportement 2 (à définir)'],
    cues: ['« Réplique signature à compléter… »'],
    attributes: finalAttrs,
    anarchyPointsMax: metaCfg.anarchyPoints,
    anarchyPointsCurrent: metaCfg.anarchyPoints,
    skills: anarchySkills,
    knowledge: [...sr6.knowledgeSkills, ...extraKnowledgeFromSkills, ...sr6.languages],
    weapons,
    armors,
    wounds: { lightChecked: 0, severeChecked: 0, incapacitatingChecked: 0 },
    assets,
    spells,
    gear: sr6.gear.length > 0 ? [...sr6.gear] : ['Faux SIN', 'Commlink'],
    notes: sr6.notes,
    sourceInfo: `Converti depuis SR6 (${sr6.name})`,
  }

  return {
    character,
    logs,
    recreationBudget,
    bonusSkillPointsFromEdgeOrLuck,
  }
}

/**
 * Conversion complète Anarchy 1.0 (SRA) -> Anarchy 2.0 (guide officiel document(6).pdf)
 */
export function convertSRAToAnarchy2(sra: SRACharacterInput): ConversionResult {
  const logs: ConversionLogEntry[] = []
  const metaCfg = ANARCHY2_METATYPES[sra.metatype]

  const bonusNuyen = sra.karmaAccumulated * 1000
  const recreationBudget = {
    baseGanger: ANARCHY2_CREATION_BUDGETS.ganger.nuyen,
    baseRunner: ANARCHY2_CREATION_BUDGETS.runner.nuyen,
    basePrime: ANARCHY2_CREATION_BUDGETS.prime.nuyen,
    bonusNuyen,
    totalGanger: ANARCHY2_CREATION_BUDGETS.ganger.nuyen + bonusNuyen,
    totalRunner: ANARCHY2_CREATION_BUDGETS.runner.nuyen + bonusNuyen,
    totalPrime: ANARCHY2_CREATION_BUDGETS.prime.nuyen + bonusNuyen,
    formulaText: `1 000 ¥ × ${sra.karmaAccumulated} Karma SRA = +${bonusNuyen.toLocaleString('fr-FR')} ¥`,
  }

  const a = sra.attributes
  const finalAttrs: Record<AnarchyAttributeKey, number> = {
    FOR: Math.min(metaCfg.maxAttributes.FOR, mapAttributeScale(a.FOR)),
    AGI: Math.min(metaCfg.maxAttributes.AGI, mapAttributeScale(a.AGI)),
    VOL: Math.min(metaCfg.maxAttributes.VOL, mapAttributeScale(a.VOL)),
    LOG: Math.min(metaCfg.maxAttributes.LOG, mapAttributeScale(a.LOG)),
    CHA: Math.min(metaCfg.maxAttributes.CHA, mapAttributeScale(a.CHA)),
  }

  logs.push({
    step: 'Étape 1',
    title: 'Attributs SRA → Anarchy 2.0',
    sourceRef: 'Guide Conv. A2 p. 2',
    details: [
      `FOR ${a.FOR} → ${finalAttrs.FOR} | AGI ${a.AGI} → ${finalAttrs.AGI} | VOL ${a.VOL} → ${finalAttrs.VOL} | LOG ${a.LOG} → ${finalAttrs.LOG} | CHA ${a.CHA} → ${finalAttrs.CHA}`,
      `Points d’Anarchy (${sra.metatype}) : ${metaCfg.anarchyPoints}`,
    ],
  })

  const specCandidatesBySkill: Record<string, SpecCandidate[]> = {
    armes_distance: [
      { name: 'Armes de jet', score: getSRASkillScore(sra, ['projectiles'], ['jet']) },
      { name: 'Armes de trait', score: getSRASkillScore(sra, ['projectiles'], ['arc', 'arbalete']) },
      { name: 'Pistolets', score: getSRASkillScore(sra, ['armes a feu'], ['pistolet']) },
      { name: 'Mitraillettes', score: getSRASkillScore(sra, ['armes a feu'], ['mitraillette']) },
      { name: 'Fusils', score: getSRASkillScore(sra, ['armes a feu'], ['fusil', 'shotgun']) },
      { name: 'Lance-grenades', score: getSRASkillScore(sra, ['armes lourdes'], ['lance-grenade', 'grenade']) },
      { name: 'Armes lourdes', score: getSRASkillScore(sra, ['armes lourdes'], ['lourde', 'mitrailleuse', 'roquette']) },
      { name: 'Armes montées', score: getSRASkillScore(sra, ['armes de vehicule']) },
    ],
    athletisme: [
      { name: 'Course', score: getSRASkillScore(sra, ['athletisme'], ['course']) },
      { name: 'Escalade', score: getSRASkillScore(sra, ['athletisme'], ['escalade']) },
      { name: 'Natation', score: getSRASkillScore(sra, ['athletisme'], ['natation']) },
      {
        name: 'Parkour',
        score: Math.max(
          getSRASkillScore(sra, ['athletisme'], ['saut']),
          getSRASkillScore(sra, ['acrobaties'], ['gymnastique']),
        ),
        attributeOverride: 'AGI',
      },
      { name: 'Défense à distance', score: a.LOG, attributeOverride: 'AGI' },
    ],
    combat_rapproche: [
      { name: 'Mains nues', score: getSRASkillScore(sra, ['corps a corps'], ['mains nues']) },
      { name: 'Lames', score: getSRASkillScore(sra, ['corps a corps'], ['melee', 'lame']) },
      { name: 'Combat astral', score: getSRASkillScore(sra, ['combat astral']), attributeOverride: 'VOL' },
      { name: 'Défense', score: a.LOG },
    ],
    conjuration: [
      { name: 'Esprits (au choix)', score: getSRASkillScore(sra, ['conjuration'], ['invocation']) },
      { name: 'Bannissement', score: getSRASkillScore(sra, ['conjuration'], ['bannissement']) },
    ],
    electronique: [
      { name: 'Appareils personnels', score: getSRASkillScore(sra, ['electronique'], ['logiciel']) },
    ],
    furtivite: [
      { name: 'Discrétion physique', score: getSRASkillScore(sra, ['furtivite'], ['discretion', 'filature']) },
      { name: 'Escamotage', score: getSRASkillScore(sra, ['furtivite'], ['escamotage']) },
      {
        name: 'Crochetage',
        score: Math.max(
          getSRASkillScore(sra, ['furtivite'], ['crochetage']),
          getSRASkillScore(sra, ['electronique'], ['maglock', 'electronique']),
        ),
      },
    ],
    influence: [
      { name: 'Bluff', score: getSRASkillScore(sra, ['comedie'], ['escroquerie']) },
      { name: 'Étiquette', score: getSRASkillScore(sra, ['etiquette']) },
      { name: 'Imposture', score: getSRASkillScore(sra, ['comedie'], ['deguisement', 'imposture']) },
      { name: 'Négociation', score: getSRASkillScore(sra, ['negociation']) },
      { name: 'Intimidation', score: getSRASkillScore(sra, ['intimidation']) },
    ],
    ingenierie: [
      { name: 'Armes contrôlées à distance', score: getSRASkillScore(sra, ['armes de vehicule']) },
      { name: 'C&R appareils électroniques', score: getSRASkillScore(sra, ['electronique'], ['reparation', 'cyberdeck']) },
      { name: 'C&R véhicules', score: getSRASkillScore(sra, ['ingenierie'], ['vehicule']) },
      { name: 'C&R drones', score: getSRASkillScore(sra, ['ingenierie'], ['drone']) },
      { name: 'C&R implants cybernétiques', score: getSRASkillScore(sra, ['biotech'], ['cybertechnologie']) },
      { name: 'Explosifs', score: getSRASkillScore(sra, ['ingenierie'], ['explosif']) },
    ],
    perception: [
      { name: 'Physique', score: Math.max(a.VOL, getSRASkillScore(sra, ['pistage'])) },
      { name: 'Sociale', score: a.VOL },
      { name: 'Astrale', score: a.VOL },
      { name: 'Matricielle', score: Math.max(a.VOL, getSRASkillScore(sra, ['pistage'], ['matriciel'])) },
    ],
    pilotage: [
      { name: 'Motos', score: getSRASkillScore(sra, ['vehicules terrestres'], ['moto']) },
      { name: 'Voitures', score: getSRASkillScore(sra, ['vehicules terrestres'], ['voiture']) },
      { name: 'Véhicules aquatiques', score: getSRASkillScore(sra, ['vehicules divers'], ['bateau']) },
      { name: 'Véhicules volants', score: getSRASkillScore(sra, ['vehicules divers'], ['avion']) },
    ],
    piratage: [
      { name: 'Backdoor', score: getSRASkillScore(sra, ['hacking'], ['piratage']) },
      { name: 'Cybercombat', score: getSRASkillScore(sra, ['hacking'], ['cybercombat']), attributeOverride: 'VOL' },
    ],
    sorcellerie: [
      { name: 'Sorts (au choix)', score: getSRASkillScore(sra, ['sorcellerie'], ['lancement']) },
      { name: 'Contresort', score: getSRASkillScore(sra, ['sorcellerie'], ['contresort']) },
    ],
    survie: [
      { name: 'Survie en milieu hostile', score: getSRASkillScore(sra, ['survie'], ['nature']) },
      { name: 'Orientation', score: getSRASkillScore(sra, ['survie'], ['orientation']) },
      { name: 'Premiers soins', score: getSRASkillScore(sra, ['biotech'], ['premiers soins']) },
      { name: 'Dressage', score: getSRASkillScore(sra, ['animaux']) },
      { name: 'Sang-froid', score: a.CHA, attributeOverride: 'VOL' },
    ],
  }

  const skillDetails: string[] = []
  const anarchySkills: AnarchySkill[] = ANARCHY2_SKILL_TEMPLATES.filter((t) => !t.optional).map(
    (tpl) => {
      if (tpl.id === 'reseau') {
        const rating = Math.min(8, Math.max(1, a.CHA - 2))
        skillDetails.push(`Réseau : ${rating}`)
        return {
          id: tpl.id,
          name: tpl.name,
          defaultAttribute: tpl.defaultAttribute,
          rating,
          specializations: [],
        }
      }
      const res = resolveAnarchySkillFromCandidates(specCandidatesBySkill[tpl.id] || [])
      if (res.rating > 0 || res.specializations.length > 0) {
        skillDetails.push(
          `${tpl.name} : ${res.rating}${
            res.specializations.length ? ` [${res.specializations.map((s) => s.name).join(', ')}]` : ''
          }`,
        )
      }
      return {
        id: tpl.id,
        name: tpl.name,
        defaultAttribute: tpl.defaultAttribute,
        rating: res.rating,
        specializations: res.specializations,
      }
    },
  )

  const bonusSkillPointsFromEdgeOrLuck = Math.max(0, a.CHANCE - 3)
  logs.push({
    step: 'Étape 2',
    title: 'Compétences SRA → Anarchy 2.0',
    sourceRef: 'Guide Conv. A2 p. 2–6',
    details: [
      ...skillDetails,
      ...(bonusSkillPointsFromEdgeOrLuck > 0
        ? [`Bonus de Chance SRA (${a.CHANCE} > 3) : +${bonusSkillPointsFromEdgeOrLuck} point(s) de compétence libre(s).`]
        : []),
    ],
  })

  const armorRating = convertSRAArmorToAnarchy2(sra.armorBoxes)
  const armors: AnarchyArmor[] =
    armorRating > 0
      ? [{ id: uid('arm'), name: `Armure SRA (${sra.armorBoxes} cases)`, rating: armorRating }]
      : []

  const assets: AnarchyAsset[] = []
  if (sra.cyberdeck && sra.cyberdeck.name.trim()) {
    const deck = convertSRACyberdeck({
      firewall: sra.cyberdeck.firewall,
      cyberjackFirewall: sra.cyberdeck.cyberjackFirewall,
      conditionBoxes: sra.cyberdeck.conditionBoxes,
      originalLogic: a.LOG,
      matrixDamageBonus: sra.cyberdeck.matrixDamageBonus,
    })
    assets.push({
      id: uid('asset'),
      name: sra.cyberdeck.name,
      category: 'cyberdeck',
      level: deck.firewall + deck.attack,
      costNuyen: (deck.firewall + deck.attack) * 5000,
      essenceCost: 0,
      description: `Firewall ${deck.firewall} – Attaque ${deck.attack}${
        deck.extraLightWounds ? `, +${deck.extraLightWounds} case légère` : ''
      }${deck.extraSevereWounds ? `, +${deck.extraSevereWounds} case grave` : ''}.`,
    })
    logs.push({
      step: 'Étape 7',
      title: 'Cyberdeck SRA',
      sourceRef: 'Guide Conv. A2 p. 7',
      details: [
        `${sra.cyberdeck.name} : Firewall ${deck.firewall}, Attaque ${deck.attack} (LOG ${a.LOG}/2 + bonus ${sra.cyberdeck.matrixDamageBonus}).`,
      ],
    })
  }

  const freeContactRRs = Math.floor(sra.contacts.length / 2)
  sra.contacts.forEach((ct, idx) => {
    const getsRR = idx < freeContactRRs
    assets.push({
      id: uid('asset'),
      name: ct.name,
      category: 'contact',
      level: getsRR ? 2 : 0,
      costNuyen: 0,
      essenceCost: 0,
      description: `${ct.description || 'Contact SRA'}${getsRR ? ' — RR 1 Réseau (spécialisation au choix)' : ''}`,
      rrBonuses: getsRR ? [{ skillId: 'reseau', specialization: 'La rue', value: 1 }] : undefined,
    })
  })

  logs.push({
    step: 'Étapes 5–11',
    title: 'Armure & Contacts SRA',
    sourceRef: 'Guide Conv. A2 p. 6, 8',
    details: [
      `Armure : ${sra.armorBoxes} cases SRA → Armure ${armorRating} Anarchy 2.0.`,
      `${sra.contacts.length} contact(s) repris (${freeContactRRs} RR 1 Réseau offerte(s) par tranche de 2 contacts).`,
    ],
  })

  const character: Anarchy2Character = {
    id: uid('a2'),
    edition: 'anarchy2',
    updatedAt: new Date().toISOString(),
    name: sra.name || 'Runner SRA converti',
    metatype: sra.metatype,
    archetype: sra.archetype,
    awakenedType: 'mundane',
    nuyen: 0,
    keywords: [
      sra.metatype,
      'Origine / Quartier',
      sra.archetype || 'Shadowrunner',
      'Train de vie',
      'Mot-clé au choix',
    ],
    dispositions: ['Comportement issu de SRA'],
    cues: ['« Réplique issue de SRA »'],
    attributes: finalAttrs,
    anarchyPointsMax: metaCfg.anarchyPoints,
    anarchyPointsCurrent: metaCfg.anarchyPoints,
    skills: anarchySkills,
    knowledge: [],
    weapons: [
      { id: uid('wpn'), name: 'Mains nues', category: 'Contact', damage: 'F', ranges: '[OK/–/–/–]' },
    ],
    armors,
    wounds: { lightChecked: 0, severeChecked: 0, incapacitatingChecked: 0 },
    assets,
    spells: [],
    gear: ['Faux SIN', 'Commlink'],
    notes: [sra.ampsNotes, sra.weaponsNotes, sra.spellsNotes].filter(Boolean).join('\n\n'),
    sourceInfo: `Converti depuis SRA (${sra.name})`,
  }

  return {
    character,
    logs,
    recreationBudget,
    bonusSkillPointsFromEdgeOrLuck,
  }
}
