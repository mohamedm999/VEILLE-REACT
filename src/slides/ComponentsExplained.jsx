import { useState } from 'react'
import ExtraInfo from '../components/ExtraInfo'
import CodeBlock from '../components/CodeBlock'
import TechTermModal from '../components/TechTermModal'

export default function ComponentsExplained() {
  const [selectedTerm, setSelectedTerm] = useState(null)

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-6xl font-black text-react-blue mb-12">C'est quoi un Composant ?</h1>
      
      {/* Interactive Tech Terms Modal */}
      <TechTermModal 
        term={selectedTerm}
        isOpen={selectedTerm !== null}
        onClose={() => setSelectedTerm(null)}
      />
      
      <div className="mb-12 p-8 bg-react-blue/10 rounded-2xl border-2 border-react-blue">
        <p className="text-3xl text-slate-100 leading-relaxed">
          Un composant = <strong className="text-react-blue">un morceau réutilisable</strong> de votre interface
        </p>
        <p className="text-xl text-slate-300 mt-4">
          C'est comme une <strong className="text-green-400">fonction JavaScript</strong> qui retourne du HTML (JSX)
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

      {/* Interactive Technical Terms */}
      <div className="mt-12 p-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border-2 border-purple-500/30">
        <h3 className="text-2xl font-bold text-purple-300 mb-6 flex items-center gap-3">
          <span className="text-3xl">🎯</span>
          Concepts Techniques - Cliquez pour en savoir plus !
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
          {/* Props Button */}
          <button
            onClick={() => setSelectedTerm('props')}
            className="group p-5 bg-blue-500/10 hover:bg-blue-500/20 border-2 border-blue-500/30 hover:border-blue-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20"
          >
            <span className="text-3xl block mb-2">📦</span>
            <h4 className="text-lg font-bold text-blue-400 group-hover:text-blue-300 mb-1">Props</h4>
            <p className="text-slate-400 text-xs">Données parent → enfant</p>
          </button>

          {/* State Button */}
          <button
            onClick={() => setSelectedTerm('state')}
            className="group p-5 bg-purple-500/10 hover:bg-purple-500/20 border-2 border-purple-500/30 hover:border-purple-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
          >
            <span className="text-3xl block mb-2">🔄</span>
            <h4 className="text-lg font-bold text-purple-400 group-hover:text-purple-300 mb-1">State</h4>
            <p className="text-slate-400 text-xs">Données internes</p>
          </button>

          {/* Hooks Button */}
          <button
            onClick={() => setSelectedTerm('hooks')}
            className="group p-5 bg-cyan-500/10 hover:bg-cyan-500/20 border-2 border-cyan-500/30 hover:border-cyan-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20"
          >
            <span className="text-3xl block mb-2">🎣</span>
            <h4 className="text-lg font-bold text-cyan-400 group-hover:text-cyan-300 mb-1">Hooks</h4>
            <p className="text-slate-400 text-xs">useState, useEffect...</p>
          </button>

          {/* Children Button */}
          <button
            onClick={() => setSelectedTerm('children')}
            className="group p-5 bg-pink-500/10 hover:bg-pink-500/20 border-2 border-pink-500/30 hover:border-pink-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-pink-500/20"
          >
            <span className="text-3xl block mb-2">👶</span>
            <h4 className="text-lg font-bold text-pink-400 group-hover:text-pink-300 mb-1">Children</h4>
            <p className="text-slate-400 text-xs">Composition</p>
          </button>

          {/* Events Button */}
          <button
            onClick={() => setSelectedTerm('events')}
            className="group p-5 bg-yellow-500/10 hover:bg-yellow-500/20 border-2 border-yellow-500/30 hover:border-yellow-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/20"
          >
            <span className="text-3xl block mb-2">⚡</span>
            <h4 className="text-lg font-bold text-yellow-400 group-hover:text-yellow-300 mb-1">Events</h4>
            <p className="text-slate-400 text-xs">onClick, onChange...</p>
          </button>

          {/* Rendering Button */}
          <button
            onClick={() => setSelectedTerm('rendering')}
            className="group p-5 bg-indigo-500/10 hover:bg-indigo-500/20 border-2 border-indigo-500/30 hover:border-indigo-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/20"
          >
            <span className="text-3xl block mb-2">🔄</span>
            <h4 className="text-lg font-bold text-indigo-400 group-hover:text-indigo-300 mb-1">Rendu</h4>
            <p className="text-slate-400 text-xs">Cycle de mise à jour</p>
          </button>

          {/* Functional Components Button */}
          <button
            onClick={() => setSelectedTerm('functional')}
            className="group p-5 bg-green-500/10 hover:bg-green-500/20 border-2 border-green-500/30 hover:border-green-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-green-500/20"
          >
            <span className="text-3xl block mb-2">✨</span>
            <h4 className="text-lg font-bold text-green-400 group-hover:text-green-300 mb-1">Functional</h4>
            <p className="text-slate-400 text-xs">Composants modernes</p>
          </button>

          {/* Class Components Button */}
          <button
            onClick={() => setSelectedTerm('class')}
            className="group p-5 bg-orange-500/10 hover:bg-orange-500/20 border-2 border-orange-500/30 hover:border-orange-500/60 rounded-xl transition-all duration-300 text-left hover:scale-105 hover:shadow-xl hover:shadow-orange-500/20"
          >
            <span className="text-3xl block mb-2">⚠️</span>
            <h4 className="text-lg font-bold text-orange-400 group-hover:text-orange-300 mb-1">Class</h4>
            <p className="text-slate-400 text-xs">Ancienne syntaxe</p>
          </button>
        </div>

        <div className="p-4 bg-purple-500/5 rounded-lg border border-purple-500/20">
          <p className="text-slate-300 text-center">
            💡 <strong className="text-purple-300">Astuce :</strong> Cliquez sur chaque concept pour voir des explications détaillées, 
            des exemples de code et comprendre pourquoi chaque concept est important !
          </p>
        </div>
      </div>

      <ExtraInfo title="Histoire des Composants et Compréhension Approfondie">
        <div className="space-y-6">
          <div>
            <h4 className="text-2xl font-bold text-purple-300 mb-4">📜 L'Histoire des Composants Web</h4>
            
            <div className="space-y-4">
              <div className="p-4 bg-slate-900/50 rounded-lg border-l-4 border-red-500">
                <h5 className="text-lg font-bold text-red-400 mb-2">❌ Avant (années 2000-2010)</h5>
                <p className="text-slate-300 mb-3">
                  Tout était mélangé dans un seul fichier : HTML, CSS, JavaScript. 
                  Difficile à maintenir et à réutiliser.
                </p>
                <CodeBlock 
                  code={`<!-- Tout dans un seul fichier index.html -->
<!DOCTYPE html>
<html>
<head>
  <style>
    .menu { background: blue; }
    .button { padding: 10px; }
  </style>
</head>
<body>
  <div class="menu">...</div>
  <button class="button" onclick="doSomething()">Click</button>
  <script>
    function doSomething() { alert('Hello'); }
  </script>
</body>
</html>`} 
                  language="html"
                />
              </div>

              <div className="p-4 bg-slate-900/50 rounded-lg border-l-4 border-yellow-500">
                <h5 className="text-lg font-bold text-yellow-400 mb-2">⚡ 2011 - La Révolution React</h5>
                <p className="text-slate-300 mb-2">
                  <strong>Jordan Walke</strong> (ingénieur chez Facebook) a créé React pour résoudre un problème :
                </p>
                <ul className="list-disc list-inside text-slate-300 space-y-2 ml-4">
                  <li>Facebook avait trop de code répétitif</li>
                  <li>Les mises à jour de l'interface étaient lentes</li>
                  <li>Le code était difficile à maintenir</li>
                </ul>
                <p className="text-green-400 font-bold mt-3">💡 Solution : Les Composants Réutilisables !</p>
              </div>

              <div className="p-4 bg-slate-900/50 rounded-lg border-l-4 border-green-500">
                <h5 className="text-lg font-bold text-green-400 mb-2">✅ Aujourd'hui (2013 - maintenant)</h5>
                <p className="text-slate-300 mb-3">
                  React a introduit le concept de <strong>composants</strong> comme briques de base.
                </p>
                <CodeBlock 
                  code={`// Composant Button réutilisable
function Button({ text, onClick }) {
  return (
    <button 
      className="bg-blue-500 px-4 py-2 rounded"
      onClick={onClick}
    >
      {text}
    </button>
  );
}

// Utiliser le composant partout
function App() {
  return (
    <div>
      <Button text="Sauvegarder" onClick={handleSave} />
      <Button text="Annuler" onClick={handleCancel} />
      <Button text="Supprimer" onClick={handleDelete} />
    </div>
  );
}`} 
                />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-2xl font-bold text-purple-300 mb-4">🧠 Comprendre les Composants en Profondeur</h4>
            
            <div className="space-y-4">
              <div>
                <h5 className="text-lg font-bold text-cyan-400 mb-2">1️⃣ Les Types de Composants</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-900/50 rounded-lg">
                    <h6 className="text-purple-400 font-bold mb-2">Composants Fonctions (Modern)</h6>
                    <CodeBlock 
                      code={`function Welcome(props) {
  return <h1>Bonjour {props.name}</h1>;
}`} 
                    />
                    <p className="text-sm text-green-400 mt-2">✅ Recommandé aujourd'hui</p>
                  </div>
                  <div className="p-4 bg-slate-900/50 rounded-lg">
                    <h6 className="text-orange-400 font-bold mb-2">Composants Classes (Ancien)</h6>
                    <CodeBlock 
                      code={`class Welcome extends React.Component {
  render() {
    return <h1>Bonjour {this.props.name}</h1>;
  }
}`} 
                    />
                    <p className="text-sm text-orange-400 mt-2">⚠️ Ancien style</p>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-lg font-bold text-cyan-400 mb-2">2️⃣ Les Props (Propriétés)</h5>
                <p className="text-slate-300 mb-3">
                  Les props permettent de <strong>passer des données</strong> d'un composant parent à un composant enfant.
                </p>
                <CodeBlock 
                  code={`// Composant avec props
function UserCard({ name, age, avatar }) {
  return (
    <div className="card">
      <img src={avatar} />
      <h2>{name}</h2>
      <p>Age: {age} ans</p>
    </div>
  );
}

// Utilisation
<UserCard 
  name="Mohamed" 
  age={25} 
  avatar="/photo.jpg" 
/>`} 
                />
              </div>

              <div>
                <h5 className="text-lg font-bold text-cyan-400 mb-2">3️⃣ Pourquoi les Composants sont Puissants ?</h5>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-500/10 rounded-lg">
                    <h6 className="text-green-400 font-bold mb-2">♻️ Réutilisabilité</h6>
                    <p className="text-slate-300 text-sm">
                      Créez une fois, utilisez partout. Un bouton peut être réutilisé 100 fois.
                    </p>
                  </div>
                  <div className="p-4 bg-blue-500/10 rounded-lg">
                    <h6 className="text-blue-400 font-bold mb-2">🧩 Modularité</h6>
                    <p className="text-slate-300 text-sm">
                      Chaque composant est indépendant. Facile à tester et débugger.
                    </p>
                  </div>
                  <div className="p-4 bg-purple-500/10 rounded-lg">
                    <h6 className="text-purple-400 font-bold mb-2">🔧 Maintenabilité</h6>
                    <p className="text-slate-300 text-sm">
                      Modifiez un composant, tous les endroits qui l'utilisent sont mis à jour.
                    </p>
                  </div>
                  <div className="p-4 bg-pink-500/10 rounded-lg">
                    <h6 className="text-pink-400 font-bold mb-2">👥 Collaboration</h6>
                    <p className="text-slate-300 text-sm">
                      Différentes personnes peuvent travailler sur différents composants.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="text-lg font-bold text-cyan-400 mb-2">4️⃣ Règles d'Or des Composants</h5>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 text-xl">✓</span>
                    <span><strong>Nom en PascalCase :</strong> <code className="text-green-400">Button</code>, <code className="text-green-400">UserCard</code>, pas <code className="text-red-400">button</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 text-xl">✓</span>
                    <span><strong>Une seule responsabilité :</strong> Un composant = une tâche précise</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 text-xl">✓</span>
                    <span><strong>Props immuables :</strong> Ne jamais modifier les props reçues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-400 text-xl">✓</span>
                    <span><strong>Return unique :</strong> Un composant doit retourner un seul élément racine</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30">
            <h5 className="text-xl font-bold text-purple-300 mb-3">🎯 En Résumé</h5>
            <p className="text-slate-200 text-lg leading-relaxed">
              Les composants ont révolutionné le développement web en 2013. 
              Ils permettent de créer des interfaces <strong className="text-green-400">réutilisables</strong>, 
              <strong className="text-blue-400"> modulaires</strong> et 
              <strong className="text-purple-400"> faciles à maintenir</strong>. 
              C'est comme des briques de LEGO : vous créez une fois et assemblez partout ! 🚀
            </p>
          </div>
        </div>
      </ExtraInfo>
    </div>
  )
}
