import type {
  AnarchyAttributeKey,
  AnarchySkill,
  Metatype,
  SR6AttributeKey,
  SR6Skill,
} from '../types/shadowrun'

export const METATYPES: Metatype[] = ['Humain', 'Elfe', 'Nain', 'Ork', 'Troll']

export interface MetatypeAnarchy2Config {
  metatype: Metatype
  anarchyPoints: number
  maxAttributes: Record<AnarchyAttributeKey, number>
  innateTraits: string[]
}

export const ANARCHY2_METATYPES: Record<Metatype, MetatypeAnarchy2Config> = {
  Humain: {
    metatype: 'Humain',
    anarchyPoints: 4,
    maxAttributes: { FOR: 4, AGI: 4, VOL: 4, LOG: 4, CHA: 4 },
    innateTraits: ['+1 point d’Anarchy (4 au lieu de 3)'],
  },
  Elfe: {
    metatype: 'Elfe',
    anarchyPoints: 3,
    maxAttributes: { FOR: 4, AGI: 5, VOL: 4, LOG: 4, CHA: 5 },
    innateTraits: ['Vision nocturne naturelle'],
  },
  Nain: {
    metatype: 'Nain',
    anarchyPoints: 3,
    maxAttributes: { FOR: 5, AGI: 4, VOL: 5, LOG: 4, CHA: 4 },
    innateTraits: ['Vision thermographique', 'Résistance naturelle aux toxines'],
  },
  Ork: {
    metatype: 'Ork',
    anarchyPoints: 3,
    maxAttributes: { FOR: 5, AGI: 4, VOL: 4, LOG: 4, CHA: 4 },
    innateTraits: ['Vision nocturne naturelle'],
  },
  Troll: {
    metatype: 'Troll',
    anarchyPoints: 3,
    maxAttributes: { FOR: 6, AGI: 4, VOL: 4, LOG: 3, CHA: 3 },
    innateTraits: ['Vision thermographique', 'Dépôts dermiques (+1 Armure)', 'Allonge'],
  },
}

export const ANARCHY2_CREATION_BUDGETS = {
  ganger: { label: 'Ganger / Rue', nuyen: 300_000, skillCap: 4 },
  runner: { label: 'Runner (Standard)', nuyen: 375_000, skillCap: 6 },
  prime: { label: 'Prime Runner (Élite)', nuyen: 450_000, skillCap: 8 },
} as const

export const DIFFICULTY_TABLE = [
  { label: 'Très facile / Triviale', sr6: '1', sra: '4 dés', anarchy2: '1' },
  { label: 'Facile', sr6: '2', sra: '6 dés', anarchy2: '2' },
  { label: 'Normale', sr6: '3', sra: '8 dés', anarchy2: '3' },
  { label: 'Assez difficile', sr6: '4', sra: 'N/A', anarchy2: '4' },
  { label: 'Difficile', sr6: '5', sra: '10 dés', anarchy2: '5' },
  { label: 'Très difficile', sr6: '6', sra: '12 dés', anarchy2: '6–7' },
  { label: 'Extrêmement difficile', sr6: '7', sra: 'N/A', anarchy2: '8+' },
] as const

