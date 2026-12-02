import React, { createContext, useContext, useEffect, useState } from 'react'
import type { Metatype } from '../types/shadowrun'

export type Lang = 'fr' | 'en'

const LANG_STORAGE_KEY = 'shadowrun_lang_v1'

export const TRANSLATIONS = {
  fr: {
    brandSubtitle: 'Fiches SR6 / Anarchy 2.0 & Convertisseur',
    tickerText:
      'シャドウラン 2080 // SEATTLE // NEO-TOKYO // BERLIN // PARIS // LAGOS // HONG KONG // TENIR SES PROMESSES, SURVEILLER SES ARRIÈRES, ÉCONOMISER SES MUNITIONS ET NE JAMAIS TRAITER AVEC UN DRAGON //',
    navRoster: 'Mes Runners',
    navActiveSheet: 'Fiche active',
    navConverter: 'Convertisseur',
    navCatalog: 'Bibliothèques',
    navReference: 'Aides de jeu',
    navDice: 'Dés',
    heroTitlePrefix: 'Gestionnaire de Runners',
    heroSubtitle:
      'Créez, gérez et convertissez vos fiches de personnage 100 % hors-ligne (sauvegarde locale, JSON, impression PDF) avec références des livres de règles.',
    btnNewA2: 'Fiche Anarchy 2.0',
    btnNewSR6: 'Fiche SR6',
    btnImportJson: 'Importer JSON',
    btnExportAll: 'Tout exporter',
    filterAll: 'Tous',
    btnOpenSheet: 'Ouvrir la fiche',
    tooltipConvert: 'Convertir vers Anarchy 2.0',
    tooltipDuplicate: 'Dupliquer',
    tooltipDelete: 'Supprimer',
    importNone: 'Aucune fiche Shadowrun valide trouvée dans ce fichier JSON.',
    importSuccess: 'fiche(s) importée(s) avec succès.',
    importError: 'Erreur de lecture du fichier JSON.',

    // Sheet common
    metatype: 'Métatype',
    archetype: 'Archétype',
    status: 'Statut',
    nuyen: 'Nuyens',
    assetsCount: 'Atouts',
    btnCatalog: 'Catalogue',
    btnPrintPdf: 'PDF / Imprimer',
    btnAdd: 'Ajouter',
    btnFreeAdd: 'Libre',
    notes: 'Notes',
    gear: 'Équipements',
    weapons: 'Armes',
    armors: 'Armures',
    contacts: 'Contacts',
    skills: 'Compétences',
    roll: 'Jet',
    level: 'Niv',
    rating: 'Rang',
    attribute: 'Att',
    dicePool: 'Dés',

    // Anarchy 2.0 Sheet
    a2StatusMundane: 'Standard (Non-éveillé)',
    a2StatusAwakened: 'Éveillé (Mage / Adepte)',
    a2StatusEmerged: 'Émergé (Technomancien)',
    a2Keywords: 'Mots-clés',
    a2Dispositions: 'Comportements',
    a2Cues: 'Répliques',
    a2SkillsTitle: 'Compétences (RD & RR)',
    a2ArmorsWounds: 'Armures, Seuils & Blessures',
    a2ProtectionType: 'Protection / Type',
    a2Light: 'Légère (L)',
    a2Severe: 'Grave (G)',
    a2Incap: 'Incap. (INC)',
    a2WoundLight: 'Légères',
    a2WoundSevere: 'Grave',
    a2WoundIncap: 'Incapacitante',
    a2SpellsTitle: 'Sorts & Formes complexes',
    a2ComplexFormsTitle: 'Formes complexes',
    a2AssetsTitle: 'Atouts',
    a2SpecPlaceholder: 'Nom de la spécialisation…',
    a2DefaultAttr: 'Att. défaut',
    a2Threshold: 'Seuil',

    // SR6 Sheet
    sr6ConvertBtn: 'Convertir → Anarchy 2.0',
    sr6KarmaTotal: 'Karma total',
    sr6CurrentEdge: 'Atout actuel',
    sr6PhysicalMonitor: 'Moniteur Physique',
    sr6StunMonitor: 'Moniteur Étourdissant',
    sr6Penalty: 'Malus',
    sr6SkillsTitle: 'Compétences SR6',
    sr6SpecExpertise: 'Spécialisation (+2) / Maîtrise (+3)',
    sr6ArmorsTitle: 'Armures (Score Défensif)',
    sr6Augmentations: 'Augmentations',
    sr6Qualities: 'Traits (Avantages / Défauts)',
    sr6Advantage: 'Avantage',
    sr6Disadvantage: 'Défaut',
    sr6ContactsTitle: 'Contacts (Réseau / Loyauté)',
    sr6SpellsPowers: 'Sorts / Pouvoirs / Formes complexes',

    // Converter
    convTitle: 'Convertisseur vers Anarchy 2.0',
    convSubtitle:
      'Basé sur le guide officiel Anarchy & Shadowrun 2.0 : conversion mécanique (Étapes 1–11) et calcul du budget de recréation PJ.',
    convFromSR6: 'Depuis SR6',
    convFromSRA: 'Depuis Anarchy 1.0 (SRA)',
    convStep1SR6: '1. Choisir une fiche SR6 source',
    convStep1SRA: '1. Saisir le personnage Anarchy 1.0 (SRA)',
    convNoSR6:
      'Aucune fiche SR6 enregistrée. Créez une fiche SR6 depuis « Mes Runners » pour la convertir ici.',
    convActiveSkills: 'Compétences actives',
    convDiffTable: 'Table des difficultés',
    convDifficulty: 'Difficulté',
    convRecBudgetTitle: 'Option recommandée PJ : Budget de recréation Anarchy 2.0',
    convExpBonus: 'Bonus d’expérience',
    convPreviewTitle: 'Aperçu Anarchy 2.0',
    convSaveBtn: 'Enregistrer en fiche Anarchy 2.0',
    convBonusSkillsNotice:
      'point(s) de compétence libre(s) à répartir après enregistrement (compensation Atout/Chance > 3).',
    convConvertedSkills: 'Compétences converties',
    convLogTitle: 'Journal détaillé de la conversion',
    convArmorBoxes: 'Cases d’armure SRA',
    convDeckLabel: 'Cyberdeck FW / Cases',

    // Catalog
    catTitle: 'Catalogue Anarchy 2.0',
    catSubtitle:
      'Atouts, armes, armures, cyberware, bioware, sorts, formes complexes et drones avec références de pages des livres de règles.',
    catSearchPlaceholder: 'Rechercher un atout, arme, sort, RR, page…',
    catAll: 'Tout',
    catTipNoSheet:
      'Astuce : ouvrez ou sélectionnez une fiche Anarchy 2.0 pour activer le bouton d’ajout direct depuis le catalogue.',
    catAddTo: 'Ajouter à',
    catAddedTo: 'Ajouté à',
    catAsset: 'Atout',
    catGear: 'Équip.',

    // Dice Roller
    diceTitle: 'Lanceur de dés',
    diceLabel: 'Intitulé du jet',
    dicePoolA2: 'Réserve (RD)',
    dicePoolSR6: 'Réserve (dés)',
    diceRisk: 'Dés de risque',
    diceRR: 'RR (Réduction)',
    diceEffectiveRisk: 'Dés de risque effectifs après RR :',
    diceRiskSuffix: 'risque',
    diceNormalSuffix: 'normaux',
    diceDisadv: 'Désavantage (6)',
    diceNorm: 'Normal (5–6)',
    diceAdv: 'Avantage (4–6)',
    diceRuleOfSix: 'Règle de 6 (les 6 explosent / relancés)',
    diceRollBtn: 'Lancer les dés',
    diceSuccesses: 'succès',
    diceComplication: 'complication',
    diceCritGlitch: 'Échec critique !',
    diceGlitch: 'Complication',
    diceEmpty:
      'Cliquez sur une compétence de votre fiche ou lancez directement un jet ci-dessus.',
    diceHistory: 'Historique',
    diceClear: 'Vider',
  },
  en: {
    brandSubtitle: 'SR6 / Anarchy 2.0 Sheets & Converter',
    tickerText:
      'シャドウラン 2080 // SEATTLE // NEO-TOKYO // BERLIN // PARIS // LAGOS // HONG KONG // WATCH YOUR BACK, SHOOT STRAIGHT, CONSERVE AMMO, AND NEVER, EVER, CUT A DEAL WITH A DRAGON //',
    navRoster: 'My Runners',
    navActiveSheet: 'Active Sheet',
    navConverter: 'Converter',
    navCatalog: 'Libraries',
    navReference: 'GM Screen',
    navDice: 'Dice',
    heroTitlePrefix: 'Runner Manager',
    heroSubtitle:
      'Create, manage, and convert SR6 & Anarchy 2.0 character sheets 100% offline (local save, JSON, PDF print) with rulebook page citations.',
    btnNewA2: 'New Anarchy 2.0 Sheet',
    btnNewSR6: 'New SR6 Sheet',
    btnImportJson: 'Import JSON',
    btnExportAll: 'Export All',
    filterAll: 'All',
    btnOpenSheet: 'Open Sheet',
    tooltipConvert: 'Convert to Anarchy 2.0',
    tooltipDuplicate: 'Duplicate',
    tooltipDelete: 'Delete',
    importNone: 'No valid Shadowrun sheet found in this JSON file.',
    importSuccess: 'sheet(s) imported successfully.',
    importError: 'Error reading JSON file.',

    // Sheet common
    metatype: 'Metatype',
    archetype: 'Archetype',
    status: 'Status',
    nuyen: 'Nuyen',
    assetsCount: 'Amps',
    btnCatalog: 'Catalog',
    btnPrintPdf: 'PDF / Print',
    btnAdd: 'Add',
    btnFreeAdd: 'Custom',
    notes: 'Notes',
    gear: 'Gear',
    weapons: 'Weapons',
    armors: 'Armor',
    contacts: 'Contacts',
    skills: 'Skills',
    roll: 'Roll',
    level: 'Lvl',
    rating: 'Rtg',
    attribute: 'Attr',
    dicePool: 'Dice',

    // Anarchy 2.0 Sheet
    a2StatusMundane: 'Mundane',
    a2StatusAwakened: 'Awakened (Mage / Adept)',
    a2StatusEmerged: 'Emerged (Technomancer)',
    a2Keywords: 'Keywords',
    a2Dispositions: 'Dispositions',
    a2Cues: 'Cues',
    a2SkillsTitle: 'Skills (Dice Pool & RR)',
    a2ArmorsWounds: 'Armor, Thresholds & Wounds',
    a2ProtectionType: 'Protection / Type',
    a2Light: 'Light (L)',
    a2Severe: 'Severe (S)',
    a2Incap: 'Incap. (INC)',
    a2WoundLight: 'Light',
    a2WoundSevere: 'Severe',
    a2WoundIncap: 'Incapacitating',
    a2SpellsTitle: 'Spells & Complex Forms',
    a2ComplexFormsTitle: 'Complex Forms',
    a2AssetsTitle: 'Shadow Amps',
    a2SpecPlaceholder: 'Specialization name…',
    a2DefaultAttr: 'Default attr.',
    a2Threshold: 'Threshold',

    // SR6 Sheet
    sr6ConvertBtn: 'Convert → Anarchy 2.0',
    sr6KarmaTotal: 'Total Karma',
    sr6CurrentEdge: 'Current Edge',
    sr6PhysicalMonitor: 'Physical Monitor',
    sr6StunMonitor: 'Stun Monitor',
    sr6Penalty: 'Penalty',
    sr6SkillsTitle: 'SR6 Skills',
    sr6SpecExpertise: 'Specialization (+2) / Expertise (+3)',
    sr6ArmorsTitle: 'Armor (Defense Rating)',
    sr6Augmentations: 'Augmentations',
    sr6Qualities: 'Qualities (Positive / Negative)',
    sr6Advantage: 'Positive',
    sr6Disadvantage: 'Negative',
    sr6ContactsTitle: 'Contacts (Connection / Loyalty)',
    sr6SpellsPowers: 'Spells / Powers / Complex Forms',

    // Converter
    convTitle: 'Anarchy 2.0 Converter',
    convSubtitle:
      'Based on the official Anarchy & Shadowrun 2.0 guide: mechanical conversion (Steps 1–11) and PC recreation nuyen budget calculator.',
    convFromSR6: 'From SR6',
    convFromSRA: 'From Anarchy 1.0 (SRA)',
    convStep1SR6: '1. Select a source SR6 sheet',
    convStep1SRA: '1. Enter Anarchy 1.0 (SRA) character',
    convNoSR6: 'No SR6 sheet saved yet. Create an SR6 sheet from "My Runners" to convert it here.',
    convActiveSkills: 'Active skills',
    convDiffTable: 'Difficulty Conversion Table',
    convDifficulty: 'Difficulty',
    convRecBudgetTitle: 'Recommended for PCs: Anarchy 2.0 Recreation Budget',
    convExpBonus: 'Experience bonus',
    convPreviewTitle: 'Anarchy 2.0 Preview',
    convSaveBtn: 'Save as Anarchy 2.0 Sheet',
    convBonusSkillsNotice:
      'free skill point(s) to assign after saving (Edge/Luck > 3 compensation).',
    convConvertedSkills: 'Converted Skills',
    convLogTitle: 'Detailed Conversion Log',
    convArmorBoxes: 'SRA Armor Boxes',
    convDeckLabel: 'Cyberdeck FW / Boxes',

    // Catalog
    catTitle: 'Anarchy 2.0 Catalog',
    catSubtitle:
      'Shadow Amps, weapons, armor, cyberware, bioware, spells, complex forms, and drones with exact rulebook page citations.',
    catSearchPlaceholder: 'Search amp, weapon, spell, RR, page…',
    catAll: 'All',
    catTipNoSheet:
      'Tip: open or select an Anarchy 2.0 sheet to enable one-click adding from the catalog.',
    catAddTo: 'Add to',
    catAddedTo: 'Added to',
    catAsset: 'Amp',
    catGear: 'Gear',

    // Dice Roller
    diceTitle: 'Dice Roller',
    diceLabel: 'Roll Label',
    dicePoolA2: 'Dice Pool (DP)',
    dicePoolSR6: 'Dice Pool',
    diceRisk: 'Risk Dice',
    diceRR: 'RR (Risk Red.)',
    diceEffectiveRisk: 'Effective Risk Dice after RR:',
    diceRiskSuffix: 'risk',
    diceNormalSuffix: 'normal',
    diceDisadv: 'Disadvantage (6)',
    diceNorm: 'Normal (5–6)',
    diceAdv: 'Advantage (4–6)',
    diceRuleOfSix: 'Rule of 6 (exploding sixes)',
    diceRollBtn: 'Roll Dice',
    diceSuccesses: 'hits',
    diceComplication: 'complication',
    diceCritGlitch: 'Critical Glitch!',
    diceGlitch: 'Glitch',
    diceEmpty: 'Click any skill on your sheet or roll directly above.',
    diceHistory: 'History',
    diceClear: 'Clear',
  },
} as const

