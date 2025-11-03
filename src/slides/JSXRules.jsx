import CodeBlock from '../components/CodeBlock'

export default function JSXRules() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-12">Les Règles Simples du JSX</h2>
      
      <div className="space-y-8">
        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-green-500">
          <h3 className="text-3xl font-bold text-green-400 mb-4">1. Utiliser className au lieu de class</h3>
          <CodeBlock code={`// ❌ HTML classique\n<div class="carte">...</div>\n\n// ✅ JSX React\n<div className="carte">...</div>`} />
          <p className="text-lg text-slate-300 mt-4">
            Pourquoi ? Parce que "class" est un mot réservé en JavaScript
          </p>
        </div>

        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-purple-500">
          <h3 className="text-3xl font-bold text-purple-400 mb-4">2. Mettre du JavaScript entre accolades {'{}'}</h3>
          <CodeBlock code={`function Salutation() {\n  const nom = "Amina";\n  const age = 25;\n  \n  return (\n    <div>\n      <h1>Bonjour {nom} !</h1>\n      <p>Tu as {age} ans</p>\n      <p>{age >= 18 ? "Majeur" : "Mineur"}</p>\n    </div>\n  );\n}`} />
          <p className="text-lg text-slate-300 mt-4">
            Les accolades permettent d'insérer des variables et des calculs
          </p>
        </div>

        <div className="p-8 bg-slate-800/50 rounded-xl border-l-4 border-yellow-500">
          <h3 className="text-3xl font-bold text-yellow-400 mb-4">3. Toujours fermer les balises</h3>
          <CodeBlock code={`// ❌ Incorrect\n<img src="photo.jpg">\n<br>\n\n// ✅ Correct\n<img src="photo.jpg" />\n<br />`} />
          <p className="text-lg text-slate-300 mt-4">
            En JSX, toutes les balises doivent être fermées
          </p>
        </div>
      </div>
    </div>
  )
}
