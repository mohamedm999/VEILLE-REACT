<!-- .slide: class="title-slide" -->
# React
## Maîtriser les Fondamentaux

<br>

**Présenté par :** Mohamed Moukhatri & Khadija Ameksa

**Déclaratif • Composition • JSX • Babel • Réconciliation**

<br>

*Appuyez sur Espace pour commencer →*

Note:
Bienvenue dans cette présentation sur React. Nous allons explorer les concepts fondamentaux qui rendent React si populaire.

---

<!-- .slide: class="section-header" -->
# Objectifs
## Ce que vous allez apprendre

<br>

<ul class="checked-list">
<li>Distinguer l'approche <strong>déclarative</strong> de l'approche <strong>impérative</strong></li>
<li>Construire des interfaces avec la <strong>composition</strong> de composants</li>
<li>Maîtriser la syntaxe et les règles de <strong>JSX</strong></li>
<li>Comprendre la transformation <strong>Babel</strong> : JSX → JavaScript</li>
<li>Explorer la <strong>réconciliation</strong> et le Virtual DOM</li>
</ul>

Note:
Ces 5 points sont les piliers de la compréhension de React.

---

<!-- .slide: class="section-header" -->
# 01
## Impératif vs Déclaratif

---

## Deux Paradigmes de Programmation

<div class="comparison">
<div class="comparison-item">

### 🔧 Impératif

- Vous dites **COMMENT** faire
- Instructions étape par étape
- Manipulation directe du DOM
- Gestion manuelle de l'état
- Plus de code, plus d'erreurs

</div>
<div class="comparison-item">

### ⚛️ Déclaratif (React)

- Vous dites **QUOI** afficher
- Basé sur l'état actuel
- React gère le DOM
- Mise à jour automatique
- Code simple et prévisible

</div>
</div>

Note:
La différence fondamentale : impératif = instructions détaillées, déclaratif = description du résultat souhaité.

---

## Exemple : Approche Impérative

```html
<!-- HTML + JS impératif -->
<button id="btn">Clique</button>

<script>
  const btn = document.getElementById('btn');
  btn.addEventListener('click', () => {
    const p = document.createElement('p');
    p.textContent = 'Vous avez cliqué !';
    document.body.appendChild(p);
  });
</script>
```

<div class="warning-box">

**Problèmes :**
- Gestion manuelle des éléments DOM
- Erreurs possibles (élément non trouvé, duplication)
- Logique d'état dispersée
- Difficile à maintenir et tester

</div>

Note:
Avec l'approche impérative, chaque étape doit être explicitement codée.

---

## Même Chose en React (Déclaratif)

```jsx
function App() {
  const [clicked, setClicked] = React.useState(false);
  
  return (
    <div>
      <button onClick={() => setClicked(true)}>
        Clique
      </button>
      {clicked && <p>Vous avez cliqué !</p>}
    </div>
  );
}

ReactDOM.render(<App />, document.getElementById('root'));
```

<div class="highlight-box">

**Avantages :**
- État centralisé avec `useState`
- Rendu automatique et prévisible
- Code plus lisible et maintenable
- Facile à tester

</div>

Note:
React gère automatiquement la mise à jour du DOM quand l'état change.

---

<!-- .slide: class="section-header" -->
# 02
## Composition de Composants

---

## Principe de Composition

<div class="info-box">

**Construire des interfaces complexes en assemblant des composants simples**

</div>

```jsx
function Avatar({ src, alt }) {
  return <img src={src} alt={alt} className="avatar" />;
}

function UserCard({ user }) {
  return (
    <div className="card">
      <Avatar src={user.photo} alt={user.name} />
      <h3>{user.name}</h3>
      <p>{user.bio}</p>
    </div>
  );
}

function App() {
  return <UserCard user={{ 
    name: 'Amina', 
    photo: '/amina.jpg', 
    bio: 'Développeuse' 
  }} />;
}
```

<div class="highlight-box">

**Règle d'or :** Chaque composant = une responsabilité claire

</div>

Note:
La composition permet de créer des architectures modulaires et réutilisables.

---

<!-- .slide: class="section-header" -->
# 03
## JSX - JavaScript XML

---

## Les 4 Règles Essentielles de JSX

<div class="two-columns">
<div>

### 1️⃣ Fragments
```jsx
return <>
  <h1>Title</h1>
  <p>Paragraph</p>
</>;
```

### 2️⃣ camelCase
```jsx
<div 
  className="card"
  onClick={handler}
  tabIndex={0}
/>
```

