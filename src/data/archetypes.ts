import type {
  Anarchy2Character,
  AnarchyAsset,
  ArchetypeProfile,
  SR6Character,
} from '../types/shadowrun'
import { createDefaultAnarchy2Skills } from './rules'

export interface ArchetypeMeta {
  id: ArchetypeProfile
  labelFr: string
  labelEn: string
  taglineFr: string
  taglineEn: string
  accent: 'amber' | 'fuchsia' | 'cyan' | 'violet' | 'emerald' | 'rose'
  prioritySkillsA2: string[]
  prioritySkillsSR6: string[]
  sourceRef: string
}

export const ARCHETYPE_PROFILES: ArchetypeMeta[] = [
  {
    id: 'general',
    labelFr: 'Polyvalent',
    labelEn: 'General',
    taglineFr: 'Affichage standard équilibré',
    taglineEn: 'Balanced standard layout',
    accent: 'amber',
    prioritySkillsA2: [],
    prioritySkillsSR6: [],
    sourceRef: 'SRA2 · Livre de base',
  },
  {
    id: 'street_sam',
    labelFr: 'Street Sam',
    labelEn: 'Street Sam',
    taglineFr: 'Combat, armes, armures & cyberware',
    taglineEn: 'Combat, weapons, armor & cyberware',
    accent: 'rose',
    prioritySkillsA2: ['armes_distance', 'combat_rapproche', 'athletisme', 'survie'],
    prioritySkillsSR6: ['armes_a_feu', 'combat_rapproche', 'athletisme', 'perception'],
    sourceRef: 'SRA2 p. 142–159',
  },
  {
    id: 'mage',
    labelFr: 'Mage / Chamane',
    labelEn: 'Mage / Shaman',
    taglineFr: 'Sorcellerie, conjuration, esprits & focus',
    taglineEn: 'Sorcery, conjuring, spirits & foci',
    accent: 'violet',
    prioritySkillsA2: ['sorcellerie', 'conjuration', 'combat_rapproche', 'perception', 'furtivite'],
    prioritySkillsSR6: ['sorcellerie', 'conjuration', 'astral', 'perception'],
    sourceRef: 'SRA2 p. 174–189',
  },
  {
    id: 'adept',
    labelFr: 'Adepte',
    labelEn: 'Adept',
    taglineFr: 'Pouvoirs d’adepte, réflexes & maîtrise physique',
    taglineEn: 'Adept powers, reflexes & physical mastery',
    accent: 'emerald',
    prioritySkillsA2: ['combat_rapproche', 'armes_distance', 'athletisme', 'furtivite', 'perception'],
    prioritySkillsSR6: ['combat_rapproche', 'armes_a_feu', 'athletisme', 'furtivite', 'perception'],
    sourceRef: 'SRA2 p. 191',
  },
  {
    id: 'decker',
    labelFr: 'Decker',
    labelEn: 'Decker',
    taglineFr: 'Cyberdeck, Matrice, piratage & DIEU',
    taglineEn: 'Cyberdeck, Matrix, cracking & GOD',
    accent: 'cyan',
    prioritySkillsA2: ['piratage', 'electronique', 'furtivite', 'perception'],
    prioritySkillsSR6: ['piratage', 'electronique', 'furtivite', 'perception'],
    sourceRef: 'SRA2 p. 210',
  },
  {
    id: 'technomancer',
    labelFr: 'Technomancien',
    labelEn: 'Technomancer',
    taglineFr: 'Résonance, formes complexes & sprites',
    taglineEn: 'Resonance, complex forms & sprites',
    accent: 'cyan',
    prioritySkillsA2: ['technomancie', 'piratage', 'electronique', 'furtivite'],
    prioritySkillsSR6: ['technomancie', 'piratage', 'electronique', 'perception'],
    sourceRef: 'Guide Conv. A2 p. 9–11',
  },
  {
    id: 'rigger',
    labelFr: 'Rigger',
    labelEn: 'Rigger',
    taglineFr: 'CCR, CCV, véhicules & essaims de drones',
    taglineEn: 'RCC, Control Rig, vehicles & drone swarms',
    accent: 'amber',
    prioritySkillsA2: ['pilotage', 'ingenierie', 'perception', 'electronique'],
    prioritySkillsSR6: ['pilotage', 'ingenierie', 'electronique', 'perception'],
    sourceRef: 'SRA2 p. 63, 232, 241',
  },
  {
    id: 'face',
    labelFr: 'Face',
    labelEn: 'Face',
    taglineFr: 'Influence, réseau, contacts & négociation',
    taglineEn: 'Influence, networking, contacts & negotiation',
    accent: 'fuchsia',
    prioritySkillsA2: ['influence', 'reseau', 'perception', 'furtivite'],
    prioritySkillsSR6: ['influence', 'escroquerie', 'perception', 'furtivite'],
    sourceRef: 'SRA2 · Influence & Réseau',
  },
]

