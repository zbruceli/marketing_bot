import type { TrendAnalysis } from '../analyzers/index.js';
import type { BrandProfile } from '../brand/index.js';

export type DraftType = 'post' | 'reply' | 'repost' | 'media';

export interface ContentDraft {
  id: string;
  type: DraftType;
  content: string;
  mediaDescription?: string;
  replyToUrl?: string;
  repostUrl?: string;
  analysis: TrendAnalysis;
  createdAt: Date;
  status: 'pending' | 'approved' | 'rejected' | 'posted';
}

export function generateDraft(analysis: TrendAnalysis, brand: BrandProfile): ContentDraft {
  const type = analysis.suggestedAction === 'ignore' ? 'post' : analysis.suggestedAction;

  return {
    id: generateDraftId(),
    type,
    content: generateContent(analysis, brand, type),
    analysis,
    createdAt: new Date(),
    status: 'pending',
  };
}

function generateDraftId(): string {
  return `draft_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function generateContent(
  analysis: TrendAnalysis,
  brand: BrandProfile,
  type: DraftType
): string {
  // TODO: Use AI to generate content based on brand voice
  // For now, return a placeholder
  const templates: Record<DraftType, string> = {
    post: `[Draft post about: ${analysis.topic}]\n\nTone: ${brand.tone}`,
    reply: `[Draft reply to discussion about: ${analysis.topic}]\n\nTone: ${brand.tone}`,
    repost: `[Suggested repost with comment about: ${analysis.topic}]`,
    media: `[Media concept about: ${analysis.topic}]\n\nDescription: Create a visual that...`,
  };

  return templates[type];
}

export function generateMediaConcept(analysis: TrendAnalysis, brand: BrandProfile): string {
  // TODO: Generate meme/video concepts
  return `Media concept for "${analysis.topic}":\n- Format: Image meme\n- Style: ${brand.tone}\n- Visual: [describe visual]\n- Text: [caption]`;
}
