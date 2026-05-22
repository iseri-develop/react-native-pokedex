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

  const data = await response.json();

  return data;
}
