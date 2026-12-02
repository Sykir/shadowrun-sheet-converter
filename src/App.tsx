import {
  ArrowRightLeft,
  BookOpen,
  Copy,
  Dices,
  Download,
  FileText,
  Globe,
  Plus,
  Shield,
  Trash2,
  Upload,
  Users,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Anarchy2SheetView } from './components/Anarchy2SheetView'
import { CatalogView } from './components/CatalogView'
import { ConverterView } from './components/ConverterView'
import { DiceRollerModal, type DiceRollPreset } from './components/DiceRollerModal'
import { ReferenceView } from './components/ReferenceView'
import { SR6SheetView } from './components/SR6SheetView'
import {
  ARCHETYPE_PROFILES,
  createArchetypeAnarchy2Character,
} from './data/archetypes'
import { SR6_OFFICIAL_ARCHETYPES } from './data/archetypesSR6'
import { ANARCHY2_CATALOG } from './data/catalog'
import { SR6_CATALOG } from './data/catalogSR6'
import { createBlankAnarchy2Character, createBlankSR6Character } from './data/presets'
import { localizeAttr, localizeMetatype, useI18n } from './i18n/translations'
import {
  exportJsonFile,
  loadCharacters,
  parseImportedSheets,
  saveCharacters,
} from './store/storage'
import type {
  Anarchy2Character,
  ArchetypeProfile,
  CatalogItem,
  CharacterSheet,
  SR6CatalogItem,
  SR6Character,
} from './types/shadowrun'

type TabId = 'roster' | 'sheet' | 'converter' | 'catalog' | 'reference'