export const ANARCHY2_SKILL_TEMPLATES: Array<{
  id: string
  name: string
  defaultAttribute: AnarchyAttributeKey
  commonSpecializations: Array<{ name: string; attributeOverride?: AnarchyAttributeKey }>
  optional?: boolean
}> = [
  {
    id: 'athletisme',
    name: 'Athlétisme',
    defaultAttribute: 'FOR',
    commonSpecializations: [
      { name: 'Course' },
      { name: 'Escalade' },
      { name: 'Natation' },
      { name: 'Parkour', attributeOverride: 'AGI' },
      { name: 'Défense à distance', attributeOverride: 'AGI' },
    ],
  },
  {
    id: 'furtivite',
    name: 'Furtivité',
    defaultAttribute: 'AGI',
    commonSpecializations: [
      { name: 'Discrétion physique' },
      { name: 'Discrétion astrale' },
      { name: 'Discrétion matricielle', attributeOverride: 'LOG' },
      { name: 'Escamotage' },
      { name: 'Crochetage' },
    ],
  },
  {
    id: 'perception',
    name: 'Perception',
    defaultAttribute: 'LOG',
    commonSpecializations: [
      { name: 'Physique' },
      { name: 'Sociale' },
      { name: 'Astrale' },
      { name: 'Matricielle' },
    ],
  },
  {
    id: 'pilotage',
    name: 'Pilotage',
    defaultAttribute: 'AGI',
    commonSpecializations: [
      { name: 'Motos' },
      { name: 'Voitures' },
      { name: 'Camions' },
      { name: 'Véhicules aquatiques' },
      { name: 'Véhicules volants' },
      { name: 'Drones terrestres' },
      { name: 'Drones aquatiques' },
      { name: 'Drones volants' },
    ],
  },
  {
    id: 'survie',
    name: 'Survie',
    defaultAttribute: 'LOG',
    commonSpecializations: [
      { name: 'Survie en milieu hostile' },
      { name: 'Orientation' },
      { name: 'Premiers soins' },
      { name: 'Dressage' },
      { name: 'Sang-froid', attributeOverride: 'VOL' },
    ],
  },
  {
    id: 'armes_distance',
    name: 'Armes à distance',
    defaultAttribute: 'AGI',
    commonSpecializations: [
      { name: 'Armes de jet' },
      { name: 'Armes de trait' },
      { name: 'Pistolets' },
      { name: 'Mitraillettes' },
      { name: 'Fusils' },
      { name: 'Lance-grenades' },
      { name: 'Armes lourdes' },
      { name: 'Armes montées' },
    ],
  },
  {
    id: 'combat_rapproche',
    name: 'Combat rapproché',
    defaultAttribute: 'AGI',
    commonSpecializations: [
      { name: 'Mains nues' },
      { name: 'Lames' },
      { name: 'Armes contondantes' },
      { name: 'Combat astral', attributeOverride: 'VOL' },
      { name: 'Armes à feu au contact' },
      { name: 'Défense' },
    ],
  },
  {
    id: 'electronique',
    name: 'Électronique',
    defaultAttribute: 'LOG',
    commonSpecializations: [
      { name: 'Appareils personnels' },
      { name: 'Protection matricielle' },
      { name: 'Recherches matricielles' },
    ],
  },
  {
    id: 'piratage',
    name: 'Piratage',
    defaultAttribute: 'LOG',
    commonSpecializations: [
      { name: 'Backdoor' },
      { name: 'Force brute' },
      { name: 'Cybercombat', attributeOverride: 'VOL' },
    ],
  },
  {
    id: 'ingenierie',
    name: 'Ingénierie',
    defaultAttribute: 'LOG',
    commonSpecializations: [
      { name: 'Armes contrôlées à distance' },
      { name: 'C&R appareils électroniques' },
      { name: 'C&R véhicules' },
      { name: 'C&R drones' },
      { name: 'C&R engins mécaniques' },
      { name: 'C&R implants cybernétiques' },
      { name: 'Explosifs' },
      { name: 'Guerre électronique' },
    ],
  },
  {
    id: 'influence',
    name: 'Influence',
    defaultAttribute: 'CHA',
    commonSpecializations: [
      { name: 'Bluff' },
      { name: 'Étiquette' },
      { name: 'Imposture' },
      { name: 'Négociation' },
      { name: 'Intimidation' },
    ],
  },
  {
    id: 'reseau',
    name: 'Réseau',
    defaultAttribute: 'CHA',
    commonSpecializations: [
      { name: 'La rue' },
      { name: 'Corpo' },
      { name: 'Criminel' },
      { name: 'Gouvernemental' },
      { name: 'Ingénierie' },
      { name: 'Matrice' },
      { name: 'Magie' },
    ],
  },
  {
    id: 'sorcellerie',
    name: 'Sorcellerie',
    defaultAttribute: 'VOL',
    commonSpecializations: [
      { name: 'Sorts de combat' },
      { name: 'Sorts de détection' },
      { name: 'Sorts de santé' },
      { name: 'Sorts d’illusion' },
      { name: 'Sorts de manipulation' },
      { name: 'Contresort' },
    ],
  },
  {
    id: 'conjuration',
    name: 'Conjuration',
    defaultAttribute: 'CHA',
    commonSpecializations: [
      { name: 'Esprits de l’air' },
      { name: 'Esprits des bêtes' },
      { name: 'Esprits de l’eau' },
      { name: 'Esprits du feu' },
      { name: 'Esprits de la terre' },
      { name: 'Esprits des aînés' },
      { name: 'Bannissement' },
    ],
  },
  {
    id: 'technomancie',
    name: 'Technomancie',
    defaultAttribute: 'LOG',
    optional: true,
    commonSpecializations: [
      { name: 'Formes complexes' },
      { name: 'Compilation' },
      { name: 'Décompilation' },
    ],
  },
  {
    id: 'enchantement',
    name: 'Enchantement',
    defaultAttribute: 'VOL',
    optional: true,
    commonSpecializations: [
      { name: 'Alchimie' },
      { name: 'Dissipation' },
    ],
  },
]

export const SR6_SKILL_ATTRIBUTES: Array<Exclude<SR6AttributeKey, 'ATOUT'>> = [
  'CON',
  'AGI',
  'REA',
  'FOR',
  'VOL',
  'LOG',
  'INT',
  'CHA',
  'MAG',
  'RES',
]

export interface SR6SkillTemplate {
  id: string
  name: string
  attribute: Exclude<SR6AttributeKey, 'ATOUT'>
  secondaryAttributes?: Array<Exclude<SR6AttributeKey, 'ATOUT'>>
  specializations: string[]
}

