import CodeBlock from '../components/CodeBlock'

export default function CompositionExample() {
  const code = `// Composant 1 : Affiche une photo
function Avatar({ photo }) {
  return <img src={photo} alt="Photo" />;
}

// Composant 2 : Affiche une carte utilisateur
function CarteUtilisateur({ nom, photo, bio }) {
  return (
    <div className="carte">
      <Avatar photo={photo} />
      <h3>{nom}</h3>
      <p>{bio}</p>
    </div>
  );
}

// Composant 3 : L'application complète
function App() {
  return (
    <div>
      <CarteUtilisateur 
        nom="Amina" 
        photo="/amina.jpg" 
        bio="Développeuse React" 
      />
      <CarteUtilisateur 
        nom="Karim" 
        photo="/karim.jpg" 
        bio="Designer UI/UX" 
      />
    </div>
  );
}`

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-5xl font-bold text-react-blue mb-8">Assembler des Composants</h2>
      
      <div className="mb-8 p-6 bg-slate-800/50 rounded-xl">
        <p className="text-xl text-slate-200 leading-relaxed">
          On crée des <strong className="text-green-400">petits composants simples</strong>, puis on les <strong className="text-purple-400">combine</strong> pour créer quelque chose de plus complexe :
        </p>
      </div>

      <CodeBlock code={code} />
      
      <div className="mt-8 grid grid-cols-3 gap-6">
        <div className="p-6 bg-green-500/10 rounded-xl border border-green-500">
          <h4 className="text-xl font-bold text-green-400 mb-3">✅ Réutilisable</h4>
          <p className="text-slate-300">CarteUtilisateur peut être utilisé plusieurs fois</p>
        </div>
        <div className="p-6 bg-purple-500/10 rounded-xl border border-purple-500">
          <h4 className="text-xl font-bold text-purple-400 mb-3">✅ Modulaire</h4>
          <p className="text-slate-300">Chaque composant a un rôle précis</p>
        </div>
        <div className="p-6 bg-react-blue/10 rounded-xl border border-react-blue">
          <h4 className="text-xl font-bold text-react-blue mb-3">✅ Maintenable</h4>
          <p className="text-slate-300">Facile de modifier un composant sans casser le reste</p>
        </div>
      </div>
    </div>
  )
}
