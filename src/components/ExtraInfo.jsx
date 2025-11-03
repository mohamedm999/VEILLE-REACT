import { useState } from 'react'

export default function ExtraInfo({ title, children }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mt-8">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 border border-purple-500/30 rounded-xl transition-all duration-300 flex items-center justify-between group"
      >
        <div className="flex items-center gap-3">
          <svg 
            className={`w-6 h-6 text-purple-400 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-lg font-semibold text-purple-300 group-hover:text-purple-200">
            {title || 'Plus d\'informations'}
          </span>
        </div>
        <span className="text-sm text-purple-400/60">
          {isOpen ? 'Cliquez pour masquer' : 'Cliquez pour voir plus'}
        </span>
      </button>
      
      {isOpen && (
        <div className="mt-4 p-6 bg-slate-800/50 border border-purple-500/20 rounded-xl animate-fade-in">
          <div className="text-slate-200 space-y-4">
            {children}
          </div>
        </div>
      )}
    </div>
  )
}
