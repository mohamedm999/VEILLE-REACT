import CodeBlock from '../components/CodeBlock'

export default function DeclarativeExample() {
  const code = `// Approche Déclarative (React)
// On décrit CE QUE l'on veut afficher

function App() {
  // "clicked" stocke si on a cliqué ou non
  const [clicked, setClicked] = useState(false);
  
  return (
    <div>
      <button onClick={() => setClicked(true)}>
        Cliquez-moi
      </button>
      
      {/* Si clicked est true, affiche le message */}
      {clicked && <p>Vous avez cliqué !</p>}
    </div>
  );
}`

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-8">Avec React (Déclaratif)</h2>
      
      <div className="mb-8 p-6 bg-slate-800/50 rounded-xl">
        <p className="text-xl text-slate-200 leading-relaxed">
          Avec React, vous <strong className="text-green-400">décrivez ce que vous voulez voir</strong> :
        </p>
      </div>

      <CodeBlock code={code} />
      
      <div className="mt-8 p-6 bg-green-500/10 border-l-4 border-green-500 rounded-r-xl">
        <h3 className="text-2xl font-bold text-green-400 mb-4">✅ Avantages :</h3>
        <ul className="space-y-3 text-lg text-slate-300">
          <li>• <strong>Code plus court</strong> et plus clair</li>
          <li>• <strong>React gère tout</strong> : vous dites quoi afficher, il s'occupe du comment</li>
          <li>• <strong>Facile à comprendre</strong> : on lit le code comme une description</li>
          <li>• <strong>Moins d'erreurs</strong> : pas de manipulation manuelle</li>
        </ul>
      </div>

      <div className="mt-8 p-8 bg-react-blue/10 rounded-xl border-2 border-react-blue">
        <p className="text-2xl text-slate-200 text-center">
          🎉 <strong className="text-react-blue">C'est ça la magie de React !</strong>
        </p>
      </div>
    </div>
  )
}
