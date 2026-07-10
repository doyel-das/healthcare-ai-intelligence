export type Category =
  | 'ambient-documentation'
  | 'clinical-decision-support'
  | 'patient-access'
  | 'revenue-cycle'
  | 'infrastructure'

export type ProductType =
  | 'point-solution'
  | 'platform'
  | 'agent'
  | 'ehr-native'
  | 'tech-enabled-service'
  | 'infrastructure'

export interface Company {
  name: string
  website: string
  category: Category
  productType: ProductType
  fundingStage: string

  // Operator analysis
  dailyUser: string
  economicBuyer: string
  whatAIDoes: string
  humanInLoop: string
  integrationRequirements: string
  moat: string
  commoditizationRisk: string
  adjacentExpansion: string

  // VC lens
  revenueModel: string
  unitEconomicsNotes: string
  defensibility3yr: string
  marketSizeIntuition: string

  // Job search
  openRoles: string
  warmContacts: string
  fitScore: number | null

  // Synthesis
  myThesis: string
}

export const CATEGORY_LABELS: Record<Category, string> = {
  'ambient-documentation': 'Ambient Documentation',
  'clinical-decision-support': 'Clinical Decision Support',
  'patient-access': 'Patient Access',
  'revenue-cycle': 'Revenue Cycle',
  'infrastructure': 'Infrastructure',
}

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  'point-solution': 'Point Solution',
  'platform': 'Platform',
  'agent': 'Agent',
  'ehr-native': 'EHR-Native',
  'tech-enabled-service': 'Tech-Enabled Service',
  'infrastructure': 'Infrastructure',
}

export const TODO = 'TODO'

export function isTodo(value: string | null | undefined): boolean {
  return value === null || value === undefined || value.trim() === '' || value.trim().toUpperCase() === 'TODO'
}
