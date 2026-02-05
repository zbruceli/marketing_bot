import type { Signal } from '../monitors/index.js';
import type { BrandProfile } from '../brand/index.js';

export interface TrendAnalysis {
  topic: string;
  signals: Signal[];
  relevanceScore: number;
  suggestedAction: 'post' | 'reply' | 'repost' | 'ignore';
  reasoning: string;
}

export function analyzeSignals(signals: Signal[], brand: BrandProfile): TrendAnalysis[] {
  // Group signals by topic/theme
  const grouped = groupSignalsByTopic(signals);

  // Analyze each group
  return grouped.map(group => ({
    topic: group.topic,
    signals: group.signals,
    relevanceScore: calculateRelevance(group.signals, brand),
    suggestedAction: determineBestAction(group.signals),
    reasoning: generateReasoning(group, brand),
  }));
}

function groupSignalsByTopic(signals: Signal[]): { topic: string; signals: Signal[] }[] {
  // TODO: Implement topic clustering
  // For now, treat each signal as its own topic
  return signals.map(signal => ({
    topic: extractMainTopic(signal.content),
    signals: [signal],
  }));
}

function extractMainTopic(content: string): string {
  // TODO: Use NLP or keyword extraction
  // For now, return first few words
  return content.slice(0, 50);
}

function calculateRelevance(signals: Signal[], brand: BrandProfile): number {
  // TODO: Implement proper relevance scoring
  // Score from 0-1 based on topic match, engagement, timing
  return 0.5;
}

function determineBestAction(signals: Signal[]): 'post' | 'reply' | 'repost' | 'ignore' {
  // TODO: Determine best action based on signal type and content
  return 'post';
}

function generateReasoning(
  group: { topic: string; signals: Signal[] },
  brand: BrandProfile
): string {
  return `Topic "${group.topic}" matches your interest in ${brand.topics.join(', ')}`;
}