export function App() {
  const { lang, setLang, t } = useI18n()
  const [sheets, setSheets] = useState<CharacterSheet[]>(() => loadCharacters())
  const [activeTab, setActiveTab] = useState<TabId>('roster')
  const [activeSheetId, setActiveSheetId] = useState<string | null>(() => {
    const initial = loadCharacters()
    return initial[0]?.id ?? null
  })
  const [converterSR6Id, setConverterSR6Id] = useState<string | null>(null)
  const [editionFilter, setEditionFilter] = useState<'all' | 'sr6' | 'anarchy2'>('all')
  const [quickCreateEdition, setQuickCreateEdition] = useState<'anarchy2' | 'sr6'>('anarchy2')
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
  const activeSR6Sheet = activeSheet && activeSheet.edition === 'sr6' ? activeSheet : null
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

  const handleCreateArchetype = (profile: ArchetypeProfile) => {
    const created = createArchetypeAnarchy2Character(profile)
    setSheets((prev) => [created, ...prev])
    setActiveSheetId(created.id)
    setActiveTab('sheet')
  }

  const handleCreateSR6Archetype = (templateId: string) => {
    const tpl = SR6_OFFICIAL_ARCHETYPES.find((a) => a.id === templateId)
    if (!tpl) return
    const created = tpl.build()
    setSheets((prev) => [created, ...prev])
    setActiveSheetId(created.id)
    setActiveTab('sheet')
  }

  const handleDuplicate = (sheet: CharacterSheet) => {
    const copy: CharacterSheet = {
      ...structuredClone(sheet),
      id: `${sheet.edition}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: `${sheet.name} (${lang === 'en' ? 'copy' : 'copie'})`,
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

    const displayName = lang === 'en' && item.nameEn ? item.nameEn : item.name
    const displayEffect = lang === 'en' && item.effectEn ? item.effectEn : item.effect

    if (item.section === 'sorts' || item.section === 'formes_complexes') {
      updated.spells = [
        ...updated.spells,
        {
          id: `sp_${Date.now()}`,
          name: displayName,
          kind: item.section === 'formes_complexes' ? 'forme_complexe' : 'sort',
          type: item.spellType || 'Sort',
          threshold: item.spellThreshold || '0',
          effect: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
    } else if (item.section === 'armes' && item.damage) {
      updated.weapons = [
        ...updated.weapons,
        {
          id: `wpn_${Date.now()}`,
          name: displayName,
          category: 'Catalogue',
          damage: item.damage,
          ranges: item.ranges || '[OK/OK/Dés/–]',
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
      if (item.level > 0) {
        updated.assets = [
          ...updated.assets,
          {
            id: `as_${Date.now()}`,
            name: displayName,
            category: 'arme',
            level: item.level,
            costNuyen: item.costNuyen,
            essenceCost: item.essenceCost || 0,
            description: displayEffect,
            sourceRef: item.sourceRef,
            rrBonuses: item.rrBonuses,
          },
        ]
      }
    } else if (item.section === 'armures' && item.armorRating !== undefined) {
      updated.armors = [
        ...updated.armors,
        {
          id: `arm_${Date.now()}`,
          name: displayName,
          rating: item.armorRating,
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
      if (item.level > 0) {
        updated.assets = [
          ...updated.assets,
          {
            id: `as_${Date.now()}`,
            name: displayName,
            category: 'armure',
            level: item.level,
            costNuyen: item.costNuyen,
            essenceCost: 0,
            description: displayEffect,
            sourceRef: item.sourceRef,
            rrBonuses: item.rrBonuses,
          },
        ]
      }
    } else {
      updated.assets = [
        ...updated.assets,
        {
          id: `as_${Date.now()}`,
          name: displayName,
          category: item.assetCategory,
          level: item.level,
          costNuyen: item.costNuyen,
          essenceCost: item.essenceCost || 0,
          description: displayEffect,
          sourceRef: item.sourceRef,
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

  const handleAddSR6CatalogItem = (item: SR6CatalogItem) => {
    if (!activeSR6Sheet) return
    const displayName = lang === 'en' && item.nameEn ? item.nameEn : item.name
    const displayEffect = lang === 'en' && item.effectEn ? item.effectEn : item.effect
    const updated: SR6Character = {
      ...activeSR6Sheet,
      updatedAt: new Date().toISOString(),
    }

    if (item.section === 'armes') {
      updated.weapons = [
        ...updated.weapons,
        {
          id: `w_${Date.now()}`,
          name: displayName,
          category: item.weaponCategory || 'Arme',
          damage: item.damage || '3P',
          attackRatings: item.attackRatings || '10/8/6/-/-',
          modes: item.modes,
          ammo: item.ammo,
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
    } else if (item.section === 'armures') {
      updated.armors = [
        ...updated.armors,
        {
          id: `ar_${Date.now()}`,
          name: displayName,
          defenseRating: item.defenseRating ?? 2,
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
    } else if (item.section === 'augmentations') {
      updated.augmentations = [
        ...updated.augmentations,
        {
          id: `aug_${Date.now()}`,
          name: displayName,
          type: item.augType || 'cyberware',
          essenceCost: item.essenceCost ?? 0.5,
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
    } else if (item.section === 'traits' || item.section === 'arts_martiaux') {
      updated.qualities = [
        ...updated.qualities,
        {
          id: `q_${Date.now()}`,
          name: displayName,
          type: item.qualityType || 'avantage',
          description: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
    } else if (item.section === 'magie') {
      updated.spellsAndPowers = [
        ...updated.spellsAndPowers,
        {
          id: `sp_${Date.now()}`,
          name: displayName,
          category: item.spellCategory || 'sort',
          notes: `${displayEffect} [${item.sourceRef}]`,
        },
      ]
    } else {
      updated.gear = [...updated.gear, `${displayName} — ${displayEffect} [${item.sourceRef}]`]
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
        setImportMessage(t('importNone'))
      } else {
        setSheets((prev) => [...imported, ...prev])
        setImportMessage(`${imported.length} ${t('importSuccess')}`)
      }
    } catch {
      setImportMessage(t('importError'))
    } finally {
      e.target.value = ''
      setTimeout(() => setImportMessage(null), 4000)
    }
  }

  const filteredSheets = sheets.filter((s) =>
    editionFilter === 'all' ? true : s.edition === editionFilter,
  )

  return (
    <div className="cyber-bg min-h-screen text-zinc-100">
      {/* Animated Cyber Grid & Scanlines */}
      <div className="cyber-grid pointer-events-none fixed inset-0 z-0" />
      <div className="cyber-scanlines pointer-events-none fixed inset-0 z-0" />

      {/* Cosmopolitan Neon Ticker */}
      <div className="no-print relative z-40 overflow-hidden border-b border-cyan-500/20 bg-zinc-950/90 py-1 font-mono text-[10px] tracking-[0.22em] text-cyan-300/80">
        <div className="cyber-marquee">
          <span className="pr-8">{t('tickerText')}</span>
          <span className="pr-8">{t('tickerText')}</span>
        </div>
      </div>

      {/* Top Navbar */}
      <header className="no-print sticky top-0 z-40 border-b border-zinc-800/80 bg-[#07080d]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <button
            onClick={() => setActiveTab('roster')}
            className="cyber-press flex items-center gap-3 text-left"
          >
            <div className="neon-amber flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/70 bg-gradient-to-br from-amber-400 to-orange-500 font-display text-sm font-bold text-zinc-950">
              SR
            </div>
            <div>
              <div className="flex items-center gap-2 font-display text-sm font-bold tracking-wider text-zinc-100">
                <span>
                  SHADOWRUN{' '}
                  <span className="neon-text-amber text-amber-400">ANARCHY 2.0</span>
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                />
              </div>
              <div className="font-mono text-[10px] font-medium uppercase tracking-widest text-cyan-400/80">
                {t('brandSubtitle')}
              </div>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setActiveTab('roster')}
              className={`cyber-press flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
                activeTab === 'roster'
                  ? 'border border-amber-500/45 bg-amber-500/15 text-amber-300 neon-amber'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>{t('navRoster')}</span>
              <span className="font-mono-num text-[11px] opacity-80">({sheets.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('sheet')}
              disabled={!activeSheet}
              className={`cyber-press flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold disabled:opacity-40 ${
                activeTab === 'sheet'
                  ? 'border border-cyan-500/45 bg-cyan-500/15 text-cyan-300 neon-cyan'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
              }`}
            >
              <FileText className="h-4 w-4" />
              {activeSheet ? activeSheet.name : t('navActiveSheet')}
            </button>

            <button
              onClick={() => setActiveTab('converter')}
              className={`cyber-press flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
                activeTab === 'converter'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-zinc-950 neon-amber'
                  : 'text-zinc-300 hover:bg-zinc-900 hover:text-amber-300'
              }`}
            >
              <ArrowRightLeft className="h-4 w-4" /> {t('navConverter')}
            </button>

            <button
              onClick={() => setActiveTab('catalog')}
              className={`cyber-press flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
                activeTab === 'catalog'
                  ? 'border border-fuchsia-500/45 bg-fuchsia-500/15 text-fuchsia-300 neon-fuchsia'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
              }`}
            >
              <BookOpen className="h-4 w-4" /> {t('navCatalog')}
            </button>

            <button
              onClick={() => setActiveTab('reference')}
              className={`cyber-press flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${
                activeTab === 'reference'
                  ? 'border border-cyan-500/45 bg-cyan-500/15 text-cyan-300 neon-cyan'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
              }`}
            >
              <Shield className="h-4 w-4" /> {t('navReference')}
            </button>

            <button
              onClick={() => setDiceOpen(true)}
              className="cyber-press ml-1 flex items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-500/15 px-3 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-zinc-950 neon-amber"
            >
              <Dices className="h-4 w-4" /> {t('navDice')}
            </button>

            {/* FR / EN Language Switcher */}
            <div className="ml-1 flex items-center rounded-lg border border-cyan-500/30 bg-zinc-900/90 p-0.5 font-mono text-[11px]">
              <Globe className="mx-1.5 h-3.5 w-3.5 text-cyan-400" />
              <button
                onClick={() => setLang('fr')}
                className={`cyber-press rounded px-2 py-1 font-bold ${
                  lang === 'fr'
                    ? 'bg-cyan-500 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLang('en')}
                className={`cyber-press rounded px-2 py-1 font-bold ${
                  lang === 'en'
                    ? 'bg-cyan-500 text-zinc-950'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                EN
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-6">
        <div key={activeTab} className="animate-panel-enter">
        {activeTab === 'roster' && (
          <div className="space-y-6">
            {/* Hero / Actions */}
            <div className="cyber-chamfer cyber-panel neon-amber relative flex flex-col justify-between gap-5 overflow-hidden border border-amber-500/35 bg-gradient-to-br from-[#0e1018] via-[#090b11] to-fuchsia-950/20 p-6 md:flex-row md:items-center">
              <div className="cyber-sweep" aria-hidden="true" />
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]" />
                    MATRIX LINK ONLINE
                  </span>
                  <span className="text-zinc-600">|</span>
                  <span className="text-fuchsia-400">SEATTLE · NEO-TOKYO · PARIS</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                  {t('heroTitlePrefix')}{' '}
                  <span className="neon-text-amber text-amber-400">SR6 &amp; Anarchy 2.0</span>
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">{t('heroSubtitle')}</p>

                {/* Live Telemetry Row */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2 font-mono-num text-[11px]">
                  <span className="rounded border border-zinc-800 bg-[#090b11] px-2.5 py-1 text-zinc-300">
                    {lang === 'en' ? 'RUNNERS' : 'RUNNERS'}{' '}
                    <strong className="text-cyan-300">{sheets.length}</strong>
                  </span>
                  <span className="rounded border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-amber-200">
                    SRAV2 <strong className="text-amber-400">{ANARCHY2_CATALOG.length}</strong>
                  </span>
                  <span className="rounded border border-fuchsia-500/25 bg-fuchsia-500/10 px-2.5 py-1 text-fuchsia-200">
                    SR6 <strong className="text-fuchsia-400">{SR6_CATALOG.length}</strong>
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleCreate('anarchy2')}
                  className="cyber-press neon-amber flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-black text-zinc-950 hover:brightness-110"
                >
                  <Plus className="h-4 w-4" /> {t('btnNewA2')}
                </button>
                <button
                  onClick={() => handleCreate('sr6')}
                  className="cyber-press neon-fuchsia flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-purple-600 px-4 py-2.5 text-xs font-black text-white hover:brightness-110"
                >
                  <Plus className="h-4 w-4" /> {t('btnNewSR6')}
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="cyber-press flex items-center gap-1.5 rounded-xl border border-cyan-500/35 bg-[#090b11] px-3.5 py-2.5 text-xs font-semibold text-cyan-200 hover:border-cyan-400 hover:bg-cyan-500/10"
                >
                  <Upload className="h-4 w-4" /> {t('btnImportJson')}
                </button>
                <button
                  onClick={() => exportJsonFile(sheets, 'shadowrun_runners_backup.json')}
                  className="cyber-press flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-[#090b11] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800"
                >
                  <Download className="h-4 w-4" /> {t('btnExportAll')}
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
              <div className="neon-cyan rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                {importMessage}
              </div>
            )}

            {/* Quick-create by Archetype */}
            <div className="cyber-panel rounded-2xl border border-zinc-800/90 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  {quickCreateEdition === 'anarchy2'
                    ? lang === 'en'
                      ? 'Quick-create specialized Anarchy 2.0 sheet by archetype:'
                      : 'Création rapide Anarchy 2.0 par archétype spécialisé :'
                    : lang === 'en'
                      ? 'Official SR6 pregenerated archetypes (10):'
                      : 'Archétypes officiels prétirés Shadowrun 6e (10) :'}
                </span>
                <div className="flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5">
                  <button
                    onClick={() => setQuickCreateEdition('anarchy2')}
                    className={`cyber-press rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                      quickCreateEdition === 'anarchy2'
                        ? 'bg-amber-500 text-zinc-950'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Anarchy 2.0
                  </button>
                  <button
                    onClick={() => setQuickCreateEdition('sr6')}
                    className={`cyber-press rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                      quickCreateEdition === 'sr6'
                        ? 'bg-fuchsia-600 text-white'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Shadowrun 6e (10)
                  </button>
                </div>
              </div>
              {quickCreateEdition === 'anarchy2' ? (
                <div className="flex flex-wrap gap-2">
                  {ARCHETYPE_PROFILES.filter((p) => p.id !== 'general').map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleCreateArchetype(p.id)}
                      title={lang === 'en' ? p.taglineEn : p.taglineFr}
                      className="cyber-press flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#090b11] px-3 py-1.5 text-xs font-bold text-zinc-200 hover:border-amber-400 hover:bg-amber-500/15 hover:text-amber-300"
                    >
                      <Plus className="h-3.5 w-3.5 text-amber-400" />
                      <span>{lang === 'en' ? p.labelEn : p.labelFr}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {SR6_OFFICIAL_ARCHETYPES.map((arch) => (
                    <button
                      key={arch.id}
                      onClick={() => handleCreateSR6Archetype(arch.id)}
                      title={`${lang === 'en' ? arch.taglineEn : arch.taglineFr} (${arch.sourceRef})`}
                      className="cyber-press flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#090b11] px-3 py-1.5 text-xs font-bold text-zinc-200 hover:border-fuchsia-400 hover:bg-fuchsia-500/15 hover:text-fuchsia-300"
                    >
                      <Plus className="h-3.5 w-3.5 text-fuchsia-400" />
                      <span>{lang === 'en' ? arch.labelEn : arch.labelFr}</span>
                      <span className="font-mono text-[10px] text-zinc-500">{arch.metatype}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Filter pills */}
            <div className="flex items-center gap-2">
              {(
                [
                  ['all', `${t('filterAll')} (${sheets.length})`],
                  [
                    'anarchy2',
                    `Anarchy 2.0 (${sheets.filter((s) => s.edition === 'anarchy2').length})`,
                  ],
                  ['sr6', `Shadowrun 6e (${sr6Sheets.length})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setEditionFilter(key)}
                  className={`cyber-press font-mono-num rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    editionFilter === key
                      ? 'bg-cyan-400 text-zinc-950 shadow-sm shadow-cyan-500/25'
                      : 'border border-zinc-800 bg-[#0e1018] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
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
                  className={`cyber-panel cyber-card-lift group flex flex-col justify-between rounded-2xl border border-zinc-800/90 border-l-2 p-5 ${
                    sheet.edition === 'anarchy2'
                      ? 'border-l-amber-400 hover:border-amber-400/60'
                      : 'border-l-fuchsia-500 hover:border-fuchsia-400/60'
                  }`}
                >
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                          sheet.edition === 'anarchy2'
                            ? 'bg-amber-500 text-zinc-950'
                            : 'bg-fuchsia-600 text-white'
                        }`}
                      >
                        {sheet.edition === 'anarchy2' ? 'Anarchy 2.0' : 'SR6'}
                      </span>
                      <span className="font-mono text-[11px] text-cyan-300/80">
                        {localizeMetatype(sheet.metatype, lang)}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-zinc-100 group-hover:text-white">
                      {sheet.name}
                    </h3>
                    <p className="text-xs text-zinc-400">{sheet.archetype || 'Shadowrunner'}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono-num text-[11px]">
                      {sheet.edition === 'anarchy2' ? (
                        <>
                          {(['FOR', 'AGI', 'VOL', 'LOG', 'CHA'] as const).map((k) => (
                            <span
                              key={k}
                              className="rounded border border-zinc-800 bg-[#090b11] px-2 py-0.5 text-zinc-300"
                            >
                              {localizeAttr(k, lang).slice(0, 3).toUpperCase()}{' '}
                              <strong className="text-amber-400">{sheet.attributes[k]}</strong>
                            </span>
                          ))}
                        </>
                      ) : (
                        <>
                          {(['CON', 'AGI', 'REA', 'FOR', 'VOL', 'LOG', 'INT', 'CHA'] as const).map(
                            (k) => (
                              <span
                                key={k}
                                className="rounded border border-zinc-800 bg-[#090b11] px-1.5 py-0.5 text-zinc-300"
                              >
                                {localizeAttr(k, lang)}{' '}
                                <strong className="text-fuchsia-400">{sheet.attributes[k]}</strong>
                              </span>
                            ),
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-zinc-800/80 pt-3">
                    <button
                      onClick={() => {
                        setActiveSheetId(sheet.id)
                        setActiveTab('sheet')
                      }}
                      className="cyber-press flex-1 rounded-lg border border-zinc-700 bg-zinc-800/80 py-2 text-xs font-bold text-zinc-100 hover:border-cyan-400/60 hover:bg-zinc-800"
                    >
                      {t('btnOpenSheet')}
                    </button>

                    {sheet.edition === 'sr6' && (
                      <button
                        onClick={() => handleConvertFromSR6Sheet(sheet)}
                        title={t('tooltipConvert')}
                        className="cyber-press rounded-lg border border-amber-500/40 bg-amber-500/15 p-2 text-amber-300 hover:bg-amber-500 hover:text-zinc-950"
                      >
                        <ArrowRightLeft className="h-4 w-4" />
                      </button>
                    )}

                    <button
                      onClick={() => handleDuplicate(sheet)}
                      title={t('tooltipDuplicate')}
                      className="cyber-press rounded-lg bg-zinc-800/90 p-2 text-zinc-400 hover:text-zinc-100"
                    >
                      <Copy className="h-4 w-4" />
                    </button>

                    <button
                      onClick={() => handleDelete(sheet.id)}
                      title={t('tooltipDelete')}
                      className="cyber-press rounded-lg bg-zinc-800/90 p-2 text-zinc-500 hover:text-rose-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sheet' &&
          activeSheet &&
          (activeSheet.edition === 'anarchy2' ? (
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
          ))}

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
            activeSR6Sheet={activeSR6Sheet}
            onAddCatalogItem={handleAddCatalogItem}
            onAddSR6CatalogItem={handleAddSR6CatalogItem}
          />
        )}

        {activeTab === 'reference' && <ReferenceView />}
        </div>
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
