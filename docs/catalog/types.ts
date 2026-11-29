export interface ComponentDoc {
  exportName: string
  label: string
  description: string
  api: [member: string, type: string, description: string][]
  note?: string
}
