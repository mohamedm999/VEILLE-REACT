import CodeBlock from '../components/CodeBlock'
import ExtraInfo from '../components/ExtraInfo'

export default function BabelPipeline() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Le Parcours Complet 🔄</h2>
      
      <div className="space-y-6">
        <div className="p-8 bg-green-500/10 rounded-xl border-l-4 border-green-500 hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl font-black text-green-400 bg-green-500/20 w-16 h-16 rounded-full flex items-center justify-center">1</div>
            <h3 className="text-3xl font-bold text-green-400">Vous écrivez du JSX</h3>
          </div>
          <p className="text-xl text-slate-300 ml-20 mb-4">
            Code facile à lire qui ressemble à du HTML
          </p>
          <div className="ml-20">
            <CodeBlock 
              code={`function Welcome() {
  return <h1>Bonjour!</h1>;
}`}
              language="jsx"
            />
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-react-blue/20 rounded-full animate-bounce-slow">
            <span className="text-4xl text-react-blue">⬇️</span>
            <span className="text-lg font-bold text-react-blue">Transformation</span>
          </div>
        </div>

        <div className="p-8 bg-purple-500/10 rounded-xl border-l-4 border-purple-500 hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl font-black text-purple-400 bg-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center">2</div>
            <h3 className="text-3xl font-bold text-purple-400">Babel transforme en JavaScript</h3>
          </div>
          <p className="text-xl text-slate-300 ml-20 mb-4">
            Le navigateur peut maintenant comprendre
          </p>
          <div className="ml-20">
            <CodeBlock 
              code={`function Welcome() {
  return React.createElement('h1', null, 'Bonjour!');
}`}
              language="javascript"
            />
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-react-blue/20 rounded-full animate-bounce-slow">
            <span className="text-4xl text-react-blue">⬇️</span>
            <span className="text-lg font-bold text-react-blue">Exécution</span>
          </div>
        </div>

        <div className="p-8 bg-yellow-500/10 rounded-xl border-l-4 border-yellow-500 hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl font-black text-yellow-400 bg-yellow-500/20 w-16 h-16 rounded-full flex items-center justify-center">3</div>
            <h3 className="text-3xl font-bold text-yellow-400">React crée un Virtual DOM</h3>
          </div>
          <p className="text-xl text-slate-300 ml-20 mb-4">
            Une copie légère de votre interface en mémoire
          </p>
          <div className="ml-20 p-4 bg-slate-900/50 rounded-lg">
            <p className="text-slate-300">
              <span className="text-yellow-400 font-mono">{'{'}</span><br/>
              <span className="ml-4 text-slate-300">type: "h1",</span><br/>
              <span className="ml-4 text-slate-300">props: null,</span><br/>
              <span className="ml-4 text-slate-300">children: "Bonjour!"</span><br/>
              <span className="text-yellow-400 font-mono">{'}'}</span>
            </p>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-react-blue/20 rounded-full animate-bounce-slow">
            <span className="text-4xl text-react-blue">⬇️</span>
            <span className="text-lg font-bold text-react-blue">Rendu</span>
          </div>
        </div>

        <div className="p-8 bg-react-blue/10 rounded-xl border-l-4 border-react-blue hover:scale-[1.02] transition-transform">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl font-black text-react-blue bg-react-blue/20 w-16 h-16 rounded-full flex items-center justify-center">4</div>
            <h3 className="text-3xl font-bold text-react-blue">Affichage sur la page</h3>
          </div>
          <p className="text-xl text-slate-300 ml-20 mb-4">
            React met à jour uniquement ce qui a changé dans le DOM réel
          </p>
          <div className="ml-20 p-4 bg-slate-900/50 rounded-lg border border-react-blue/30">
            <div className="text-2xl font-bold text-slate-100">Bonjour!</div>
            <p className="text-sm text-slate-400 mt-2">👆 Ce que l'utilisateur voit</p>
          </div>
        </div>
      </div>

      <ExtraInfo title="Comprendre le Processus en Détail 🔍">
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/50 rounded-lg">
            <h4 className="text-2xl font-bold text-green-400 mb-4">📝 Étape 1 : Écriture du Code</h4>
            <p className="text-lg text-slate-300 mb-3">
              Vous utilisez votre éditeur (VS Code) pour écrire du JSX. C'est confortable et facile.
            </p>
            <CodeBlock 
              code={`// App.jsx
import React from 'react';

function App() {
  const name = "Mohamed";
  return (
    <div className="container">
      <h1>Hello {name}</h1>
      <button onClick={() => alert('Click!')}>
        Click me
      </button>
    </div>
  );
}`}
              language="jsx"
            />
          </div>

          <div className="p-6 bg-slate-900/50 rounded-lg">
            <h4 className="text-2xl font-bold text-purple-400 mb-4">🔧 Étape 2 : Transformation Babel</h4>
            <p className="text-lg text-slate-300 mb-3">
              Babel analyse votre code JSX et le transforme en appels React.createElement()
            </p>
            <CodeBlock 
              code={`// Après transformation Babel
import React from 'react';

function App() {
  const name = "Mohamed";
  return React.createElement(
    'div',
    { className: 'container' },
    React.createElement('h1', null, 'Hello ', name),
    React.createElement(
      'button',
      { onClick: () => alert('Click!') },
      'Click me'
    )
  );
}`}
              language="javascript"
            />
            <div className="mt-4 p-4 bg-purple-500/10 rounded-lg border-l-4 border-purple-500">
              <p className="text-slate-300">
                <strong className="text-purple-400">Note :</strong> React.createElement() est une fonction JavaScript normale 
                qui crée un objet représentant votre élément.
              </p>
            </div>
          </div>

          <div className="p-6 bg-slate-900/50 rounded-lg">
            <h4 className="text-2xl font-bold text-yellow-400 mb-4">🌳 Étape 3 : Virtual DOM</h4>
            <p className="text-lg text-slate-300 mb-3">
              React crée une structure d'objets JavaScript en mémoire (le Virtual DOM)
            </p>
            <CodeBlock 
              code={`// Objet JavaScript créé par React
{
  type: 'div',
  props: {
    className: 'container',
    children: [
      {
        type: 'h1',
        props: { children: ['Hello ', 'Mohamed'] }
      },
      {
        type: 'button',
        props: {
          onClick: [Function],
          children: 'Click me'
        }
      }
    ]
  }
}`}
              language="javascript"
            />
            <div className="mt-4 p-4 bg-yellow-500/10 rounded-lg border-l-4 border-yellow-500">
              <p className="text-slate-300">
                <strong className="text-yellow-400">Pourquoi ?</strong> Manipuler des objets JavaScript en mémoire est 
                <strong className="text-green-400"> 100x plus rapide</strong> que manipuler le DOM réel du navigateur.
              </p>
            </div>
          </div>

          <div className="p-6 bg-slate-900/50 rounded-lg">
            <h4 className="text-2xl font-bold text-react-blue mb-4">🖥️ Étape 4 : Rendu DOM Réel</h4>
            <p className="text-lg text-slate-300 mb-3">
              React compare le Virtual DOM avec le DOM réel et applique uniquement les changements nécessaires
            </p>
            <div className="space-y-3">
              <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                <p className="text-green-400 font-bold mb-2">✅ Ce qui est mis à jour :</p>
                <ul className="text-slate-300 space-y-1">
                  <li>• Seulement le texte qui a changé</li>
                  <li>• Seulement les attributs modifiés</li>
                  <li>• Seulement les éléments ajoutés/supprimés</li>
                </ul>
              </div>
              <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/30">
                <p className="text-red-400 font-bold mb-2">❌ Ce qui N'est PAS mis à jour :</p>
                <ul className="text-slate-300 space-y-1">
                  <li>• Les éléments identiques restent intacts</li>
                  <li>• Pas de rechargement complet de la page</li>
                  <li>• Pas de perte de l'état du formulaire</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-r from-green-500/10 to-react-blue/10 rounded-lg border-2 border-green-500/30">
            <h4 className="text-2xl font-bold text-green-400 mb-4">⚡ Performance : Pourquoi c'est Rapide ?</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="font-bold text-red-400">❌ Sans React (Méthode traditionnelle)</p>
                <ul className="text-slate-300 space-y-1 text-sm">
                  <li>1. Manipuler le DOM = lent</li>
                  <li>2. Recalculer les styles = lent</li>
                  <li>3. Repeindre la page = lent</li>
                  <li>4. Tout se passe à chaque changement</li>
                </ul>
              </div>
              <div className="space-y-2">
                <p className="font-bold text-green-400">✅ Avec React (Méthode optimisée)</p>
                <ul className="text-slate-300 space-y-1 text-sm">
                  <li>1. Changements en mémoire = rapide</li>
                  <li>2. Calcul des différences = rapide</li>
                  <li>3. Batch updates = efficace</li>
                  <li>4. Une seule mise à jour DOM = optimal</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </ExtraInfo>

      <div className="mt-12 p-8 bg-green-500/10 rounded-xl border-2 border-green-500">
        <p className="text-2xl text-slate-200 text-center">
          ⚡ <strong className="text-green-400">Résultat :</strong> Application rapide et fluide ! 
          Tout ce processus se fait en millisecondes. 🚀
        </p>
      </div>
    </div>
  )
}
