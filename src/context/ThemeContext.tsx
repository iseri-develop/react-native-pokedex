import { createContext, useContext, useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { darkTheme, lightTheme } from "../theme/colors";

type ThemeType = typeof lightTheme;

type ThemeContextData = {
  theme: ThemeType;

  dark: boolean;

  toggleTheme: () => void;
};

const ThemeContext = createContext({} as ThemeContextData);

type Props = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: Props) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    loadTheme();
  }, []);

  async function loadTheme() {
    const storage = await AsyncStorage.getItem("@theme");

    if (storage === "dark") {
      setDark(true);
    }
  }

  async function toggleTheme() {
    const newValue = !dark;

    setDark(newValue);

    await AsyncStorage.setItem("@theme", newValue ? "dark" : "light");
  }

  return (
    <ThemeContext.Provider
      value={{
        dark,

        theme: dark ? darkTheme : lightTheme,

        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
