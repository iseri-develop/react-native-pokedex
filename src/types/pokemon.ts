import { PokemonType } from "../constants/colors";

export interface Pokemon {
  id: string;

  name: string;

  image: string;

  type: PokemonType;
}

export interface PokemonDetails {
  id: number;

  name: string;

  image: string;

  types: PokemonType[];

  weight: number;

  height: number;

  stats: PokemonStat[];
}

export interface PokemonStat {
  name: string;
  value: number;
}
