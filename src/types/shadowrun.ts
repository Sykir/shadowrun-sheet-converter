export type Metatype = 'Humain' | 'Elfe' | 'Nain' | 'Ork' | 'Troll'

export type Edition = 'sr6' | 'anarchy2'

export type ArchetypeProfile =
  | 'general'
  | 'street_sam'
  | 'mage'
  | 'adept'
  | 'decker'
  | 'technomancer'
  | 'rigger'
  | 'face'

export type AnarchyAttributeKey = 'FOR' | 'AGI' | 'VOL' | 'LOG' | 'CHA'

export type SR6AttributeKey =
  | 'CON'
  | 'AGI'
  | 'REA'
  | 'FOR'
  | 'VOL'
  | 'LOG'
  | 'INT'
  | 'CHA'
  | 'ATOUT'
  | 'MAG'
  | 'RES'

export interface SR6Skill {
  id: string
  name: string
  attribute: Exclude<SR6AttributeKey, 'ATOUT'>
  rating: number
  specialization?: string
  expertise?: boolean | string
}

export interface SR6Weapon {
  id: string
  name: string
  category: string
  damage: string
  attackRatings: string // ex: "10/10/8/-/-"
  modes?: string
  ammo?: string
  notes?: string
}

export interface SR6Armor {
  id: string
  name: string
  defenseRating: number // Score défensif (+1, +2, +3...)
  notes?: string
}

export interface SR6Quality {
  id: string
  name: string
  type: 'avantage' | 'defaut'
  description: string
}

export interface SR6Augmentation {
  id: string
  name: string
  type: 'cyberware' | 'bioware'
  essenceCost: number
  rating?: number
  notes?: string
}

export interface SR6SpellOrPower {
  id: string
  name: string
  category: 'sort' | 'pouvoir_adepte' | 'forme_complexe'
  notes?: string
}

export interface SR6Contact {
  id: string
  name: string
  archetype: string
  connection: number // Réseau
  loyalty: number // Loyauté
  notes?: string
}

export interface SR6Character {
  id: string
  edition: 'sr6'
  updatedAt: string
  name: string
  alias?: string
  metatype: Metatype
  archetype: string
  displayProfile?: ArchetypeProfile
  awakenedType: 'mundane' | 'mage' | 'adept' | 'mystic_adept' | 'technomancer'
  karmaTotal: number
  karmaAvailable: number
  nuyen: number
  reputation: number
  heat: number
  attributes: {
    CON: number
    AGI: number
    REA: number
    FOR: number
    VOL: number
    LOG: number
    INT: number
    CHA: number
    ATOUT: number
    MAG: number
    RES: number
  }
  currentEdge: number
  physicalDamage: number
  stunDamage: number
  skills: SR6Skill[]
  knowledgeSkills: string[]
  languages: string[]
  qualities: SR6Quality[]
  weapons: SR6Weapon[]
  armors: SR6Armor[]
  augmentations: SR6Augmentation[]
  spellsAndPowers: SR6SpellOrPower[]
  contacts: SR6Contact[]
  gear: string[]
  notes: string
}

// ---------- ANARCHY 2.0 ----------

export type AnarchyAssetCategory =
  | 'trait'
  | 'eveille'
  | 'emerge'
  | 'pouvoir'
  | 'cyberware'
  | 'bioware'
  | 'arme'
  | 'armure'
  | 'cyberdeck'
  | 'vehicule'
  | 'drone'
  | 'equipement'
  | 'contact'
  | 'drogue'
  | 'focus'

export interface AnarchyRRBonus {
  skillId?: string // ex: 'armes_distance', 'influence', etc.
  specialization?: string // ex: 'Pistolets', 'Étiquette'
  attribute?: AnarchyAttributeKey // ex: 'CHA', 'LOG'
  value: number // 1, 2, 3
  conditional?: boolean // ex: "(1)" pour Première impression
}

export interface AnarchyAsset {
  id: string
  name: string
  category: AnarchyAssetCategory
  level: number
  costNuyen: number
  essenceCost: number // positif, ex: 1 ou 0.5 (soustrait de 6)
  description: string
  sourceRef?: string
  rrBonuses?: AnarchyRRBonus[]
  extraLightWound?: number
  extraSevereWound?: number
  armorBonus?: number
  matrixArmorBonus?: number
}

export type SR6SourceBook = 'sr6_core' | 'feu_nourri' | 'bazar_hexagone'

export type SR6CatalogSection =
  | 'traits'
  | 'armes'
  | 'mods_armes'
  | 'munitions'
  | 'armures'
  | 'augmentations'
  | 'magie'
  | 'matrice'
  | 'rigging'
  | 'arts_martiaux'
  | 'equipement'

export interface SR6CatalogItem {
  id: string
  name: string
  nameEn?: string
  section: SR6CatalogSection
  book?: SR6SourceBook
  subCategory?: string
  costNuyen?: number
  karmaCost?: number
  availability?: string
  // Traits
  qualityType?: 'avantage' | 'defaut'
  // Armes
  weaponCategory?: string
  damage?: string
  attackRatings?: string
  modes?: string
  ammo?: string
  // Armures
  defenseRating?: number
  capacity?: string
  // Augmentations
  augType?: 'cyberware' | 'bioware'
  essenceCost?: number
  // Magie / Résonance
  spellCategory?: 'sort' | 'pouvoir_adepte' | 'forme_complexe'
  effect: string
  effectEn?: string
  sourceRef: string
}

