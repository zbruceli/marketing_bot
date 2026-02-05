import { describe, it, expect } from 'vitest';
import { isTopicRelevant, type BrandProfile } from '../src/brand/index.js';

const testBrand: BrandProfile = {
  name: 'Test User',
  topics: ['technology', 'AI'],
  tone: 'professional',
  avoid: ['politics', 'drama'],
  engagement_style: 'helpful',
  keywords: ['machine learning', 'startup'],
  watch_accounts: [],
};

describe('isTopicRelevant', () => {
  it('returns true for matching topics', () => {
    expect(isTopicRelevant('New technology trends', testBrand)).toBe(true);
    expect(isTopicRelevant('AI breakthroughs', testBrand)).toBe(true);
  });

  it('returns true for matching keywords', () => {
    expect(isTopicRelevant('Machine learning models', testBrand)).toBe(true);
    expect(isTopicRelevant('Startup funding news', testBrand)).toBe(true);
  });

  it('returns false for avoided topics', () => {
    expect(isTopicRelevant('Politics update', testBrand)).toBe(false);
    expect(isTopicRelevant('Drama in tech', testBrand)).toBe(false);
  });

  it('returns false for unrelated topics', () => {
    expect(isTopicRelevant('Cooking recipes', testBrand)).toBe(false);
    expect(isTopicRelevant('Sports news', testBrand)).toBe(false);
  });
});