export function getArchetypeMeta(profile?: ArchetypeProfile): ArchetypeMeta {
  return ARCHETYPE_PROFILES.find((p) => p.id === profile) || ARCHETYPE_PROFILES[0]
}

export function detectArchetypeProfile(
  char: Anarchy2Character | SR6Character,
): ArchetypeProfile {
  if (char.displayProfile) return char.displayProfile

  const text = `${char.archetype} ${
    char.edition === 'anarchy2' ? char.keywords.join(' ') : ''
  }`.toLowerCase()

  if (text.includes('rigger') || text.includes('pilote') || text.includes('drone')) {
    return 'rigger'
  }
  if (char.awakenedType === 'technomancer' || char.awakenedType === 'emerge' || text.includes('technomanc')) {
    return 'technomancer'
  }
  if (text.includes('decker') || text.includes('hack')) {
    return 'decker'
  }
  if (char.awakenedType === 'adept' || text.includes('adepte') || text.includes('adept')) {
    return 'adept'
  }
  if (
    char.awakenedType === 'mage' ||
    char.awakenedType === 'mystic_adept' ||
    char.awakenedType === 'eveille' ||
    text.includes('mage') ||
    text.includes('chaman')
  ) {
    return 'mage'
  }
  if (text.includes('face') || text.includes('social') || text.includes('négociat')) {
    return 'face'
  }
  if (text.includes('sam') || text.includes('mercenaire') || text.includes('combat')) {
    return 'street_sam'
  }
  return 'general'
}

