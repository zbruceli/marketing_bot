import { BskyAgent } from '@atproto/api'

let agent: BskyAgent | null = null

export async function getBlueskyAgent(): Promise<BskyAgent | null> {
  if (agent) return agent

  const handle = process.env.BLUESKY_HANDLE
  const password = process.env.BLUESKY_APP_PASSWORD

  if (!handle || !password) return null

  agent = new BskyAgent({ service: 'https://bsky.social' })

  try {
    await agent.login({ identifier: handle, password })
    return agent
  } catch {
    return null
  }
}

export interface TrendingPost {
  id: string
  author: string
  text: string
  likes: number
  reposts: number
  url: string
}

export interface TrendingTopic {
  keyword: string
  posts: TrendingPost[]
  totalEngagement: number
}

export async function searchTrending(keywords: string[]): Promise<TrendingTopic[]> {
  const agent = await getBlueskyAgent()
  if (!agent) return []

  const results: TrendingTopic[] = []

  for (const keyword of keywords) {
    try {
      const response = await agent.app.bsky.feed.searchPosts({ q: keyword, limit: 10 })
      const posts = response.data.posts
        .map(post => ({
          id: post.uri.split('/').pop() || '',
          author: post.author.handle,
          text: (post.record as { text?: string }).text || '',
          likes: post.likeCount || 0,
          reposts: post.repostCount || 0,
          url: `https://bsky.app/profile/${post.author.handle}/post/${post.uri.split('/').pop()}`,
        }))
        .sort((a, b) => (b.likes + b.reposts) - (a.likes + a.reposts))
        .slice(0, 5)

      const totalEngagement = posts.reduce((sum, p) => sum + p.likes + p.reposts, 0)
      results.push({ keyword, posts, totalEngagement })
    } catch {
      continue
    }
  }

  return results.sort((a, b) => b.totalEngagement - a.totalEngagement)
}
