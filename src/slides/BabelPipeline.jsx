export default function BabelPipeline() {
  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Le Parcours Complet</h2>
      
      <div className="space-y-6">
        <div className="p-8 bg-green-500/10 rounded-xl border-l-4 border-green-500">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl font-black text-green-400">1</div>
            <h3 className="text-2xl font-bold text-green-400">Vous écrivez du JSX</h3>
          </div>
          <p className="text-xl text-slate-300 ml-16">
            Code facile à lire qui ressemble à du HTML
          </p>
        </div>

        <div className="text-center text-4xl text-react-blue">↓</div>

        <div className="p-8 bg-purple-500/10 rounded-xl border-l-4 border-purple-500">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl font-black text-purple-400">2</div>
            <h3 className="text-2xl font-bold text-purple-400">Babel transforme en JavaScript</h3>
          </div>
          <p className="text-xl text-slate-300 ml-16">
            Le navigateur peut maintenant comprendre
          </p>
        </div>

        <div className="text-center text-4xl text-react-blue">↓</div>

        <div className="p-8 bg-yellow-500/10 rounded-xl border-l-4 border-yellow-500">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl font-black text-yellow-400">3</div>
            <h3 className="text-2xl font-bold text-yellow-400">React crée un Virtual DOM</h3>
          </div>
          <p className="text-xl text-slate-300 ml-16">
            Une copie légère de votre interface en mémoire
          </p>
        </div>

        <div className="text-center text-4xl text-react-blue">↓</div>

        <div className="p-8 bg-react-blue/10 rounded-xl border-l-4 border-react-blue">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl font-black text-react-blue">4</div>
            <h3 className="text-2xl font-bold text-react-blue">Affichage sur la page</h3>
          </div>
          <p className="text-xl text-slate-300 ml-16">
            React met à jour uniquement ce qui a changé
          </p>
        </div>
      </div>

      <div className="mt-12 p-8 bg-green-500/10 rounded-xl border-2 border-green-500">
        <p className="text-2xl text-slate-200 text-center">
          ⚡ <strong className="text-green-400">Résultat :</strong> Application rapide et fluide !
        </p>
      </div>
    </div>
  )
}