</div>
<div>

### 3️⃣ Expressions JS
```jsx
<p>
  {user.age > 18 
    ? 'Adulte' 
    : 'Mineur'
  }
</p>
```

### 4️⃣ Pas de Statements
```jsx
// ❌ Ne fonctionne pas
{if (x) <p>Text</p>}

// ✅ Utiliser ternaire
{x ? <p>Text</p> : null}
```

</div>
</div>

Note:
JSX combine la puissance de JavaScript avec la clarté du HTML.

---

<!-- .slide: class="section-header" -->
# 04
## Babel & Transformation JSX

---

## Babel : Le Transpileur JSX

<div class="two-columns">
<div>

### 📝 Code Source (JSX)
```jsx
const element = (
  <h1 className="title">
    Hello React
  </h1>
);
```

</div>
<div>

### ⚙️ Après Babel
```js
const element = 
  React.createElement(
    'h1',
    { className: 'title' },
    'Hello React'
  );
```

</div>
</div>

<br>

<div class="highlight-box">

**Outil :** `@babel/preset-react` • **Résultat :** Virtual DOM Objects

</div>

Note:
Babel est le transpileur qui rend JSX utilisable dans les navigateurs.

---

## Pipeline Complet : JSX → DOM

<div class="info-box">

### 🔄 Le Flux de Transformation en 6 Étapes

**1.** JSX Source Code  
**2.** Babel Transpilation  
**3.** React.createElement() Calls  
**4.** Virtual DOM Objects (JS)  
**5.** Reconciliation (Diffing Algorithm)  
**6.** Real DOM Updates (Minimal & Optimized)

</div>

<br>

<div class="highlight-box">

✨ **Résultat :** Seules les modifications nécessaires sont appliquées au DOM réel

</div>

Note:
Ce pipeline en 6 étapes explique comment React optimise les performances.

---

<!-- .slide: class="section-header" -->
# 05
## Réconciliation & Virtual DOM

---

## L'Algorithme de Réconciliation

<div class="two-columns">
<div>

### 🔄 Processus

**1.** React conserve le Virtual DOM précédent

**2.** Crée un nouveau Virtual DOM

**3.** Compare les deux (diffing)

**4.** Applique uniquement les changements

</div>
<div>

### ⚡ Règles de Diffing

**Type change** (`div` → `p`)  
→ Remplace le nœud complet

**Type identique**  
→ Met à jour uniquement les props

**Lists avec `key`**  
→ Optimise les déplacements

</div>
</div>

<br>

<div class="highlight-box">

**Performance :** Complexité O(n) au lieu de O(n³) 🚀

</div>

Note:
L'algorithme de diffing est O(n) au lieu de O(n³), ce qui rend React très performant.

---

## Importance des Keys dans les Listes

```jsx
function List({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.text}</li>
      ))}
    </ul>
  );
}
```

<div class="two-columns">
<div>

### Sans Key Appropriée
```jsx
// Ne faites JAMAIS ça
{items.map((item, index) => 
  <li key={index}>
    {item.text}
  </li>
)}
```

<div class="warning-box">

**Problème :** React recrée des éléments inutilement lors de réordonnements

</div>

</div>
<div>

### Avec Key Stable
```jsx
// Utilisez un ID unique
{items.map(item => 
  <li key={item.id}>
    {item.text}
  </li>
)}
```

<div class="highlight-box">

**Avantage :** React identifie et déplace les éléments efficacement

</div>

</div>
</div>

Note:
Les keys permettent à React d'optimiser les rendus de listes dynamiques.

---

<!-- .slide: class="section-header" -->
## Résumé des Concepts Clés

<div class="info-box">

<ul class="checked-list" style="text-align: left; font-size: 0.95em;">
<li><strong>Déclaratif</strong> = dire <em>QUOI</em> afficher | <strong>Impératif</strong> = dire <em>COMMENT</em> le faire</li>
<li><strong>Composition</strong> = assembler des composants réutilisables et modulaires</li>
<li><strong>JSX</strong> = fragments, camelCase, expressions JavaScript</li>
<li><strong>Babel</strong> transforme JSX en <code>React.createElement()</code> → Virtual DOM</li>
<li><strong>Réconciliation</strong> = Virtual DOM + diffing + mises à jour ciblées + keys</li>
</ul>

</div>

Note:
Ces 5 concepts forment la base de la philosophie React.

---

<!-- .slide: class="section-header" -->
# 06
## Démo & Best Practices

---

## Plan de Démonstration

<div class="highlight-box">

