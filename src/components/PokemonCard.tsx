"use client"; // needs a click handler, so it runs in the browser

import Image from "next/image";
import type { CSSProperties } from "react";
import { TYPE_COLORS } from "@/constants/typeColors";
import type { Pokemon } from "@/api/api";

export default function PokemonCard({ pokemon, onOpen }: { pokemon: Pokemon; onOpen: () => void }) {
  const { id, name, image, types, description, hp, attack, defense, height, weight } = pokemon;
  const number = id.toString().padStart(3, "0");

  // Plays the Pokémon's cry (audio file hosted by PokeAPI, named after its number).
  const playCry = () =>
    new Audio(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`).play();

  // A click plays the cry and opens the Pokédex preview.
  const open = () => {
    playCry();
    onOpen();
  };

  return (
    <article
      className="card"
      style={{ "--type": TYPE_COLORS[types[0]] } as CSSProperties}
      // role + tabIndex + Enter/Space: the card works with the keyboard like a real button
      role="button"
      tabIndex={0}
      aria-label={`Open ${name} in the Pokédex`}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault(); // stops Space from scrolling the page
          open();
        }
      }}
    >
      <div className="face">
        <header className="card-top">
          <h2>{name}</h2>
          <span className="hp">
            <small>HP</small>
            {hp}
          </span>
          <span className="energy" aria-hidden="true" />
        </header>
        <div className="art">
          <Image src={image} alt={name} width={150} height={150} />
        </div>
        <p className="strip">
          NO. {number} · HT {height} m · WT {weight} kg
        </p>
        <dl className="moves">
          <div className="move">
            <dt>
              <span className="energy" aria-hidden="true" />
              Attack
            </dt>
            <dd>{attack}</dd>
          </div>
          <div className="move">
            <dt>
              <span className="energy" aria-hidden="true" />
              Defense
            </dt>
            <dd>{defense}</dd>
          </div>
        </dl>
        <div className="types">
          <span className="label">type</span>
          {types.map((type) => (
            <span key={type} className="type" style={{ "--c": TYPE_COLORS[type] } as CSSProperties}>
              {type}
            </span>
          ))}
        </div>
        <p className="description">{description}</p>
        <footer className="set-number">{number}/151</footer>
      </div>
    </article>
  );
}
