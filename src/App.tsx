import {
  ArrowRightLeft,
  BookOpen,
  Copy,
  Dices,
  Download,
  FileText,
  Plus,
  Trash2,
  Upload,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Anarchy2SheetView } from './components/Anarchy2SheetView'
import { CatalogView } from './components/CatalogView'
import { ConverterView } from './components/ConverterView'
import { DiceRollerModal, type DiceRollPreset } from './components/DiceRollerModal'
import { SR6SheetView } from './components/SR6SheetView'
import { createBlankAnarchy2Character, createBlankSR6Character } from './data/presets'
import {
  exportJsonFile,
  loadCharacters,
  parseImportedSheets,
  saveCharacters,
} from './store/storage'
import type {
  Anarchy2Character,
  CatalogItem,
  CharacterSheet,
  SR6Character,
} from './types/shadowrun'

type TabId = 'roster' | 'sheet' | 'converter' | 'catalog'

export function App() {
  const [sheets, setSheets] = useState<CharacterSheet[]>(() => loadCharacters())
  const [activeTab, setActiveTab] = useState<TabId>('roster')
  const [activeSheetId, setActiveSheetId] = useState<string | null>(() => {
    const initial = loadCharacters()
    return initial[0]?.id ?? null
  })
  const [converterSR6Id, setConverterSR6Id] = useState<string | null>(null)
  const [editionFilter, setEditionFilter] = useState<'all' | 'sr6' | 'anarchy2'>('all')
  const [diceOpen, setDiceOpen] = useState(false)
  const [dicePreset, setDicePreset] = useState<DiceRollPreset | null>(null)
  const [importMessage, setImportMessage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    saveCharacters(sheets)
  }, [sheets])

  const activeSheet = sheets.find((s) => s.id === activeSheetId) || null
  const activeAnarchySheet =
    activeSheet && activeSheet.edition === 'anarchy2' ? activeSheet : null
  const sr6Sheets = sheets.filter((s): s is SR6Character => s.edition === 'sr6')

  const updateSheet = (updated: CharacterSheet) => {
    setSheets((prev) => prev.map((s) => (s.id === updated.id ? updated : s)))
  }

  const handleCreate = (edition: 'sr6' | 'anarchy2') => {
    const created =
      edition === 'sr6' ? createBlankSR6Character() : createBlankAnarchy2Character()
    setSheets((prev) => [created, ...prev])
    setActiveSheetId(created.id)
    setActiveTab('sheet')
  }

  const handleDuplicate = (sheet: CharacterSheet) => {
    const copy: CharacterSheet = {
      ...structuredClone(sheet),
      id: `${sheet.edition}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: `${sheet.name} (copie)`,
      updatedAt: new Date().toISOString(),
    }
    setSheets((prev) => [copy, ...prev])
  }

  const handleDelete = (id: string) => {
    setSheets((prev) => prev.filter((s) => s.id !== id))
    if (activeSheetId === id) {
      setActiveSheetId(null)
    }
  }

  const handleOpenDice = (preset: DiceRollPreset) => {
    setDicePreset(preset)
    setDiceOpen(true)
  }

  const handleConvertFromSR6Sheet = (sr6: SR6Character) => {
    setConverterSR6Id(sr6.id)
    setActiveTab('converter')
  }

  const handleSaveConverted = (converted: Anarchy2Character) => {
    setSheets((prev) => [converted, ...prev])
    setActiveSheetId(converted.id)
    setActiveTab('sheet')
  }

  const handleAddCatalogItem = (item: CatalogItem) => {
    if (!activeAnarchySheet) return
    const updated: Anarchy2Character = {
      ...activeAnarchySheet,
      updatedAt: new Date().toISOString(),
    }

    if (item.section === 'sorts' || item.section === 'formes_complexes') {
      updated.spells = [
        ...updated.spells,
        {
          id: `sp_${Date.now()}`,
          name: item.name,
          kind: item.section === 'formes_complexes' ? 'forme_complexe' : 'sort',
          type: item.spellType || 'Sort',
          threshold: item.spellThreshold || '0',
          effect: item.effect,
        },
      ]
    } else if (item.section === 'armes' && item.damage) {
      updated.weapons = [
        ...updated.weapons,
        {
          id: `wpn_${Date.now()}`,
          name: item.name,
          category: 'Catalogue',
          damage: item.damage,
          ranges: item.ranges || '[OK/OK/Dés/–]',
          notes: item.effect,
        },
      ]
      if (item.level > 0) {
        updated.assets = [
          ...updated.assets,
          {
            id: `as_${Date.now()}`,
            name: item.name,
            category: 'arme',
            level: item.level,
            costNuyen: item.costNuyen,
            essenceCost: item.essenceCost || 0,
            description: item.effect,
            rrBonuses: item.rrBonuses,
          },
        ]
      }
    } else if (item.section === 'armures' && item.armorRating !== undefined) {
      updated.armors = [
        ...updated.armors,
        {
          id: `arm_${Date.now()}`,
          name: item.name,
          rating: item.armorRating,
          notes: item.effect,
        },
      ]
      if (item.level > 0) {
        updated.assets = [
          ...updated.assets,
          {
            id: `as_${Date.now()}`,
            name: item.name,
            category: 'armure',
            level: item.level,
            costNuyen: item.costNuyen,
            essenceCost: 0,
            description: item.effect,
            rrBonuses: item.rrBonuses,
          },
        ]
      }
    } else {
      updated.assets = [
        ...updated.assets,
        {
          id: `as_${Date.now()}`,
          name: item.name,
          category: item.assetCategory,
          level: item.level,
          costNuyen: item.costNuyen,
          essenceCost: item.essenceCost || 0,
          description: item.effect,
          rrBonuses: item.rrBonuses,
          extraLightWound: item.extraLightWound,
          extraSevereWound: item.extraSevereWound,
          armorBonus: item.armorBonus,
          matrixArmorBonus: item.matrixArmorBonus,
        },
      ]
    }

    updateSheet(updated)
  }

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const imported = parseImportedSheets(text)
      if (imported.length === 0) {
        setImportMessage('Aucune fiche Shadowrun valide trouvée dans ce fichier JSON.')
      } else {
        setSheets((prev) => [...imported, ...prev])
        setImportMessage(`${imported.length} fiche(s) importée(s) avec succès.`)
      }
    } catch {
      setImportMessage('Erreur de lecture du fichier JSON.')
    } finally {
      e.target.value = ''
      setTimeout(() => setImportMessage(null), 4000)
    }
  }

  const filteredSheets = sheets.filter((s) =>
    editionFilter === 'all' ? true : s.edition === editionFilter,
  )

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Navbar */}
      <header className="no-print sticky top-0 z-40 border-b border-zinc-800/90 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => setActiveTab('roster')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 font-black text-zinc-950 shadow-lg shadow-amber-500/20">
              SR
            </div>
            <div>
              <div className="text-sm font-black tracking-tight text-zinc-100">
                SHADOWRUN <span className="text-amber-400">ANARCHY 2.0</span>
              </div>
              <div className="text-[10px] font-medium uppercase tracking-widest text-zinc-500">
                Fiches SR6 / Anarchy &amp; Convertisseur
              </div>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setActiveTab('roster')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                activeTab === 'roster'
                  ? 'bg-zinc-800 text-amber-400'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
              }`}
            >
              <Users className="h-4 w-4" /> Mes Runners ({sheets.length})
            </button>

            <button
              onClick={() => setActiveTab('sheet')}
              disabled={!activeSheet}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition disabled:opacity-40 ${
                activeTab === 'sheet'
                  ? 'bg-zinc-800 text-amber-400'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
              }`}
            >
              <FileText className="h-4 w-4" />
              {activeSheet ? activeSheet.name : 'Fiche active'}
            </button>

            <button
              onClick={() => setActiveTab('converter')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                activeTab === 'converter'
                  ? 'bg-amber-500 text-zinc-950'
                  : 'text-zinc-300 hover:bg-zinc-900 hover:text-amber-300'
              }`}
            >
              <ArrowRightLeft className="h-4 w-4" /> Convertisseur
            </button>

            <button
              onClick={() => setActiveTab('catalog')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition ${
                activeTab === 'catalog'
                  ? 'bg-zinc-800 text-amber-400'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
              }`}
            >
              <BookOpen className="h-4 w-4" /> Catalogue A2
            </button>

            <button
              onClick={() => setDiceOpen(true)}
              className="ml-1 flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-zinc-950"
            >
              <Dices className="h-4 w-4" /> Dés
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {activeTab === 'roster' && (
          <div className="space-y-6">
            {/* Hero / Actions */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 p-6 md:flex-row md:items-center">
              <div>
                <h1 className="text-2xl font-black tracking-tight text-zinc-100">
                  Gestionnaire de Runners <span className="text-amber-400">SR6 &amp; Anarchy 2.0</span>
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  Créez, gérez et convertissez vos fiches de personnage 100 % hors-ligne (sauvegarde
                  locale + JSON + PDF).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleCreate('anarchy2')}
                  className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-black text-zinc-950 hover:bg-amber-400"
                >
                  <Plus className="h-4 w-4" /> Fiche Anarchy 2.0
                </button>
                <button
                  onClick={() => handleCreate('sr6')}
                  className="flex items-center gap-1.5 rounded-xl bg-fuchsia-600 px-4 py-2.5 text-xs font-black text-white hover:bg-fuchsia-500"
                >
                  <Plus className="h-4 w-4" /> Fiche SR6
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
                >
                  <Upload className="h-4 w-4" /> Importer JSON
                </button>
                <button
                  onClick={() => exportJsonFile(sheets, 'shadowrun_runners_backup.json')}
                  className="flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800 px-3.5 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-700"
                >
                  <Download className="h-4 w-4" /> Tout exporter
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </div>
            </div>

            {importMessage && (
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                {importMessage}
              </div>
            )}

            {/* Filter pills */}
            <div className="flex items-center gap-2">
              {(
                [
                  ['all', `Tous (${sheets.length})`],
                  ['anarchy2', `Anarchy 2.0 (${sheets.filter((s) => s.edition === 'anarchy2').length})`],
                  ['sr6', `Shadowrun 6e (${sr6Sheets.length})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setEditionFilter(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    editionFilter === key
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'border border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSheets.map((sheet) => (
                <div
                  key={sheet.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                    sheet.edition === 'anarchy2'
                      ? 'border-amber-500/30 bg-zinc-900/70 hover:border-amber-400/60'
                      : 'border-fuchsia-500/30 bg-zinc-900/70 hover:border-fuchsia-400/60'
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                          sheet.edition === 'anarchy2'
                            ? 'bg-amber-500 text-zinc-950'
                            : 'bg-fuchsia-600 text-white'
                        }`}
                      >
                        {sheet.edition === 'anarchy2' ? 'Anarchy 2.0' : 'SR6'}
                      </span>
                      <span className="text-[11px] text-zinc-500">{sheet.metatype}</span>
                    </div>
                    <h3 className="text-lg font-black text-zinc-100">{sheet.name}</h3>
                    <p className="text-xs text-zinc-400">{sheet.archetype || 'Shadowrunner'}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
                      {sheet.edition === 'anarchy2' ? (
                        <>
                          {(['FOR', 'AGI', 'VOL', 'LOG', 'CHA'] as const).map((k) => (
                            <span
                              key={k}
                              className="rounded bg-zinc-950 px-2 py-0.5 text-zinc-300"
                            >
                              {k} <strong className="text-amber-400">{sheet.attributes[k]}</strong>
                            </span>
                          ))}
                        </>
                      ) : (
                        <>
                          {(['CON', 'AGI', 'REA', 'FOR', 'VOL', 'LOG', 'INT', 'CHA'] as const).map(
                            (k) => (
                              <span
                                key={k}
                                className="rounded bg-zinc-950 px-1.5 py-0.5 text-zinc-300"
                              >
                                {k}{' '}
                                <strong className="text-fuchsia-400">{sheet.attributes[k]}</strong>
                              </span>
                            ),
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-zinc-800 pt-3">
                    <button
                      onClick={() => {
                        setActiveSheetId(sheet.id)
                        setActiveTab('sheet')
                      }}
                      className="flex-1 rounded-lg bg-zinc-800 py-2 text-xs font-bold text-zinc-100 hover:bg-zinc-700"
                    >
                      Ouvrir la fiche
                    </button>

                    {sheet.edition === 'sr6' && (
                      <button
                        onClick={() => handleConvertFromSR6Sheet(sheet)}
                        title="Convertir vers Anarchy 2.0"
                        className="rounded-lg bg-amber-500/20 p-2 text-amber-300 hover:bg-amber-500 hover:text-zinc-950"
                      >
                        <ArrowRightLeft className="h-4 w-4" />
                      </button>
                    )}

                    <button
                      onClick={() => handleDuplicate(sheet)}
                      title="Dupliquer"
                      className="rounded-lg bg-zinc-800 p-2 text-zinc-400 hover:text-zinc-100"
                    >
                      <Copy className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => handleDelete(sheet.id)}
                      title="Supprimer"
                      className="rounded-lg bg-zinc-800 p-2 text-zinc-500 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sheet' && activeSheet && (
          activeSheet.edition === 'anarchy2' ? (
            <Anarchy2SheetView
              character={activeSheet}
              onChange={updateSheet}
              onOpenDice={handleOpenDice}
              onOpenCatalog={() => setActiveTab('catalog')}
            />
          ) : (
            <SR6SheetView
              character={activeSheet}
              onChange={updateSheet}
              onOpenDice={handleOpenDice}
              onConvertToAnarchy2={handleConvertFromSR6Sheet}
            />
          )
        )}

        {activeTab === 'converter' && (
          <ConverterView
            sr6Sheets={sr6Sheets}
            initialSR6Id={converterSR6Id}
            onSaveConverted={handleSaveConverted}
          />
        )}

        {activeTab === 'catalog' && (
          <CatalogView
            activeAnarchySheet={activeAnarchySheet}
            onAddCatalogItem={handleAddCatalogItem}
          />
        )}
      </main>

      <DiceRollerModal
        isOpen={diceOpen}
        onClose={() => setDiceOpen(false)}
        preset={dicePreset}
      />
    </div>
  )
}

export default App
