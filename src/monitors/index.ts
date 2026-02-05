import type { BlueskyClient } from '../platforms/bluesky/index.js';
import type { BrandProfile } from '../brand/index.js';

export interface Signal {
  id: string;
  type: 'trending' | 'mention' | 'keyword' | 'account_activity';
  source: 'bluesky';
  content: string;
  author: string;
  timestamp: Date;
  url?: string;
  metadata?: Record<string, unknown>;
}

export interface MonitorConfig {
  client: BlueskyClient;
  brand: BrandProfile;
  pollIntervalMs?: number;
}

export async function* monitorSignals(config: MonitorConfig): AsyncGenerator<Signal[]> {
  // TODO: Implement signal monitoring
  // This will poll the Bluesky API and yield relevant signals
  yield [];
}

export function filterSignalsByRelevance(signals: Signal[], brand: BrandProfile): Signal[] {
  return signals.filter(signal => {
    const content = signal.content.toLowerCase();

    // Exclude avoided topics
    if (brand.avoid.some(a => content.includes(a.toLowerCase()))) {
      return false;
    }

    // Include if matches topics or keywords
    return (
      brand.topics.some(t => content.includes(t.toLowerCase())) ||
      brand.keywords.some(k => content.includes(k.toLowerCase()))
    );
  });
}
