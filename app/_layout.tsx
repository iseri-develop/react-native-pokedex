import { Stack } from "expo-router";

import { FavoritesProvider } from "../src/context/FavoritesContext";

export default function Layout() {
  return (
    <FavoritesProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="pokemon/[name]"
          options={{
            headerStyle: {
              backgroundColor: "#ef5350",
            },

            headerTintColor: "#fff",
          }}
        />
      </Stack>
    </FavoritesProvider>
  );
}
