import { useState } from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

export default function CodeBlock({ code, language = 'jsx', title = '' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Modern vibrant color theme
  const customStyle = {
    background: 'rgba(10, 25, 41, 0.5)',
    borderRadius: '0',
    padding: '1.5rem',
    margin: '0',
    fontSize: '0.95rem',
    fontFamily: "'Fira Code', monospace",
    lineHeight: '1.6',
  }

  // Override token colors for modern vibrant look
  const modernTheme = {
    ...oneDark,
    'comment': { color: '#7C8B9A', fontStyle: 'italic' },
    'prolog': { color: '#7C8B9A' },
    'doctype': { color: '#7C8B9A' },
    'cdata': { color: '#7C8B9A' },
    'punctuation': { color: '#A0A8B5' },
    'property': { color: '#38BDF8', fontWeight: '600' },
    'tag': { color: '#5EEAD4', fontWeight: '600' },
    'boolean': { color: '#FB923C', fontWeight: 'bold' },
    'number': { color: '#C084FC', fontWeight: '600' },
    'constant': { color: '#FB923C', fontWeight: 'bold' },
    'symbol': { color: '#FB923C' },
    'deleted': { color: '#EF4444' },
    'selector': { color: '#34D399', fontWeight: '600' },
    'attr-name': { color: '#60A5FA', fontWeight: '500' },
    'string': { color: '#10B981', fontWeight: '600' },
    'char': { color: '#10B981' },
    'builtin': { color: '#FBBF24', fontWeight: '600' },
    'inserted': { color: '#10B981' },
    'variable': { color: '#34D399', fontWeight: '600' },
    'operator': { color: '#FF6B9D', fontWeight: '500' },
    'entity': { color: '#34D399' },
    'url': { color: '#38BDF8' },
    'keyword': { color: '#FF6B9D', fontWeight: 'bold' },
    'function': { color: '#FFD60A', fontWeight: 'bold' },
    'class-name': { color: '#C77DFF', fontWeight: 'bold' },
    'regex': { color: '#F472B6' },
    'important': { color: '#EF4444', fontWeight: 'bold' },
    'parameter': { color: '#FBBF24', fontWeight: '500' },
  }

  return (
    <div className="code-block my-6 rounded-lg overflow-hidden border border-ocean-aqua/20 shadow-lg">
      {/* macOS-style header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-ocean-dark to-ocean-deepest border-b border-ocean-aqua/20">
        <div className="flex items-center gap-2">
          {/* macOS dots */}
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>
          <span className="text-ocean-text/70 text-sm font-medium ml-2">
            {language}
            {title && ` - ${title}`}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="group px-3 py-1 text-xs font-medium text-ocean-aqua/80 hover:text-ocean-aqua hover:bg-ocean-aqua/10 rounded transition-all duration-200"
        >
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
      
      {/* Code content */}
      <div className="relative">
        <SyntaxHighlighter
          language={language}
          style={modernTheme}
          customStyle={customStyle}
          wrapLines={true}
          showLineNumbers={false}
          PreTag="div"
          CodeTag="code"
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  )
}
