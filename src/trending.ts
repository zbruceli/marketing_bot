import 'dotenv/config';
import { createBlueskyClient, searchPosts } from './platforms/bluesky/index.js';
import { loadBrandProfile } from './brand/index.js';

interface TrendingTopic {
  keyword: string;
  posts: Array<{
    author: string;
    text: string;
    likes: number;
    reposts: number;
    url: string;
  }>;
  totalEngagement: number;
}

async function findTrendingTopics() {
  console.log('Searching for trending topics on Bluesky...\n');

  const client = await createBlueskyClient();
  if (!client) {
    console.error('Failed to connect to Bluesky');
    process.exit(1);
  }

  const brand = await loadBrandProfile();
  console.log(`Brand topics: ${brand.topics.join(', ')}`);
  console.log(`Keywords: ${brand.keywords.join(', ')}\n`);

  // Combine topics and keywords for search
  const searchTerms = [...brand.topics, ...brand.keywords];

  if (searchTerms.length === 0) {
    console.log('No topics or keywords configured. Add them to config/brand.yaml');
    process.exit(0);
  }

  const results: TrendingTopic[] = [];

  for (const term of searchTerms) {
    console.log(`Searching: "${term}"...`);

    try {
      const posts = await searchPosts(client, term, 20);

      const topPosts = posts
        .map(post => ({
          author: post.author.handle,
          text: (post.record as { text?: string }).text || '',
          likes: post.likeCount || 0,
          reposts: post.repostCount || 0,
          url: `https://bsky.app/profile/${post.author.handle}/post/${post.uri.split('/').pop()}`,
        }))
        .filter(p => {
          const textLower = p.text.toLowerCase();
          // Filter out avoided topics
          return !brand.avoid.some(a => textLower.includes(a.toLowerCase()));
        })
        .sort((a, b) => (b.likes + b.reposts) - (a.likes + a.reposts))
        .slice(0, 5);

      const totalEngagement = topPosts.reduce((sum, p) => sum + p.likes + p.reposts, 0);

      results.push({
        keyword: term,
        posts: topPosts,
        totalEngagement,
      });
    } catch (error) {
      console.error(`  Error searching "${term}":`, error);
    }
  }

  // Sort by total engagement
  results.sort((a, b) => b.totalEngagement - a.totalEngagement);

  console.log('\n' + '='.repeat(60));
  console.log('TRENDING TOPICS (sorted by engagement)');
  console.log('='.repeat(60) + '\n');

  for (const topic of results) {
    console.log(`📈 ${topic.keyword.toUpperCase()} (${topic.totalEngagement} total engagement)`);
    console.log('-'.repeat(40));

    for (const post of topic.posts) {
      const preview = post.text.slice(0, 100).replace(/\n/g, ' ');
      console.log(`  @${post.author}`);
      console.log(`  "${preview}${post.text.length > 100 ? '...' : ''}"`);
      console.log(`  ❤️ ${post.likes}  🔁 ${post.reposts}`);
      console.log(`  ${post.url}`);
      console.log('');
    }
    console.log('');
  }

  // Summary
  console.log('='.repeat(60));
  console.log('CONTENT OPPORTUNITIES');
  console.log('='.repeat(60) + '\n');

  const topTopic = results[0];
  if (topTopic && topTopic.posts.length > 0) {
    console.log(`🎯 Hottest topic: "${topTopic.keyword}" with ${topTopic.totalEngagement} engagement`);
    console.log(`   Consider creating content about this topic or replying to top posts.`);
    console.log('');
    console.log('   Top post to engage with:');
    const best = topTopic.posts[0];
    console.log(`   @${best.author}: "${best.text.slice(0, 80)}..."`);
    console.log(`   ${best.url}`);
  }
}

findTrendingTopics().catch(console.error);
