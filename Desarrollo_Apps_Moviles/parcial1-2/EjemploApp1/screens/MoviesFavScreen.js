import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function MoviesFavScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Películas favoritas</Text>

      <Text style={styles.text}>
        Estas son algunas de mis películas favoritas.
      </Text>

      {/* IMÁGENES */}
      <Image
        style={styles.image}
        source={{ uri: "https://m.media-amazon.com/images/M/MV5BYTkyYjVkNDItODc1Ny00NzA1LTkwY2YtZDUwNTlhMDk3MTZiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg" }}
      />
      <Image
        style={styles.image}
        source={{ uri: "https://i0.wp.com/sonria.com/wp-content/uploads/2016/07/forrest_gump.jpg?fit=2000%2C1000&ssl=1" }}
      />
      <Image
        style={styles.image}
        source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL4zXe7Efl7eCEPizcfUTRX6W_ilC52dsjQw&s" }}
      />

      {/* BOTÓN VOLVER */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AboutMe")}
      >
        <Text style={styles.buttonText}>Volver</Text>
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
    marginBottom: 10,
    fontWeight: "bold",
  },
  text: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  image: {
    width: 220,
    height: 130,
    borderRadius: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#38bdf8",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "#38bdf8",
    fontSize: 16,
    fontWeight: "bold",
  },
});