export type TranslationKey = keyof typeof TRANSLATIONS.fr

const METATYPE_EN: Record<Metatype, string> = {
  Humain: 'Human',
  Elfe: 'Elf',
  Nain: 'Dwarf',
  Ork: 'Ork',
  Troll: 'Troll',
}

const ATTR_LABEL: Record<Lang, Record<string, string>> = {
  fr: {
    FOR: 'Force',
    AGI: 'Agilité',
    VOL: 'Volonté',
    LOG: 'Logique',
    CHA: 'Charisme',
    CON: 'CON',
    REA: 'RÉA',
    INT: 'INT',
    ATOUT: 'ATOUT',
    MAG: 'MAG',
    RES: 'RÉS',
  },
  en: {
    FOR: 'Strength',
    AGI: 'Agility',
    VOL: 'Willpower',
    LOG: 'Logic',
    CHA: 'Charisma',
    CON: 'BOD',
    REA: 'REA',
    INT: 'INT',
    ATOUT: 'EDGE',
    MAG: 'MAG',
    RES: 'RES',
  },
}

const SKILL_EN: Record<string, string> = {
  athletisme: 'Athletics',
  furtivite: 'Stealth',
  perception: 'Perception',
  pilotage: 'Piloting',
  survie: 'Survival',
  armes_distance: 'Ranged Weapons',
  combat_rapproche: 'Close Combat',
  electronique: 'Electronics',
  piratage: 'Cracking',
  ingenierie: 'Engineering',
  influence: 'Influence',
  reseau: 'Networking',
  sorcellerie: 'Sorcery',
  conjuration: 'Conjuring',
  technomancie: 'Technomancy',
  enchantement: 'Enchanting',
  armes_a_feu: 'Firearms',
  armes_exotiques: 'Exotic Weapons',
  astral: 'Astral',
  biotech: 'Biotech',
  escroquerie: 'Con',
  plein_air: 'Outdoors',
}

