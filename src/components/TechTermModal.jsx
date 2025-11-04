import { useState } from 'react'
import CodeBlock from './CodeBlock'

export default function TechTermModal({ term, isOpen, onClose }) {
  if (!isOpen) return null

  const termContent = {
    hooks: {
      title: "React Hooks",
      icon: "🎣",
      color: "cyan",
      sections: [
        {
          heading: "Qu'est-ce que les Hooks ?",
          content: "Les Hooks sont des fonctions spéciales qui permettent d'utiliser le state et d'autres fonctionnalités React dans les composants fonctionnels. Introduits en React 16.8 (2019)."
        },
        {
          heading: "Principaux Hooks",
          points: [
            "useState - Gérer l'état local",
            "useEffect - Effets de bord et lifecycle",
            "useContext - Accéder au contexte",
            "useRef - Références à des éléments DOM",
            "useMemo - Mémoriser des calculs coûteux",
            "useCallback - Mémoriser des fonctions",
            "useReducer - State complexe (comme Redux)"
          ]
        },
        {
          heading: "useState - Le plus utilisé",
          code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}

// Plusieurs states
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);
  
  return (
    <form>
      <input value={name} onChange={e => setName(e.target.value)} />
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <input type="number" value={age} onChange={e => setAge(e.target.value)} />
    </form>
  );
}`
        },
        {
          heading: "useEffect - Effets et Lifecycle",
          code: `import { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  
  // S'exécute après chaque rendu
  useEffect(() => {
    console.log('Composant rendu');
  });
  
  // S'exécute une seule fois (au montage)
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []); // [] = dépendances vides
  
  // S'exécute quand 'id' change
  useEffect(() => {
    console.log('ID a changé');
  }, [id]);
  
  // Nettoyage (unmount)
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Tick');
    }, 1000);
    
    return () => clearInterval(timer); // Cleanup
  }, []);
  
  return <div>{data?.name}</div>;
}`
        },
        {
          heading: "🎯 Règles des Hooks",
          points: [
            "Toujours appeler les Hooks au niveau racine (pas dans des boucles/conditions)",
            "Uniquement dans les composants fonctionnels ou les custom Hooks",
            "Les noms des Hooks personnalisés doivent commencer par 'use'",
            "Respecter l'ordre des appels entre les rendus"
          ]
        }
      ]
    },
    children: {
      title: "Children & Composition",
      icon: "👶",
      color: "pink",
      sections: [
        {
          heading: "La prop 'children'",
          content: "Children est une prop spéciale qui permet de passer du contenu JSX entre les balises d'un composant. C'est la base de la composition en React."
        },
        {
          heading: "Pourquoi c'est important ?",
          points: [
            "Créer des composants containers réutilisables",
            "Composition plutôt qu'héritage",
            "Layout components (Card, Modal, Panel)",
            "Wrapper components avec logique partagée"
          ]
        },
        {
          heading: "Exemple Simple",
          code: `// Composant qui utilise children
function Card({ children }) {
  return (
    <div className="card border rounded p-4">
      {children}
    </div>
  );
}

// Utilisation
function App() {
  return (
    <Card>
      <h2>Titre</h2>
      <p>Contenu de la carte</p>
      <button>Action</button>
    </Card>
  );
}`
        },
        {
          heading: "Composition Avancée",
          code: `// Modal réutilisable
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {children}
        <button onClick={onClose}>Fermer</button>
      </div>
    </div>
  );
}

// Utilisation avec différents contenus
function App() {
  return (
    <>
      <Modal isOpen={showLogin}>
        <h2>Connexion</h2>
        <LoginForm />
      </Modal>
      
      <Modal isOpen={showRegister}>
        <h2>Inscription</h2>
        <RegisterForm />
      </Modal>
    </>
  );
}`
        },
        {
          heading: "Slots Pattern",
          code: `// Composant avec plusieurs zones
function Layout({ header, sidebar, content, footer }) {
  return (
    <div className="layout">
      <header>{header}</header>
      <aside>{sidebar}</aside>
      <main>{content}</main>
      <footer>{footer}</footer>
    </div>
  );
}

// Utilisation
<Layout
  header={<Header />}
  sidebar={<Sidebar />}
  content={<MainContent />}
  footer={<Footer />}
