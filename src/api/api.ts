const BASE_URL = "https://pokeapi.co/api/v2";

export type Pokemon = {
  id: number;
  name: string;
  image: string;
  shiny: string;
  types: string[];
  description: string;
  hp: number;
  attack: number;
  defense: number;
  height: number; // metres
  weight: number; // kilograms
};

type NamedResource = { name: string; url: string };

export const fetchPokemonDescription = async (id: number): Promise<string> => {
  const response = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon description");
  }
  const data: {
    flavor_text_entries: { flavor_text: string; language: { name: string } }[];
  } = await response.json();
  const entry = data.flavor_text_entries.find((e) => e.language.name === "en");
  return entry
    ? entry.flavor_text.replace(/\f|\n/g, " ")
    : "No description available";
};

export const fetchPokemonDetails = async (url: string): Promise<Pokemon> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon details");
  }

  const data: {
    id: number;
    name: string;
    sprites: { other: { "official-artwork": { front_default: string; front_shiny: string } } };
    types: { type: NamedResource }[];
    stats: { base_stat: number; stat: NamedResource }[];
    height: number; // decimetres
    weight: number; // hectograms
  } = await response.json();

  const description = await fetchPokemonDescription(data.id);
  const stat = (name: string) =>
    data.stats.find((s) => s.stat.name === name)?.base_stat ?? 0;
  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other["official-artwork"].front_default,
    shiny: data.sprites.other["official-artwork"].front_shiny,
    types: data.types.map((type) => type.type.name),
    description,
    hp: stat("hp"),
    attack: stat("attack"),
    defense: stat("defense"),
    height: data.height / 10,
    weight: data.weight / 10,
  };
};

export const fetchG1Pokemons = async (): Promise<Pokemon[]> => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=151&offset=0`);
  if (!response.ok) {
    throw new Error("Failed to fetch G1 Pokemons");
  }
  const data: { results: NamedResource[] } = await response.json();

  const detailedPokemons = await Promise.all(
    data.results.map((pokemon) => fetchPokemonDetails(pokemon.url)),
  );

  return detailedPokemons.sort((a, b) => a.id - b.id);
};
