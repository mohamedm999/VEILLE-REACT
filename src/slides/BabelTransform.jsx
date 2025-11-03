export default function BabelTransform() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">De JSX à JavaScript</h2>
      
      <div className="mb-12 p-8 bg-slate-800/50 rounded-xl">
        <p className="text-2xl text-slate-200 leading-relaxed">
          Le navigateur ne comprend pas JSX. Un outil appelé <strong className="text-react-blue">Babel</strong> le transforme en JavaScript normal.
        </p>
      </div>

      <div className="space-y-8">
        <div className="p-8 bg-green-500/10 rounded-xl border-2 border-green-500">
          <h3 className="text-3xl font-bold text-green-400 mb-6">Ce que vous écrivez (JSX)</h3>
          <div className="bg-slate-900 p-6 rounded-lg">
            <pre className="text-xl text-slate-100 font-mono">
{`<h1 className="titre">
  Bonjour React
</h1>`}
            </pre>
          </div>
        </div>

        <div className="text-center text-5xl text-react-blue">↓</div>

        <div className="p-8 bg-purple-500/10 rounded-xl border-2 border-purple-500">
          <h3 className="text-3xl font-bold text-purple-400 mb-6">Ce que le navigateur reçoit (JavaScript)</h3>
          <div className="bg-slate-900 p-6 rounded-lg">
            <pre className="text-xl text-slate-100 font-mono">
{`React.createElement(
  'h1',
  { className: 'titre' },
  'Bonjour React'
)`}
            </pre>
          </div>
        </div>
      </div>

      <div className="mt-12 p-8 bg-react-blue/10 rounded-xl border-l-4 border-react-blue">
        <p className="text-2xl text-slate-200">
          💡 <strong className="text-react-blue">Bonne nouvelle :</strong> Cette transformation est automatique ! Vous n'avez rien à faire.
        </p>
      </div>
    </div>
  )
}
