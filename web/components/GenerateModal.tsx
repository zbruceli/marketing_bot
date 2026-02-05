'use client'

import { useState } from 'react'
import { Draft } from '@/lib/drafts'
import DraftCard from './DraftCard'

interface Props {
  isOpen: boolean
  onClose: () => void
  type: 'post' | 'reply'
  context?: { text: string; author: string; url: string }
}

export default function GenerateModal({ isOpen, onClose, type, context }: Props) {
  const [topic, setTopic] = useState('')
  const [drafts, setDrafts] = useState<Draft[]>([])
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const handleGenerate = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          type === 'reply' && context
            ? { type: 'reply', originalText: context.text, author: context.author }
            : { type: 'post', topic }
        ),
      })
      const data = await res.json()
      setDrafts(data.drafts || [])
    } catch {
      console.error('Failed to generate')
    }
    setLoading(false)
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[80vh] overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {type === 'reply' ? 'Generate Reply' : 'Generate Post'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {type === 'reply' && context ? (
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 mb-1">Replying to @{context.author}</p>
              <p className="text-sm text-gray-700 line-clamp-3">{context.text}</p>
            </div>
          ) : (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., AI and AgeTech"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          )}

          {drafts.length === 0 ? (
            <button
              onClick={handleGenerate}
              disabled={loading || (type === 'post' && !topic)}
              className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? 'Generating...' : 'Generate Drafts'}
            </button>
          ) : (
            <div className="space-y-3">
              {copied && (
                <div className="text-center text-sm text-green-600 py-1">Copied to clipboard!</div>
              )}
              {drafts.map((draft) => (
                <DraftCard key={draft.id} draft={draft} onCopy={handleCopy} />
              ))}
              <button
                onClick={() => setDrafts([])}
                className="w-full py-2 text-gray-600 hover:text-gray-800 text-sm"
              >
                Generate new drafts
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
