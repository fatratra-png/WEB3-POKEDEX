import PokemonList from "@/components/PokemonList";
import { fetchG1Pokemons } from "@/api/api";

// Server Component: the 151 Pokémon are fetched once at build time (static page).
export default async function Home() {
  const pokemons = await fetchG1Pokemons();

  return (
    <main className="app">
      <header className="header" id="top">
        <span className="lens" aria-hidden="true" />
        <span className="lights" aria-hidden="true" />
        <h1>CATCH THEM ALL</h1>
      </header>
      {/* The search runs in the browser: the data is already here, so filtering is instant */}
      <PokemonList pokemons={pokemons} />
      <a className="to-top" href="#top">
        Back to top
      </a>
    </main>
  );
}
