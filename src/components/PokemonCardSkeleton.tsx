import { StyleSheet, View } from "react-native";

export default function PokemonCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.image} />
      <View style={styles.text} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#ddd",
    margin: 8,
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  image: {
    width: 100,
    height: 100,
    backgroundColor: "#bbb",
    borderRadius: 50,
  },

  text: {
    width: 80,
    height: 20,
    backgroundColor: "#bbb",
    marginTop: 10,
    borderRadius: 10,
  },
});
