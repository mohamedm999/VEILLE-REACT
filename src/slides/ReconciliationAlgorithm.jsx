export default function ReconciliationAlgorithm() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Le Secret : Le Virtual DOM</h2>
      
      <div className="mb-12 p-8 bg-react-blue/10 rounded-2xl border-2 border-react-blue">
        <p className="text-3xl text-slate-100 leading-relaxed">
          React garde une <strong className="text-react-blue">copie de votre interface en mémoire</strong> et ne met à jour que ce qui change
        </p>
      </div>

      <div className="mb-12 p-8 bg-slate-800/50 rounded-xl">
        <h3 className="text-3xl font-bold text-green-400 mb-6">Exemple Simple</h3>
        <p className="text-xl text-slate-300 mb-6">
          Imaginez une liste de 100 tâches. Vous cochez une seule tâche :
        </p>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 bg-red-500/10 rounded-xl border-2 border-red-500">
            <h4 className="text-xl font-bold text-red-400 mb-4">❌ Sans React</h4>
            <p className="text-lg text-slate-300">
              Recharge toute la liste (100 éléments) = Lent 🐢
            </p>
          </div>
          <div className="p-6 bg-green-500/10 rounded-xl border-2 border-green-500">
            <h4 className="text-xl font-bold text-green-400 mb-4">✅ Avec React</h4>
            <p className="text-lg text-slate-300">
              Met à jour uniquement 1 élément = Rapide ⚡
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-react-blue">
          <h4 className="text-2xl font-bold text-react-blue mb-4">Comment ça marche ?</h4>
          <div className="space-y-3 text-lg text-slate-300">
            <p><strong className="text-green-400">1.</strong> React garde l'ancienne version en mémoire</p>
            <p><strong className="text-green-400">2.</strong> Crée la nouvelle version</p>
            <p><strong className="text-green-400">3.</strong> Compare les deux versions</p>
            <p><strong className="text-green-400">4.</strong> Met à jour uniquement les différences</p>
          </div>
        </div>
      </div>

      <div className="mt-12 p-8 bg-green-500/10 rounded-xl border-2 border-green-500">
        <p className="text-2xl text-slate-200 text-center">
          🚀 <strong className="text-green-400">Résultat :</strong> Applications ultra-rapides même avec beaucoup de données !
        </p>
      </div>
    </div>
  )
}
