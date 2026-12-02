import {
  Car,
  Cpu,
  Dices,
  Flame,
  Shield,
  Sparkles,
  Swords,
  Users,
  Wifi,
} from 'lucide-react'
import { useState } from 'react'
import { getArchetypeMeta } from '../data/archetypes'
import {
  computeAnarchy2Derived,
  computeAnarchySkillPool,
  computeAnarchyWeaponDamage,
} from '../engine/calculations'
import { localizeSkill, useI18n } from '../i18n/translations'
import type { Anarchy2Character, ArchetypeProfile } from '../types/shadowrun'
import type { DiceRollPreset } from './DiceRollerModal'
import { RuleRefBadge } from './RuleRefBadge'

interface ArchetypeFocusPanelProps {
  character: Anarchy2Character
  profile: ArchetypeProfile
  onOpenDice: (preset: DiceRollPreset) => void
}

export function ArchetypeFocusPanel({
  character,
  profile,
  onOpenDice,
}: ArchetypeFocusPanelProps) {
  const { lang } = useI18n()
  const [godScore, setGodScore] = useState(0)

  if (profile === 'general') return null

  const meta = getArchetypeMeta(profile)
  const derived = computeAnarchy2Derived(character)

  const priorityPools = meta.prioritySkillsA2
    .map((skillId) => {
      const sk = character.skills.find((s) => s.id === skillId)
      if (!sk) return null
      const base = computeAnarchySkillPool(character, sk)
      return { skill: sk, ...base }
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)

  const borderClass =
    meta.accent === 'cyan'
      ? 'border-cyan-500/40 neon-cyan'
      : meta.accent === 'violet'
        ? 'border-violet-500/40'
        : meta.accent === 'fuchsia'
          ? 'border-fuchsia-500/40 neon-fuchsia'
          : meta.accent === 'emerald'
            ? 'border-emerald-500/40'
            : meta.accent === 'rose'
              ? 'border-rose-500/40'
              : 'border-amber-500/40'

  const renderIcon = () => {
    switch (profile) {
      case 'rigger':
        return <Car className="h-5 w-5 text-amber-400" />
      case 'decker':
        return <Cpu className="h-5 w-5 text-cyan-400" />
      case 'technomancer':
        return <Wifi className="h-5 w-5 text-cyan-400" />
      case 'mage':
        return <Sparkles className="h-5 w-5 text-violet-400" />
      case 'adept':
        return <Flame className="h-5 w-5 text-emerald-400" />
      case 'street_sam':
        return <Swords className="h-5 w-5 text-rose-400" />
      case 'face':
        return <Users className="h-5 w-5 text-fuchsia-400" />
      default:
        return <Shield className="h-5 w-5 text-amber-400" />
    }
  }

  const vehiclesAndDrones = character.assets.filter(
    (a) => a.category === 'vehicule' || a.category === 'drone' || a.name.toLowerCase().includes('ccr') || a.name.toLowerCase().includes('ccv'),
  )
  const deckAssets = character.assets.filter(
    (a) =>
      a.category === 'cyberdeck' ||
      a.name.toLowerCase().includes('deck') ||
      a.name.toLowerCase().includes('prog'),
  )
  const magicAssets = character.assets.filter(
    (a) => a.category === 'eveille' || a.category === 'focus' || a.name.toLowerCase().includes('mentor'),
  )
  const adeptPowers = character.assets.filter(
    (a) => a.category === 'pouvoir' || a.category === 'eveille',
  )
  const cyberAndBio = character.assets.filter(
    (a) => a.category === 'cyberware' || a.category === 'bioware',
  )
  const contactAssets = character.assets.filter((a) => a.category === 'contact')

  return (
    <div className={`cyber-panel print-card rounded-2xl p-4 ${borderClass}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {renderIcon()}
          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-100">
              {lang === 'en' ? `Specialized HUD — ${meta.labelEn}` : `Vue spécialisée — ${meta.labelFr}`}
            </h2>
            <p className="text-[11px] text-zinc-400">
              {lang === 'en' ? meta.taglineEn : meta.taglineFr}
            </p>
          </div>
        </div>
        <RuleRefBadge citation={meta.sourceRef} />
      </div>

      {/* Quick Roll Bar for Archetype Key Skills */}
      <div className="no-print mb-4 flex flex-wrap gap-2">
        {priorityPools.map(({ skill, dicePool, rr }) => (
          <button
            key={skill.id}
            onClick={() =>
              onOpenDice({
                mode: 'anarchy2',
                label: localizeSkill(skill.id, skill.name, lang),
                pool: dicePool,
                rr,
              })
            }
            className="cyber-press flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-950/90 px-3 py-1.5 text-xs transition-[border-color,background-color] duration-150 hover:border-amber-400 hover:bg-zinc-900"
          >
            <Dices className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-semibold text-zinc-200">
              {localizeSkill(skill.id, skill.name, lang)}
            </span>
            <span className="font-mono-num font-black text-amber-400">{dicePool}</span>
            {rr > 0 && (
              <span className="font-mono-num rounded bg-emerald-500/20 px-1 text-[10px] font-bold text-emerald-300">
                RR {rr}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Role-specific sub-panels */}
      {profile === 'rigger' && (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {vehiclesAndDrones.length > 0 ? (
            vehiclesAndDrones.map((vd) => (
              <div
                key={vd.id}
                className="rounded-xl border border-amber-500/25 bg-zinc-950/80 p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-amber-300">{vd.name}</span>
                  <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] uppercase text-zinc-400">
                    {vd.category}
                  </span>
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">{vd.description}</p>
              </div>
            ))
          ) : (
            <p className="text-xs text-zinc-400">
              {lang === 'en'
                ? 'Add a Control Rig, RCC, Vehicle or Drone from the Catalog.'
                : 'Ajoutez un CCV, CCR, Véhicule ou Drone depuis le Catalogue.'}
            </p>
          )}
        </div>
      )}

      {(profile === 'decker' || profile === 'technomancer') && (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-cyan-500/30 bg-zinc-950/80 p-3 text-xs space-y-2">
            {profile === 'technomancer' ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-cyan-300">
                    {lang === 'en' ? 'Living Persona' : 'Persona incarné'}
                  </span>
                  <span className="font-mono text-amber-300">
                    FW {character.attributes.VOL} · ATK {character.attributes.CHA}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400">
                  {character.spells.length}{' '}
                  {lang === 'en' ? 'complex form(s) active' : 'forme(s) complexe(s) connue(s)'} ·{' '}
                  {lang === 'en' ? 'Matrix Armor' : 'Armure matricielle'}: +{derived.matrixArmorBonus}
                </p>
              </>
            ) : deckAssets.length > 0 ? (
              deckAssets.map((d) => (
                <div key={d.id} className="border-b border-zinc-800/80 pb-1.5 last:border-0 last:pb-0">
                  <div className="font-bold text-cyan-300">{d.name}</div>
                  <div className="text-[11px] text-zinc-400">{d.description}</div>
                </div>
              ))
            ) : (
              <p className="text-[11px] text-zinc-400">
                {lang === 'en'
                  ? 'Add a Cyberdeck or Program from the Catalog.'
                  : 'Ajoutez un Cyberdeck ou Programme depuis le Catalogue.'}
              </p>
            )}
          </div>

          {/* GOD / Score de Surveillance Tracker */}
          <div className="no-print flex flex-col justify-between rounded-xl border border-cyan-500/30 bg-zinc-950/80 p-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-cyan-300">
                {lang === 'en' ? 'GOD / Overwatch Score' : 'Surveillance DIEU (SS)'}
              </span>
              <span
                className={`font-mono-num text-sm font-black ${
                  godScore >= 40 ? 'text-rose-400' : godScore >= 25 ? 'text-amber-400' : 'text-cyan-300'
                }`}
              >
                {godScore} / 40
              </span>
            </div>
            <div className="my-2 h-2 w-full overflow-hidden rounded-full bg-zinc-800">
              <div
                className={`h-full w-full origin-left transition-transform duration-200 ease-out ${
                  godScore >= 40 ? 'bg-rose-500' : godScore >= 25 ? 'bg-amber-500' : 'bg-cyan-400'
                }`}
                style={{ transform: `scaleX(${Math.min(1, godScore / 40)})` }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              {[1, 3, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setGodScore((s) => Math.min(40, s + n))}
                  className="cyber-press font-mono-num rounded border border-zinc-700 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-200 transition-colors hover:border-cyan-400"
                >
                  +{n}
                </button>
              ))}
              <button
                onClick={() => setGodScore(0)}
                className="cyber-press ml-auto rounded border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-400 transition-colors hover:text-zinc-100"
              >
                Reboot (0)
              </button>
            </div>
          </div>
        </div>
      )}

      {profile === 'mage' && (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-violet-500/30 bg-zinc-950/80 p-3 text-xs space-y-1.5">
            <div className="font-bold text-violet-300">
              {lang === 'en' ? 'Awakened & Foci' : 'Éveil, Mentors & Focus'}
            </div>
            {magicAssets.length > 0 ? (
              magicAssets.map((a) => (
                <div key={a.id} className="text-[11px] text-zinc-300">
                  <strong className="text-violet-200">{a.name}</strong> — {a.description}
                </div>
              ))
            ) : (
              <p className="text-[11px] text-zinc-500">—</p>
            )}
          </div>
          <div className="rounded-xl border border-violet-500/30 bg-zinc-950/80 p-3 text-xs space-y-1">
            <div className="font-bold text-violet-300">
              {lang === 'en' ? `Spells (${character.spells.length})` : `Sorts (${character.spells.length})`}
            </div>
            {character.spells.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {character.spells.map((sp) => (
                  <span
                    key={sp.id}
                    className="rounded border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[11px] text-violet-200"
                  >
                    {sp.name} ({sp.threshold})
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-zinc-500">—</p>
            )}
          </div>
        </div>
      )}

      {profile === 'adept' && (
        <div className="flex flex-wrap gap-2">
          {adeptPowers.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-emerald-500/30 bg-zinc-950/80 px-3 py-2 text-xs"
            >
              <div className="font-bold text-emerald-300">{p.name}</div>
              <div className="text-[11px] text-zinc-400">{p.description}</div>
            </div>
          ))}
        </div>
      )}

      {profile === 'street_sam' && (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-rose-500/30 bg-zinc-950/80 p-3 text-xs space-y-1">
            <div className="font-bold text-rose-300">
              {lang === 'en' ? 'Arsenal & Damage' : 'Arsenal & Dégâts'}
            </div>
            {character.weapons.map((w) => (
              <div key={w.id} className="flex items-center justify-between text-[11px]">
                <span className="text-zinc-200">{w.name}</span>
                <span className="font-mono-num font-bold text-amber-300">
                  {computeAnarchyWeaponDamage(w.damage, character.attributes.FOR)} · {w.ranges}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-zinc-950/80 p-3 text-xs space-y-1">
            <div className="font-bold text-rose-300">
              {lang === 'en' ? `Augmentations (${cyberAndBio.length})` : `Augmentations (${cyberAndBio.length})`}
            </div>
            {cyberAndBio.map((c) => (
              <div key={c.id} className="text-[11px] text-zinc-300">
                <strong>{c.name}</strong> (<span className="font-mono-num">ESS -{c.essenceCost}</span>)
              </div>
            ))}
          </div>
        </div>
      )}

      {profile === 'face' && (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-fuchsia-500/30 bg-zinc-950/80 p-3 text-xs space-y-1">
            <div className="font-bold text-fuchsia-300">
              {lang === 'en' ? `Contacts (${contactAssets.length})` : `Contacts (${contactAssets.length})`}
            </div>
            {contactAssets.length > 0 ? (
              contactAssets.map((c) => (
                <div key={c.id} className="text-[11px] text-zinc-300">
                  <strong>{c.name}</strong> — {c.description}
                </div>
              ))
            ) : (
              <p className="text-[11px] text-zinc-500">
                {lang === 'en' ? 'No contact asset listed yet.' : 'Aucun atout de contact enregistré.'}
              </p>
            )}
          </div>
          <div className="rounded-xl border border-fuchsia-500/30 bg-zinc-950/80 p-3 text-xs space-y-1">
            <div className="font-bold text-fuchsia-300">
              {lang === 'en' ? 'Signature Cues' : 'Répliques favorites'}
            </div>
            {character.cues.slice(0, 3).map((cue, idx) => (
              <div key={idx} className="text-[11px] italic text-zinc-300">
                {cue}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
