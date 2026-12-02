import type { Anarchy2Character, CharacterSheet, SR6Character } from '../types/shadowrun'
import { createDefaultAnarchy2Skills, createDefaultSR6Skills } from './rules'

export function createBlankSR6Character(): SR6Character {
  return {
    id: `sr6_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    edition: 'sr6',
    updatedAt: new Date().toISOString(),
    name: 'Nouveau Runner SR6',
    metatype: 'Humain',
    archetype: 'Street Samouraï',
    awakenedType: 'mundane',
    karmaTotal: 0,
    karmaAvailable: 0,
    nuyen: 5000,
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
    knowledgeSkills: ['Sécurité corporatiste', 'Rues de Seattle'],
    languages: ['Français (N)'],
    qualities: [],
    weapons: [],
    armors: [{ id: 'arm_default', name: 'Veste pare-balles', defenseRating: 4 }],
    augmentations: [],
    spellsAndPowers: [],
    contacts: [],
    gear: ['Commlink', 'Faux SIN (indice 4)'],
    notes: '',
  }
}

export function createBlankAnarchy2Character(): Anarchy2Character {
  return {
    id: `a2_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    edition: 'anarchy2',
    updatedAt: new Date().toISOString(),
    name: 'Nouveau Runner Anarchy 2.0',
    metatype: 'Humain',
    archetype: 'Shadowrunner',
    awakenedType: 'mundane',
    nuyen: 0,
    keywords: ['Humain', 'Seattle', 'Shadowrunner', 'Train de vie bas', 'Mot-clé au choix'],
    dispositions: ['Toujours un plan de sortie', 'Méfiant envers les corpos'],
    cues: ['« Jamais traiter avec un dragon. »', '« On passe en force ou en douceur ? »'],
    attributes: { FOR: 2, AGI: 2, VOL: 2, LOG: 2, CHA: 2 },
    anarchyPointsMax: 4,
    anarchyPointsCurrent: 4,
    skills: createDefaultAnarchy2Skills(false),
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
}

export function getInitialDemoCharacters(): CharacterSheet[] {
  // 1. Exemple SR6 prêt à être converti vers Anarchy 2.0
  const sr6Skills = createDefaultSR6Skills()
  const setSR6 = (
    id: string,
    rating: number,
    specialization?: string,
    expertise?: boolean | string,
  ) => {
    const sk = sr6Skills.find((s) => s.id === id)
    if (sk) {
      sk.rating = rating
      sk.specialization = specialization
      sk.expertise = expertise
    }
  }
  setSR6('armes_a_feu', 6, 'Pistolets lourds', true)
  setSR6('athletisme', 4, 'Sprint')
  setSR6('combat_rapproche', 5, 'Armes tranchantes')
  setSR6('furtivite', 4, 'Discrétion')
  setSR6('perception', 4, 'Visuelle')
  setSR6('pilotage', 2, 'Véhicules terrestres')
  setSR6('influence', 2, 'Intimidation')

  const kaelSR6: SR6Character = {
    id: 'preset_sr6_kael',
    edition: 'sr6',
    updatedAt: '2026-12-01T12:00:00Z',
    name: 'Kael « Chrome » Vance',
    alias: 'Chrome',
    metatype: 'Ork',
    archetype: 'Street Samouraï',
    awakenedType: 'mundane',
    karmaTotal: 42,
    karmaAvailable: 8,
    nuyen: 36000,
    reputation: 4,
    heat: 2,
    attributes: {
      CON: 7,
      AGI: 6,
      REA: 5,
      FOR: 5,
      VOL: 4,
      LOG: 3,
      INT: 4,
      CHA: 3,
      ATOUT: 4,
      MAG: 0,
      RES: 0,
    },
    currentEdge: 4,
    physicalDamage: 0,
    stunDamage: 0,
    skills: sr6Skills,
    knowledgeSkills: ['Tactiques d’escouade', 'Gangs de Redmond', 'Armurerie'],
    languages: ['Anglais (N)', 'Or’zet (3)'],
    qualities: [
      { id: 'q1', name: 'Dur à cuire', type: 'avantage', description: '+1 case de blessure / résistance.' },
      { id: 'q2', name: 'Code d’honneur (Les Ombres)', type: 'defaut', description: 'Ne laisse jamais un équipier derrière.' },
    ],
    weapons: [
      { id: 'w1', name: 'Ares Predator VI', category: 'Pistolet lourd', damage: '3P', attackRatings: '10/10/8/-/-', modes: 'SA/TR' },
      { id: 'w2', name: 'Katana', category: 'Lame', damage: '4P', attackRatings: '10/-/-/-/-' },
    ],
    armors: [{ id: 'a1', name: 'Manteau long renforcé', defenseRating: 4 }],
    augmentations: [
      { id: 'aug1', name: 'Réflexes câblés 2', type: 'cyberware', essenceCost: 2, rating: 2 },
      { id: 'aug2', name: 'Cyber-yeux (Smartlink, Vision nocturne)', type: 'cyberware', essenceCost: 0.5, rating: 2 },
      { id: 'aug3', name: 'Orthoderme 2', type: 'bioware', essenceCost: 0.5, rating: 2 },
    ],
    spellsAndPowers: [],
    contacts: [
      { id: 'c1', name: 'Big Sal', archetype: 'La rue', connection: 5, loyalty: 4, notes: 'Fixer de Tacoma' },
      { id: 'c2', name: 'Dr. Vega', archetype: 'Criminel', connection: 8, loyalty: 4, notes: 'Charcudoc réseau clandestin' },
    ],
    gear: ['Commlink Transys Avalon', 'Faux SIN (indice 4)', 'Médikit indice 6', 'Stim Patch x2'],
    notes: 'Fiche SR6 prête à être jouée ou convertie vers Anarchy 2.0 en un clic.',
  }

  // 2. Exemple Anarchy 2.0 complet (inspiré des prétirés Deniable Assets)
  const a2Skills = createDefaultAnarchy2Skills(false)
  const setA2 = (
    id: string,
    rating: number,
    specs: Array<{ name: string; attributeOverride?: 'FOR' | 'AGI' | 'VOL' | 'LOG' | 'CHA' }> = [],
  ) => {
    const sk = a2Skills.find((s) => s.id === id)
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
  setA2('athletisme', 3, [{ name: 'Défense à distance', attributeOverride: 'AGI' }])
  setA2('furtivite', 4, [{ name: 'Discrétion physique' }, { name: 'Crochetage' }])
  setA2('perception', 3, [{ name: 'Sociale' }])
  setA2('survie', 2, [{ name: 'Sang-froid', attributeOverride: 'VOL' }])
  setA2('armes_distance', 3, [{ name: 'Pistolets' }])
  setA2('combat_rapproche', 1)
  setA2('electronique', 1, [{ name: 'Recherches matricielles' }])
  setA2('influence', 5, [{ name: 'Bluff' }, { name: 'Étiquette' }, { name: 'Imposture' }])
  setA2('reseau', 5, [{ name: 'La rue' }])

  const noonchiA2: Anarchy2Character = {
    id: 'preset_a2_noonchi',
    edition: 'anarchy2',
    updatedAt: '2026-12-01T12:00:00Z',
    name: 'Noonchi',
    metatype: 'Elfe',
    archetype: 'Adepte sociale',
    awakenedType: 'eveille',
    nuyen: 12000,
    keywords: ['Elfe', 'Tacoma, Seattle', 'Adepte sociale', 'Spécialiste de l’infiltration', 'Train de vie bas'],
    dispositions: [
      'Fait en sorte qu’on se souvienne de son sourire, pas de son nom.',
      'Prompt à agir sur un coup de tête.',
      'Constamment en train d’improviser.',
      'Mal à l’aise lorsqu’on évoque son passé.',
    ],
    cues: [
      '« Un sourire peut ouvrir plus de portes qu’un passe magnétique… »',
      '« Ok, ok… j’ai peut-être appuyé sur ce truc par accident. »',
    ],
    attributes: { FOR: 2, AGI: 3, VOL: 3, LOG: 3, CHA: 4 },
    anarchyPointsMax: 3,
    anarchyPointsCurrent: 3,
    skills: a2Skills,
    knowledge: ['Étiquette corpo Séoul', 'Noraebangs de Tacoma'],
    weapons: [
      { id: 'nw1', name: 'Mains nues', category: 'Contact', damage: 'F', ranges: '[OK/–/–/–]' },
      { id: 'nw2', name: 'Ares Predator IV', category: 'Pistolet lourd', damage: '5', ranges: '[OK/OK/Dés/–]' },
    ],
    armors: [{ id: 'na1', name: 'Blouson renforcé', rating: 2 }],
    wounds: { lightChecked: 0, severeChecked: 0, incapacitatingChecked: 0 },
    assets: [
      { id: 'nas1', name: 'Vision nocturne naturelle (Elfe)', category: 'trait', level: 0, costNuyen: 0, essenceCost: 0, description: 'Vision dans la pénombre.' },
      { id: 'nas2', name: 'Adepte (Éveillé)', category: 'eveille', level: 1, costNuyen: 5000, essenceCost: 0, description: 'Accès aux pouvoirs d’adepte.' },
      {
        id: 'nas3',
        name: 'Charme envoûtant',
        category: 'pouvoir',
        level: 11,
        costNuyen: 55000,
        essenceCost: 0,
        description: 'RR 1 aux tests de Charisme.',
        rrBonuses: [{ attribute: 'CHA', value: 1 }],
      },
      {
        id: 'nas4',
        name: 'Ares Predator IV (Smartlink)',
        category: 'arme',
        level: 2,
        costNuyen: 12500,
        essenceCost: 0,
        description: 'Pistolet lourd VD 5, RR 1 Armes à distance (Pistolets).',
        rrBonuses: [{ skillId: 'armes_distance', specialization: 'Pistolets', value: 1 }],
      },
      {
        id: 'nas5',
        name: 'Garde-robe complète',
        category: 'equipement',
        level: 2,
        costNuyen: 12500,
        essenceCost: 0,
        description: 'RR 1 Influence (Étiquette).',
        rrBonuses: [{ skillId: 'influence', specialization: 'Étiquette', value: 1 }],
      },
      {
        id: 'nas6',
        name: 'Mémoire cybernétique (Delta)',
        category: 'cyberware',
        level: 2,
        costNuyen: 15000,
        essenceCost: 0.5,
        description: 'Grade Delta (-0.5 Essence).',
      },
    ],
    spells: [],
    gear: ['Faux SIN', 'Commlink', 'Kit d’intrusion', 'Trousse de maquillage'],
    notes: 'Exemple de fiche Anarchy 2.0 complète avec calcul automatique de RD, RR, Essence et seuils de blessures.',
  }

  return [kaelSR6, noonchiA2]
}
