# CHANGES — Migration Vite + React (JS) → Next.js + TypeScript

## Résumé

Le projet passe de **Vite 8 + React 19 en JavaScript** à **Next.js 16 (App Router) + TypeScript 6**.
La page est maintenant un **Server Component** : les 151 Pokémon sont récupérés au moment du build
et la page est générée en statique, au lieu d'être chargés dans le navigateur avec `useEffect`.

## Gestionnaire de paquets

- **npm** est conservé (`package-lock.json` régénéré). Aucun changement d'outil.

## Scripts (`package.json`)

| Script    | Avant          | Après        |
|-----------|----------------|--------------|
| `dev`     | `vite`         | `next dev`   |
| `build`   | `vite build`   | `next build` |
| `start`   | —              | `next start` |
| `preview` | `vite preview` | supprimé (remplacé par `start`) |
| `lint`    | `eslint .`     | `eslint .` (inchangé) |

`"type": "module"` a été retiré (Next.js n'en a pas besoin).

## Dépendances

### Ajoutées
| Paquet | Version | Rôle |
|---|---|---|
| `next` | ^16.5.1 | Framework |
| `typescript` (dev) | ~6.0.3 | Typage. La 7.x n'est pas encore acceptée par `eslint-config-next` (peer `<6.1.0`). |
| `@types/node` (dev) | ^26 | Types Node pour Next.js |
| `eslint-config-next` (dev) | ^16.5.1 | Règles ESLint Next.js + TypeScript |

### Mises à jour
| Paquet | Avant | Après |
|---|---|---|
| `react` | ^19.2.8 | ^19.3.1 |
| `react-dom` | ^19.2.8 | ^19.3.1 |

### Supprimées
`vite`, `@vitejs/plugin-react`, `@rolldown/plugin-babel`, `@babel/core`,
`babel-plugin-react-compiler`, `@eslint/js`, `eslint-plugin-react-hooks`,
`eslint-plugin-react-refresh`, `globals`.
Le React Compiler n'a plus d'utilité : l'application n'a plus aucun composant client à optimiser.

### Conservées
`eslint`, `@types/react`, `@types/react-dom`.

## Fichiers

### Ajoutés
- `next.config.ts` : autorise `next/image` à charger les images depuis `raw.githubusercontent.com/PokeAPI/sprites/**`.
- `tsconfig.json` : mode `strict`, alias `@/*` → `src/*`.
- `src/app/layout.tsx` : layout racine (`<html>`, `<body>`, `metadata.title` = « Pokedex »), qui remplace `index.html`.
- `src/app/error.tsx` : affiche le message d'erreur (remplace l'état `error` de l'ancien hook).

### Renommés / convertis
| Avant | Après |
|---|---|
| `src/App.jsx` | `src/app/page.tsx` |
| `src/App.css` | `src/app/globals.css` (refait, voir « Design ») |
| `src/api/api.js` | `src/api/api.ts` |
| `src/components/PokemonCard.jsx` | `src/components/PokemonCard.tsx` |
| `src/constants/typeColors.js` | `src/constants/typeColors.ts` |
| `eslint.config.js` | `eslint.config.mjs` (config Next.js) |

### Supprimés
- `index.html`, `src/main.jsx`, `vite.config.js` : remplacés par l'App Router.
- `src/index.css` : il était vide.
- `src/hooks/usePokemon.js` : plus nécessaire, la page récupère les données côté serveur.
- `src/assets/hero.png`, `react.svg`, `vite.svg` : n'étaient importés nulle part.
- `public/` : il était vide.

### Autres
- `.gitignore` : ajout de `.next/`, `out/`, `next-env.d.ts`, `*.tsbuildinfo`.
- `README.md` : la stack indiquée est maintenant « Next.js, TypeScript ».

## Fonctions modifiées

### `src/api/api.ts`
- **Nouveau type exporté `Pokemon`** : `{ id: number; name: string; image: string; types: string[]; description: string; hp: number; attack: number; defense: number; height: number; weight: number }`.
- `fetchPokemonDescription(id: number): Promise<string>` : ajout des types, même logique.
- `fetchPokemonDetails(url: string): Promise<Pokemon>` : ajout des types. Renvoie aussi `hp`, `attack` et `defense` (stats de base, lues avec un petit helper local `stat(name)`), `height` (en m, converti depuis les décimètres) et `weight` (en kg, converti depuis les hectogrammes). Ces valeurs sont déjà dans la réponse de l'API, donc aucune requête en plus.
- `fetchG1Pokemons(): Promise<Pokemon[]>` : ajout des types. **Correction d'un bug** : l'URL contenait
  un saut de ligne et des espaces (`limit=151\n    &offset=0`), elle est revenue sur une seule ligne.

### `App` → `Home` (`src/app/page.tsx`)
- Avant : composant client qui utilisait `usePokemon()` (`useState` + `useEffect`) et affichait l'erreur lui-même.
- Après : Server Component `async` qui fait `await fetchG1Pokemons()`. La page est rendue en statique
  au build. Une erreur fait échouer le build, ou est affichée par `error.tsx`.
- La grille est une liste `<ul>`/`<li>` avec un `aria-label` (« 151 Pokémon »), et un lien « Back to top »
  fixe ramène en haut de la page (`#top`).

### `PokemonCard` (`src/components/PokemonCard.tsx`)
- Props typées (`{ pokemon: Pokemon }`), et une `function` à la place d'une fonction fléchée.
- `<img>` remplacé par `next/image` (150×150) pour optimiser les images.
- La carte est structurée comme une vraie carte : `.face`, puis un en-tête (nom, PV, pastille de type), `.art` (illustration), `.strip` (numéro, taille, poids), `.moves` (Attaque/Défense présentées comme des lignes d'attaque, dans une `<dl>`), une barre `.types`, `.description` et le numéro de série (`001/151`). Elle reçoit la variable CSS `--type` (couleur du premier type).

### `TYPE_COLORS` (`src/constants/typeColors.ts`)
- Typé en `Record<string, string>`.

### `usePokemon` (supprimé)
- Sa logique est maintenant directement dans `page.tsx`, côté serveur.

## Design

- **Polices** chargées avec `next/font/google` (intégré à Next.js, aucune dépendance en plus) :
  **Lilita One** pour les titres, les noms et les numéros, et **Nunito** pour le texte.
- **Couleurs** du Pokédex : rouge `#DC0A2D`, jaune `#FFCB05`, bleu marine `#1D2C5E` et fond bleu clair `#E8F1FB`.
  Elles sont définies comme variables CSS dans `:root`.
- **En-tête** en forme de couvercle de Pokédex : fond rouge avec un bord inférieur en escalier, souligné
  d'un liseré bleu marine (`clip-path`), une grande lentille bleue et trois voyants (rouge, jaune, vert)
  en haut à gauche. Ces éléments sont décoratifs (`aria-hidden`). Le titre « CATCH THEM ALL » est jaune
  avec un contour bleu marine. Le sous-titre « 1st Generation — From Bulbasaur to Mew » a été supprimé.
- **Cartes façon cartes à collectionner Pokémon** (proportions réelles 63:88) : bordure jaune dorée,
  fond en dégradé de la couleur du type principal, nom et **PV** en haut avec une pastille de type,
  illustration dans un cadre métallique, bandeau doré « NO. · HT · WT », lignes Attaque / Défense
  présentées comme des attaques (pastille d'énergie, nom, valeur), barre de type comme la ligne
  faiblesse / résistance, encadré en italique pour la description et numéro de série `001/151` en bas.
  Le fond a une fine texture diagonale et la bordure jaune est en dégradé (CSS pur, sans images).
- **Ergonomie** : aucun texte sous 12px (13px pour la description), PV et pastilles de type en texte
  foncé pour rester lisibles sur toutes les couleurs (le blanc sur Électrik ou Glace était illisible),
  lien « Back to top » toujours visible, contour de focus clavier visible (`:focus-visible`),
  grille annoncée comme une liste par les lecteurs d'écran.
- **Aucune animation** : les `transition` et les effets `:hover` ont été retirés.
- Agencement : en-tête centré + grille de **6 colonnes** sur toute la largeur de l'écran (4 sous 1200px, 3 sous 860px, 2 sous 640px, 1 sous 400px).

## Lancer le projet

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```
