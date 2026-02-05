'use client'

import { Draft } from '@/lib/drafts'

interface Props {
  draft: Draft
  onCopy: (text: string) => void
}

export default function DraftCard({ draft, onCopy }: Props) {
  const charCount = draft.content.length
  const isOverLimit = charCount > 300

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className={`text-xs px-2 py-0.5 rounded-full ${
          draft.type === 'post' ? 'bg-green-100 text-green-700' :
          draft.type === 'reply' ? 'bg-blue-100 text-blue-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {draft.type}
        </span>
        <span className={`text-xs ${isOverLimit ? 'text-red-500' : 'text-gray-400'}`}>
          {charCount}/300
        </span>
      </div>
      <p className="text-gray-800 text-sm whitespace-pre-wrap">{draft.content}</p>
      <div className="flex justify-end mt-3">
        <button
          onClick={() => onCopy(draft.content)}
          className="text-sm px-4 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        >
          Copy
        </button>
      </div>
    </div>
  )
}