export const SR6_SKILL_TEMPLATES: SR6SkillTemplate[] = [
  {
    id: 'armes_a_feu',
    name: 'Armes à feu',
    attribute: 'AGI',
    specializations: [
      'Canons d’assaut',
      'Fusils',
      'Mitraillettes',
      'Mitrailleuses',
      'Pistolets automatiques',
      'Pistolets de poche',
      'Pistolets légers',
      'Pistolets lourds',
      'Shotguns',
      'Tasers',
    ],
  },
  {
    id: 'armes_exotiques',
    name: 'Armes exotiques',
    attribute: 'AGI',
    specializations: [
      'Arbalètes',
      'Arcs',
      'Armes de jet',
      'Fouets monofilament',
      'Sarbacanes',
      'Autre arme exotique',
    ],
  },
  {
    id: 'astral',
    name: 'Astral',
    attribute: 'INT',
    secondaryAttributes: ['VOL'],
    specializations: [
      'Combat astral',
      'États émotionnels',
      'Signatures astrales',
      'Types d’esprit',
    ],
  },
  {
    id: 'athletisme',
    name: 'Athlétisme',
    attribute: 'AGI',
    secondaryAttributes: ['FOR'],
    specializations: [
      'Archerie',
      'Escalade',
      'Gymnastique',
      'Lancer',
      'Natation',
      'Saut',
      'Sprint',
      'Vol',
    ],
  },
  {
    id: 'biotech',
    name: 'Biotech',
    attribute: 'LOG',
    secondaryAttributes: ['INT'],
    specializations: [
      'Biotechnologie',
      'Cybertechnologie',
      'Médecine',
      'Premiers soins',
    ],
  },
  {
    id: 'combat_rapproche',
    name: 'Combat rapproché',
    attribute: 'AGI',
    specializations: [
      'Armes contondantes',
      'Armes tranchantes',
      'Combat à mains nues',
    ],
  },
  {
    id: 'conjuration',
    name: 'Conjuration',
    attribute: 'MAG',
    specializations: ['Bannissement', 'Invocation'],
  },
  {
    id: 'electronique',
    name: 'Électronique',
    attribute: 'LOG',
    secondaryAttributes: ['INT'],
    specializations: ['Informatique', 'Logiciels', 'Matériel électronique'],
  },
  {
    id: 'enchantement',
    name: 'Enchantement',
    attribute: 'MAG',
    specializations: ['Alchimie', 'Création d’artefact', 'Désenchantement'],
  },
  {
    id: 'escroquerie',
    name: 'Escroquerie',
    attribute: 'CHA',
    specializations: ['Comédie', 'Déguisement', 'Imposture', 'Représentation'],
  },
  {
    id: 'furtivite',
    name: 'Furtivité',
    attribute: 'AGI',
    specializations: ['Camouflage', 'Discrétion', 'Escamotage'],
  },
  {
    id: 'influence',
    name: 'Influence',
    attribute: 'CHA',
    secondaryAttributes: ['LOG'],
    specializations: [
      'Enseignement',
      'Étiquette',
      'Intimidation',
      'Leadership',
      'Négociation',
    ],
  },
  {
    id: 'ingenierie',
    name: 'Ingénierie',
    attribute: 'LOG',
    secondaryAttributes: ['INT', 'AGI'],
    specializations: [
      'Armes de véhicule',
      'Armurerie',
      'Crochetage',
      'Démolition',
      'Mécanique aéronautique',
      'Mécanique automobile',
      'Mécanique industrielle',
      'Mécanique nautique',
    ],
  },
  {
    id: 'perception',
    name: 'Perception',
    attribute: 'INT',
    secondaryAttributes: ['LOG'],
    specializations: [
      'Auditive',
      'Tactile',
      'Visuelle',
      'Déserts',
      'Forêts',
      'Milieux urbains',
    ],
  },
  {
    id: 'pilotage',
    name: 'Pilotage',
    attribute: 'REA',
    specializations: [
      'Véhicules aériens',
      'Véhicules aquatiques',
      'Véhicules terrestres',
    ],
  },
  {
    id: 'piratage',
    name: 'Piratage',
    attribute: 'LOG',
    specializations: ['Cybercombat', 'Guerre électronique', 'Hacking'],
  },
  {
    id: 'plein_air',
    name: 'Plein air',
    attribute: 'INT',
    specializations: [
      'Orientation',
      'Pistage',
      'Survie',
      'Déserts',
      'Forêts',
      'Milieux urbains',
    ],
  },
  {
    id: 'sorcellerie',
    name: 'Sorcellerie',
    attribute: 'MAG',
    specializations: ['Contresort', 'Lancement de sorts', 'Magie rituelle'],
  },
  {
    id: 'technomancie',
    name: 'Technomancie',
    attribute: 'RES',
    specializations: ['Compilation', 'Décompilation', 'Inscription'],
  },
]

export function createDefaultAnarchy2Skills(includeOptional = false): AnarchySkill[] {
  return ANARCHY2_SKILL_TEMPLATES.filter((t) => includeOptional || !t.optional).map((t) => ({
    id: t.id,
    name: t.name,
    defaultAttribute: t.defaultAttribute,
    rating: 0,
    specializations: [],
    optional: t.optional,
  }))
}

export function createDefaultSR6Skills(): SR6Skill[] {
  return SR6_SKILL_TEMPLATES.map((t) => ({
    id: t.id,
    name: t.name,
    attribute: t.attribute,
    rating: 0,
  }))
}
