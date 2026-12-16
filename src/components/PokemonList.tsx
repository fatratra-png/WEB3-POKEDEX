"use client"; // needs state (the search text), so it runs in the browser

import { useState } from "react";
import PokemonCard from "@/components/PokemonCard";
import PokemonPreview from "@/components/PokemonPreview";
import type { Pokemon } from "@/api/api";

// Receives the 151 Pokémon already fetched by the server and filters them as you type.
export default function PokemonList({ pokemons }: { pokemons: Pokemon[] }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Pokemon | null>(null); // Pokémon shown in the modal

  // Keep the Pokémon whose name or number contains the typed text.
  const q = query.trim().toLowerCase();
  const results = pokemons.filter((p) => p.name.includes(q) || String(p.id) === q);

  return (
    <>
      <input
        className="search"
        type="search"
        placeholder="Search by name or number"
        aria-label="Search Pokémon"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {results.length === 0 && <p className="empty">No Pokémon matches “{query}”.</p>}
      <ul className="grid" aria-label={`${results.length} Pokémon`}>
        {results.map((pokemon) => (
          <li key={pokemon.id}>
            <PokemonCard pokemon={pokemon} onOpen={() => setSelected(pokemon)} />
          </li>
        ))}
      </ul>
      {/* Mounted only while a Pokémon is selected; closing it clears the selection */}
      {selected && <PokemonPreview pokemon={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
