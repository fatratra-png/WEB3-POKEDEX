import { useState, useEffect } from "react";
import { fetchG1Pokemons } from "../api/api";

export const userPokemon = () => {
  const [pokemons, setPokemons] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchG1Pokemons()
      .then(setPokemons)
      .catch((err) => setError(err.message));
  }, []);

  return { pokemons, error };
};
