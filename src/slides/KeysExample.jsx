import CodeBlock from '../components/CodeBlock'

export default function KeysExample() {
  const badCode = `// ❌ Mauvaise pratique
const taches = ['Faire courses', 'Lire', 'Étudier'];

taches.map((tache, index) => 
  <li key={index}>{tache}</li>
)`

  const goodCode = `// ✅ Bonne pratique
const taches = [
  { id: 1, texte: 'Faire courses' },
  { id: 2, texte: 'Lire' },
  { id: 3, texte: 'Étudier' }
];

taches.map(tache => 
  <li key={tache.id}>{tache.texte}</li>
)`

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Un Détail Important : Les Keys</h2>
      
      <div className="mb-12 p-8 bg-slate-800/50 rounded-xl">
        <p className="text-2xl text-slate-200 leading-relaxed">
          Quand vous affichez une liste, React a besoin d'un <strong className="text-react-blue">identifiant unique</strong> pour chaque élément
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-12">
        <div>
          <h3 className="text-3xl font-bold text-orange-400 mb-6">❌ À éviter</h3>
          <CodeBlock code={badCode} />
          <div className="mt-6 p-6 bg-orange-500/10 border-l-4 border-orange-500 rounded-r-xl">
            <p className="text-lg text-slate-200">
              Utiliser l'index peut causer des bugs si la liste change d'ordre
            </p>
          </div>
        </div>
        <div>
          <h3 className="text-3xl font-bold text-green-400 mb-6">✅ Recommandé</h3>
          <CodeBlock code={goodCode} />
          <div className="mt-6 p-6 bg-green-500/10 border-l-4 border-green-500 rounded-r-xl">
            <p className="text-lg text-slate-200">
              Utiliser un ID unique permet à React de suivre chaque élément correctement
            </p>
          </div>
        </div>
      </div>

      <div className="p-8 bg-react-blue/10 rounded-xl border-l-4 border-react-blue">
        <p className="text-2xl text-slate-200">
          💡 <strong className="text-react-blue">Astuce :</strong> Chaque élément de votre liste doit avoir un ID unique (comme un numéro de carte d'identité)
        </p>
      </div>
    </div>
  )
}
