import React from "react";
import { ScrollView, Text, StyleSheet, View } from "react-native";

export default function DescriptionScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Descripción del proyecto</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>¿Qué es?</Text>
        <Text style={styles.text}>
          Es un carrito seguidor de línea construido con ESP32, sensores de línea y cuatro motores.
          Su función es avanzar sobre una pista siguiendo una trayectoria marcada.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>¿Qué problema resuelve?</Text>
        <Text style={styles.text}>
          Permite demostrar cómo un sistema robótico puede tomar decisiones básicas usando sensores,
          lógica de programación y control de motores.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Objetivo general</Text>
        <Text style={styles.text}>
          Diseñar una aplicación móvil que presente de forma clara la información técnica, visual y
          funcional del carrito seguidor de línea.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Funcionamiento general</Text>
        <Text style={styles.text}>
          El carrito detecta la línea mediante tres sensores. El ESP32 procesa esas lecturas y activa
          los motores para avanzar, corregir dirección o buscar nuevamente la línea.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816", padding: 16 },
  title: {
    color: "#00ff9f",
    fontSize: 25,
    fontWeight: "900",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#0d1324",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1a2940",
  },
  heading: {
    color: "#38bdf8",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 8,
  },
  text: {
    color: "#e2e8f0",
    fontSize: 16,
    lineHeight: 24,
  },
});