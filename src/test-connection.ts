import 'dotenv/config';
import { createBlueskyClient, getFeed, getNotifications } from './platforms/bluesky/index.js';

async function testConnection() {
  console.log('Testing Bluesky connection...\n');

  // Check environment variables
  const handle = process.env.BLUESKY_HANDLE;
  const hasPassword = !!process.env.BLUESKY_APP_PASSWORD;

  console.log(`Handle: ${handle || '(not set)'}`);
  console.log(`App Password: ${hasPassword ? '(set)' : '(not set)'}\n`);

  if (!handle || !hasPassword) {
    console.error('Missing credentials. Please set BLUESKY_HANDLE and BLUESKY_APP_PASSWORD in .env');
    process.exit(1);
  }

  // Attempt connection
  const client = await createBlueskyClient();

  if (!client) {
    console.error('Failed to connect to Bluesky');
    process.exit(1);
  }

  console.log('Connected successfully!\n');

  // Fetch profile info
  try {
    const profile = await client.agent.getProfile({ actor: client.handle });
    console.log('Profile:');
    console.log(`  Display Name: ${profile.data.displayName || '(not set)'}`);
    console.log(`  Handle: @${profile.data.handle}`);
    console.log(`  Followers: ${profile.data.followersCount}`);
    console.log(`  Following: ${profile.data.followsCount}`);
    console.log(`  Posts: ${profile.data.postsCount}\n`);
  } catch (error) {
    console.error('Failed to fetch profile:', error);
  }

  // Fetch recent feed
  try {
    const feed = await getFeed(client, 5);
    console.log(`Recent feed (${feed.length} items):`);
    for (const item of feed.slice(0, 3)) {
      const post = item.post;
      const author = post.author.handle;
      const text = (post.record as { text?: string }).text || '';
      const preview = text.slice(0, 60).replace(/\n/g, ' ');
      console.log(`  @${author}: ${preview}${text.length > 60 ? '...' : ''}`);
    }
    console.log('');
  } catch (error) {
    console.error('Failed to fetch feed:', error);
  }

  // Fetch notifications
  try {
    const notifications = await getNotifications(client, 5);
    console.log(`Recent notifications: ${notifications.length} items`);
    for (const notif of notifications.slice(0, 3)) {
      console.log(`  ${notif.reason} from @${notif.author.handle}`);
    }
  } catch (error) {
    console.error('Failed to fetch notifications:', error);
  }

  console.log('\nBluesky connection test complete!');
}

testConnection().catch(console.error);
