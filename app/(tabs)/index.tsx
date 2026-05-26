import { useMemo, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TextInput,
  View,
} from "react-native";

import PokemonCard from "@/src/components/PokemonCard";

import { usePokemons } from "@/src/hooks/usePokemons";

import { useDebounce } from "@/src/hooks/useDebounce";

import { useTheme } from "@/src/context/ThemeContext";

export default function Home() {
  const { pokemons, loading, loadMore, loadPokemons } = usePokemons();

  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search);

  const filteredPokemons = useMemo(() => {
    return pokemons.filter((pokemon) =>
      pokemon.name.includes(debouncedSearch.toLowerCase()),
    );
  }, [pokemons, debouncedSearch]);

  const { theme } = useTheme();

  if (loading && pokemons.length === 0) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
        },
      ]}
    >
      <TextInput
        placeholder="Buscar Pokémon"
        value={search}
        onChangeText={setSearch}
        style={[
          styles.input,
          {
            backgroundColor: theme.card,

            color: theme.text,

            borderColor: theme.border,
          },
        ]}
        placeholderTextColor={theme.subText}
      />

      <FlatList
        data={filteredPokemons}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => <PokemonCard pokemon={item} />}
        numColumns={2}
        contentContainerStyle={{
          padding: 10,
        }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" /> : null
        }
        refreshing={loading}
        onRefresh={() => {
          loadPokemons(0, true);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  input: {
    backgroundColor: "#f5f5f5",

    margin: 10,

    padding: 14,

    borderRadius: 12,

    fontSize: 16,
  },
});
