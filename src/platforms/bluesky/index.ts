import { BskyAgent } from '@atproto/api';

export interface BlueskyClient {
  agent: BskyAgent;
  handle: string;
}

export async function createBlueskyClient(): Promise<BlueskyClient | null> {
  const handle = process.env.BLUESKY_HANDLE;
  const password = process.env.BLUESKY_APP_PASSWORD;

  if (!handle || !password) {
    console.error('Missing BLUESKY_HANDLE or BLUESKY_APP_PASSWORD environment variables');
    return null;
  }

  const agent = new BskyAgent({
    service: 'https://bsky.social',
  });

  try {
    await agent.login({
      identifier: handle,
      password: password,
    });

    return { agent, handle };
  } catch (error) {
    console.error('Failed to login to Bluesky:', error);
    return null;
  }
}

export async function getFeed(client: BlueskyClient, limit = 50) {
  const response = await client.agent.getTimeline({ limit });
  return response.data.feed;
}

export async function searchPosts(client: BlueskyClient, query: string, limit = 25) {
  const response = await client.agent.app.bsky.feed.searchPosts({
    q: query,
    limit,
  });
  return response.data.posts;
}

export async function getNotifications(client: BlueskyClient, limit = 50) {
  const response = await client.agent.listNotifications({ limit });
  return response.data.notifications;
}
