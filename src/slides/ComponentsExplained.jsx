export default function ComponentsExplained() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-6xl font-black text-react-blue mb-12">C'est quoi un Composant ?</h1>
      
      <div className="mb-12 p-8 bg-react-blue/10 rounded-2xl border-2 border-react-blue">
        <p className="text-3xl text-slate-100 leading-relaxed">
          Un composant = <strong className="text-react-blue">un morceau réutilisable</strong> de votre interface
        </p>
      </div>

      <div className="mb-12 p-8 bg-slate-800/50 rounded-xl">
        <h3 className="text-2xl font-bold text-green-400 mb-6">🏠 Exemple : Une Maison</h3>
        <p className="text-xl text-slate-300 mb-6">
          Une maison est composée de plusieurs parties :
        </p>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">🚪</div>
            <p className="text-slate-200">Porte</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">🪟</div>
            <p className="text-slate-200">Fenêtre</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">🛏️</div>
            <p className="text-slate-200">Chambre</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">🍳</div>
            <p className="text-slate-200">Cuisine</p>
          </div>
        </div>
      </div>

      <div className="mb-12 p-8 bg-slate-800/50 rounded-xl">
        <h3 className="text-2xl font-bold text-purple-400 mb-6">Exemple : Un Site Web</h3>
        <p className="text-xl text-slate-300 mb-6">
          Un site web est aussi composé de parties :
        </p>
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">📋</div>
            <p className="text-slate-200">Menu</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">🔘</div>
            <p className="text-slate-200">Bouton</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">📝</div>
            <p className="text-slate-200">Formulaire</p>
          </div>
          <div className="p-4 bg-slate-900 rounded-lg text-center">
            <div className="text-3xl mb-2">👤</div>
            <p className="text-slate-200">Profil</p>
          </div>
        </div>
      </div>

      <div className="p-8 bg-green-500/10 border-l-4 border-green-500 rounded-r-xl">
        <p className="text-2xl text-slate-200 leading-relaxed">
          💡 <strong className="text-green-400">Avec React :</strong> Chaque partie = un composant. 
          Vous créez des petits composants et vous les assemblez comme des LEGO !
        </p>
      </div>
    </div>
  )
}
