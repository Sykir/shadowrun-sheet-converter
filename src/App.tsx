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

  const totalCatalogEntries = ANARCHY2_CATALOG.length + SR6_CATALOG.length

  const chapters: Array<{
    id: TabId
    roman: string
    label: string
    meta?: string
    disabled?: boolean
    icon: typeof Users
    accent: 'brass' | 'cyan' | 'carmine'
  }> = [
    {
      id: 'roster',
      roman: 'I',
      label: t('navRoster'),
      meta: `${sheets.length}`,
      icon: Users,
      accent: 'brass',
    },
    {
      id: 'sheet',
      roman: 'II',
      label: activeSheet ? activeSheet.name : t('navActiveSheet'),
      meta: activeSheet ? (activeSheet.edition === 'anarchy2' ? 'SRA2' : 'SR6') : '—',
      disabled: !activeSheet,
      icon: FileText,
      accent: 'cyan',
    },
    {
      id: 'converter',
      roman: 'III',
      label: t('navConverter'),
      meta: 'SR6 → A2',
      icon: ArrowRightLeft,
      accent: 'brass',
    },
    {
      id: 'catalog',
      roman: 'IV',
      label: t('navCatalog'),
      meta: `${totalCatalogEntries}`,
      icon: BookOpen,
      accent: 'carmine',
    },
    {
      id: 'reference',
      roman: 'V',
      label: t('navReference'),
      meta: 'MJ & Tarot',
      icon: Shield,
      accent: 'cyan',
    },
  ]

  return (
    <div className="codex-bg min-h-screen text-[#EDE8DC] lg:flex">
      {/* ==================== DESKTOP BOOK-SPINE INDEX RAIL ==================== */}
      <aside className="no-print codex-spine hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[272px] lg:shrink-0 lg:flex-col lg:justify-between">
        <div className="flex flex-col overflow-y-auto">
          {/* Colophon / Book Titleplate */}
          <button
            onClick={() => setActiveTab('roster')}
            className="cyber-press border-b border-[#262A32] px-5 py-5 text-left hover:bg-[#121417]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9589]">
                CODEX · VIᵉ MONDE
              </span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2 w-2 bg-[#E5A024]" />
                <span className="h-2 w-2 bg-[#E11D48]" />
                <span className="h-2 w-2 bg-[#22D3EE]" />
              </span>
            </div>
            <div className="font-serif-codex mt-1.5 text-2xl font-semibold tracking-tight text-[#EDE8DC]">
              Shadowrun
            </div>
            <div className="mt-0.5 flex items-center gap-2 font-mono text-[11px] text-[#9A9589]">
              <span className="text-[#E5A024]">Anarchy 2.0</span>
              <span className="text-[#3A404D]">/</span>
              <span className="text-[#FB7185]">6ᵉ Édition</span>
            </div>
          </button>

          {/* Table des matières (Chapter Index) */}
          <nav aria-label="Navigation principale" className="px-3 py-4">
            <div className="mb-2 px-2 font-mono text-[10px] tracking-[0.14em] text-[#66625A]">
              {lang === 'en' ? 'TABLE OF CONTENTS' : 'TABLE DES MATIÈRES'}
            </div>
            <div className="space-y-1">
              {chapters.map((ch) => {
                const Icon = ch.icon
                const isActive = activeTab === ch.id
                const activeBorder =
                  ch.accent === 'brass'
                    ? 'border-l-[#E5A024] bg-[#171A1E] text-[#EDE8DC]'
                    : ch.accent === 'carmine'
                      ? 'border-l-[#E11D48] bg-[#171A1E] text-[#EDE8DC]'
                      : 'border-l-[#22D3EE] bg-[#171A1E] text-[#EDE8DC]'
                const activeMeta =
                  ch.accent === 'brass'
                    ? 'text-[#E5A024]'
                    : ch.accent === 'carmine'
                      ? 'text-[#FB7185]'
                      : 'text-[#22D3EE]'

                return (
                  <button
                    key={ch.id}
                    onClick={() => setActiveTab(ch.id)}
                    disabled={ch.disabled}
                    className={`cyber-press flex w-full items-center justify-between gap-2 rounded-[3px] border-l-2 px-2.5 py-2.5 text-left text-xs disabled:cursor-not-allowed disabled:opacity-35 ${
                      isActive
                        ? activeBorder
                        : 'border-l-transparent text-[#9A9589] hover:bg-[#121417] hover:text-[#EDE8DC]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span className="font-mono-num w-5 shrink-0 text-[10px] text-[#66625A]">
                        {ch.roman}.
                      </span>
                      <Icon className="h-3.5 w-3.5 shrink-0 opacity-80" />
                      <span className="truncate font-medium">{ch.label}</span>
                    </span>
                    {ch.meta && (
                      <span
                        className={`font-mono-num shrink-0 text-[10px] font-semibold ${
                          isActive ? activeMeta : 'text-[#66625A]'
                        }`}
                      >
                        {ch.meta}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          </nav>

          {/* Active Runner Signet (Bookmark) */}
          {activeSheet && (
            <div className="mx-3 mt-1 rounded-[3px] border border-[#262A32] bg-[#080A0C] p-3">
              <div className="flex items-center justify-between border-b border-[#262A32] pb-2">
                <span className="font-mono text-[10px] text-[#66625A]">
                  {lang === 'en' ? 'Active bookmark' : 'Signet actif'}
                </span>
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    activeSheet.edition === 'anarchy2' ? 'text-[#E5A024]' : 'text-[#FB7185]'
                  }`}
                >
                  {activeSheet.edition === 'anarchy2' ? 'Anarchy 2.0' : 'SR6'}
                </span>
              </div>
              <div className="font-serif-codex mt-2 truncate text-base font-semibold text-[#EDE8DC]">
                {activeSheet.name}
              </div>
              <div className="truncate font-mono text-[11px] text-[#9A9589]">
                {localizeMetatype(activeSheet.metatype, lang)} ·{' '}
                {activeSheet.archetype || 'Shadowrunner'}
              </div>
              {activeTab !== 'sheet' && (
                <button
                  onClick={() => setActiveTab('sheet')}
                  className="cyber-press mt-2.5 w-full rounded-[3px] border border-[#3A404D] bg-[#121417] py-1.5 text-[11px] font-semibold text-[#EDE8DC] hover:border-[#22D3EE] hover:text-[#22D3EE]"
                >
                  {t('btnOpenSheet')}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Spine Footer: Dice Tray + Language + Edition Legend */}
        <div className="space-y-3 border-t border-[#262A32] bg-[#0B0C0E]/70 p-4">
          <button
            onClick={() => setDiceOpen(true)}
            className="cyber-press flex w-full items-center justify-center gap-2 rounded-[3px] border border-[#E5A024]/60 bg-[#E5A024]/10 px-3 py-2.5 text-xs font-bold text-[#E5A024] hover:bg-[#E5A024] hover:text-[#0B0C0E]"
          >
            <Dices className="h-4 w-4" />
            <span>{t('navDice')}</span>
          </button>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#66625A]">
              <Globe className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>{lang === 'fr' ? 'VF' : 'EN'}</span>
            </div>
            <div className="flex rounded-[3px] border border-[#262A32] bg-[#080A0C] p-0.5 font-mono text-[11px]">
              <button
                onClick={() => setLang('fr')}
                className={`cyber-press rounded-[2px] px-2 py-0.5 font-semibold ${
                  lang === 'fr'
                    ? 'bg-[#22D3EE] text-[#0B0C0E]'
                    : 'text-[#9A9589] hover:text-[#EDE8DC]'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLang('en')}
                className={`cyber-press rounded-[2px] px-2 py-0.5 font-semibold ${
                  lang === 'en'
                    ? 'bg-[#22D3EE] text-[#0B0C0E]'
                    : 'text-[#9A9589] hover:text-[#EDE8DC]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ==================== MOBILE / TABLET FOLIO HEADER ==================== */}
      <div className="no-print sticky top-0 z-40 border-b border-[#262A32] bg-[#0B0C0E]/95 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between px-4 py-2.5">
          <button
            onClick={() => setActiveTab('roster')}
            className="cyber-press flex items-baseline gap-2 text-left"
          >
            <span className="font-serif-codex text-lg font-semibold text-[#EDE8DC]">
              Shadowrun
            </span>
            <span className="font-mono text-[10px] text-[#E5A024]">Codex</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDiceOpen(true)}
              className="cyber-press flex items-center gap-1.5 rounded-[3px] border border-[#E5A024]/50 bg-[#E5A024]/10 px-2.5 py-1.5 text-xs font-semibold text-[#E5A024]"
            >
              <Dices className="h-3.5 w-3.5" />
              <span>{t('navDice')}</span>
            </button>

            <div className="flex rounded-[3px] border border-[#262A32] bg-[#080A0C] p-0.5 font-mono text-[10px]">
              <button
                onClick={() => setLang('fr')}
                className={`rounded-[2px] px-1.5 py-0.5 font-semibold ${
                  lang === 'fr' ? 'bg-[#22D3EE] text-[#0B0C0E]' : 'text-[#9A9589]'
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLang('en')}
                className={`rounded-[2px] px-1.5 py-0.5 font-semibold ${
                  lang === 'en' ? 'bg-[#22D3EE] text-[#0B0C0E]' : 'text-[#9A9589]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto border-t border-[#262A32] px-3 py-1.5">
          {chapters.map((ch) => {
            const Icon = ch.icon
            const isActive = activeTab === ch.id
            return (
              <button
                key={ch.id}
                onClick={() => setActiveTab(ch.id)}
                disabled={ch.disabled}
                className={`cyber-press flex shrink-0 items-center gap-1.5 rounded-[3px] px-2.5 py-1.5 text-xs font-medium disabled:opacity-35 ${
                  isActive
                    ? 'bg-[#171A1E] text-[#EDE8DC] ring-1 ring-[#3A404D]'
                    : 'text-[#9A9589]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{ch.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* ==================== MAIN FOLIO STAGE ==================== */}
      <main className="relative z-10 min-w-0 flex-1 px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
        <div key={activeTab} className="animate-panel-enter mx-auto max-w-6xl">
          {activeTab === 'roster' && (
            <div className="space-y-8">
              {/* Top Asymmetrical Editorial Folio Spread */}
              <section className="grid gap-6 border-b border-[#262A32] pb-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <div className="font-mono text-[11px] text-[#9A9589]">
                    {lang === 'en'
                      ? 'Chapter I — Runner Dossiers & Edition Bridge'
                      : 'Chapitre I — Dossiers des Runners & Passerelle d’éditions'}
                  </div>
                  <h1 className="font-serif-codex mt-2 text-3xl font-semibold leading-[1.12] tracking-tight text-[#EDE8DC] sm:text-4xl">
                    {t('heroTitlePrefix')} SR6 &amp; Anarchy 2.0
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9A9589]">
                    {t('heroSubtitle')}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      onClick={() => handleCreate('anarchy2')}
                      className="cyber-press flex items-center gap-1.5 rounded-[3px] bg-[#E5A024] px-4 py-2.5 text-xs font-bold text-[#0B0C0E] hover:brightness-110"
                    >
                      <Plus className="h-4 w-4" /> {t('btnNewA2')}
                    </button>
                    <button
                      onClick={() => handleCreate('sr6')}
                      className="cyber-press flex items-center gap-1.5 rounded-[3px] bg-[#E11D48] px-4 py-2.5 text-xs font-bold text-white hover:brightness-110"
                    >
                      <Plus className="h-4 w-4" /> {t('btnNewSR6')}
                    </button>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="cyber-press flex items-center gap-1.5 rounded-[3px] border border-[#3A404D] bg-[#121417] px-3.5 py-2.5 text-xs font-semibold text-[#EDE8DC] hover:border-[#22D3EE] hover:text-[#22D3EE]"
                    >
                      <Upload className="h-4 w-4" /> {t('btnImportJson')}
                    </button>
                    <button
                      onClick={() => exportJsonFile(sheets, 'shadowrun_runners_backup.json')}
                      className="cyber-press flex items-center gap-1.5 rounded-[3px] border border-[#262A32] bg-[#080A0C] px-3.5 py-2.5 text-xs font-semibold text-[#9A9589] hover:border-[#3A404D] hover:text-[#EDE8DC]"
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

                {/* Right 5 Cols: Ruled Codex Ledger */}
                <div className="codex-terminal rounded-[3px] p-4 lg:col-span-5">
                  <div className="mb-3 flex items-center justify-between border-b border-[#262A32] pb-2 font-mono text-[10px] text-[#9A9589]">
                    <span>{lang === 'en' ? 'CODEX INVENTORY' : 'INVENTAIRE DU CODEX'}</span>
                    <span className="text-[#22D3EE]">VF · 2082</span>
                  </div>
                  <dl className="divide-y divide-[#262A32] font-mono-num text-xs">
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-[#9A9589]">
                        {lang === 'en' ? 'Active runners' : 'Runners au dossier'}
                      </dt>
                      <dd className="font-semibold text-[#EDE8DC]">{sheets.length}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-[#9A9589]">
                        {lang === 'en' ? 'Shadowrun 6e library' : 'Bibliothèque SR6 (3 livres)'}
                      </dt>
                      <dd className="font-semibold text-[#FB7185]">{SR6_CATALOG.length}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <dt className="text-[#9A9589]">
                        {lang === 'en' ? 'Anarchy 2.0 library' : 'Bibliothèque Anarchy 2.0'}
                      </dt>
                      <dd className="font-semibold text-[#E5A024]">{ANARCHY2_CATALOG.length}</dd>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <dt className="text-[#9A9589]">
                        {lang === 'en' ? 'GM Screen & Tarot' : 'Tables MJ & Arcanes'}
                      </dt>
                      <dd className="font-semibold text-[#22D3EE]">17 + 22</dd>
                    </div>
                  </dl>
                </div>
              </section>

              {importMessage && (
                <div className="rounded-[3px] border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                  {importMessage}
                </div>
              )}

              {/* Quick-create by Archetype — Editorial Index Strip */}
              <section className="codex-folio rounded-[3px] p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#262A32] pb-3">
                  <div>
                    <h2 className="font-serif-codex text-lg font-semibold text-[#EDE8DC]">
                      {quickCreateEdition === 'anarchy2'
                        ? lang === 'en'
                          ? 'Quick-create by Anarchy 2.0 archetype'
                          : 'Création rapide Anarchy 2.0 par archétype'
                        : lang === 'en'
                          ? 'Official SR6 pregenerated archetypes (10)'
                          : 'Archétypes officiels prétirés Shadowrun 6e (10)'}
                    </h2>
                  </div>
                  <div className="flex rounded-[3px] border border-[#262A32] bg-[#080A0C] p-0.5">
                    <button
                      onClick={() => setQuickCreateEdition('anarchy2')}
                      className={`cyber-press rounded-[2px] px-3 py-1 text-xs font-semibold ${
                        quickCreateEdition === 'anarchy2'
                          ? 'bg-[#E5A024] text-[#0B0C0E]'
                          : 'text-[#9A9589] hover:text-[#EDE8DC]'
                      }`}
                    >
                      Anarchy 2.0
                    </button>
                    <button
                      onClick={() => setQuickCreateEdition('sr6')}
                      className={`cyber-press rounded-[2px] px-3 py-1 text-xs font-semibold ${
                        quickCreateEdition === 'sr6'
                          ? 'bg-[#E11D48] text-white'
                          : 'text-[#9A9589] hover:text-[#EDE8DC]'
                      }`}
                    >
                      Shadowrun 6e (10)
                    </button>
                  </div>
                </div>

                {quickCreateEdition === 'anarchy2' ? (
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                    {ARCHETYPE_PROFILES.filter((p) => p.id !== 'general').map((p) => (
                      <button
                        key={p.id}
                        onClick={() => handleCreateArchetype(p.id)}
                        className="cyber-press group flex items-center justify-between rounded-[3px] border border-[#262A32] bg-[#080A0C] px-3 py-2 text-left hover:border-[#E5A024]/70 hover:bg-[#171A1E]"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="truncate text-xs font-semibold text-[#EDE8DC] group-hover:text-[#E5A024]">
                            {lang === 'en' ? p.labelEn : p.labelFr}
                          </div>
                          <div className="truncate text-[11px] text-[#66625A]">
                            {lang === 'en' ? p.taglineEn : p.taglineFr}
                          </div>
                        </div>
                        <Plus className="h-3.5 w-3.5 shrink-0 text-[#E5A024]" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                    {SR6_OFFICIAL_ARCHETYPES.map((arch) => (
                      <button
                        key={arch.id}
                        onClick={() => handleCreateSR6Archetype(arch.id)}
                        title={`${lang === 'en' ? arch.taglineEn : arch.taglineFr} (${arch.sourceRef})`}
                        className="cyber-press group flex items-center justify-between rounded-[3px] border border-[#262A32] bg-[#080A0C] px-3 py-2 text-left hover:border-[#E11D48]/70 hover:bg-[#171A1E]"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="truncate text-xs font-semibold text-[#EDE8DC] group-hover:text-[#FB7185]">
                            {lang === 'en' ? arch.labelEn : arch.labelFr}
                          </div>
                          <div className="truncate font-mono text-[10px] text-[#66625A]">
                            {arch.metatype}
                          </div>
                        </div>
                        <Plus className="h-3.5 w-3.5 shrink-0 text-[#FB7185]" />
                      </button>
                    ))}
                  </div>
                )}
              </section>

              {/* Roster Section Header + Filter */}
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262A32] pb-3">
                  <h2 className="font-serif-codex text-xl font-semibold text-[#EDE8DC]">
                    {lang === 'en' ? 'Runner Dossiers' : 'Dossiers enregistrés'}
                  </h2>

                  <div className="flex items-center gap-1.5">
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
                        className={`cyber-press font-mono-num rounded-[3px] px-3 py-1.5 text-xs font-semibold ${
                          editionFilter === key
                            ? 'bg-[#EDE8DC] text-[#0B0C0E]'
                            : 'border border-[#262A32] bg-[#121417] text-[#9A9589] hover:border-[#3A404D] hover:text-[#EDE8DC]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dossier Cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredSheets.map((sheet, idx) => {
                    const isA2 = sheet.edition === 'anarchy2'
                    const folioNo = String(idx + 1).padStart(2, '0')
                    return (
                      <article
                        key={sheet.id}
                        className={`codex-folio cyber-card-lift group flex flex-col justify-between rounded-[3px] border-t-2 p-5 ${
                          isA2
                            ? 'border-t-[#E5A024] hover:border-[#E5A024]/60'
                            : 'border-t-[#E11D48] hover:border-[#E11D48]/60'
                        }`}
                      >
                        <div>
                          <div className="mb-3 flex items-center justify-between border-b border-[#262A32] pb-2">
                            <span className="font-mono-num text-[11px] text-[#66625A]">
                              N° {folioNo}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[11px] text-[#9A9589]">
                                {localizeMetatype(sheet.metatype, lang)}
                              </span>
                              <span
                                className={`rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                                  isA2
                                    ? 'bg-[#E5A024]/15 text-[#E5A024]'
                                    : 'bg-[#E11D48]/15 text-[#FB7185]'
                                }`}
                              >
                                {isA2 ? 'SRA2' : 'SR6'}
                              </span>
                            </div>
                          </div>

                          <h3 className="font-serif-codex text-xl font-semibold text-[#EDE8DC]">
                            {sheet.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#9A9589]">
                            {sheet.archetype || 'Shadowrunner'}
                          </p>

                          {/* Ruled Attribute Matrix */}
                          <div className="mt-4 overflow-hidden rounded-[2px] border border-[#262A32] bg-[#080A0C]">
                            {isA2 ? (
                              <div className="grid grid-cols-5 divide-x divide-[#262A32] text-center font-mono-num">
                                {(['FOR', 'AGI', 'VOL', 'LOG', 'CHA'] as const).map((k) => (
                                  <div key={k} className="px-1 py-1.5">
                                    <div className="text-[9px] text-[#66625A]">
                                      {localizeAttr(k, lang).slice(0, 3).toUpperCase()}
                                    </div>
                                    <div className="text-xs font-bold text-[#E5A024]">
                                      {sheet.attributes[k]}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="grid grid-cols-4 divide-x divide-y divide-[#262A32] text-center font-mono-num">
                                {(['CON', 'AGI', 'REA', 'FOR', 'VOL', 'LOG', 'INT', 'CHA'] as const).map(
                                  (k) => (
                                    <div key={k} className="px-1 py-1">
                                      <div className="text-[9px] text-[#66625A]">
                                        {localizeAttr(k, lang)}
                                      </div>
                                      <div className="text-xs font-bold text-[#FB7185]">
                                        {sheet.attributes[k]}
                                      </div>
                                    </div>
                                  ),
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-5 flex items-center gap-2 border-t border-[#262A32] pt-3">
                          <button
                            onClick={() => {
                              setActiveSheetId(sheet.id)
                              setActiveTab('sheet')
                            }}
                            className="cyber-press flex-1 rounded-[3px] border border-[#3A404D] bg-[#171A1E] py-2 text-xs font-semibold text-[#EDE8DC] hover:border-[#22D3EE] hover:text-[#22D3EE]"
                          >
                            {t('btnOpenSheet')}
                          </button>

                          {!isA2 && (
                            <button
                              onClick={() => handleConvertFromSR6Sheet(sheet)}
                              title={t('tooltipConvert')}
                              className="cyber-press rounded-[3px] border border-[#E5A024]/40 bg-[#E5A024]/10 p-2 text-[#E5A024] hover:bg-[#E5A024] hover:text-[#0B0C0E]"
                            >
                              <ArrowRightLeft className="h-4 w-4" />
                            </button>
                          )}

                          <button
                            onClick={() => handleDuplicate(sheet)}
                            title={t('tooltipDuplicate')}
                            className="cyber-press rounded-[3px] border border-[#262A32] bg-[#080A0C] p-2 text-[#9A9589] hover:border-[#3A404D] hover:text-[#EDE8DC]"
                          >
                            <Copy className="h-4 w-4" />
                          </button>

                          <button
                            onClick={() => handleDelete(sheet.id)}
                            title={t('tooltipDelete')}
                            className="cyber-press rounded-[3px] border border-[#262A32] bg-[#080A0C] p-2 text-[#66625A] hover:border-rose-500/40 hover:text-rose-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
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
