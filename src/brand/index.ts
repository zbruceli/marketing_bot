import { readFile } from 'fs/promises';
import { parse } from 'yaml';

export interface BrandProfile {
  name: string;
  topics: string[];
  tone: string;
  avoid: string[];
  engagement_style: string;
  keywords: string[];
  watch_accounts: string[];
}

const DEFAULT_PROFILE: BrandProfile = {
  name: 'Default',
  topics: [],
  tone: 'professional',
  avoid: [],
  engagement_style: 'helpful',
  keywords: [],
  watch_accounts: [],
};

export async function loadBrandProfile(path = 'config/brand.yaml'): Promise<BrandProfile> {
  try {
    const content = await readFile(path, 'utf-8');
    const parsed = parse(content);
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
    };
  } catch (error) {
    console.warn(`Could not load brand profile from ${path}, using defaults`);
    return DEFAULT_PROFILE;
  }
}

export function isTopicRelevant(topic: string, brand: BrandProfile): boolean {
  const lowerTopic = topic.toLowerCase();

  // Check if it matches any avoided topics
  if (brand.avoid.some(a => lowerTopic.includes(a.toLowerCase()))) {
    return false;
  }

  // Check if it matches any target topics or keywords
  return (
    brand.topics.some(t => lowerTopic.includes(t.toLowerCase())) ||
    brand.keywords.some(k => lowerTopic.includes(k.toLowerCase()))
  );
}
