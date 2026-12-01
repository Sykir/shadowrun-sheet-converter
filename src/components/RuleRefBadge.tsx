import { BookMarked } from 'lucide-react'
import { localizeRef, useI18n } from '../i18n/translations'

interface RuleRefBadgeProps {
  citation: string
  className?: string
}

export function RuleRefBadge({ citation, className = '' }: RuleRefBadgeProps) {
  const { lang } = useI18n()
  const label = localizeRef(citation, lang)

  return (
    <span
      title={lang === 'fr' ? `Référence livre de règles : ${label}` : `Rulebook reference: ${label}`}
      className={`inline-flex items-center gap-1 rounded-md border border-cyan-500/35 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-tight text-cyan-300 ${className}`}
    >
      <BookMarked className="h-2.5 w-2.5 shrink-0 text-cyan-400" />
      <span>{label}</span>
    </span>
  )
}
