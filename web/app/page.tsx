'use client'

import { useState, useEffect } from 'react'
import TrendingCard from '@/components/TrendingCard'
import GenerateModal from '@/components/GenerateModal'
import { TrendingTopic, TrendingPost } from '@/lib/bluesky'
import { BrandProfile } from '@/lib/brand'

export default function Home() {
  const [trending, setTrending] = useState<TrendingTopic[]>([])
  const [brand, setBrand] = useState<BrandProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalType, setModalType] = useState<'post' | 'reply'>('post')
  const [replyContext, setReplyContext] = useState<{ text: string; author: string; url: string } | undefined>()

  useEffect(() => {
    fetchTrending()
  }, [])

  const fetchTrending = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/trending')
      const data = await res.json()
      setTrending(data.trending || [])
      setBrand(data.brand || null)
    } catch {
      console.error('Failed to fetch trending')
    }
    setLoading(false)
  }

  const handleGeneratePost = () => {
    setModalType('post')
    setReplyContext(undefined)
    setModalOpen(true)
  }

  const handleGenerateReply = (post: TrendingPost) => {
    setModalType('reply')
    setReplyContext({ text: post.text, author: post.author, url: post.url })
    setModalOpen(true)
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Marketing Bot</h1>
            {brand && (
              <p className="text-gray-500 mt-1">
                {brand.name} &middot; {brand.topics.slice(0, 3).join(', ')}
              </p>
            )}
          </div>
          <button
            onClick={handleGeneratePost}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            New Post
          </button>
        </div>
      </header>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Trending Topics</h2>
          <button
            onClick={fetchTrending}
            disabled={loading}
            className="text-sm text-blue-600 hover:text-blue-700 disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-white rounded-lg border border-gray-200 h-48 animate-pulse" />
            ))}
          </div>
        ) : trending.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No trending topics found.</p>
            <p className="text-sm mt-1">Check your Bluesky credentials in .env.local</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {trending.map(topic => (
              <TrendingCard
                key={topic.keyword}
                topic={topic}
                onGenerateReply={handleGenerateReply}
              />
            ))}
          </div>
        )}
      </section>

      <GenerateModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
        context={replyContext}
      />
    </main>
  )
}
