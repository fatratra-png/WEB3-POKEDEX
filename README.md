<p align="center">
  <img src="https://upload.wikimedia.org/wikipedia/commons/9/98/International_Pok%C3%A9mon_logo.svg" alt="Pokémon" width="420" />
</p>

<h1 align="center">CATCH THEM ALL</h1>

<p align="center">
  A Pokédex of the 151 original Pokémon, shown as trading cards.<br />
  Built with Next.js, TypeScript and the <a href="https://pokeapi.co">PokéAPI</a>.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19" />
</p>

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home page: the Pokédex header, the search field and the first trading cards" width="900" />
</p>

<p align="center">
  <a href="https://fatratra-png.github.io/WEB3-POKEDEX/"><strong>Live demo</strong></a>
</p>

## Features

- **Trading cards**: every Pokémon of the first generation as a card with its artwork, HP, attack, defense, height, weight, types and Pokédex entry. The card colour follows the Pokémon's main type.
- **Instant search**: filter by name or by number as you type.
- **Cry**: clicking a card plays the Pokémon's cry.
- **Pokédex preview**: clicking a card also opens a Pokédex-style window with the full details. Hover the screen (or focus it with the keyboard) to see the shiny artwork.
- **Keyboard friendly**: cards open with Enter or Space, the preview closes with Esc.

## Screenshots

### Search

<img src="docs/screenshots/search.png" alt="Search for “char”: Charmander, Charmeleon and Charizard" width="900" />

### Pokédex preview

The preview, illustrated with Luxray: the normal artwork, then the shiny one on hover.

<p>
  <img src="docs/screenshots/preview-luxray.png" alt="Pokédex preview of Luxray, normal artwork" width="380" />
  &nbsp;
  <img src="docs/screenshots/preview-luxray-shiny.png" alt="Pokédex preview of Luxray, shiny artwork shown on hover" width="380" />
</p>

> Luxray (No. 405) is not one of the 151 Pokémon listed by the app: it was loaded for this illustration only.

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## Deployment

Every push to `main` builds a static export and publishes it to GitHub Pages ([workflow](.github/workflows/deploy.yml)).

## How it works

The home page is a **Server Component**: the 151 Pokémon are fetched from the PokéAPI once, at build time, and the page is generated as static HTML. The search, the cry and the preview run in the browser on data that is already on the page, so filtering is instant.

```
src/
├── api/api.ts                 # PokéAPI calls and the Pokemon type
├── app/
│   ├── layout.tsx             # fonts and metadata
│   ├── page.tsx               # home page (Server Component)
│   ├── globals.css            # all the styles
│   └── error.tsx              # error screen
├── components/
│   ├── PokemonList.tsx        # search field + card grid
│   ├── PokemonCard.tsx        # one trading card, plays the cry
│   └── PokemonPreview.tsx     # Pokédex preview (native <dialog>)
└── constants/typeColors.ts    # one colour per type
```

## Changes

The migration from Vite + React to Next.js + TypeScript is described in [CHANGES.md](CHANGES.md).
