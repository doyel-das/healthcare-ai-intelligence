import { useEffect } from 'react'
import type { Company } from '../types'
import { CATEGORY_LABELS, PRODUCT_TYPE_LABELS, isTodo } from '../types'
import { Todo } from './Todo'

interface Props {
  company: Company
  onClose: () => void
}

export function CompanyDetail({ company, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
        <div className="detail-header">
          <div>
            <h2>{company.name}</h2>
            <a href={company.website} target="_blank" rel="noreferrer" className="detail-website">
              {company.website}
            </a>
          </div>
          <button type="button" className="detail-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="detail-tags">
          <span className={`badge badge-cat-${company.category}`}>{CATEGORY_LABELS[company.category]}</span>
          <span className="badge badge-type">{PRODUCT_TYPE_LABELS[company.productType]}</span>
          <span className="badge badge-funding">{Field(company.fundingStage)}</span>
          <span className="badge badge-fit">Fit: {company.fitScore !== null ? company.fitScore : <Todo />}</span>
        </div>

        <Section title="What the AI Does">
          <Row label="" value={company.whatAIDoes} />
        </Section>

        <Section title="Operator Analysis">
          <Row label="Daily User" value={company.dailyUser} />
          <Row label="Economic Buyer" value={company.economicBuyer} />
          <Row label="Human in the Loop" value={company.humanInLoop} />
          <Row label="Integration Requirements" value={company.integrationRequirements} />
          <Row label="Moat" value={company.moat} />
          <Row label="Commoditization Risk" value={company.commoditizationRisk} />
          <Row label="Adjacent Expansion" value={company.adjacentExpansion} />
        </Section>

        <Section title="VC Lens">
          <Row label="Revenue Model" value={company.revenueModel} />
          <Row label="Unit Economics Notes" value={company.unitEconomicsNotes} />
          <Row label="3yr Defensibility" value={company.defensibility3yr} />
          <Row label="Market Size Intuition" value={company.marketSizeIntuition} />
        </Section>

        <Section title="Job Search">
          <Row label="Open Roles" value={company.openRoles} />
          <Row label="Warm Contacts" value={company.warmContacts} />
        </Section>

        <Section title="Synthesis">
          <Row label="My Thesis" value={company.myThesis} />
        </Section>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="detail-section">
      <h3>{title}</h3>
      {children}
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="detail-row">
      {label && <div className="detail-label">{label}</div>}
      <div className="detail-value">{Field(value)}</div>
    </div>
  )
}

function Field(value: string) {
  if (isTodo(value)) return <Todo />
  return value
}
