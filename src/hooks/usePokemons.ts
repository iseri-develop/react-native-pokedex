import { useEffect, useState } from "react";

import { getPokemons } from "../services/api";

import { Pokemon } from "../types/pokemon";

export function usePokemons() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(0);

  useEffect(() => {
    loadPokemons();
  }, []);

  async function loadPokemons(offset = 0, refresh = false) {
    setLoading(true);

    const data = await getPokemons(offset);

    setPokemons((prev) => (refresh ? data : [...prev, ...data]));

    setLoading(false);
  }

  async function loadMore() {
    const nextPage = page + 20;

    setPage(nextPage);

    await loadPokemons(nextPage);
  }

  return {
    pokemons,
    loading,
    loadMore,
    loadPokemons,
  };
}
