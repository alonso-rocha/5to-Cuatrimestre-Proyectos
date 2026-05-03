import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { projectInfo } from "../data/projectData";

export default function HomeScreen({ navigation }) {
  const sections = [
    ["Equipo", "people"],
    ["Descripción", "document-text"],
    ["Componentes", "construct"],
    ["Función", "git-branch"],
    ["Galería", "images"],
    ["Conclusión", "checkmark-circle"],
    ["Créditos", "information-circle"],
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Ionicons name="car-sport" size={62} color="#00ff9f" />
        <Text style={styles.title}>{projectInfo.appName}</Text>
        <Text style={styles.subtitle}>{projectInfo.projectName}</Text>
        <Text style={styles.team}>Equipo: {projectInfo.teamName}</Text>
      </View>

      <Image source={require("../../assets/car/terminado.jpg")} style={styles.mainImage} />

      <Text style={styles.sectionTitle}>Secciones del proyecto</Text>

      <View style={styles.grid}>
        {sections.map(([name, icon]) => (
          <TouchableOpacity
            key={name}
            style={styles.card}
            onPress={() => navigation.navigate(name)}
          >
            <Ionicons name={icon} size={28} color="#00ff9f" />
            <Text style={styles.cardText}>{name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#050816" },
  hero: {
    alignItems: "center",
    padding: 24,
    margin: 16,
    backgroundColor: "#0d1324",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1a2940",
  },
  title: {
    color: "#00ff9f",
    fontSize: 32,
    fontWeight: "900",
    marginTop: 10,
  },
  subtitle: {
    color: "#e2e8f0",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 8,
  },
  team: {
    color: "#94a3b8",
    marginTop: 10,
    fontSize: 15,
  },
  mainImage: {
    width: "90%",
    height: 210,
    alignSelf: "center",
    borderRadius: 18,
    marginBottom: 20,
    resizeMode: "cover",
  },
  sectionTitle: {
    color: "#e2e8f0",
    fontSize: 22,
    fontWeight: "800",
    marginLeft: 18,
    marginBottom: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingBottom: 30,
  },
  card: {
    width: "42%",
    backgroundColor: "#0d1324",
    borderRadius: 16,
    padding: 16,
    margin: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1a2940",
  },
  cardText: {
    color: "#e2e8f0",
    marginTop: 8,
    fontWeight: "700",
    textAlign: "center",
  },
});