### 🎯 4 Étapes Clés

</div>

**1. Code Impératif** — Montrer les limitations du DOM pur

**2. Code React** — Comparer avec l'approche déclarative

**3. React DevTools** — Explorer Virtual DOM, props et state

**4. Effet des Keys** — Observer l'optimisation des listes

<br>

<div class="info-box">

💡 **Conseil :** Utiliser CodeSandbox ou StackBlitz pour une démo interactive

</div>

Note:
La démo rend les concepts abstraits beaucoup plus concrets.

---

## Best Practices React

<div class="two-columns">
<div>

### ✅ À Faire

- Utiliser des **keys stables** dans les listes
- Décomposer en **petits composants**
- Privilégier la **composition**
- Nommer clairement les composants
- Utiliser **React DevTools**

</div>
<div>

### ❌ À Éviter

- Keys avec **index** dans les listes
- Composants trop **complexes**
- Manipulation **directe du DOM**
- Props drilling excessif
- Ignorer les **warnings**

</div>
</div>

Note:
Gardez un rythme dynamique et interactif pour maintenir l'attention.

---

<!-- .slide: class="section-header" -->
# Questions ?
## Ressources & Contact

---

## 💬 Questions & Discussion

<div class="info-box" style="text-align: center; padding: 3em;">

### N'hésitez pas à poser vos questions !

<br>

📧 **Email :** mohamed@example.com  
💻 **GitHub :** github.com/mohamed  
🔗 **LinkedIn :** linkedin.com/in/mohamed

</div>

---

## 📚 Ressources Recommandées

<div class="two-columns">
<div>

### 📖 Documentation

- **[React Docs](https://react.dev)** — Documentation officielle
- **[Babel Docs](https://babeljs.io)** — Transpilation JSX
- **[React DevTools](https://react.dev/learn/react-developer-tools)** — Extension navigateur
- **[MDN Web Docs](https://developer.mozilla.org)** — Référence web

</div>
<div>

### 🎓 Apprentissage

- **[React Tutorial](https://react.dev/learn)** — Guide interactif
- **[JavaScript.info](https://javascript.info)** — Fondamentaux JS
- **[FreeCodeCamp](https://freecodecamp.org)** — Exercices pratiques
- **[Scrimba React](https://scrimba.com/learn/learnreact)** — Cours interactif

</div>
</div>

Note:
Ces ressources vous aideront à approfondir vos connaissances en React.

---

## 📁 Structure du Projet

```
Veille-react/
├── index.html          # Configuration Reveal.js + Styles
├── presentation.md     # Contenu des slides (Markdown)
├── README.md          # Documentation complète
└── examples/          # Exemples de code (optionnel)
    ├── App.jsx           # Composition complète
    ├── imperative.html   # Exemple impératif
    └── demo/             # Fichiers de démo
```

<br>

<div class="highlight-box">

✨ **Prêt à l'emploi** — Modifiez `presentation.md` et rechargez avec `R`

</div>

Note:
Tous les fichiers sont organisés pour faciliter la maintenance et les mises à jour.

---

### Annexes : Code complet (App.jsx)

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';

function Avatar({ src, alt }) {
  return <img src={src} alt={alt} className="avatar" />;
}

function UserCard({ user }) {
  return (
    <div className="card">
      <Avatar src={user.photo} alt={user.name} />
      <h3>{user.name}</h3>
      <p>{user.bio}</p>
    </div>
  );
}

function App() {
  const [items, setItems] = React.useState([
    { id: 1, text: 'Alpha' },
    { id: 2, text: 'Beta' },
  ]);

  return (
    <div>
      <h1>Exemple Composition & Keys</h1>
      <UserCard user={{ name: 'Amina', photo: '/amina.jpg', bio: 'Dev' }} />

      <ul>
        {items.map(i => (
          <li key={i.id}>{i.text}</li>
        ))}
      </ul>

      <button onClick={() => setItems(prev => [{ id: 3, text: 'Gamma' }, ...prev])}>
        Ajouter Gamma en tête
      </button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
```

---

<!-- .slide: class="title-slide" -->
# Merci ! 🎉

<br>

## React : Déclaratif • Composable • Performant

<br>

<div class="highlight-box">

**Vous êtes maintenant prêts à construire avec React !**

</div>

<br>

*Mohamed Moukhatri & Khadija Ameksa*

---

<!-- .slide: class="section-header" -->
# Bonus
## Raccourcis Clavier

Note:
Merci pour votre attention ! N'oubliez pas de pratiquer ces concepts dans vos projets.