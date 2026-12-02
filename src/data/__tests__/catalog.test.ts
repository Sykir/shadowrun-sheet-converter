import { describe, expect, it } from 'vitest'
import { convertSR6ToAnarchy2 } from '../../engine/converter'
import { SR6_OFFICIAL_ARCHETYPES } from '../archetypesSR6'
import { ANARCHY2_CATALOG } from '../catalog'
import {
  SR6_CATALOG,
  SR6_CATALOG_SECTIONS,
  SR6_SOURCE_BOOKS,
} from '../catalogSR6'
import {
  SR6_REFERENCE_CATEGORIES,
  SR6_REFERENCE_TABLES,
  TAROT_MAJOR_ARCANA,
  TAROT_SPREAD_POSITIONS,
} from '../referenceSR6'
import { SR6_SKILL_TEMPLATES } from '../rules'

describe('Bibliothèques multi-livres SR6 & Anarchy 2.0', () => {
  it('garantit l’unicité des IDs et la complétude des métadonnées SR6', () => {
    const validSections = new Set(SR6_CATALOG_SECTIONS.map((s) => s.id))
    const validBooks = new Set(SR6_SOURCE_BOOKS.map((b) => b.id))
    const ids = new Set<string>()

    for (const item of SR6_CATALOG) {
      expect(ids.has(item.id), `Doublon ID SR6: ${item.id}`).toBe(false)
      ids.add(item.id)
      expect(item.name.trim().length).toBeGreaterThan(0)
      expect(item.effect.trim().length).toBeGreaterThan(0)
      expect(item.sourceRef.trim().length).toBeGreaterThan(0)
      expect(validSections.has(item.section)).toBe(true)
      expect(item.book && validBooks.has(item.book)).toBe(true)
    }
  })

  it('couvre les volumes attendus par livre source SR6 et enrichit Anarchy 2.0', () => {
    const counts = {
      sr6_core: 0,
      feu_nourri: 0,
      bazar_hexagone: 0,
    }
    for (const item of SR6_CATALOG) {
      if (item.book) counts[item.book] += 1
    }

    expect(counts.sr6_core).toBeGreaterThan(150)
    expect(counts.feu_nourri).toBeGreaterThan(100)
    expect(counts.bazar_hexagone).toBeGreaterThanOrEqual(20)

    const a2Ids = new Set<string>()
    for (const item of ANARCHY2_CATALOG) {
      expect(a2Ids.has(item.id), `Doublon ID SRAV2: ${item.id}`).toBe(false)
      a2Ids.add(item.id)
      expect(item.name.trim().length).toBeGreaterThan(0)
      expect(item.effect.trim().length).toBeGreaterThan(0)
      expect(item.sourceRef.trim().length).toBeGreaterThan(0)
    }

    const bazarInA2 = ANARCHY2_CATALOG.filter((i) => i.sourceRef.includes('Bazar de l’Hexagone'))
    expect(bazarInA2.length).toBeGreaterThanOrEqual(15)
  })
})

describe('Archétypes officiels SR6 prétirés', () => {
  it('contient les 10 archétypes officiels valides et convertibles vers Anarchy 2.0', () => {
    expect(SR6_OFFICIAL_ARCHETYPES).toHaveLength(10)
    const templateIds = new Set(SR6_SKILL_TEMPLATES.map((s) => s.id))
    const archIds = new Set<string>()

    for (const arch of SR6_OFFICIAL_ARCHETYPES) {
      expect(archIds.has(arch.id)).toBe(false)
      archIds.add(arch.id)

      const sheet = arch.build()
      expect(sheet.edition).toBe('sr6')
      expect(sheet.skills.length).toBe(SR6_SKILL_TEMPLATES.length)
      for (const sk of sheet.skills) {
        expect(templateIds.has(sk.id)).toBe(true)
      }

      const converted = convertSR6ToAnarchy2(sheet)
      expect(converted.character.edition).toBe('anarchy2')
      expect(converted.character.skills.length).toBeGreaterThan(0)
      expect(converted.logs.length).toBeGreaterThan(0)
    }
  })
})

describe('Aides de jeu SR6 & Tarot du Sixième Monde', () => {
  it('couvre toutes les catégories de l’Écran MJ et les 22 Arcanes Majeurs', () => {
    const presentCats = new Set(SR6_REFERENCE_TABLES.map((t) => t.category))
    for (const cat of SR6_REFERENCE_CATEGORIES) {
      expect(presentCats.has(cat.id), `Catégorie manquante: ${cat.id}`).toBe(true)
    }
    for (const table of SR6_REFERENCE_TABLES) {
      expect(table.columns.length).toBeGreaterThan(0)
      expect(table.rows.length).toBeGreaterThan(0)
    }

    expect(TAROT_SPREAD_POSITIONS).toHaveLength(3)
    expect(TAROT_MAJOR_ARCANA).toHaveLength(22)
    const nums = new Set<string>()
    for (const card of TAROT_MAJOR_ARCANA) {
      expect(nums.has(card.number)).toBe(false)
      nums.add(card.number)
      expect(card.name.trim().length).toBeGreaterThan(0)
      expect(card.symbolism.trim().length).toBeGreaterThan(0)
      expect(card.upright.trim().length).toBeGreaterThan(0)
      expect(card.reversed.trim().length).toBeGreaterThan(0)
    }
  })
})

describe('Compétences SR6 (attributs multiples & spécialisations p. 98)', () => {
  it('définit les spécialisations p. 98 et les attributs secondaires officiels', () => {
    expect(SR6_SKILL_TEMPLATES).toHaveLength(19)
    for (const tpl of SR6_SKILL_TEMPLATES) {
      expect(tpl.specializations.length, `Spécialisations manquantes pour ${tpl.id}`).toBeGreaterThan(0)
    }

    const biotech = SR6_SKILL_TEMPLATES.find((s) => s.id === 'biotech')
    expect(biotech?.attribute).toBe('LOG')
    expect(biotech?.secondaryAttributes).toContain('INT')

    const engineering = SR6_SKILL_TEMPLATES.find((s) => s.id === 'ingenierie')
    expect(engineering?.secondaryAttributes).toEqual(['INT', 'AGI'])

    const astral = SR6_SKILL_TEMPLATES.find((s) => s.id === 'astral')
    expect(astral?.secondaryAttributes).toContain('VOL')
  })

  it('supporte expertise booléenne et attribut secondaire lors de la conversion SR6 -> SRA2', () => {
    const sheet = SR6_OFFICIAL_ARCHETYPES[0].build()
    const biotech = sheet.skills.find((s) => s.id === 'biotech')
    if (biotech) {
      biotech.attribute = 'INT'
      biotech.rating = 4
      biotech.specialization = 'Premiers soins'
      biotech.expertise = true
    }
    const converted = convertSR6ToAnarchy2(sheet)
    expect(converted.character.edition).toBe('anarchy2')
  })
})
