import { Stack } from "expo-router";

import { FavoritesProvider } from "../src/context/FavoritesContext";

import { ThemeProvider } from "@/src/context/ThemeContext";

export default function Layout() {
  return (
    <ThemeProvider>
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
    </ThemeProvider>
  );
}
