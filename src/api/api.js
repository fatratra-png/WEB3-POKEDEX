const BASE_URL = "https://pokeapi.co/api/v2/";

export async function fetchG1Pokemons() {
  const response = await fetch(`${BASE_URL}pokemon?limit=151&offset=0`);
}
