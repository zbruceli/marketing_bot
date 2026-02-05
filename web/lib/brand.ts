import { readFile } from 'fs/promises'
import { parse } from 'yaml'

export interface BrandProfile {
  name: string
  topics: string[]
  tone: string
  avoid: string[]
  engagement_style: string
  keywords: string[]
  watch_accounts: string[]
}

export async function loadBrandProfile(): Promise<BrandProfile> {
  try {
    const content = await readFile('../config/brand.yaml', 'utf-8')
    return parse(content)
  } catch {
    return {
      name: 'User',
      topics: ['technology', 'AI'],
      tone: 'professional',
      avoid: ['politics'],
      engagement_style: 'thoughtful',
      keywords: [],
      watch_accounts: [],
    }
  }
}
