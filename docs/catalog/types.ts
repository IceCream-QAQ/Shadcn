export interface ComponentDoc {
  exportName: string
  label: string
  description: string
  exampleTitle?: string
  api: [member: string, type: string, description: string][]
  note?: string
  deprecated?: string
}
