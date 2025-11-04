import CodeBlock from '../components/CodeBlock'
import ExtraInfo from '../components/ExtraInfo'

export default function BabelTransform() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Qu'est-ce que Babel ? 🔄</h2>
      
      <div className="mb-8 p-8 bg-gradient-to-r from-react-blue/20 to-purple-500/20 rounded-xl border-2 border-react-blue/50">
        <h3 className="text-3xl font-bold text-react-blue mb-4">📚 Définition Simple</h3>
        <p className="text-2xl text-slate-200 leading-relaxed mb-4">
          <strong className="text-react-blue">Babel</strong> est un <strong>traducteur</strong> de code JavaScript.
        </p>
        <p className="text-xl text-slate-300 leading-relaxed">
          Il transforme du code JavaScript moderne (JSX, ES6+) en code que TOUS les navigateurs peuvent comprendre, 
          même les anciens comme Internet Explorer.
        </p>
      </div>

      <div className="mb-8 p-6 bg-yellow-500/10 rounded-xl border-l-4 border-yellow-500">
        <p className="text-xl text-slate-200">
          💡 <strong className="text-yellow-400">Analogie :</strong> Babel est comme Google Translate pour votre code. 
          Vous écrivez en "langage moderne", Babel traduit en "langage universel" que tout le monde comprend.
        </p>
      </div>

      <div className="space-y-8">
        <div className="p-8 bg-green-500/10 rounded-xl border-2 border-green-500">
          <h3 className="text-3xl font-bold text-green-400 mb-6">✍️ Ce que vous écrivez (JSX)</h3>
          <CodeBlock 
            code={`<h1 className="titre">
  Bonjour React
</h1>`}
            language="jsx"
          />
          <p className="text-slate-300 mt-4">👆 Facile à lire, ressemble à du HTML</p>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-4 px-6 py-3 bg-react-blue/20 rounded-full">
            <span className="text-5xl text-react-blue">↓</span>
            <span className="text-2xl font-bold text-react-blue">Babel transforme</span>
            <span className="text-5xl text-react-blue">↓</span>
          </div>
        </div>

        <div className="p-8 bg-purple-500/10 rounded-xl border-2 border-purple-500">
          <h3 className="text-3xl font-bold text-purple-400 mb-6">🖥️ Ce que le navigateur reçoit (JavaScript pur)</h3>
          <CodeBlock 
            code={`React.createElement(
  'h1',
  { className: 'titre' },
  'Bonjour React'
)`}
            language="javascript"
          />
          <p className="text-slate-300 mt-4">👆 JavaScript que le navigateur comprend</p>
        </div>
      </div>

      <ExtraInfo title="Pourquoi Babel est Nécessaire ? 🤔">
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/50 rounded-lg">
            <h4 className="text-2xl font-bold text-react-blue mb-4">🌐 Problème de Compatibilité</h4>
            <p className="text-lg text-slate-300 mb-4">
              Les navigateurs ne comprennent que le JavaScript standard (ES5). 
              Mais les développeurs utilisent des fonctionnalités modernes :
            </p>
            <ul className="space-y-2 text-slate-300">
              <li>✅ <strong className="text-green-400">JSX</strong> - Syntaxe React</li>
              <li>✅ <strong className="text-green-400">Arrow functions</strong> - () =&gt; {}</li>
              <li>✅ <strong className="text-green-400">Const/Let</strong> - Nouvelles déclarations de variables</li>
              <li>✅ <strong className="text-green-400">Classes ES6</strong> - class MyComponent</li>
              <li>✅ <strong className="text-green-400">Spread operator</strong> - ...props</li>
              <li>✅ <strong className="text-green-400">Destructuring</strong> - const {'{'}name{'}'} = props</li>
            </ul>
          </div>

          <div className="p-6 bg-slate-900/50 rounded-lg">
            <h4 className="text-2xl font-bold text-purple-400 mb-4">🔧 Ce que Babel Fait</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/30">
                <h5 className="font-bold text-green-400 mb-2">Avant Babel (Moderne)</h5>
                <CodeBlock 
                  code={`const Greeting = ({ name }) => (
  <h1>Hello {name}</h1>
);`}
                  language="jsx"
                />
              </div>
              <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                <h5 className="font-bold text-purple-400 mb-2">Après Babel (Compatible)</h5>
                <CodeBlock 
                  code={`var Greeting = function(props) {
  return React.createElement(
    'h1',
    null,
    'Hello ',
    props.name
  );
};`}
                  language="javascript"
                />
              </div>
            </div>
          </div>

          <div className="p-6 bg-react-blue/10 rounded-lg border-l-4 border-react-blue">
            <h4 className="text-2xl font-bold text-react-blue mb-4">⚙️ Comment Babel est Installé ?</h4>
            <p className="text-lg text-slate-300 mb-4">
              Babel est déjà inclus dans les outils modernes de React :
            </p>
            <ul className="space-y-2 text-slate-300">
              <li>📦 <strong className="text-react-blue">Create React App</strong> - Babel préconfiguré</li>
              <li>⚡ <strong className="text-react-blue">Vite</strong> - Utilise esbuild (encore plus rapide)</li>
              <li>📦 <strong className="text-react-blue">Next.js</strong> - Babel inclus par défaut</li>
            </ul>
            <p className="text-lg text-green-400 mt-4">
              ✅ <strong>Vous n'avez rien à installer ou configurer !</strong>
            </p>
          </div>

          <div className="p-6 bg-yellow-500/10 rounded-lg border-l-4 border-yellow-500">
            <h4 className="text-2xl font-bold text-yellow-400 mb-4">🚀 Processus en Temps Réel</h4>
            <p className="text-lg text-slate-300 mb-4">
              Quand vous développez avec React :
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">1️⃣</span>
                <span className="text-slate-300">Vous sauvegardez votre fichier JSX</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">2️⃣</span>
                <span className="text-slate-300">Babel transforme automatiquement en JavaScript</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">3️⃣</span>
                <span className="text-slate-300">Le navigateur reçoit du JavaScript pur</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">4️⃣</span>
                <span className="text-slate-300">Votre page se recharge avec les changements</span>
              </div>
            </div>
            <p className="text-lg text-yellow-400 mt-4">
              ⚡ <strong>Tout se passe en moins d'une seconde !</strong>
            </p>
          </div>
        </div>
      </ExtraInfo>

      <div className="mt-8 p-8 bg-react-blue/10 rounded-xl border-l-4 border-react-blue">
        <p className="text-2xl text-slate-200">
          💡 <strong className="text-react-blue">Bonne nouvelle :</strong> Cette transformation est automatique ! 
          Vous écrivez du JSX, Babel s'occupe du reste en arrière-plan.
        </p>
      </div>
    </div>
  )
}
