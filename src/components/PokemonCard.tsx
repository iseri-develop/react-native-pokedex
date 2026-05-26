import { router } from "expo-router";

import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";

import { memo, useEffect, useRef } from "react";

import { Ionicons } from "@expo/vector-icons";

import { Pokemon } from "../types/pokemon";

import { pokemonTypeColors } from "../constants/colors";

import { useFavorites } from "../context/FavoritesContext";

import { useTheme } from "../context/ThemeContext";

type Props = {
  pokemon: Pokemon;
};

function PokemonCard({ pokemon }: Props) {
  const { toggleFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(pokemon.name);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const { theme } = useTheme();

  function handleDetails() {
    router.push(`/pokemon/${pokemon.name}`);
  }

  function animatePress() {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,

        duration: 100,

        useNativeDriver: true,
      }),

      Animated.timing(scaleAnim, {
        toValue: 1,

        duration: 100,

        useNativeDriver: true,
      }),
    ]).start();
  }

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: pokemonTypeColors[pokemon.type],

          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
          borderWidth: 1,

          borderColor: theme.border,
        },
      ]}
    >
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={() => {
          animatePress();

          setTimeout(() => {
            toggleFavorite(pokemon.name);
          }, 150);
        }}
      >
        <Ionicons
          name={favorite ? "heart" : "heart-outline"}
          size={28}
          color="#fff"
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          animatePress();

          setTimeout(() => {
            handleDetails();
          }, 150);
        }}
      >
        <Image
          source={{
            uri: pokemon.image,
          }}
          style={styles.image}
        />

        <Text
          style={[
            styles.name,
            {
              color: theme.white,
            },
          ]}
        >
          {pokemon.name}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,

    margin: 8,

    padding: 16,

    borderRadius: 18,

    alignItems: "center",

    position: "relative",
  },

  favoriteButton: {
    position: "absolute",

    top: 10,
    right: 10,

    zIndex: 1,
  },

  image: {
    width: 100,
    height: 100,
  },

  name: {
    fontSize: 18,

    fontWeight: "bold",

    color: "#fff",

    textTransform: "capitalize",

    marginTop: 10,

    textAlign: "center",
  },
});

export default memo(PokemonCard);
