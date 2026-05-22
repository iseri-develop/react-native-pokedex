import { PokemonType } from "../constants/colors";

export interface Pokemon {
  name: string;
  url: string;
  image: string;
  type: PokemonType;
}

export interface PokemonDetails {
  name: string;
  weight: number;
  height: number;

  sprites: {
    front_default: string;
  };

  types: {
    type: {
      name: string;
    };
  }[];
}
