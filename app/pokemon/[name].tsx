import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

import { useEffect, useState } from "react";

import { useLocalSearchParams } from "expo-router";

import { getPokemonDetails } from "../../src/services/api";

import { PokemonDetails } from "../../src/types/pokemon";

import { pokemonTypeColors } from "../../src/constants/colors";

export default function Details() {
  const { name } = useLocalSearchParams();

  const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);

  const backgroundColor = pokemon
    ? pokemonTypeColors[pokemon.types[0]]
    : "#ef5350";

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
        <ActivityIndicator size="large" color="#ef5350" />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor,
        },
      ]}
    >
      <Image
        source={{
          uri: pokemon.image,
        }}
        style={styles.image}
      />

      <View style={styles.card}>
        <Text style={styles.name}>{pokemon.name}</Text>

        <View style={styles.typesContainer}>
          {pokemon.types.map((type) => (
            <View
              key={type}
              style={[
                styles.typeBadge,
                { backgroundColor: pokemonTypeColors[type] },
              ]}
            >
              <Text style={styles.typeText}>{type}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.info}>Peso: {pokemon.weight}</Text>

        <Text style={styles.info}>Altura: {pokemon.height}</Text>

        <View style={styles.stats}>
          {pokemon.stats.map((stat) => (
            <View key={stat.name} style={styles.statRow}>
              <Text style={styles.statName}>{stat.name}</Text>

              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progress,
                    {
                      width: `${stat.value}%`,
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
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

    alignItems: "center",

    paddingTop: 40,
  },

  card: {
    backgroundColor: "#fff",

    width: "100%",

    flex: 1,

    marginTop: 20,

    borderTopLeftRadius: 30,

    borderTopRightRadius: 30,

    padding: 20,
  },

  image: {
    width: 220,

    height: 220,
  },

  name: {
    fontSize: 32,

    fontWeight: "bold",

    textTransform: "capitalize",

    textAlign: "center",
  },

  typesContainer: {
    flexDirection: "row",

    justifyContent: "center",

    marginVertical: 12,
  },

  typeBadge: {
    paddingHorizontal: 14,

    paddingVertical: 6,

    borderRadius: 20,

    marginHorizontal: 5,
  },

  typeText: {
    color: "#fff",

    fontWeight: "bold",

    textTransform: "capitalize",
  },

  info: {
    fontSize: 18,

    marginTop: 10,
  },

  stats: {
    marginTop: 20,
  },

  statRow: {
    marginBottom: 14,
  },

  statName: {
    fontWeight: "bold",

    marginBottom: 6,

    textTransform: "capitalize",
  },

  progressBar: {
    height: 10,

    backgroundColor: "#ddd",

    borderRadius: 10,

    overflow: "hidden",
  },

  progress: {
    height: 10,

    backgroundColor: "#ef5350",

    borderRadius: 10,
  },
});
