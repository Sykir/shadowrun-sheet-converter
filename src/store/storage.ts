import { getInitialDemoCharacters } from '../data/presets'
import type { CharacterSheet } from '../types/shadowrun'

const STORAGE_KEY = 'shadowrun_sheets_v1'

export function loadCharacters(): CharacterSheet[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const demos = getInitialDemoCharacters()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(demos))
      return demos
    }
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      return parsed as CharacterSheet[]
    }
  } catch {
    // ignore storage errors
  }
  return getInitialDemoCharacters()
}

export function saveCharacters(sheets: CharacterSheet[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sheets))
  } catch {
    // ignore quota errors
  }
}

export function exportJsonFile(data: unknown, filename: string): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function parseImportedSheets(jsonText: string): CharacterSheet[] {
  const parsed = JSON.parse(jsonText)
  const list = Array.isArray(parsed) ? parsed : [parsed]
  const valid: CharacterSheet[] = []
  for (const item of list) {
    if (
      item &&
      typeof item === 'object' &&
      (item.edition === 'sr6' || item.edition === 'anarchy2') &&
      typeof item.name === 'string'
    ) {
      valid.push({
        ...item,
        id: item.id || `${item.edition}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        updatedAt: new Date().toISOString(),
      } as CharacterSheet)
    }
  }
  return valid
}
