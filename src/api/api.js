const BASE_URL = "https://pokeapi.co/api/v2/";

export async function fetchG1Pokemons() {
  const response = await fetch(`${BASE_URL}pokemon?limit=151&offset=0`);
  if (!response.ok) {
    throw new Error("Failed to fetch G1 Pokemons");
  }
  const data = await response.json();
  const deatiledPokemons = await Promise.all(
    data.results.map(async (pokemon) => {
      const pokemonResponse = await fetch(pokemon.url);
      return pokemonResponse.json();
    }),
  );
  return deatiledPokemons;
}
