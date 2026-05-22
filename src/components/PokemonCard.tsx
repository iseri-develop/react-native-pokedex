import { Image, StyleSheet, Text, TouchableOpacity } from "react-native";

import { router } from "expo-router";

import { Pokemon } from "../types/pokemon";

import { pokemonTypeColors } from "../constants/colors";

type Props = {
  pokemon: Pokemon;
};

export default function PokemonCard({ pokemon }: Props) {
  function handleDetails() {
    router.push(`/pokemon/${pokemon.name}`);
  }

  return (
    <TouchableOpacity
      style={[
        styles.card,
        {
          backgroundColor: pokemonTypeColors[pokemon.type],
        },
      ]}
      onPress={handleDetails}
    >
      <Image source={{ uri: pokemon.image }} style={styles.image} />

      <Text style={styles.name}>{pokemon.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,

    backgroundColor: "#FFFF",

    margin: 8,
    padding: 16,

    borderRadius: 20,

    alignItems: "center",

    elevation: 4,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  image: {
    width: 120,
    height: 120,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    textTransform: "capitalize",
  },
});
