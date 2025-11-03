import ExtraInfo from '../components/ExtraInfo'

export default function WhatIsReact() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-6xl font-black text-react-blue mb-12">C'est quoi React ?</h1>
      
      <div className="mb-12 p-8 bg-react-blue/10 rounded-2xl border-2 border-react-blue">
        <p className="text-3xl text-slate-100 leading-relaxed">
          React est une <strong className="text-react-blue">bibliothèque JavaScript</strong> créée par Facebook 
          pour construire des <strong className="text-green-400">interfaces utilisateur</strong> (UI)
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-xl font-bold text-green-400 mb-3">Interactif</h3>
          <p className="text-slate-300">Crée des applications web dynamiques et réactives</p>
        </div>
        
        <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="text-4xl mb-4">🧩</div>
          <h3 className="text-xl font-bold text-purple-400 mb-3">Composants</h3>
          <p className="text-slate-300">Divise l'interface en petits morceaux réutilisables</p>
        </div>
        
        <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-xl font-bold text-yellow-400 mb-3">Performant</h3>
          <p className="text-slate-300">Met à jour uniquement ce qui change</p>
        </div>
      </div>

      <div className="mt-12 p-6 bg-green-500/10 border-l-4 border-green-500 rounded-r-xl">
        <p className="text-xl text-slate-200">
          💡 <strong className="text-green-400">Utilisé par :</strong> Facebook, Instagram, Netflix, Airbnb, WhatsApp...
        </p>
      </div>

      <ExtraInfo title="Questions fréquentes et détails supplémentaires">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">🤔 React est-il un framework ?</h4>
            <p className="text-slate-300">
              Non, React est une <strong>bibliothèque</strong>, pas un framework complet comme Angular ou Vue. 
              React se concentre uniquement sur la couche UI (interface utilisateur). Pour créer une application complète, 
              vous devez ajouter d'autres outils (routing, state management, etc.).
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">📅 Quand React a-t-il été créé ?</h4>
            <p className="text-slate-300">
              React a été créé en 2011 par Jordan Walke chez Facebook et est devenu open source en 2013. 
              Depuis, il est maintenu par Meta (Facebook) et une grande communauté de développeurs.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">⚙️ Puis-je utiliser React avec d'autres technologies ?</h4>
            <p className="text-slate-300">
              Oui ! React peut être intégré dans n'importe quelle application web. Vous pouvez l'utiliser avec :
              TypeScript, Next.js, Redux, React Router, Material-UI, Tailwind CSS, et bien d'autres outils.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">📱 React Native, c'est quoi ?</h4>
            <p className="text-slate-300">
              React Native permet de créer des applications mobiles natives (iOS et Android) en utilisant React. 
              Vous écrivez du code une seule fois et il fonctionne sur les deux plateformes.
            </p>
          </div>
        </div>
      </ExtraInfo>
    </div>
  )
}
