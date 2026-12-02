import { describe, expect, it } from 'vitest'
import { matchesSearch, normalizeSearchText } from '../search'

describe('Recherche permissive (accents, ligatures, ponctuation, multi-mots)', () => {
  it('normalise les accents, ligatures et tirets', () => {
    expect(normalizeSearchText('Œil de lynx — Tête brûlée')).toBe('oeil de lynx tete brulee')
    expect(normalizeSearchText('Épée monofilament (À l’envers)')).toBe('epee monofilament a l envers')
  })

  it('trouve sans accents, sans ligatures et avec mots dans le désordre', () => {
    expect(matchesSearch('epee', ['Épée monofilament'])).toBe(true)
    expect(matchesSearch('oeil lynx', ['Œil de lynx'])).toBe(true)
    expect(matchesSearch('tete brulee', ['Tête brûlée'])).toBe(true)
    expect(matchesSearch('gign revolver', ['Revolver FN Manurhin MR2073 GIGN'])).toBe(true)
    expect(matchesSearch('fee dragon', ['Esprit-mentor : Dragon-Fée'])).toBe(true)
  })

  it('gère les mots collés sur un jeton unique (ex. cyberyeux)', () => {
    expect(matchesSearch('cyberyeux', ['Cyber-yeux (Indice 2)'])).toBe(true)
    expect(matchesSearch('feu nourri', ['Armes', 'Feu Nourri p. 88'])).toBe(true)
    expect(matchesSearch('inexistant', ['Katana dikote'])).toBe(false)
  })
})
