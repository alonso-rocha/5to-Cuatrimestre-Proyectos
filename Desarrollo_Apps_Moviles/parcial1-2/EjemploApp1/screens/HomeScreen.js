import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  const nombre = "Alonso"; // puedes poner tu nombre completo si quieres

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>
      <Text style={styles.subtitle}>{nombre}</Text>
      <Text style={styles.subtitle}>
        Desarrollo de Apps Móviles - 5°
      </Text>

      {/* BOTÓN A ExampleEvent */}
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate("ExampleEvent", {
            nombre: nombre,
          })
        }
      >
        <Text style={styles.buttonText}>Ir a ExampleEvent</Text>
      </TouchableOpacity>

      {/* BOTÓN A Counter */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Counter")}
      >
        <Text style={styles.buttonText}>Ir a Counter</Text>
      </TouchableOpacity>

      {/* BOTÓN A AboutMe (CLAVE PARA VER LAS OTRAS PANTALLAS) */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AboutMe")}
      >
        <Text style={styles.buttonText}>Sobre mí</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 5,
  },
  button: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    width: 220,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});