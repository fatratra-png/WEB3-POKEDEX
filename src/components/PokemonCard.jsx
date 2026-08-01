import { TYPE_COLORS } from "../constants/typeColors";
const PokemonCard = ({ pokemon }) => {
  const { id, name, image, types, description } = pokemon;

  return (
    <>
      <span>#{id.toString().padStart(3, "0")}</span>
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <div>
        {types.map((type) => (
          <span key={type} style={{ backgroundColor: TYPE_COLORS[type] }}>
            {type}
          </span>
        ))}
      </div>
      <p>{description}</p>
    </>
  );
};

export default PokemonCard;
