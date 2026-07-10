import type { Company, Category, ProductType } from '../types'
import { CATEGORY_LABELS, PRODUCT_TYPE_LABELS } from '../types'

export interface Filters {
  category: Category | 'all'
  productType: ProductType | 'all'
  fundingStage: string | 'all'
  fitScore: string | 'all' // '1'..'5' | 'unscored' | 'all'
  search: string
}

interface Props {
  companies: Company[]
  filters: Filters
  onChange: (f: Filters) => void
}

export function FilterBar({ companies, filters, onChange }: Props) {
  const categories = uniqueSorted(companies.map((c) => c.category))
  const productTypes = uniqueSorted(companies.map((c) => c.productType))
  const fundingStages = uniqueSorted(companies.map((c) => c.fundingStage))

  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    onChange({ ...filters, [key]: value })

  const isDirty =
    filters.category !== 'all' ||
    filters.productType !== 'all' ||
    filters.fundingStage !== 'all' ||
    filters.fitScore !== 'all' ||
    filters.search.trim() !== ''

  return (
    <div className="filter-bar">
      <input
        className="filter-search"
        type="text"
        placeholder="Search name or description..."
        value={filters.search}
        onChange={(e) => set('search', e.target.value)}
      />

      <label className="filter-field">
        <span>Category</span>
        <select value={filters.category} onChange={(e) => set('category', e.target.value as Filters['category'])}>
          <option value="all">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABELS[c as Category]}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-field">
        <span>Product Type</span>
        <select
          value={filters.productType}
          onChange={(e) => set('productType', e.target.value as Filters['productType'])}
        >
          <option value="all">All</option>
          {productTypes.map((p) => (
            <option key={p} value={p}>
              {PRODUCT_TYPE_LABELS[p as ProductType]}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-field">
        <span>Funding Stage</span>
        <select value={filters.fundingStage} onChange={(e) => set('fundingStage', e.target.value)}>
          <option value="all">All</option>
          {fundingStages.map((f) => (
            <option key={f} value={f}>
              {truncate(f, 40)}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-field">
        <span>Fit Score</span>
        <select value={filters.fitScore} onChange={(e) => set('fitScore', e.target.value)}>
          <option value="all">All</option>
          <option value="5">5</option>
          <option value="4">4</option>
          <option value="3">3</option>
          <option value="2">2</option>
          <option value="1">1</option>
          <option value="unscored">Unscored (TODO)</option>
        </select>
      </label>

      {isDirty && (
        <button type="button" className="filter-clear" onClick={() => onChange({
          category: 'all',
          productType: 'all',
          fundingStage: 'all',
          fitScore: 'all',
          search: '',
        })}>
          Clear filters
        </button>
      )}
    </div>
  )
}

function uniqueSorted<T extends string>(values: T[]): T[] {
  return Array.from(new Set(values)).sort()
}

function truncate(s: string, n: number): string {
  return s.length > n ? s.slice(0, n - 1) + '…' : s
}
