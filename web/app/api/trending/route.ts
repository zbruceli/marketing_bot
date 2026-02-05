import { NextResponse } from 'next/server'
import { searchTrending } from '@/lib/bluesky'
import { loadBrandProfile } from '@/lib/brand'

export async function GET() {
  try {
    const brand = await loadBrandProfile()
    const keywords = [...brand.topics, ...brand.keywords].slice(0, 6)
    const trending = await searchTrending(keywords)
    return NextResponse.json({ trending, brand })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch trending' }, { status: 500 })
  }
}
