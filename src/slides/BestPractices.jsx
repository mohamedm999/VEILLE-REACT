export default function BestPractices() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Ce qu'il faut retenir</h2>
      
      <div className="space-y-6">
        <div className="p-8 bg-react-blue/10 rounded-xl border-l-4 border-react-blue">
          <h3 className="text-3xl font-bold text-react-blue mb-4">1. React = Déclaratif</h3>
          <p className="text-xl text-slate-300">
            Vous décrivez <strong>ce que</strong> vous voulez voir, pas <strong>comment</strong> le faire
          </p>
        </div>

        <div className="p-8 bg-green-500/10 rounded-xl border-l-4 border-green-500">
          <h3 className="text-3xl font-bold text-green-400 mb-4">2. Tout est Composant</h3>
          <p className="text-xl text-slate-300">
            Divisez votre interface en petits morceaux réutilisables, comme des LEGO
          </p>
        </div>

        <div className="p-8 bg-purple-500/10 rounded-xl border-l-4 border-purple-500">
          <h3 className="text-3xl font-bold text-purple-400 mb-4">3. JSX = HTML + JavaScript</h3>
          <p className="text-xl text-slate-300">
            Écrivez du code qui ressemble à HTML mais avec la puissance de JavaScript
          </p>
        </div>

        <div className="p-8 bg-yellow-500/10 rounded-xl border-l-4 border-yellow-500">
          <h3 className="text-3xl font-bold text-yellow-400 mb-4">4. React est Intelligent</h3>
          <p className="text-xl text-slate-300">
            Il met à jour uniquement ce qui change, pas toute la page
          </p>
        </div>

        <div className="p-8 bg-orange-500/10 rounded-xl border-l-4 border-orange-500">
          <h3 className="text-3xl font-bold text-orange-400 mb-4">5. Les Keys sont Importantes</h3>
          <p className="text-xl text-slate-300">
            Donnez un ID unique à chaque élément de vos listes
          </p>
        </div>
      </div>

      <div className="mt-12 p-8 bg-gradient-to-r from-react-blue/20 to-purple-500/20 rounded-2xl border-2 border-react-blue">
        <p className="text-3xl text-slate-100 text-center font-bold">
          🎉 Vous êtes prêts à commencer avec React !
        </p>
      </div>
    </div>
  )
}
