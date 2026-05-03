import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { projectInfo } from "../data/projectData";

export default function CreditsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Créditos</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Alumno</Text>
        <Text style={styles.text}>{projectInfo.studentName}</Text>

        <Text style={styles.label}>Grupo</Text>
        <Text style={styles.text}>{projectInfo.group}</Text>

        <Text style={styles.label}>Materia</Text>
        <Text style={styles.text}>{projectInfo.subject}</Text>

        <Text style={styles.label}>Docente</Text>
        <Text style={styles.text}>{projectInfo.teacher}</Text>

        <Text style={styles.label}>Cuatrimestre</Text>
        <Text style={styles.text}>5°</Text>

        <Text style={styles.label}>Fecha de entrega</Text>
        <Text style={styles.text}>{projectInfo.deliveryDate}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816", padding: 20 },
  title: {
    color: "#00ff9f",
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 18,
  },
  card: {
    backgroundColor: "#0d1324",
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1a2940",
  },
  label: {
    color: "#38bdf8",
    fontWeight: "800",
    marginTop: 12,
    marginBottom: 4,
  },
  text: {
    color: "#e2e8f0",
    fontSize: 16,
  },
});