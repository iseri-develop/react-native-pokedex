import { createContext, useContext, useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

type FavoritesContextData = {
  favorites: string[];

  toggleFavorite: (name: string) => void;

  isFavorite: (name: string) => boolean;
};

const FavoritesContext = createContext({} as FavoritesContextData);

type Props = {
  children: React.ReactNode;
};

export function FavoritesProvider({ children }: Props) {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    const storage = await AsyncStorage.getItem("@favorites");

    if (storage) {
      setFavorites(JSON.parse(storage));
    }
  }

  async function toggleFavorite(name: string) {
    let updatedFavorites = [...favorites];

    if (updatedFavorites.includes(name)) {
      updatedFavorites = updatedFavorites.filter((item) => item !== name);
    } else {
      updatedFavorites.push(name);
    }

    setFavorites(updatedFavorites);

    await AsyncStorage.setItem("@favorites", JSON.stringify(updatedFavorites));
  }

  function isFavorite(name: string) {
    return favorites.includes(name);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
