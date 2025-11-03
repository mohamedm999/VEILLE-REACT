import CodeBlock from '../components/CodeBlock'
import ExtraInfo from '../components/ExtraInfo'

export default function JSXExplained() {
  const htmlCode = `<!-- HTML classique -->\n<div class="carte">\n  <h1>Bonjour</h1>\n  <p>Bienvenue sur mon site</p>\n</div>`

  const jsxCode = `// JSX dans React\nfunction Carte() {\n  return (\n    <div className="carte">\n      <h1>Bonjour</h1>\n      <p>Bienvenue sur mon site</p>\n    </div>\n  );\n}`

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-6xl font-black text-react-blue mb-12">C'est quoi JSX ?</h1>
      
      <div className="mb-12 p-8 bg-react-blue/10 rounded-2xl border-2 border-react-blue">
        <p className="text-3xl text-slate-100 leading-relaxed">
          JSX = <strong className="text-react-blue">HTML dans JavaScript</strong>
        </p>
        <p className="text-xl text-slate-300 mt-4">
          C'est une syntaxe qui ressemble à HTML mais qui fonctionne dans du code JavaScript
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-12">
        <div>
          <h3 className="text-2xl font-bold text-orange-400 mb-4">HTML Classique</h3>
          <CodeBlock code={htmlCode} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-green-400 mb-4">JSX (React)</h3>
          <CodeBlock code={jsxCode} />
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-6 bg-green-500/10 border-l-4 border-green-500 rounded-r-xl">
          <h4 className="text-xl font-bold text-green-400 mb-3">✅ Ressemblances avec HTML</h4>
          <ul className="space-y-2 text-lg text-slate-300">
            <li>• Même structure : balises ouvrantes et fermantes</li>
            <li>• Même apparence : facile à lire et comprendre</li>
          </ul>
        </div>

        <div className="p-6 bg-purple-500/10 border-l-4 border-purple-500 rounded-r-xl">
          <h4 className="text-xl font-bold text-purple-400 mb-3">⚡ Différences avec HTML</h4>
          <ul className="space-y-2 text-lg text-slate-300">
            <li>• <code className="text-react-blue">class</code> devient <code className="text-green-400">className</code></li>
            <li>• On peut mettre du JavaScript entre accolades <code className="text-yellow-400">{'{}'}</code></li>
            <li>• Plus puissant : variables, conditions, boucles...</li>
          </ul>
        </div>
      </div>

      <ExtraInfo title="Exemples avancés et cas particuliers JSX">
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">🔢 Utiliser des expressions JavaScript</h4>
            <CodeBlock 
              code={`function Calcul() {
  const nombre = 42;
  return (
    <div>
      <p>Le résultat est: {nombre * 2}</p>
      <p>Date: {new Date().toLocaleDateString()}</p>
    </div>
  );
}`} 
            />
          </div>

          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">❓ Conditions dans JSX</h4>
            <CodeBlock 
              code={`function Message({ estConnecte }) {
  return (
    <div>
      {estConnecte ? (
        <h1>Bienvenue !</h1>
      ) : (
        <h1>Veuillez vous connecter</h1>
      )}
    </div>
  );
}`} 
            />
          </div>

          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">🔁 Boucles avec map()</h4>
            <CodeBlock 
              code={`function Liste() {
  const fruits = ['Pomme', 'Banane', 'Orange'];
  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );
}`} 
            />
          </div>

          <div>
            <h4 className="text-lg font-bold text-purple-300 mb-2">⚠️ Pourquoi pas "class" mais "className" ?</h4>
            <p className="text-slate-300">
              Parce que <code className="text-red-400">class</code> est un mot réservé en JavaScript (pour les classes ES6). 
              React utilise donc <code className="text-green-400">className</code> pour éviter les conflits.
            </p>
          </div>
        </div>
      </ExtraInfo>
    </div>
  )
}