const SECTION_EN: Record<string, string> = {
  traits: 'Qualities',
  armes: 'Weapons',
  armures: 'Armor',
  cyberware: 'Cyberware',
  bioware: 'Bioware',
  cyberdecks: 'Cyberdecks & Prog.',
  sorts: 'Spells',
  pouvoirs_adepte: 'Adept Powers',
  focus: 'Foci',
  esprits_mentors: 'Mentor Spirits',
  formes_complexes: 'Complex Forms',
  vehicules_drones: 'Vehicles & Drones',
  drogues: 'Drugs',
  medtech: 'Medtech',
  materiel: 'Misc. Gear',
}

export function localizeMetatype(meta: Metatype, lang: Lang): string {
  return lang === 'en' ? METATYPE_EN[meta] : meta
}

export function localizeAttr(key: string, lang: Lang): string {
  return ATTR_LABEL[lang][key] || key
}

export function localizeSkill(id: string, defaultFr: string, lang: Lang): string {
  return lang === 'en' ? SKILL_EN[id] || defaultFr : defaultFr
}

export function localizeSection(id: string, defaultFr: string, lang: Lang): string {
  return lang === 'en' ? SECTION_EN[id] || defaultFr : defaultFr
}

export function localizeRef(ref: string, lang: Lang): string {
  if (lang === 'fr') return ref
  return ref
    .replace('Guide Conv. A2', 'A2 Conv. Guide')
    .replace('Livre de base', 'Core Rulebook')
}

interface I18nContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY)
      if (saved === 'en' || saved === 'fr') return saved
    } catch {
      // ignore
    }
    return 'fr'
  })

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = (key: TranslationKey): string => TRANSLATIONS[lang][key]

  return React.createElement(I18nContext.Provider, { value: { lang, setLang, t } }, children)
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider')
  return ctx
}
