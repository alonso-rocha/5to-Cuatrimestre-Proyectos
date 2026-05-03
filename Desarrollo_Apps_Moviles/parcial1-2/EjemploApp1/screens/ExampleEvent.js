import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function ExampleEvent({ navigation, route }) {
  // Recibir parámetros
  const { nombre, total } = route.params || {};

  const mostrarAlerta = () => {
    Alert.alert(
      "Datos recibidos",
      `Nombre: ${nombre ?? "No enviado"}\nContador: ${total ?? "No enviado"}`,
      [{ text: "OK" }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla ExampleEvent</Text>

      {/* MOSTRAR DATOS */}
      {nombre && <Text style={styles.text}>Hola, {nombre}</Text>}
      {total !== undefined && (
        <Text style={styles.text}>Contador: {total}</Text>
      )}

      {/* BOTÓN ALERTA */}
      <TouchableOpacity style={styles.button} onPress={mostrarAlerta}>
        <Text style={styles.buttonText}>Mostrar Alerta</Text>
      </TouchableOpacity>

      {/* BOTÓN VOLVER */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 20 }]}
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
  },
  title: {
    color: "#94a3b8",
    fontSize: 20,
    marginBottom: 20,
  },
  text: {
    color: "#e5e7eb",
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#0f172a",
    borderWidth: 1,
    borderColor: "#38bdf8",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginTop: 15,
  },
  buttonText: {
    color: "#38bdf8",
    fontSize: 16,
    fontWeight: "bold",
  },
});