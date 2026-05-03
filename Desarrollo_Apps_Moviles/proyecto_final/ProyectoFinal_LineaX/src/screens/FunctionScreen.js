import React from "react";
import { ScrollView, Text, View, StyleSheet } from "react-native";
import { steps } from "../data/projectData";

export default function FunctionScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Funcionamiento</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Lógica general</Text>
        <Text style={styles.text}>
          El sistema trabaja leyendo tres sensores de línea. Dependiendo de qué sensor detecta la línea,
          el ESP32 decide si el carrito avanza, gira, corrige su dirección o busca la trayectoria.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Flujo básico</Text>

      {steps.map((step, index) => (
        <View key={index} style={styles.stepCard}>
          <Text style={styles.stepNumber}>{index + 1}</Text>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816", padding: 16 },
  title: {
    color: "#00ff9f",
    fontSize: 25,
    fontWeight: "900",
    marginBottom: 14,
  },
  card: {
    backgroundColor: "#0d1324",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1a2940",
  },
  heading: {
    color: "#38bdf8",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 8,
  },
  text: { color: "#e2e8f0", fontSize: 16, lineHeight: 24 },
  sectionTitle: {
    color: "#e2e8f0",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 20,
    marginBottom: 12,
  },
  stepCard: {
    flexDirection: "row",
    backgroundColor: "#0d1324",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1a2940",
  },
  stepNumber: {
    color: "#00ff9f",
    fontSize: 22,
    fontWeight: "900",
    marginRight: 14,
  },
  stepText: { color: "#cbd5e1", flex: 1, lineHeight: 22 },
});