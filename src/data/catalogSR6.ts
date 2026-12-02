import type { SR6CatalogItem, SR6CatalogSection, SR6SourceBook } from '../types/shadowrun'
import { SR6_BAZAR_CATALOG } from './catalogSR6Bazar'
import { SR6_CORE_CATALOG } from './catalogSR6Core'
import { SR6_FEU_NOURRI_CATALOG } from './catalogSR6FeuNourri'

export const SR6_SOURCE_BOOKS: Array<{
  id: SR6SourceBook
  labelFr: string
  labelEn: string
  shortFr: string
  shortEn: string
}> = [
  {
    id: 'sr6_core',
    labelFr: 'Livre de base SR6',
    labelEn: 'SR6 Core Rulebook',
    shortFr: 'SR6 Base',
    shortEn: 'SR6 Core',
  },
  {
    id: 'feu_nourri',
    labelFr: 'Feu Nourri',
    labelEn: 'Firing Squad',
    shortFr: 'Feu Nourri',
    shortEn: 'Firing Squad',
  },
  {
    id: 'bazar_hexagone',
    labelFr: 'Bazar de l’Hexagone',
    labelEn: 'Hexagon Bazaar',
    shortFr: 'Bazar Hex.',
    shortEn: 'Hexagon',
  },
]

export const SR6_CATALOG_SECTIONS: Array<{
  id: SR6CatalogSection
  labelFr: string
  labelEn: string
}> = [
  { id: 'traits', labelFr: 'Traits & Voies', labelEn: 'Qualities' },
  { id: 'armes', labelFr: 'Armes', labelEn: 'Weapons' },
  { id: 'mods_armes', labelFr: 'Mods & Accessoires', labelEn: 'Weapon Mods' },
  { id: 'munitions', labelFr: 'Munitions', labelEn: 'Ammunition' },
  { id: 'armures', labelFr: 'Armures & Tenues', labelEn: 'Armor & Suits' },
  { id: 'augmentations', labelFr: 'Augmentations', labelEn: 'Augmentations' },
  { id: 'magie', labelFr: 'Magie & Résonance', labelEn: 'Magic & Resonance' },
  { id: 'matrice', labelFr: 'Matrice & Programmes', labelEn: 'Matrix & Programs' },
  { id: 'rigging', labelFr: 'Rigging, Véhicules & Drones', labelEn: 'Rigging & Vehicles' },
  { id: 'arts_martiaux', labelFr: 'Arts martiaux', labelEn: 'Martial Arts' },
  { id: 'equipement', labelFr: 'Équipement & Médical', labelEn: 'Gear & Medical' },
]

export const SR6_CATALOG: SR6CatalogItem[] = [
  ...SR6_CORE_CATALOG,
  ...SR6_FEU_NOURRI_CATALOG,
  ...SR6_BAZAR_CATALOG,
]
