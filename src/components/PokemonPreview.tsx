import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { TYPE_COLORS } from "@/constants/typeColors";
import type { Pokemon } from "@/api/api";

// Pokédex-style modal built on the native <dialog>: Esc, focus trap and dark backdrop come for free.
export default function PokemonPreview({ pokemon, onClose }: { pokemon: Pokemon; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { id, name, image, shiny, types, description, hp, attack, defense, height, weight } = pokemon;

  // Open the dialog as a modal as soon as it appears on the page.
  useEffect(() => dialog.current?.showModal(), []);

  return (
    <dialog
      ref={dialog}
      className="dex"
      style={{ "--type": TYPE_COLORS[types[0]] } as CSSProperties}
      aria-label={name}
      onClose={onClose} // fires on Esc, on the Close button and on dialog.close()
      // A click on the dialog itself (not its content) is a click on the backdrop: close.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <div className="dex-body">
        <span className="dex-lens" aria-hidden="true" />
        {/* Hover (or focus) the screen to swap to the shiny artwork, see .dex-screen in CSS */}
        <div className="dex-screen" tabIndex={0}>
          <Image className="normal" src={image} alt={name} width={240} height={240} />
          <Image className="shiny" src={shiny} alt={`Shiny ${name}`} width={240} height={240} />
        </div>
        <p className="dex-hint">Hover the screen to see the shiny version</p>
        <h2>
          <span>No. {id.toString().padStart(3, "0")}</span> {name}
        </h2>
        <p className="dex-types">
          {types.map((type) => (
            <span key={type} className="type" style={{ "--c": TYPE_COLORS[type] } as CSSProperties}>
              {type}
            </span>
          ))}
        </p>
        <dl className="dex-stats">
          <div><dt>HP</dt><dd>{hp}</dd></div>
          <div><dt>Attack</dt><dd>{attack}</dd></div>
          <div><dt>Defense</dt><dd>{defense}</dd></div>
          <div><dt>Height</dt><dd>{height} m</dd></div>
          <div><dt>Weight</dt><dd>{weight} kg</dd></div>
        </dl>
        <p className="dex-description">{description}</p>
        {/* method="dialog": submitting this form closes the dialog without any JavaScript */}
        <form method="dialog">
          <button className="dex-close">Close</button>
        </form>
      </div>
    </dialog>
  );
}
