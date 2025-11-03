import CodeBlock from '../components/CodeBlock'

export default function ImperativeExample() {
  const code = `// Approche Impérative (JavaScript classique)
// Quand on clique sur le bouton, afficher un message

const bouton = document.getElementById('monBouton');

bouton.addEventListener('click', () => {
  // 1. Créer un nouvel élément <p>
  const message = document.createElement('p');
  
  // 2. Définir le texte
  message.textContent = 'Vous avez cliqué !';
  
  // 3. Ajouter l'élément à la page
  document.body.appendChild(message);
});`

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-8">Méthode Traditionnelle (Impérative)</h2>
      
      <div className="mb-8 p-6 bg-slate-800/50 rounded-xl">
        <p className="text-xl text-slate-200 leading-relaxed">
          Avec JavaScript classique, vous devez <strong className="text-orange-400">expliquer chaque étape</strong> :
        </p>
      </div>

      <CodeBlock code={code} />
      
      <div className="mt-8 p-6 bg-orange-500/10 border-l-4 border-orange-500 rounded-r-xl">
        <h3 className="text-2xl font-bold text-orange-400 mb-4">Problèmes :</h3>
        <ul className="space-y-3 text-lg text-slate-300">
          <li>• <strong>Beaucoup de code</strong> pour une action simple</li>
          <li>• <strong>Risque d'erreurs</strong> (oubli d'étape, mauvais élément...)</li>
          <li>• <strong>Difficile à maintenir</strong> quand l'application grandit</li>
          <li>• <strong>Code répétitif</strong> pour chaque interaction</li>
        </ul>
      </div>
    </div>
  )
}
