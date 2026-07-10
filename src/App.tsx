import { useMemo, useState } from 'react'
import companiesData from './data/companies.json'
import type { Company } from './types'
import { CompanyTable } from './components/CompanyTable'
import { CompanyDetail } from './components/CompanyDetail'
import { FilterBar, type Filters } from './components/FilterBar'
import './App.css'

const companies = companiesData as Company[]

const EMPTY_FILTERS: Filters = {
  category: 'all',
  productType: 'all',
  fundingStage: 'all',
  fitScore: 'all',
  search: '',
}

function App() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS)
  const [selected, setSelected] = useState<Company | null>(null)

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      if (filters.category !== 'all' && c.category !== filters.category) return false
      if (filters.productType !== 'all' && c.productType !== filters.productType) return false
      if (filters.fundingStage !== 'all' && c.fundingStage !== filters.fundingStage) return false
      if (filters.fitScore !== 'all') {
        if (filters.fitScore === 'unscored') {
          if (c.fitScore !== null) return false
        } else if (c.fitScore !== Number(filters.fitScore)) {
          return false
        }
      }
      if (filters.search.trim()) {
        const q = filters.search.trim().toLowerCase()
        if (!c.name.toLowerCase().includes(q) && !c.whatAIDoes.toLowerCase().includes(q)) return false
      }
      return true
    })
  }, [filters])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Healthcare AI Company Intelligence</h1>
        <p className="subtitle">
          Personal market-research database — {companies.length} companies tracked, {filtered.length} shown
        </p>
      </header>

      <FilterBar companies={companies} filters={filters} onChange={setFilters} />

      <CompanyTable companies={filtered} onSelect={setSelected} />

      {selected && <CompanyDetail company={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

export default App
