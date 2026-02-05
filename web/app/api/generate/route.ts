import { NextRequest, NextResponse } from 'next/server'
import { generatePostDrafts, generateReplyDrafts } from '@/lib/drafts'
import { loadBrandProfile } from '@/lib/brand'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, topic, originalText, author } = body
    const brand = await loadBrandProfile()

    let drafts
    if (type === 'reply' && originalText && author) {
      drafts = generateReplyDrafts(originalText, author, brand.tone)
    } else if (topic) {
      drafts = generatePostDrafts(topic, brand.tone)
    } else {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    return NextResponse.json({ drafts })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate drafts' }, { status: 500 })
  }
}
