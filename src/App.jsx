import { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import PokemonCard from "./components/PokemonCard";
import { usePokemon } from "./hooks/usePokemon";

export default function App() {
  const { pokemons, error } = usePokemon();
  const [search, setSearch] = useState("");

  const filteredPokemons = pokemons.filter((pokemon) => {
    const query = search.toLowerCase();
    return (
      pokemon.name.toLowerCase().includes(query) ||
      pokemon.id.toString().includes(query)
    );
  });

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <>
      <h1>G1 Pokedex from Bulbasaur to Mew</h1>
      <SearchBar value={search} onChange={setSearch} />
      <div>
        {filteredPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </>
  );
}
