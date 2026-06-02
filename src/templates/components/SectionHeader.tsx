import type { ReactNode } from 'react'

interface Props {
  title: string
}

export function SectionHeader({ title }: Props) {
  return (
    <div className="pg-section-header">
      <span className="pg-section-title">{title}</span>
      <span className="pg-section-bar" />
    </div>
  )
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div className="pg-info-row">
      <span className="pg-info-label">{label}：</span>
      <span className="pg-info-value">{value}</span>
    </div>
  )
}

export function BulletList({ text }: { text: string }) {
  const lines = text.split('\n').filter((line) => line.trim())
  if (lines.length === 0) return null
  return (
    <ul className="pg-list">
      {lines.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  )
}

export function DetailBlock({ label, content }: { label: string; content: string }) {
  if (!content) return null
  return (
    <p className="pg-detail-block">
      <strong>{label}：</strong>
      {content}
    </p>
  )
}

export function EntryHeader({
  left,
  center,
  right,
}: {
  left: ReactNode
  center: ReactNode
  right: ReactNode
}) {
  return (
    <div className="pg-entry-header">
      <span className="pg-entry-left">{left}</span>
      <span className="pg-entry-center">{center}</span>
      <span className="pg-entry-right">{right}</span>
    </div>
  )
}

function formatDateRange(start: string, end: string, current?: boolean) {
  if (!start && !end) return ''
  const endLabel = current ? '至今' : end
  return [start, endLabel].filter(Boolean).join(' - ')
}

export { formatDateRange }
