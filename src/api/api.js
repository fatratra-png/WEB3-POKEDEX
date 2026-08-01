const BASE_URL = "https://pokeapi.co/api/v2/";

export const getPokemonList = async (limit = 20, offset = 0) => {
  try {
    const response = await fetch(
      `${BASE_URL}pokemon?limit=${limit}&offset=${offset}`,
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching Pokémon list:", error);
    return [];
  }
};

export const getPokemonDetails = async (pokemonName) => {
  try {
    const response = await fetch(`${BASE_URL}pokemon/${pokemonName}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching details for ${pokemonName}:`, error);
    return null;
  }
};

export const getPokemonType = async (typeName) => {
  try {
    const response = await fetch(`${BASE_URL}type/${typeName}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching type ${typeName}:`, error);
    return null;
  }
};

export const getPokemonAbility = async (abilityName) => {
  try {
    const response = await fetch(`${BASE_URL}ability/${abilityName}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching ability ${abilityName}:`, error);
    return null;
  }
};

export const getPokemonStat = async (statName) => {
  try {
    const response = await fetch(`${BASE_URL}stat/${statName}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching stat ${statName}:`, error);
    return null;
  }
};
