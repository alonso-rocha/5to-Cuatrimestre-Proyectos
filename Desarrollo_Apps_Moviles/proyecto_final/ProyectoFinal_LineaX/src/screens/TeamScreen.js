import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { projectInfo } from "../data/projectData";

export default function TeamScreen() {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/team/alonso.jpg")} style={styles.photo} />

      <Text style={styles.title}>{projectInfo.teamName}</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Integrante</Text>
        <Text style={styles.text}>{projectInfo.studentName}</Text>

        <Text style={styles.label}>Rol / participación</Text>
        <Text style={styles.text}>
          Desarrollo de la aplicación móvil, documentación técnica, organización de información,
          pruebas del prototipo y presentación del proyecto.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050816",
    alignItems: "center",
    padding: 20,
    paddingTop: 36,
  },
  photo: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 18,
    borderWidth: 2,
    borderColor: "#00ff9f",
  },
  title: {
    color: "#00ff9f",
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 18,
    textAlign: "center",
  },
  card: {
    width: "100%",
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
    marginBottom: 6,
  },
  text: {
    color: "#e2e8f0",
    fontSize: 16,
    lineHeight: 24,
  },
});