import { useMemo, useState } from 'react'
import type { Company } from '../types'
import { CATEGORY_LABELS, PRODUCT_TYPE_LABELS } from '../types'
import { Todo } from './Todo'

type SortKey = 'name' | 'category' | 'productType' | 'fundingStage' | 'fitScore'
type SortDir = 'asc' | 'desc'

interface Props {
  companies: Company[]
  onSelect: (c: Company) => void
}

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: 'name', label: 'Company' },
  { key: 'category', label: 'Category' },
  { key: 'productType', label: 'Product Type' },
  { key: 'fundingStage', label: 'Funding Stage' },
  { key: 'fitScore', label: 'Fit' },
]

export function CompanyTable({ companies, onSelect }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const sorted = useMemo(() => {
    const copy = [...companies]
    copy.sort((a, b) => {
      let av: string | number = a[sortKey] ?? ''
      let bv: string | number = b[sortKey] ?? ''
      if (sortKey === 'fitScore') {
        av = a.fitScore ?? -1
        bv = b.fitScore ?? -1
      } else {
        av = String(av).toLowerCase()
        bv = String(bv).toLowerCase()
      }
      if (av < bv) return sortDir === 'asc' ? -1 : 1
      if (av > bv) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return copy
  }, [companies, sortKey, sortDir])

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  if (sorted.length === 0) {
    return <div className="table-empty">No companies match the current filters.</div>
  }

  return (
    <table className="company-table">
      <thead>
        <tr>
          {COLUMNS.map((col) => (
            <th key={col.key} onClick={() => toggleSort(col.key)} className="sortable">
              {col.label}
              {sortKey === col.key && <span className="sort-indicator">{sortDir === 'asc' ? ' ▲' : ' ▼'}</span>}
            </th>
          ))}
          <th>What It Does</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((c) => (
          <tr key={c.name} onClick={() => onSelect(c)} className="company-row">
            <td className="col-name">{c.name}</td>
            <td>
              <span className={`badge badge-cat-${c.category}`}>{CATEGORY_LABELS[c.category]}</span>
            </td>
            <td>{PRODUCT_TYPE_LABELS[c.productType]}</td>
            <td className="col-funding" title={c.fundingStage}>
              {c.fundingStage ? truncate(c.fundingStage, 60) : <Todo />}
            </td>
            <td className="col-fit">{c.fitScore !== null ? c.fitScore : <Todo />}</td>
            <td className="col-summary">{truncate(c.whatAIDoes, 110)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function truncate(s: string, n: number): string {
  if (!s) return ''
  return s.length > n ? s.slice(0, n - 1) + '…' : s
}
