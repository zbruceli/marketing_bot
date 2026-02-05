'use client'

import { TrendingTopic, TrendingPost } from '@/lib/bluesky'

interface Props {
  topic: TrendingTopic
  onGenerateReply: (post: TrendingPost) => void
}

export default function TrendingCard({ topic, onGenerateReply }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">{topic.keyword}</h3>
          <span className="text-sm text-gray-500">{topic.totalEngagement} engagement</span>
        </div>
      </div>
      <div className="divide-y divide-gray-100">
        {topic.posts.slice(0, 3).map(post => (
          <div key={post.id} className="p-4 hover:bg-gray-50 transition-colors">
            <p className="text-sm text-blue-600 font-medium">@{post.author}</p>
            <p className="text-gray-700 mt-1 text-sm line-clamp-2">{post.text}</p>
            <div className="flex items-center justify-between mt-2">
              <div className="flex gap-3 text-xs text-gray-500">
                <span>{post.likes} likes</span>
                <span>{post.reposts} reposts</span>
              </div>
              <button
                onClick={() => onGenerateReply(post)}
                className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
              >
                Draft reply
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
