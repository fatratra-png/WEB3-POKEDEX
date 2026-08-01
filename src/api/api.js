const BASE_URL = "https://pokeapi.co/api/v2";

export const fetchPokemonDetails = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon details");
  }

  const data = await response.json();

  const description = await fetchPokemonDescription(data.id);
  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other["official-artwork"].front_default,
    types: data.types.map((type) => type.type.name),
    description: description,
  };
};
export const fetchPokemonDescription = async (id) => {
  const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon description");
  }
  const data = await response.json();
  const entry = data.flavor_text_entries.find((e) => e.language.name === "en");
  return entry
    ? entry.flavor_text.replace(/\f|\n/g, " ")
    : "No description available";
};

export const fetchG1Pokemons = async () => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=151&offset=0`);
  if (!response.ok) {
    throw new Error("Failed to fetch G1 Pokemons");
  }
  const data = await response.json();

  const detailedPokemons = await Promise.all(
    data.results.map(async (pokemon) => fetchPokemonDetails(pokemon.url)),
  );

  return detailedPokemons.sort((a, b) => a.id - b.id);
};
