export default function WhyReact() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-6xl font-black text-react-blue mb-12">Pourquoi utiliser React ?</h1>
      
      <div className="space-y-6">
        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-green-500">
          <h3 className="text-2xl font-bold text-green-400 mb-4">1. Plus Simple à Maintenir</h3>
          <p className="text-xl text-slate-300 leading-relaxed">
            Le code est organisé en composants indépendants. Si vous devez modifier un bouton, 
            vous modifiez uniquement le composant "Bouton" sans toucher au reste.
          </p>
        </div>

        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-purple-500">
          <h3 className="text-2xl font-bold text-purple-400 mb-4">2. Réutilisable</h3>
          <p className="text-xl text-slate-300 leading-relaxed">
            Créez un composant une fois, utilisez-le partout. Comme des LEGO : 
            vous assemblez des pièces pour construire quelque chose de plus grand.
          </p>
        </div>

        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-yellow-500">
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">3. Rapide et Performant</h3>
          <p className="text-xl text-slate-300 leading-relaxed">
            React ne recharge pas toute la page. Il met à jour uniquement les parties qui changent, 
            comme rafraîchir une seule photo au lieu de recharger tout Instagram.
          </p>
        </div>

        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-react-blue">
          <h3 className="text-2xl font-bold text-react-blue mb-4">4. Grande Communauté</h3>
          <p className="text-xl text-slate-300 leading-relaxed">
            Des millions de développeurs utilisent React. Beaucoup de tutoriels, d'outils et d'aide disponibles.
          </p>
        </div>
      </div>
    </div>
  )
}
