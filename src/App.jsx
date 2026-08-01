import "./App.css";
import { SearchBar } from "./components/SearchBar";

export const App = () => {
  const { pokemons, setPokemons } = userPokemon();
  const { search, setSearch } = useState("");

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

  return;
  <>
    <h1>G1 Pokedex from Bulbasaur to Mew</h1>
    <SearchBar value={search} onChange={setSearch} />
    <div>
      {filteredPokemons.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  </>;
};

// git commit -m "feat: add search functionality to filter pokemons by name or id"
