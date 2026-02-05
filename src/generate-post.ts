import 'dotenv/config';
import { loadBrandProfile } from './brand/index.js';
import { saveDraft, type ContentDraft } from './storage/index.js';

async function generatePost(topic: string) {
  const brand = await loadBrandProfile();

  console.log(`Generating original post for: ${brand.name}`);
  console.log(`Topic: ${topic}`);
  console.log(`Tone: ${brand.tone}`);
  console.log(`Style: ${brand.engagement_style}`);
  console.log('');

  console.log('='.repeat(60));
  console.log('DRAFT POSTS: AI + AgeTech');
  console.log('='.repeat(60));
  console.log('');

  const drafts = [
    {
      style: 'Insight + call to action',
      text: `AgeTech market: $2T by 2030. Yet most AI investment chases 18-35 year olds. Older adults aren't "late adopters"—they're underserved users with real problems. Voice AI, health monitoring, fall detection. Not hype, just useful. Who's building here?`,
    },
    {
      style: 'Contrarian take with humor',
      text: `Hot take: The best AI use case isn't writing emails faster—it's helping your grandma stay independent longer. Fall prediction, medication reminders, cognitive monitoring. Less "disruption," more dignity. That's tech worth building.`,
    },
    {
      style: 'Personal angle',
      text: `We optimize every minute of a 25-year-old's day. But what about tech that gives an 80-year-old one more year of independence at home? AgeTech isn't sexy, but it might be AI's most meaningful application this decade.`,
    },
    {
      style: 'Question-driven engagement',
      text: `Why does AgeTech get so little attention? Massive market (everyone ages), clear pain points (mobility, cognition, isolation), and AI is actually useful here—not just hype. Is it an optics problem? Funding bias?`,
    },
  ];

  for (let i = 0; i < drafts.length; i++) {
    const draft = drafts[i];
    console.log(`Draft ${i + 1}: ${draft.style}`);
    console.log('-'.repeat(40));
    console.log(draft.text);
    console.log(`\nCharacter count: ${draft.text.length}/300`);
    console.log('');
  }

  // Save all drafts
  const savedDrafts: string[] = [];
  for (let i = 0; i < drafts.length; i++) {
    const contentDraft: ContentDraft = {
      id: `draft_${Date.now()}_post_${i + 1}`,
      type: 'post',
      content: drafts[i].text,
      analysis: {
        topic: 'AI + AgeTech',
        signals: [],
        relevanceScore: 0.95,
        suggestedAction: 'post',
        reasoning: `Original content combining ${brand.name}'s interests in AI and AgeTech`,
      },
      createdAt: new Date(),
      status: 'pending',
    };
    const path = await saveDraft(contentDraft);
    savedDrafts.push(path);
  }

  console.log('='.repeat(60));
  console.log('SAVED DRAFTS');
  console.log('='.repeat(60));
  console.log('');
  savedDrafts.forEach((path, i) => {
    console.log(`Draft ${i + 1}: ${path}`);
  });
  console.log('');
  console.log('To post: Copy your preferred draft and paste it into Bluesky.');
  console.log('Remember: This bot never posts automatically.');
}

generatePost('AI + AgeTech').catch(console.error);