export function createArchetypeAnarchy2Character(profile: ArchetypeProfile): Anarchy2Character {
  const includeTechno = profile === 'technomancer'
  const skills = createDefaultAnarchy2Skills(includeTechno)
  const setSkill = (
    id: string,
    rating: number,
    specs: Array<{ name: string; attributeOverride?: 'FOR' | 'AGI' | 'VOL' | 'LOG' | 'CHA' }> = [],
  ) => {
    const sk = skills.find((s) => s.id === id)
    if (sk) {
      sk.rating = rating
      sk.specializations = specs.map((sp, i) => ({
        id: `${id}_sp_${i}`,
        name: sp.name,
        attributeOverride: sp.attributeOverride,
        bonus: 2,
      }))
    }
  }

  const base: Anarchy2Character = {
    id: `a2_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    edition: 'anarchy2',
    updatedAt: new Date().toISOString(),
    name: 'Nouveau Runner Anarchy 2.0',
    metatype: 'Humain',
    archetype: 'Shadowrunner',
    displayProfile: profile,
    awakenedType: 'mundane',
    nuyen: 5000,
    keywords: ['Humain', 'Seattle', 'Shadowrunner', 'Train de vie bas', 'Mot-clé au choix'],
    dispositions: ['Toujours un plan de sortie', 'Méfiant envers les corpos'],
    cues: ['« Jamais traiter avec un dragon. »', '« On passe en force ou en douceur ? »'],
    attributes: { FOR: 2, AGI: 2, VOL: 2, LOG: 2, CHA: 2 },
    anarchyPointsMax: 4,
    anarchyPointsCurrent: 4,
    skills,
    knowledge: [],
    weapons: [
      { id: 'wpn_fists', name: 'Mains nues', category: 'Contact', damage: 'F', ranges: '[OK/–/–/–]' },
    ],
    armors: [{ id: 'arm_a2_default', name: 'Vêtements pare-balles avec manteau', rating: 2 }],
    wounds: { lightChecked: 0, severeChecked: 0, incapacitatingChecked: 0 },
    assets: [],
    spells: [],
    gear: ['Faux SIN', 'Commlink'],
    notes: '',
  }

  const addAsset = (a: Omit<AnarchyAsset, 'id'>) => {
    base.assets.push({ ...a, id: `as_${base.assets.length}_${Date.now()}` })
  }

  switch (profile) {
    case 'rigger': {
      base.name = 'Nouveau Rigger'
      base.archetype = 'Rigger de drones & véhicules'
      base.attributes = { FOR: 2, AGI: 3, VOL: 2, LOG: 4, CHA: 2 }
      base.keywords = ['Humain', 'Redmond, Seattle', 'Rigger de drones', 'Mécanicien', 'Train de vie bas']
      setSkill('pilotage', 5, [{ name: 'Drones volants' }, { name: 'Voitures' }])
      setSkill('ingenierie', 5, [{ name: 'C&R drones' }, { name: 'Armes contrôlées à distance' }])
      setSkill('perception', 3, [{ name: 'Matricielle' }])
      setSkill('electronique', 3)
      setSkill('armes_distance', 2, [{ name: 'Pistolets' }])
      addAsset({
        name: 'CCV Ares FeeTheRide',
        category: 'cyberware',
        level: 6,
        costNuyen: 30000,
        essenceCost: 1,
        description: 'IND, cold/hot-sim, permet de plonger dans les véhicules et drones.',
        sourceRef: 'SRA2 p. 155',
      })
      addAsset({
        name: 'CCR Proteus Poseidon',
        category: 'equipement',
        level: 7,
        costNuyen: 37500,
        essenceCost: 0,
        description: 'Contrôle 5 drones en siège du capitaine, RR 1 Pilotage (Drones volants).',
        sourceRef: 'SRA2 p. 232',
        rrBonuses: [{ skillId: 'pilotage', specialization: 'Drones volants', value: 1 }],
      })
      addAsset({
        name: 'MCT-Nissan Roto-drone',
        category: 'drone',
        level: 5,
        costNuyen: 25000,
        essenceCost: 0,
        description: 'Autopilote 6, Structure 2, Maniabilité 7, Vitesse 6, Blindage 2, Volant, 2 montures fusil.',
        sourceRef: 'SRA2 p. 241',
      })
      addAsset({
        name: 'Van (Atelier mobile)',
        category: 'vehicule',
        level: 1,
        costNuyen: 5000,
        essenceCost: 0,
        description: 'Autopilote 6, Structure 8, Maniabilité 1, Vitesse 3, Blindage 0.',
        sourceRef: 'SRA2 p. 232',
      })
      break
    }
    case 'mage': {
      base.name = 'Nouveau Mage'
      base.archetype = 'Mage hermétique'
      base.awakenedType = 'eveille'
      base.attributes = { FOR: 2, AGI: 2, VOL: 4, LOG: 3, CHA: 3 }
      base.keywords = ['Humain', 'Seattle', 'Mage de combat', 'Éveillé', 'Train de vie moyen']
      setSkill('sorcellerie', 5, [{ name: 'Sorts de combat' }, { name: 'Sorts d’illusion' }])
      setSkill('conjuration', 4, [{ name: 'Esprits de l’air' }])
      setSkill('perception', 3, [{ name: 'Astrale' }])
      setSkill('combat_rapproche', 2, [{ name: 'Combat astral', attributeOverride: 'VOL' }])
      setSkill('furtivite', 3, [{ name: 'Discrétion astrale' }])
      addAsset({
        name: 'Magicien complet (Éveillé)',
        category: 'eveille',
        level: 5,
        costNuyen: 25000,
        essenceCost: 0,
        description: 'Sorcellerie, Conjuration, Perception et Projection astrale.',
        sourceRef: 'SRA2 p. 174',
      })
      addAsset({
        name: 'Focus sorcier',
        category: 'focus',
        level: 5,
        costNuyen: 27500,
        essenceCost: 0,
        description: 'RR 1 Sorcellerie.',
        sourceRef: 'SRA2 p. 189',
        rrBonuses: [{ skillId: 'sorcellerie', value: 1 }],
      })
      base.spells = [
        { id: 'sp1', name: 'Éclair mana', kind: 'sort', type: 'Combat (direct, I)', threshold: '0', effect: 'Succès répartis entre dommages et aire d’effet.' },
        { id: 'sp2', name: 'Invisibilité', kind: 'sort', type: 'Illusion (M)', threshold: 'Selon taille', effect: 'La cible devient invisible.' },
        { id: 'sp3', name: 'Soin', kind: 'sort', type: 'Santé (I)', threshold: '3 à 6', effect: 'Soigne ou stabilise une blessure.' },
      ]
      break
    }
    case 'decker': {
      base.name = 'Nouveau Decker'
      base.archetype = 'Decker d’infiltration'
      base.attributes = { FOR: 2, AGI: 2, VOL: 3, LOG: 4, CHA: 3 }
      base.keywords = ['Humain', 'Seattle', 'Decker', 'Fantôme de la Matrice', 'Train de vie bas']
      setSkill('piratage', 5, [{ name: 'Backdoor' }, { name: 'Cybercombat', attributeOverride: 'VOL' }])
      setSkill('electronique', 5, [{ name: 'Recherches matricielles' }])
      setSkill('furtivite', 4, [{ name: 'Discrétion matricielle', attributeOverride: 'LOG' }])
      setSkill('perception', 3, [{ name: 'Matricielle' }])
      addAsset({
        name: 'Datajack débridé',
        category: 'cyberware',
        level: 4,
        costNuyen: 20000,
        essenceCost: 1,
        description: 'IND, RV cold-sim et hot-sim.',
        sourceRef: 'SRA2 p. 155',
      })
      addAsset({
        name: 'Spinrad Falcon',
        category: 'cyberdeck',
        level: 6,
        costNuyen: 30000,
        essenceCost: 0,
        description: 'Firewall 2, Attaque 2, RR 1 Piratage (Force brute).',
        sourceRef: 'SRA2 p. 210',
        rrBonuses: [{ skillId: 'piratage', specialization: 'Force brute', value: 1 }],
      })
      break
    }
    case 'technomancer': {
      base.name = 'Nouveau Technomancien'
      base.archetype = 'Technomancien'
      base.awakenedType = 'emerge'
      base.attributes = { FOR: 2, AGI: 2, VOL: 3, LOG: 4, CHA: 3 }
      base.keywords = ['Humain', 'Seattle', 'Technomancien', 'Enfant de la Résonance', 'Train de vie bas']
      setSkill('technomancie', 5, [{ name: 'Formes complexes' }, { name: 'Compilation' }])
      setSkill('piratage', 4, [{ name: 'Backdoor' }])
      setSkill('electronique', 4, [{ name: 'Recherches matricielles' }])
      setSkill('furtivite', 3, [{ name: 'Discrétion matricielle', attributeOverride: 'LOG' }])
      addAsset({
        name: 'Émergé (Technomancien)',
        category: 'emerge',
        level: 7,
        costNuyen: 35000,
        essenceCost: 0,
        description: 'Accès RA & RV hot-sim, Persona incarné (FW = VOL, Attaque = CHA), Formes complexes & Sprites.',
        sourceRef: 'Guide Conv. A2 p. 9',
      })
      base.spells = [
        { id: 'fc1', name: 'Overclock', kind: 'forme_complexe', type: 'M', threshold: '3+ / 5+ / 7+', effect: 'Boost initiative en RV.' },
        { id: 'fc2', name: 'Marionnettiste', kind: 'forme_complexe', type: 'I', threshold: 'Firewall', effect: 'Force une action Utilisateur sur un appareil.' },
        { id: 'fc3', name: 'Pic de Résonance', kind: 'forme_complexe', type: 'I', threshold: '0', effect: 'Dommages matriciels VD = succès.' },
      ]
      break
    }
    case 'street_sam': {
      base.name = 'Nouveau Street Sam'
      base.archetype = 'Street Samouraï'
      base.metatype = 'Ork'
      base.anarchyPointsMax = 3
      base.anarchyPointsCurrent = 3
      base.attributes = { FOR: 4, AGI: 4, VOL: 3, LOG: 2, CHA: 2 }
      base.keywords = ['Ork', 'Tacoma, Seattle', 'Street Samouraï', 'Cyber-combattant', 'Train de vie bas']
      setSkill('armes_distance', 5, [{ name: 'Pistolets' }, { name: 'Fusils' }])
      setSkill('combat_rapproche', 5, [{ name: 'Lames' }])
      setSkill('athletisme', 4, [{ name: 'Défense à distance', attributeOverride: 'AGI' }])
      setSkill('survie', 3, [{ name: 'Sang-froid', attributeOverride: 'VOL' }])
      base.weapons.push(
        { id: 'wpn_pred', name: 'Ares Predator IV', category: 'Pistolet lourd', damage: '5', ranges: '[OK/OK/Dés/–]' },
        { id: 'wpn_kat', name: 'Katana', category: 'Lame', damage: 'F+2', ranges: '[OK/–/–/–]' },
      )
      base.armors = [{ id: 'arm_sam', name: 'Protection légère', rating: 3 }]
      addAsset({
        name: 'Réflexes câblés Ares',
        category: 'cyberware',
        level: 6,
        costNuyen: 30000,
        essenceCost: 1,
        description: '+1 pt d’Anarchy par scène d’action, +1 action par narration.',
        sourceRef: 'SRA2 p. 157',
      })
      addAsset({
        name: 'Cyber-yeux Ares ProShooter',
        category: 'cyberware',
        level: 5,
        costNuyen: 25000,
        essenceCost: 1,
        description: 'Interface visuelle caméra, RR 2 Armes à distance (Pistolets).',
        sourceRef: 'SRA2 p. 156',
        rrBonuses: [{ skillId: 'armes_distance', specialization: 'Pistolets', value: 2 }],
      })
      break
    }
    case 'adept': {
      base.name = 'Nouvel Adepte'
      base.archetype = 'Adepte physique'
      base.awakenedType = 'eveille'
      base.attributes = { FOR: 3, AGI: 4, VOL: 3, LOG: 2, CHA: 3 }
      base.keywords = ['Humain', 'Seattle', 'Adepte physique', 'Artiste martial', 'Train de vie bas']
      setSkill('combat_rapproche', 5, [{ name: 'Mains nues' }])
      setSkill('athletisme', 4, [{ name: 'Parkour', attributeOverride: 'AGI' }, { name: 'Défense à distance', attributeOverride: 'AGI' }])
      setSkill('furtivite', 4, [{ name: 'Discrétion physique' }])
      setSkill('perception', 4, [{ name: 'Physique' }])
      addAsset({
        name: 'Adepte (Éveillé)',
        category: 'eveille',
        level: 1,
        costNuyen: 5000,
        essenceCost: 0,
        description: 'Accès aux pouvoirs d’adepte.',
        sourceRef: 'SRA2 p. 191',
      })
      addAsset({
        name: 'Mains mortelles',
        category: 'pouvoir',
        level: 3,
        costNuyen: 15000,
        essenceCost: 0,
        description: 'VD à mains nues +2.',
        sourceRef: 'SRA2 p. 191',
      })
      addAsset({
        name: 'Sens du combat',
        category: 'pouvoir',
        level: 8,
        costNuyen: 40000,
        essenceCost: 0,
        description: 'RR 1 Combat rapproché et RR 1 Athlétisme (Défense à distance).',
        sourceRef: 'SRA2 p. 191',
        rrBonuses: [
          { skillId: 'combat_rapproche', value: 1 },
          { skillId: 'athletisme', specialization: 'Défense à distance', value: 1 },
        ],
      })
      break
    }
    case 'face': {
      base.name = 'Nouveau Face'
      base.archetype = 'Face / Négociateur'
      base.metatype = 'Elfe'
      base.anarchyPointsMax = 3
      base.anarchyPointsCurrent = 3
      base.attributes = { FOR: 2, AGI: 3, VOL: 3, LOG: 3, CHA: 5 }
      base.keywords = ['Elfe', 'Downtown, Seattle', 'Face', 'Beau parleur', 'Train de vie moyen']
      setSkill('influence', 5, [{ name: 'Négociation' }, { name: 'Étiquette' }, { name: 'Bluff' }])
      setSkill('reseau', 5, [{ name: 'Corpo' }, { name: 'La rue' }])
      setSkill('perception', 4, [{ name: 'Sociale' }])
      setSkill('armes_distance', 3, [{ name: 'Pistolets' }])
      addAsset({
        name: 'Phéromones optimisées',
        category: 'bioware',
        level: 7,
        costNuyen: 35000,
        essenceCost: 0.5,
        description: 'RR 1 Influence.',
        sourceRef: 'SRA2 p. 159',
        rrBonuses: [{ skillId: 'influence', value: 1 }],
      })
      addAsset({
        name: 'Costume Actioneer',
        category: 'armure',
        level: 2,
        costNuyen: 12500,
        essenceCost: 0,
        description: 'Armure 1, RR 1 Influence (Étiquette).',
        sourceRef: 'SRA2 p. 148',
        rrBonuses: [{ skillId: 'influence', specialization: 'Étiquette', value: 1 }],
      })
      break
    }
    default:
      break
  }

  return base
}
