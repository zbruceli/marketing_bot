import 'dotenv/config';
import { createBlueskyClient } from './platforms/bluesky/index.js';
import { loadBrandProfile } from './brand/index.js';
import { saveDraft, type ContentDraft } from './storage/index.js';

async function generateReply() {
  const client = await createBlueskyClient();
  if (!client) {
    console.error('Failed to connect to Bluesky');
    process.exit(1);
  }

  const brand = await loadBrandProfile();

  // Fetch the top post
  const postUri = 'at://davidcrespo.bsky.social/app.bsky.feed.post/3me342gyp7c2g';

  console.log('Fetching original post...\n');

  const thread = await client.agent.getPostThread({ uri: postUri, depth: 0 });
  const post = thread.data.thread;

  if (post.type !== 'app.bsky.feed.defs#threadViewPost' && !('post' in post)) {
    console.error('Could not fetch post');
    process.exit(1);
  }

  const postData = (post as any).post;
  const originalText = (postData.record as { text?: string }).text || '';
  const author = postData.author.handle;
  const likes = postData.likeCount || 0;
  const reposts = postData.repostCount || 0;

  console.log('='.repeat(60));
  console.log('ORIGINAL POST');
  console.log('='.repeat(60));
  console.log(`@${author}`);
  console.log(`"${originalText}"`);
  console.log(`❤️ ${likes}  🔁 ${reposts}`);
  console.log(`URL: https://bsky.app/profile/${author}/post/${postUri.split('/').pop()}`);
  console.log('');

  // Generate reply drafts based on brand tone
  console.log('='.repeat(60));
  console.log('DRAFT REPLIES');
  console.log(`(Tone: ${brand.tone})`);
  console.log('='.repeat(60));
  console.log('');

  const drafts = [
    {
      style: 'Thought leadership',
      text: `This is exactly why I think we're seeing a paradigm shift in software development. The barrier to entry for building useful tools just collapsed. The question isn't whether AI will change how we work—it's whether traditional gatekeepers can adapt fast enough.`,
    },
    {
      style: 'Add value with insight',
      text: `The real story here isn't just Claude Code—it's that documentation-as-specification is becoming viable. When your README can literally become your prototype, the line between "idea person" and "builder" disappears. Exciting and terrifying for different reasons.`,
    },
    {
      style: 'Engage with a question',
      text: `Curious what analysts are most worried about—the speed of iteration or the democratization of who can build? Both seem like net positives for innovation, even if it disrupts existing workflows.`,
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

  // Save the recommended draft
  const recommendedDraft: ContentDraft = {
    id: `draft_${Date.now()}_reply`,
    type: 'reply',
    content: drafts[1].text, // The "add value" one
    replyToUrl: `https://bsky.app/profile/${author}/post/${postUri.split('/').pop()}`,
    analysis: {
      topic: 'Claude Code / AI development tools',
      signals: [],
      relevanceScore: 0.9,
      suggestedAction: 'reply',
      reasoning: 'High engagement post about AI tools aligns with technology and AI interests',
    },
    createdAt: new Date(),
    status: 'pending',
  };

  const savedPath = await saveDraft(recommendedDraft);

  console.log('='.repeat(60));
  console.log('RECOMMENDATION');
  console.log('='.repeat(60));
  console.log('');
  console.log(`✅ Draft #2 (Add value with insight) saved to: ${savedPath}`);
  console.log('');
  console.log('To post this reply:');
  console.log('1. Open the original post in your browser');
  console.log('2. Click reply');
  console.log('3. Copy/paste the draft text');
  console.log('');
  console.log('Remember: This bot never posts automatically. You control what gets published.');
}

generateReply().catch(console.error);
