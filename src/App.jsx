import "./App.css";
import PokemonCard from "./components/PokemonCard";
import { usePokemon } from "./hooks/usePokemon";

export default function App() {
  const { pokemons, error } = usePokemon();

  if (error) {
    return <p className="error">Error: {error}</p>;
  }

  return (
    <main className="app">
      <header className="header">
        <h1>G1 Pokedex</h1>
        <p className="subtitle"> 1st Generation — From Bulbasaur to Mew</p>
      </header>
      <section className="grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </section>
    </main>
  );
}
