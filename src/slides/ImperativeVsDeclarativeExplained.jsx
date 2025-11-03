export default function ImperativeVsDeclarativeExplained() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-6xl font-black text-react-blue mb-12">Deux Façons de Programmer</h1>
      
      <div className="mb-12 p-8 bg-slate-800/50 rounded-xl border border-slate-700">
        <p className="text-2xl text-slate-200 leading-relaxed">
          Imaginez que vous voulez commander un sandwich...
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <div className="p-8 bg-orange-500/10 rounded-xl border-2 border-orange-500">
          <h3 className="text-3xl font-bold text-orange-400 mb-6">Impératif</h3>
          <p className="text-xl text-slate-300 mb-6">
            Vous donnez <strong>toutes les instructions</strong> :
          </p>
          <ul className="space-y-3 text-lg text-slate-300">
            <li>1. Prends le pain</li>
            <li>2. Coupe-le en deux</li>
            <li>3. Mets la mayonnaise</li>
            <li>4. Ajoute le jambon</li>
            <li>5. Ajoute la salade</li>
            <li>6. Ferme le sandwich</li>
          </ul>
          <div className="mt-6 p-4 bg-orange-500/20 rounded-lg">
            <p className="text-slate-200">
              ⚠️ Vous devez tout expliquer étape par étape
            </p>
          </div>
        </div>

        <div className="p-8 bg-green-500/10 rounded-xl border-2 border-green-500">
          <h3 className="text-3xl font-bold text-green-400 mb-6">Déclaratif (React)</h3>
          <p className="text-xl text-slate-300 mb-6">
            Vous dites <strong>ce que vous voulez</strong> :
          </p>
          <div className="p-6 bg-slate-900 rounded-lg mb-6">
            <p className="text-2xl text-slate-200">
              "Je veux un sandwich jambon-salade avec mayonnaise"
            </p>
          </div>
          <p className="text-lg text-slate-300 mb-4">
            Le cuisinier sait comment le faire !
          </p>
          <div className="mt-6 p-4 bg-green-500/20 rounded-lg">
            <p className="text-slate-200">
              ✅ Plus simple, plus clair, moins d'erreurs
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 p-8 bg-react-blue/10 rounded-xl border-l-4 border-react-blue">
        <p className="text-2xl text-slate-200">
          💡 <strong className="text-react-blue">React = Déclaratif</strong> : 
          Vous décrivez l'interface que vous voulez, React s'occupe du reste !
        </p>
      </div>
    </div>
  )
}