/>`
        }
      ]
    },
    events: {
      title: "Événements (Events)",
      icon: "⚡",
      color: "yellow",
      sections: [
        {
          heading: "Gestion des Événements",
          content: "React utilise un système d'événements synthétiques (SyntheticEvent) qui fonctionne de manière identique sur tous les navigateurs."
        },
        {
          heading: "Événements Courants",
          points: [
            "onClick - Clic sur un élément",
            "onChange - Modification d'un input",
            "onSubmit - Soumission de formulaire",
            "onMouseEnter/Leave - Survol de la souris",
            "onKeyDown/Up/Press - Clavier",
            "onFocus/Blur - Focus sur un élément"
          ]
        },
        {
          heading: "Syntaxe des Événements",
          code: `function EventsExample() {
  const [text, setText] = useState('');
  
  // Fonction handler
  const handleClick = () => {
    alert('Bouton cliqué !');
  };
  
  // Handler avec paramètre
  const handleClickWithParam = (name) => {
    alert(\`Bonjour \${name}\`);
  };
  
  // Handler avec event
  const handleChange = (event) => {
    setText(event.target.value);
  };
  
  return (
    <div>
      {/* Fonction directe */}
      <button onClick={handleClick}>
        Cliquer
      </button>
      
      {/* Fonction fléchée inline */}
      <button onClick={() => handleClickWithParam('Alice')}>
        Saluer Alice
      </button>
      
      {/* Input avec onChange */}
      <input 
        value={text}
        onChange={handleChange}
      />
      
      {/* Event preventDefault */}
      <form onSubmit={(e) => {
        e.preventDefault();
        console.log('Form soumis');
      }}>
        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}`
        },
        {
          heading: "⚠️ Pièges Courants",
          code: `// ❌ ERREUR: Appel immédiat
<button onClick={handleClick()}>Click</button>
// La fonction s'exécute immédiatement au rendu !

// ✅ CORRECT: Référence à la fonction
<button onClick={handleClick}>Click</button>

// ✅ CORRECT: Fonction fléchée
<button onClick={() => handleClick()}>Click</button>

// ❌ ERREUR: setState dans render
function BadComponent() {
  const [count, setCount] = useState(0);
  setCount(count + 1); // Boucle infinie !
  return <div>{count}</div>;
}

// ✅ CORRECT: setState dans handler
function GoodComponent() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}`
        }
      ]
    },
    rendering: {
      title: "Rendu & Re-rendu",
      icon: "🔄",
      color: "indigo",
      sections: [
        {
          heading: "Comment React Rend les Composants",
          content: "React suit un processus en 3 étapes : Render → Reconciliation → Commit au DOM réel."
        },
        {
          heading: "Quand un Composant se Re-rend ?",
          points: [
            "Le state change (via setState)",
            "Les props changent",
            "Le parent se re-rend",
            "Le context change (useContext)",
            "forceUpdate() est appelé (rare)"
          ]
        },
        {
          heading: "Cycle de Rendu",
          code: `function Counter() {
  const [count, setCount] = useState(0);
  
  console.log('RENDER - Composant rendu');
  
  // 1. RENDER: React appelle la fonction
  // 2. RECONCILIATION: React compare avec le précédent rendu
  // 3. COMMIT: React met à jour le DOM réel
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => {
        console.log('AVANT setState');
        setCount(count + 1);
        console.log('APRÈS setState');
        // Attention: count n'a pas encore changé ici !
      }}>
        +1
      </button>
    </div>
  );
}

// CONSOLE:
// RENDER - Composant rendu
// (utilisateur clique)
// AVANT setState
// APRÈS setState
// RENDER - Composant rendu`
        },
        {
          heading: "Optimisation du Rendu",
          code: `import { memo, useMemo, useCallback } from 'react';

// React.memo - Éviter re-render si props identiques
const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  console.log('Rendering expensive component');
  return <div>{data}</div>;
});

// useMemo - Mémoriser un calcul
function TodoList({ todos }) {
  const expensiveCalculation = useMemo(() => {
    console.log('Calcul coûteux...');
    return todos.filter(t => t.completed).length;
  }, [todos]); // Recalcule seulement si todos change
  
  return <div>Complétés: {expensiveCalculation}</div>;
}

// useCallback - Mémoriser une fonction
function Parent() {
  const [count, setCount] = useState(0);
  
  // Sans useCallback, nouvelle fonction à chaque render
  const handleClick = useCallback(() => {
    console.log('Clicked');
  }, []); // Fonction stable
  
  return <Child onClick={handleClick} />;
}`
        },
        {
          heading: "🎯 Bonnes Pratiques",
          points: [
            "Garder les composants simples et petits",
            "Éviter les calculs lourds dans le render",
            "Utiliser memo/useMemo/useCallback avec parcimonie",
            "Placer le state au plus près de son utilisation",
            "Éviter les états dérivés (calculer à partir du state existant)"
          ]
        }
      ]
    },
    props: {
      title: "Props (Properties)",
      icon: "📦",
      color: "blue",
      sections: [
        {
          heading: "Qu'est-ce que les Props ?",
          content: "Les Props sont des arguments que vous passez à un composant React, comme les paramètres d'une fonction. Elles permettent de transmettre des données d'un composant parent à un composant enfant."
        },
        {
          heading: "Pourquoi utiliser les Props ?",
          points: [
            "Rendre les composants réutilisables avec différentes données",
            "Communication parent → enfant",
            "Personnaliser l'apparence et le comportement des composants",
            "Créer des composants génériques et flexibles"
          ]
        },
        {
          heading: "Exemple Concret",
          code: `// Composant parent
function App() {
  return (
    <div>
      <UserCard 
        name="Alice" 
        age={25} 
        role="Developer" 
      />
      <UserCard 
        name="Bob" 
        age={30} 
        role="Designer" 
      />
    </div>
  );
}

// Composant enfant qui reçoit les props
function UserCard(props) {
  return (
    <div className="card">
      <h2>{props.name}</h2>
      <p>Age: {props.age}</p>
      <p>Rôle: {props.role}</p>
    </div>
  );
}

// Ou avec destructuration (recommandé)
function UserCard({ name, age, role }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Rôle: {role}</p>
    </div>
  );
}`
        },
        {
          heading: "⚠️ Règle Importante",
          content: "Les Props sont en LECTURE SEULE (immutables). Vous ne pouvez jamais modifier une prop à l'intérieur d'un composant enfant.",
          example: "// ❌ JAMAIS faire ça\nprops.name = 'Nouveau nom';\n\n// ✅ Si besoin de modifier, utilisez le state"
        }
      ]
    },
    state: {
      title: "State (État)",
      icon: "🔄",
      color: "purple",
      sections: [
        {
          heading: "Qu'est-ce que le State ?",
          content: "Le State est une donnée privée, gérée à l'intérieur d'un composant. Contrairement aux props, le state peut être modifié par le composant lui-même."
        },
        {
          heading: "Pourquoi utiliser le State ?",
          points: [
            "Créer des composants interactifs et dynamiques",
            "Mémoriser des données qui changent au fil du temps",
            "Déclencher automatiquement un re-rendu quand les données changent",
            "Gérer les formulaires, compteurs, toggles, etc."
          ]
        },
        {
          heading: "Comment ça marche ?",
          content: "Quand vous modifiez le state avec useState, React détecte le changement et re-rend automatiquement le composant avec les nouvelles valeurs."
        },
        {
          heading: "Exemple avec useState",
          code: `import { useState } from 'react';

function Counter() {
  // Déclarer une variable d'état
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Compteur: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>
      <button onClick={() => setCount(count - 1)}>
        -1
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

// Exemple avec objet
function Form() {
  const [user, setUser] = useState({
    name: '',
    email: ''
  });
  
  return (
    <form>
      <input 
        value={user.name}
        onChange={(e) => setUser({
          ...user, 
          name: e.target.value
        })}
      />
    </form>
  );
}`
        },
        {
          heading: "⚠️ Règles Importantes",
          points: [
            "Ne jamais modifier le state directement (count = 5)",
            "Toujours utiliser la fonction setter (setCount)",
            "Pour les objets/tableaux, créer une copie avant modification",
            "Le state est asynchrone, les changements ne sont pas immédiats"
          ]
        }
      ]
    },
    functional: {
      title: "Composants Fonctionnels",
      icon: "✨",
      color: "green",
      sections: [
        {
          heading: "C'est quoi ?",
          content: "Un composant fonctionnel est simplement une fonction JavaScript qui retourne du JSX. C'est la manière moderne et recommandée d'écrire des composants React."
        },
        {
          heading: "Pourquoi c'est mieux ?",
          points: [
            "Code plus court et plus lisible",
            "Plus facile à tester et débugger",
            "Meilleure performance",
            "Utilise les Hooks (useState, useEffect, etc.)",
            "Pas de 'this' confus",
            "Recommandé par l'équipe React"
          ]
        },
        {
          heading: "Exemple Simple",
          code: `// Composant fonctionnel simple
function Welcome({ name }) {
  return <h1>Bonjour, {name}!</h1>;
}

// Avec état (Hook)
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>
    </div>
  );
}

// Avec effet (lifecycle)
function DataFetcher() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []); // [] = exécute une seule fois
  
  return <div>{data?.name}</div>;
}`
        }
      ]
    },
    class: {
      title: "Composants Classes (Déprécié)",
      icon: "⚠️",
      color: "orange",
      sections: [
        {
          heading: "Pourquoi on ne les utilise plus ?",
          points: [
            "Code plus long et complexe",
            "Le mot-clé 'this' est source d'erreurs",
            "Difficile à réutiliser la logique entre composants",
            "Moins performant",
            "Les Hooks sont plus puissants et flexibles",
            "L'équipe React recommande les composants fonctionnels"
          ]
        },
        {
          heading: "Cycle de Vie des Classes",
          content: "Les composants classes avaient des méthodes de cycle de vie complexes. Voici comment elles se traduisent en Hooks :"
        },
        {
          heading: "Équivalences Classe → Fonction",
          code: `// ❌ CLASSE (ancienne méthode)
class OldComponent extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  
  componentDidMount() {
    // Exécuté après le premier rendu
    console.log('Monté');
  }
  
  componentDidUpdate(prevProps, prevState) {
    // Exécuté après chaque mise à jour
    console.log('Mis à jour');
  }
  
  componentWillUnmount() {
    // Exécuté avant destruction
    console.log('Démonté');
  }
  
  render() {
    return (
      <button onClick={() => this.setState({ 
        count: this.state.count + 1 
      })}>
        {this.state.count}
      </button>
    );
  }
}

// ✅ FONCTION (méthode moderne)
function NewComponent() {
  const [count, setCount] = useState(0);
  
  // componentDidMount + componentDidUpdate
  useEffect(() => {
    console.log('Monté ou mis à jour');
  });
  
  // componentDidMount seulement
  useEffect(() => {
    console.log('Monté');
  }, []); // [] = une seule fois
  
  // componentWillUnmount
  useEffect(() => {
    return () => {
      console.log('Démonté');
    };
  }, []);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}`
        },
        {
          heading: "Migration Classe → Fonction",
          comparison: [
            { old: "constructor + this.state", new: "useState()" },
            { old: "componentDidMount", new: "useEffect(() => {}, [])" },
            { old: "componentDidUpdate", new: "useEffect(() => {})" },
            { old: "componentWillUnmount", new: "useEffect(() => { return () => {} })" },
            { old: "this.setState()", new: "setter de useState" },
            { old: "this.props", new: "paramètre props" },
            { old: "this.state", new: "variable de useState" }
          ]
        },
        {
          heading: "📌 Conclusion",
          content: "Les composants classes sont toujours supportés pour la rétrocompatibilité, mais tous les nouveaux projets devraient utiliser les composants fonctionnels avec Hooks. C'est plus simple, plus puissant et l'avenir de React."
        }
      ]
    }
  }

  const content = termContent[term] || termContent.props
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className={`bg-gradient-to-br from-ocean-dark to-ocean-deepest border-2 border-${content.color}-500/50 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[85vh] overflow-hidden animate-zoom-in`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b border-${content.color}-500/30 bg-${content.color}-500/10`}>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{content.icon}</span>
            <div>
              <h2 className={`text-3xl font-bold text-${content.color}-400`}>{content.title}</h2>
              <p className="text-sm text-ocean-text/60 mt-1">Cliquez pour comprendre en détail</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-ocean-text/60 hover:text-ocean-text transition-colors"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(85vh-120px)]">
          <div className="space-y-8">
            {content.sections.map((section, idx) => (
              <div key={idx}>
                {section.heading && (
                  <h3 className={`text-2xl font-bold text-${content.color}-400 mb-4`}>
                    {section.heading}
                  </h3>
                )}
                
                {section.content && (
                  <p className="text-lg text-slate-200 leading-relaxed mb-4">
                    {section.content}
                  </p>
                )}
                
                {section.points && (
                  <ul className="space-y-3 mb-4">
                    {section.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className={`text-${content.color}-400 text-xl mt-1`}>✓</span>
                        <span className="text-slate-300 text-lg">{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                {section.code && (
                  <CodeBlock 
                    code={section.code}
                    language="jsx"
                  />
                )}
                
                {section.example && (
                  <div className="mt-3">
                    <CodeBlock 
                      code={section.example}
                      language="jsx"
                    />
                  </div>
                )}
                
                {section.comparison && (
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="font-bold text-red-400 text-center pb-2 border-b border-red-400/30">
                      ❌ Classe (Ancien)
                    </div>
                    <div className="font-bold text-green-400 text-center pb-2 border-b border-green-400/30">
                      ✅ Fonction (Moderne)
                    </div>
                    {section.comparison.map((item, i) => (
                      <>
                        <div key={`old-${i}`} className="p-3 bg-red-500/10 rounded text-slate-300 text-center">
                          <code>{item.old}</code>
                        </div>
                        <div key={`new-${i}`} className="p-3 bg-green-500/10 rounded text-slate-300 text-center">
                          <code>{item.new}</code>
                        </div>
                      </>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={`p-4 border-t border-${content.color}-500/30 bg-${content.color}-500/5 text-center`}>
          <button
            onClick={onClose}
            className={`px-6 py-3 bg-${content.color}-500/20 hover:bg-${content.color}-500/30 text-${content.color}-400 font-semibold rounded-lg transition-all duration-200`}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  )
}
