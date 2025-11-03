export default function ObjectivesSlide() {
  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-6xl font-black text-react-blue mb-8">Objectifs de cette présentation</h1>
      <p className="text-2xl text-slate-300 mb-12">À la fin, vous saurez :</p>
      <div className="space-y-6">
        {[
          'Comprendre ce qu\'est React et pourquoi il est populaire',
          'Connaître la différence entre programmation impérative et déclarative',
          'Créer des interfaces en assemblant des composants',
          'Écrire du code JSX (la syntaxe de React)',
          'Comprendre comment React optimise les performances'
        ].map((obj, i) => (
          <div key={i} className="flex items-start gap-4 p-6 bg-slate-800/50 rounded-xl border border-react-blue/20 hover:border-react-blue/40 transition">
            <span className="text-3xl text-green-400 font-bold">{i + 1}</span>
            <p className="text-xl text-slate-200 leading-relaxed">{obj}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
