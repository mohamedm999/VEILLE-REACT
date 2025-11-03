export default function ResourcesSlide() {
  const docs = [
    { name: 'React Docs', url: 'react.dev' },
    { name: 'Babel Docs', url: 'babeljs.io' },
    { name: 'React DevTools', url: 'react.dev/learn/react-developer-tools' },
    { name: 'MDN Web Docs', url: 'developer.mozilla.org' }
  ]

  const learning = [
    { name: 'React Tutorial', url: 'react.dev/learn' },
    { name: 'JavaScript.info', url: 'javascript.info' },
    { name: 'FreeCodeCamp', url: 'freecodecamp.org' },
    { name: 'Scrimba React', url: 'scrimba.com/learn/learnreact' }
  ]

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Ressources Recommandées</h2>
      <div className="grid grid-cols-2 gap-8">
        <div className="p-8 bg-slate-800/50 rounded-xl border border-react-blue/20">
          <h3 className="text-3xl font-bold text-green-400 mb-6">📖 Documentation</h3>
          <ul className="space-y-4">
            {docs.map((item, i) => (
              <li key={i} className="text-lg">
                <strong className="text-react-blue">{item.name}</strong>
                <br />
                <span className="text-slate-400">{item.url}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 bg-slate-800/50 rounded-xl border border-react-blue/20">
          <h3 className="text-3xl font-bold text-purple-400 mb-6">🎓 Apprentissage</h3>
          <ul className="space-y-4">
            {learning.map((item, i) => (
              <li key={i} className="text-lg">
                <strong className="text-react-blue">{item.name}</strong>
                <br />
                <span className="text-slate-400">{item.url}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
