import { FlatList, StyleSheet, Text, View } from "react-native";

import { useCallback, useEffect, useState } from "react";

import PokemonCard from "../../src/components/PokemonCard";

import { useFavorites } from "../../src/context/FavoritesContext";

import { getPokemonByName } from "../../src/services/api";

import { Pokemon } from "../../src/types/pokemon";

export default function Favorites() {
  const { favorites } = useFavorites();

  const [favoritePokemons, setFavoritePokemons] = useState<Pokemon[]>([]);

  const loadFavorites = useCallback(async () => {
    const promises = favorites.map((name) => getPokemonByName(name));

    const data = await Promise.all(promises);

    setFavoritePokemons(data);
  }, [favorites]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  if (favoritePokemons.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.text}>Nenhum favorito ainda</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoritePokemons}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => <PokemonCard pokemon={item} />}
        numColumns={2}
        contentContainerStyle={{
          padding: 10,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  empty: {
    flex: 1,

    justifyContent: "center",

    alignItems: "center",
  },

  text: {
    fontSize: 18,

    fontWeight: "bold",
  },
});
