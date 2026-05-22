import { Image, StyleSheet, Text, View } from "react-native";

import { useEffect, useState } from "react";

import { Stack, useLocalSearchParams } from "expo-router";

import { getPokemonDetails } from "../../src/services/api";

import { capitalize } from "@/src/utils/format";

import { PokemonDetails } from "../../src/types/pokemon";

export default function Details() {
  const { name } = useLocalSearchParams();

  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);

  useEffect(() => {
    async function loadPokemon() {
      const data = await getPokemonDetails(String(name));

      setPokemon(data);
    }

    loadPokemon();
  }, [name]);

  if (!pokemon) {
    return (
      <View style={styles.loading}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: capitalize(String(name)),
        }}
      />

      <View style={styles.container}>
        <Image
          source={{
            uri: pokemon.sprites.front_default,
          }}
          style={styles.image}
        />

        <Text style={styles.name}>{pokemon.name}</Text>

        <View style={styles.typesContainer}>
          {pokemon.types.map((item) => (
            <View key={item.type.name} style={styles.typeBadge}>
              <Text style={styles.typeText}>{item.type.name}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.info}>Peso: {pokemon.weight}</Text>

        <Text style={styles.info}>Altura: {pokemon.height}</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: 200,
    height: 200,
  },

  typesContainer: {
    flexDirection: "row",
    marginTop: 10,
  },

  typeBadge: {
    backgroundColor: "#ef5350",

    paddingVertical: 6,
    paddingHorizontal: 12,

    borderRadius: 20,

    marginHorizontal: 5,
  },

  typeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  name: {
    fontSize: 32,
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  info: {
    fontSize: 20,
    marginTop: 10,
  },
});