export interface AnarchySpecialization {
  id: string
  name: string
  attributeOverride?: AnarchyAttributeKey
  bonus?: number // +2 par défaut
}

export interface AnarchySkill {
  id: string
  name: string
  defaultAttribute: AnarchyAttributeKey
  rating: number // 0 = non entraînée (attribut seul)
  specializations: AnarchySpecialization[]
  optional?: boolean // Technomancie, Enchantement
}

export interface AnarchyWeapon {
  id: string
  name: string
  category: string
  damage: string // ex: "5", "F+1", "F+2"
  ranges: string // ex: "[OK/OK/Dés/–]"
  notes?: string
}

export interface AnarchyArmor {
  id: string
  name: string
  rating: number // 0 à 6
  notes?: string
}

export interface AnarchySpell {
  id: string
  name: string
  kind: 'sort' | 'forme_complexe'
  type: string // ex: "Combat (direct, I)" ou "M"
  threshold: string // ex: "0", "Vol + Cha", "Firewall"
  effect: string
}

export interface AnarchyWounds {
  lightChecked: number
  severeChecked: number
  incapacitatingChecked: number
}

export interface Anarchy2Character {
  id: string
  edition: 'anarchy2'
  updatedAt: string
  name: string
  metatype: Metatype
  archetype: string
  displayProfile?: ArchetypeProfile
  awakenedType: 'mundane' | 'eveille' | 'emerge'
  nuyen: number
  keywords: string[] // 5 mots-clés
  cues: string[] // Répliques
  dispositions: string[] // Comportements
  attributes: {
    FOR: number
    AGI: number
    VOL: number
    LOG: number
    CHA: number
  }
  anarchyPointsMax: number
  anarchyPointsCurrent: number
  skills: AnarchySkill[]
  knowledge: string[]
  weapons: AnarchyWeapon[]
  armors: AnarchyArmor[]
  wounds: AnarchyWounds
  assets: AnarchyAsset[]
  spells: AnarchySpell[]
  gear: string[]
  notes: string
  sourceInfo?: string
}

// ---------- ANARCHY 1.0 (SRA) INPUT POUR CONVERSION ----------

export interface SRACharacterInput {
  name: string
  metatype: Metatype
  archetype: string
  karmaAccumulated: number
  attributes: {
    FOR: number
    AGI: number
    VOL: number
    LOG: number
    CHA: number
    CHANCE: number
  }
  skills: Array<{
    name: string
    rating: number
    specializations: string[]
  }>
  armorBoxes: number // 0, 3, 6, 9, 12, 15
  cyberdeck?: {
    name: string
    firewall: number
    cyberjackFirewall: number
    conditionBoxes: number
    matrixDamageBonus: number
  }
  contacts: Array<{ name: string; description: string }>
  ampsNotes: string
  weaponsNotes: string
  spellsNotes: string
}

export type CharacterSheet = SR6Character | Anarchy2Character

// ---------- CONVERSION ----------

export interface ConversionLogEntry {
  step: string
  title: string
  sourceRef?: string
  details: string[]
  warnings?: string[]
}

export interface ConversionResult {
  character: Anarchy2Character
  logs: ConversionLogEntry[]
  recreationBudget: {
    baseGanger: number
    baseRunner: number
    basePrime: number
    bonusNuyen: number
    totalGanger: number
    totalRunner: number
    totalPrime: number
    formulaText: string
  }
  bonusSkillPointsFromEdgeOrLuck: number
}

// ---------- CATALOGUE ----------

export interface CatalogItem {
  id: string
  name: string
  nameEn?: string
  section:
    | 'traits'
    | 'armes'
    | 'armures'
    | 'materiel'
    | 'cyberdecks'
    | 'drogues'
    | 'cyberware'
    | 'bioware'
    | 'medtech'
    | 'esprits_mentors'
    | 'sorts'
    | 'focus'
    | 'pouvoirs_adepte'
    | 'formes_complexes'
    | 'vehicules_drones'
  assetCategory: AnarchyAssetCategory
  level: number
  costNuyen: number
  essenceCost?: number
  damage?: string
  ranges?: string
  armorRating?: number
  spellType?: string
  spellThreshold?: string
  effect: string
  effectEn?: string
  sourceRef: string
  rrBonuses?: AnarchyRRBonus[]
  extraLightWound?: number
  extraSevereWound?: number
  armorBonus?: number
  matrixArmorBonus?: number
}

// ---------- LANCEUR DE DÉS ----------

export interface AnarchyRollResult {
  mode: 'anarchy2'
  timestamp: string
  label: string
  totalDice: number
  riskDice: number
  rrApplied: number
  effectiveRiskDice: number
  normalDice: number
  advantage: 'normal' | 'avantage' | 'desavantage'
  thresholdText: string
  normalRolls: number[]
  riskRolls: number[]
  successes: number
  complications: number
  complicationSeverity: 'aucune' | 'mineure' | 'critique' | 'desastre'
}

export interface SR6RollResult {
  mode: 'sr6'
  timestamp: string
  label: string
  pool: number
  ruleOfSix: boolean
  rolls: number[]
  explodedRolls: number[]
  hits: number
  ones: number
  glitch: boolean
  criticalGlitch: boolean
}

export type DiceRollResult = AnarchyRollResult | SR6RollResult
