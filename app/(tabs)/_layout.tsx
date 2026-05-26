import { Tabs } from "expo-router";

import { Ionicons } from "@expo/vector-icons";

import { useTheme } from "@/src/context/ThemeContext";
import { TouchableOpacity } from "react-native";

export default function TabsLayout() {
  const { dark, toggleTheme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ef5350",
        },

        headerTintColor: "#fff",

        tabBarActiveTintColor: "#ef5350",

        headerRight: () => (
          <TouchableOpacity
            onPress={toggleTheme}
            style={{
              marginRight: 15,
            }}
          >
            <Ionicons name={dark ? "sunny" : "moon"} size={24} color="#fff" />
          </TouchableOpacity>
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Pokédex",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{
          title: "Favoritos",

          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
