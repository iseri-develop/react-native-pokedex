export async function getPokemons(offset = 0) {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`,
  );

  const data = await response.json();

  const detailedPokemons = await Promise.all(
    data.results.map(async (pokemon: any) => {
      const detailsResponse = await fetch(pokemon.url);

      const details = await detailsResponse.json();

      return {
        id: String(details.id),

        name: details.name,

        image: details.sprites.front_default,

        type: details.types[0].type.name,
      };
    }),
  );

  return detailedPokemons;
}

export async function getPokemonDetails(name: string) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  const details = await response.json();

  return {
    id: details.id,

    name: details.name,

    image: details.sprites.other["official-artwork"].front_default,

    types: details.types.map((item: any) => item.type.name),

    weight: details.weight,

    height: details.height,

    stats: details.stats.map((item: any) => ({
      name: item.stat.name,

      value: item.base_stat,
    })),
  };
}

export async function getPokemonByName(name: string) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  const details = await response.json();

  return {
    id: String(details.id),

    name: details.name,

    image: details.sprites.front_default,

    type: details.types[0].type.name,
  };
}
