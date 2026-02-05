export interface Draft {
  id: string
  type: 'post' | 'reply' | 'repost' | 'media'
  content: string
  replyToUrl?: string
  createdAt: string
  status: 'pending' | 'approved' | 'rejected' | 'posted'
}

export function generatePostDrafts(topic: string, tone: string): Draft[] {
  const now = new Date().toISOString()
  const baseId = Date.now()

  return [
    {
      id: `draft_${baseId}_1`,
      type: 'post',
      content: `${topic} is quietly becoming one of the most impactful areas in tech. Not hype—real solutions for real problems. Who else is paying attention to this space?`,
      createdAt: now,
      status: 'pending',
    },
    {
      id: `draft_${baseId}_2`,
      type: 'post',
      content: `Hot take: ${topic} deserves way more attention than it gets. The market is massive, the problems are real, and the tech is finally catching up. Less disruption talk, more building.`,
      createdAt: now,
      status: 'pending',
    },
    {
      id: `draft_${baseId}_3`,
      type: 'post',
      content: `Been thinking about ${topic} lately. We obsess over optimizing life for 25-year-olds. What about building tech that actually matters for everyone else?`,
      createdAt: now,
      status: 'pending',
    },
  ]
}

export function generateReplyDrafts(originalText: string, author: string, tone: string): Draft[] {
  const now = new Date().toISOString()
  const baseId = Date.now()

  return [
    {
      id: `draft_${baseId}_1`,
      type: 'reply',
      content: `This is a great point. The real shift isn't just the technology—it's who gets to build with it now.`,
      replyToUrl: `https://bsky.app/profile/${author}`,
      createdAt: now,
      status: 'pending',
    },
    {
      id: `draft_${baseId}_2`,
      type: 'reply',
      content: `Exactly this. The barrier to entry just collapsed. Curious to see how incumbents adapt.`,
      replyToUrl: `https://bsky.app/profile/${author}`,
      createdAt: now,
      status: 'pending',
    },
    {
      id: `draft_${baseId}_3`,
      type: 'reply',
      content: `Interesting take. I'd add that the real winners will be those who focus on solving actual problems, not just riding the hype.`,
      replyToUrl: `https://bsky.app/profile/${author}`,
      createdAt: now,
      status: 'pending',
    },
  ]
}
