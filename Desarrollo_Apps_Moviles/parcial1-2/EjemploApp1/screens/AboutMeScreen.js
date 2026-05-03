import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function AboutMeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre mí</Text>

      <Text style={styles.text}>
        Soy estudiante de Desarrollo de Apps Móviles y este es mi portafolio
        personal.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("FoodFav")}
      >
        <Text style={styles.buttonText}>Comidas favoritas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("MoviesFav")}
      >
        <Text style={styles.buttonText}>Películas favoritas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { marginTop: 30 }]}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Volver a Home</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    color: "#38bdf8",
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  text: {
    color: "#e5e7eb",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#38bdf8",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginTop: 15,
    width: 220,
    alignItems: "center",
  },
  buttonText: {
    color: "#38bdf8",
    fontSize: 16,
    fontWeight: "bold",
  },
});