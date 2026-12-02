/**
 * Normalise une chaîne pour une recherche tolérante aux accents, ligatures,
 * apostrophes typographiques, tirets et ponctuation.
 */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’`´"«».,:;!?()[\]{}/\\–—-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Vérifie si tous les mots-clés de `query` apparaissent dans l'ensemble des champs fournis,
 * sans sensibilité à la casse, aux accents, aux ligatures ou à la ponctuation.
 */
export function matchesSearch(
  query: string,
  fields: Array<string | undefined | null>,
): boolean {
  const normQuery = normalizeSearchText(query)
  if (!normQuery) return true

  const tokens = normQuery.split(' ')
  const haystack = normalizeSearchText(fields.filter(Boolean).join(' '))

  if (tokens.every((token) => haystack.includes(token))) {
    return true
  }

  if (tokens.length === 1) {
    const compactHaystack = haystack.replace(/\s+/g, '')
    if (compactHaystack.includes(tokens[0])) {
      return true
    }
  }

  return false
}
